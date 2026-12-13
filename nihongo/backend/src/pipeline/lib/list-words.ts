import type { JmdictEntry } from '../sources/jmdict.js'
import type { JlptCandidate, JlptKeys, JlptLine } from './jlpt-match.js'

import { frequencyRank } from '../sources/jmdict.js'
import { jlptKeys, levelOf, linePairs } from './jlpt-match.js'

/**
 * The JLPT list words the dictionary never took in, and the one entry each
 * stands for.
 *
 * The vocabulary import kept every JMdict entry a list names, but a list line
 * written in kana (あそこ, コーヒー, できる) reaches an entry the dictionary
 * spells in kanji (彼処, 珈琲, 出来る) only by the looser rule in jlpt-match,
 * and the import ran before that rule existed. So the commonest words of N5
 * were missing: ここ, いつ, どこ, ちょっと, コーヒー.
 *
 * Worked out per LINE, not per entry: a kana line can name several entries
 * (その is "that", but 園 is read その too), and the line means one of them.
 * A line some word already covers is left alone; otherwise its best entry is
 * taken: usually written in kana for a kana line, then common, then by
 * JMdict's frequency band.
 */

/** The JLPT levels, easiest first. */
export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const
export type LevelCode = typeof LEVELS[number]

/** A list line, with the level whose list it is on. */
export interface ListLine extends JlptLine {
  level: LevelCode
}

/** An entry to import, the line it was chosen for, and how it is shown. */
export interface ListWord {
  entry: JmdictEntry
  level: LevelCode
  form: string
  reading: string
  lines: string[]
}

export function candidateOf(entry: JmdictEntry): JlptCandidate {
  return {
    kanji: entry.kanji.map(k => k.form),
    readings: entry.readings.map(r => r.form),
    kanaSpellings: entry.readings.filter(r => r.common).map(r => r.form),
    usuallyKana: entry.senses.some(s => s.misc.includes('uk')),
    primary: entry.kanji.find(k => k.common)?.form ?? entry.kanji[0]?.form ?? entry.readings[0]?.form ?? ''
  }
}

export function entryRank(entry: JmdictEntry): number | undefined {
  const ranks = [...entry.kanji, ...entry.readings]
    .map(f => frequencyRank(f.tags))
    .filter((v): v is number => v !== undefined)
  return ranks.length > 0 ? Math.min(...ranks) : undefined
}

export function isCommonEntry(entry: JmdictEntry): boolean {
  return entry.kanji.some(k => k.common) || entry.readings.some(r => r.common)
}

/** No rank sorts after every ranked entry. */
const UNRANKED = 1_000_000

/**
 * How well an entry answers a line: lower is better. A kana line wants an
 * entry written in kana (no kanji, or usually kana); every line wants a common
 * entry, then the commonest.
 */
function fit(entry: JmdictEntry, kanaLine: boolean): number {
  const kanaWord = entry.kanji.length === 0 || entry.senses.some(s => s.misc.includes('uk'))
  return (kanaLine && !kanaWord ? 4 * UNRANKED : 0)
    + (isCommonEntry(entry) ? 0 : 2 * UNRANKED)
    + (entryRank(entry) ?? UNRANKED)
}

/**
 * The spelling and reading a word is shown with: the line's own, where the
 * entry has it (あそこ, not 彼処; 足, not 脚), else the entry's first.
 */
export function shownAs(entry: JmdictEntry, line: JlptLine): { form: string, reading: string } {
  const spellings = new Set([...entry.kanji.map(k => k.form), ...entry.readings.map(r => r.form)])
  const readings = new Set(entry.readings.map(r => r.form))
  for (const [s, r] of linePairs(line)) {
    if (spellings.has(s) && readings.has(r))
      return { form: s, reading: r }
  }
  const form = entry.kanji.find(k => k.common)?.form ?? entry.kanji[0]?.form ?? entry.readings[0]!.form
  return { form, reading: entry.readings[0]!.form }
}

interface IndexedLine {
  line: ListLine
  keys: JlptKeys
  kana: boolean
  entries: JmdictEntry[]
}

/**
 * Collects, entry by entry, what each line could mean, then picks. Feed it
 * every JMdict entry with `offer`, then call `pick`.
 */
export function listWordPicker(lines: readonly ListLine[], lists: ReadonlyArray<readonly [LevelCode, JlptKeys]>) {
  const indexed: IndexedLine[] = []
  const byReading = new Map<string, IndexedLine[]>()
  for (const line of lines) {
    const pairs = linePairs(line)
    if (pairs.length === 0)
      continue
    const entry: IndexedLine = { line, keys: jlptKeys([line]), kana: pairs.every(([s, r]) => s === r), entries: [] }
    indexed.push(entry)
    for (const reading of new Set(pairs.map(([, r]) => r)))
      byReading.set(reading, [...byReading.get(reading) ?? [], entry])
  }

  return {
    offer(entry: JmdictEntry): void {
      const near = new Set(entry.readings.flatMap(r => byReading.get(r.form) ?? []))
      if (near.size === 0)
        return
      const candidate = candidateOf(entry)
      if (!levelOf(lists, candidate))
        return
      for (const line of near) {
        if (levelOf([[line.line.level, line.keys]] as const, candidate))
          line.entries.push(entry)
      }
    },

    /**
     * `known` answers whether the dictionary already has an entry, with a
     * level. Returns the entries to import, and the lines nothing named.
     */
    pick(known: (entSeq: number) => boolean): { words: ListWord[], unmatched: ListLine[] } {
      const words = new Map<number, ListWord>()
      const unmatched: ListLine[] = []
      for (const { line, kana, entries } of indexed) {
        if (entries.some(e => known(e.entSeq)))
          continue
        const best = [...entries].sort((a, b) => fit(a, kana) - fit(b, kana) || a.entSeq - b.entSeq)[0]
        if (!best) {
          unmatched.push(line)
          continue
        }
        const label = `${line.level} ${line.expression}|${line.reading}`
        const chosen = words.get(best.entSeq)
        if (chosen) {
          chosen.lines.push(label)
          continue
        }
        words.set(best.entSeq, { entry: best, level: levelOf(lists, candidateOf(best))!, ...shownAs(best, line), lines: [label] })
      }
      return { words: [...words.values()], unmatched }
    }
  }
}
