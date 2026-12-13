/**
 * Which JLPT level a dictionary entry belongs to, from the level lists,
 * matched by spelling AND reading.
 *
 * The lists are written for people, not parsers: `足; 脚` for two spellings,
 * `けっこん (する)` and `しゅっせきする` for a noun taken as a verb,
 * `(花を〜) 生ける, 活ける` for a word with its usual object, `～円` for a
 * counter. Each line is opened up into every (spelling, reading) pair it
 * means, and an entry is on a list when one of its own spellings meets one
 * of its own readings in a pair.
 *
 * Matching the spelling alone is what filed 頭 あたま under N1: N1 lists
 * 頭 read かしら, and the one spelling pulled in the whole entry and every
 * other entry written 頭. It also brought in ~950 words on no list at all,
 * such as 西 read シャー, because they share a kanji with one that is.
 *
 * The one looser case: a list that writes a word in kana (うち, はく,
 * おもちゃ) for an entry the dictionary spells in kanji (家, 履く, 玩具).
 * That matches by reading, but only for an entry no list names by its
 * spelling, or one usually written in kana that a list names only by a
 * spelling it is not shown with (成る: N5's なる is "become", though N3
 * lists it as 為る; 生る "bear fruit", listed as 生る, keeps its level), and only by a reading the dictionary marks common. Without the
 * first condition N5's はく "wear" would take 掃く and 吐く, which N3 lists
 * by their kanji; without the second, 地震 read ない (N4's ない is the
 * negative) and every rare entry that happens to be read うち.
 */

/** A line of a level list, as the file has it. */
export interface JlptLine {
  expression: string
  reading: string
}

/** What one level list names, ready to test entries against. */
export interface JlptKeys {
  /** `spelling|reading` pairs. A word written in kana pairs with itself. */
  pairs: Set<string>
  /** Spellings that are kana only, for an entry the dictionary spells in kanji. */
  kana: Set<string>
}

/** What `levelOf` needs to know about an entry. */
export interface JlptCandidate {
  kanji: readonly string[]
  readings: readonly string[]
  /**
   * The readings that can stand for the entry written in kana alone: those
   * JMdict marks common. Common as a READING, not as an entry: 地震 is a
   * common word, but its reading ない is not, and N4's ない is the negative.
   */
  kanaSpellings: readonly string[]
  /** JMdict marks a sense `uk`: usually written in kana alone (成る, 又). */
  usuallyKana: boolean
  /** The spelling the word is shown with (`words.primary_form`). */
  primary: string
}

/** Text that is not part of a word: spaces, the 〜 a pattern hangs on. */
const NOT_A_WORD = /[\s〜～]/gu
const BRACKETED = /[（(][^）)]*[）)]/gu
const BRACKETS = /[（()）]/gu
const JAPANESE = /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー]+$/u
const KANA = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u

/**
 * The words one field of a line names: split at its separators, and each
 * piece both without its bracketed part (パート) and with it (パートタイム).
 */
function fieldVariants(field: string): string[][] {
  return field.split(/[;,、]/u).map((piece) => {
    const out = new Set<string>()
    for (const v of [piece.replace(BRACKETED, ''), piece.replace(BRACKETS, '')]) {
      const word = v.replace(NOT_A_WORD, '')
      if (JAPANESE.test(word))
        out.add(word)
    }
    return [...out]
  }).filter(p => p.length > 0)
}

/**
 * Lines that spell a word with a kanji the dictionary does not give it, as
 * the spelling the dictionary does use. たった has no 唯 in JMdict (唯 is
 * ただ), and なだらか no 傾らか.
 */
const LIST_SPELLINGS: Record<string, string> = {
  '唯|たった': 'たった',
  '傾らか|なだらか': 'なだらか'
}

/** Every (spelling, reading) pair a line names. */
export function linePairs(line: JlptLine): Array<[string, string]> {
  const spellings = fieldVariants(LIST_SPELLINGS[`${line.expression}|${line.reading}`] ?? line.expression)
  const readings = fieldVariants(line.reading)
  // `回る、回す|まわる、まわす` lines its pieces up one to one; any other
  // shape (`足; 脚|あし`, `行く|いく; ゆく`) means every spelling, every reading.
  const zipped = spellings.length > 1 && spellings.length === readings.length
  const out: Array<[string, string]> = []
  spellings.forEach((spelling, i) => {
    for (const reading of zipped ? readings[i]! : readings.flat()) {
      for (const s of spelling) {
        out.push([s, reading])
        // しゅっせきする against 出席: the list read the noun as its verb.
        if (reading.endsWith('する') && !s.endsWith('する'))
          out.push([s, reading.slice(0, -'する'.length)])
      }
    }
  })
  return out
}

export function jlptKeys(lines: readonly JlptLine[]): JlptKeys {
  const pairs = new Set<string>()
  const kana = new Set<string>()
  for (const line of lines) {
    for (const [s, r] of linePairs(line)) {
      pairs.add(`${s}|${r}`)
      if (s === r && KANA.test(s))
        kana.add(s)
    }
  }
  return { pairs, kana }
}

/**
 * Whether a list names an entry by its own spelling and reading. An entry
 * written only in kana is spelled by its readings.
 */
export function namedBy(keys: JlptKeys, kanji: readonly string[], readings: readonly string[]): boolean {
  const spellings = kanji.length > 0 ? kanji : readings
  return spellings.some(s => readings.some(r => keys.pairs.has(`${s}|${r}`)))
}

/**
 * The easiest level whose list names the entry, or undefined for none.
 * `lists` runs from the easiest level to the hardest.
 */
export function levelOf<L>(lists: ReadonlyArray<readonly [L, JlptKeys]>, entry: JlptCandidate): L | undefined {
  const named = lists.findIndex(([, keys]) => namedBy(keys, entry.kanji, entry.readings))
  const namedAsShown = lists.some(([, keys]) => entry.readings.some(r => keys.pairs.has(`${entry.primary}|${r}`)))
  const spelledOnlyInKana = entry.kanji.length === 0
  // Named by the spelling it is shown in, so its kana alone say nothing more.
  // A usually-kana entry the list names only under another spelling (生る,
  // where the list means 成る) still takes the level of its kana.
  const namedByItsOwnSpelling = named >= 0 && (!entry.usuallyKana || namedAsShown)
  const byKana = spelledOnlyInKana || namedByItsOwnSpelling
    ? -1
    : lists.findIndex(([, keys]) => entry.kanaSpellings.some(r => keys.kana.has(r)))
  const at = [named, byKana].filter(i => i >= 0)
  return at.length > 0 ? lists[Math.min(...at)]![0] : undefined
}
