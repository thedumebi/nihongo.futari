/**
 * How a number and its counter read together: 六本 is ろっぽん, 三日 みっか,
 * 四時 よじ, 二十日 はつか, 一冊 いっさつ.
 *
 * The grammar annotator reads a number and its counter one kanji at a time
 * from the dictionary, which knows 本 as ほん and 日 as ひ or か, so it wrote
 * ろくぽん, さんか and しじ. Sudachi does no better: it splits the number from
 * the counter too. This reads the pair as a whole, with the counter's sound
 * changes, and the annotator's output is corrected with it
 * (make-grammar-furigana-seed.ts).
 */

import type { FuriganaSegment } from '@nihongo/shared/lib'

const DIGIT: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }
const UNIT = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう']
const HUNDREDS: Record<number, string> = { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }
const THOUSANDS: Record<number, string> = { 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }
const PLACE: Record<string, number> = { 十: 10, 百: 100, 千: 1000 }
const TEN_THOUSAND = 10000

/** 千四百万 → 14000000; null for anything that is not a kanji number. */
export function kanjiNumber(text: string): number | null {
  let total = 0
  let section = 0
  let digit = 0
  for (const ch of text) {
    if (ch in DIGIT) {
      digit = DIGIT[ch]!
    } else if (ch in PLACE) {
      section += (digit || 1) * PLACE[ch]!
      digit = 0
    } else if (ch === '万') {
      total += (section + digit || 1) * TEN_THOUSAND
      section = 0
      digit = 0
    } else {
      return null
    }
  }
  return total + section + digit
}

function belowTenThousand(n: number): string {
  const th = Math.floor(n / 1000)
  const hu = Math.floor(n / 100) % 10
  const te = Math.floor(n / 10) % 10
  const on = n % 10
  return (th ? THOUSANDS[th] ?? `${UNIT[th]}せん` : '')
    + (hu ? HUNDREDS[hu] ?? `${UNIT[hu]}ひゃく` : '')
    + (te ? `${te === 1 ? '' : UNIT[te]}じゅう` : '')
    + (on ? UNIT[on] : '')
}

/** A number read on its own: 14000000 → せんよんひゃくまん. */
export function numberReading(n: number): string {
  const man = Math.floor(n / TEN_THOUSAND)
  return (man ? `${belowTenThousand(man)}まん` : '') + belowTenThousand(n % TEN_THOUSAND)
}

/**
 * The forms a counter takes after a number ending in 1, 3, 6, 8 or 10, and its
 * plain and 何 forms. A round hundred borrows the 1 form's small っ where the
 * counter also changes after 6 (百本 ひゃっぽん, but 百歳 ひゃくさい), and a
 * round thousand or ten thousand the 3 form's voicing (千本 せんぼん).
 */
interface Counter { after: Partial<Record<number, string>>, plain: string, what: string }

const COUNTERS: Record<string, Counter> = {
  本: { after: { 1: 'いっぽん', 3: 'さんぼん', 6: 'ろっぽん', 8: 'はっぽん', 10: 'じゅっぽん' }, plain: 'ほん', what: 'なんぼん' },
  杯: { after: { 1: 'いっぱい', 3: 'さんばい', 6: 'ろっぱい', 8: 'はっぱい', 10: 'じゅっぱい' }, plain: 'はい', what: 'なんばい' },
  分: { after: { 1: 'いっぷん', 3: 'さんぷん', 4: 'よんぷん', 6: 'ろっぷん', 8: 'はっぷん', 10: 'じゅっぷん' }, plain: 'ふん', what: 'なんぷん' },
  回: { after: { 1: 'いっかい', 6: 'ろっかい', 8: 'はっかい', 10: 'じゅっかい' }, plain: 'かい', what: 'なんかい' },
  階: { after: { 1: 'いっかい', 3: 'さんがい', 6: 'ろっかい', 8: 'はっかい', 10: 'じゅっかい' }, plain: 'かい', what: 'なんがい' },
  冊: { after: { 1: 'いっさつ', 8: 'はっさつ', 10: 'じゅっさつ' }, plain: 'さつ', what: 'なんさつ' },
  着: { after: { 1: 'いっちゃく', 8: 'はっちゃく', 10: 'じゅっちゃく' }, plain: 'ちゃく', what: 'なんちゃく' },
  歳: { after: { 1: 'いっさい', 8: 'はっさい', 10: 'じゅっさい' }, plain: 'さい', what: 'なんさい' },
  か月: { after: { 1: 'いっかげつ', 6: 'ろっかげつ', 8: 'はっかげつ', 10: 'じゅっかげつ' }, plain: 'かげつ', what: 'なんかげつ' },
  週間: { after: { 1: 'いっしゅうかん', 8: 'はっしゅうかん', 10: 'じゅっしゅうかん' }, plain: 'しゅうかん', what: 'なんしゅうかん' },
  時: { after: { 4: 'よじ', 7: 'しちじ', 9: 'くじ' }, plain: 'じ', what: 'なんじ' },
  時間: { after: { 4: 'よじかん', 7: 'しちじかん', 9: 'くじかん' }, plain: 'じかん', what: 'なんじかん' },
  年: { after: { 4: 'よねん' }, plain: 'ねん', what: 'なんねん' },
  年間: { after: { 4: 'よねんかん' }, plain: 'ねんかん', what: 'なんねんかん' },
  円: { after: { 4: 'よえん' }, plain: 'えん', what: 'なんえん' },
  人: { after: { 4: 'よにん' }, plain: 'にん', what: 'なんにん' },
  月: { after: { 4: 'しがつ', 7: 'しちがつ', 9: 'くがつ' }, plain: 'がつ', what: 'なんがつ' },
  度: { after: {}, plain: 'ど', what: 'なんど' },
  番: { after: {}, plain: 'ばん', what: 'なんばん' },
  位: { after: {}, plain: 'い', what: 'なんい' },
  秒: { after: {}, plain: 'びょう', what: 'なんびょう' },
  台: { after: {}, plain: 'だい', what: 'なんだい' },
  名: { after: {}, plain: 'めい', what: 'なんめい' }
}
const DAYS: Record<number, string> = { 1: 'いちにち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか', 14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか' }
const THINGS: Record<number, string> = { 1: 'ひとつ', 2: 'ふたつ', 3: 'みっつ', 4: 'よっつ', 5: 'いつつ', 6: 'むっつ', 7: 'ななつ', 8: 'やっつ', 9: 'ここのつ' }

/** The counters this reads, longest first, so 日間 wins over 日. */
export const COUNTER_WORDS = ['日間', ...Object.keys(COUNTERS), '日', 'つ'].sort((a, b) => b.length - a.length)

/** The last spoken unit of a number: its last digit, or 10, 100, 1000 or 10000 when it ends in a round place. */
function lastUnit(n: number): number {
  if (n % 10)
    return n % 10
  return Object.values(PLACE).find(place => (n / place) % 10) ?? TEN_THOUSAND
}

/** 十七日 is じゅうしちにち and 二十九日 にじゅうくにち: past ten, a day ending in 7 or 9 takes しち and く. */
function dayReading(n: number): string {
  const last = n % 10
  if (DAYS[n])
    return DAYS[n]
  if (n > 10 && (last === 7 || last === 9))
    return `${numberReading(n - last)}${last === 7 ? 'しち' : 'く'}にち`
  return `${numberReading(n)}にち`
}

/** 六 and 本 → ろっぽん; null where the pair has no reading this knows. */
export function counterReading(number: string, counter: string): string | null {
  if (number === '何') {
    if (counter === '日' || counter === '日間')
      return `なんにち${counter === '日間' ? 'かん' : ''}`
    return COUNTERS[counter]?.what ?? null
  }
  const n = kanjiNumber(number)
  if (!n)
    return null
  if (counter === '日' || counter === '日間')
    return `${dayReading(n)}${counter === '日間' ? 'かん' : ''}`
  if (counter === 'つ')
    return THINGS[n] ?? null
  if (counter === '人' && (n === 1 || n === 2))
    return n === 1 ? 'ひとり' : 'ふたり'
  if (counter === '歳' && n === 20)
    return 'はたち'
  const c = COUNTERS[counter]
  if (!c)
    return null
  const unit = lastUnit(n)
  // 三十分 is さんじゅっぷん: a number ending in a bare 十 takes the 10 form.
  if (unit === 10 && c.after[10]) {
    const tens = Math.floor(n / 10) % 10
    return numberReading(n - tens * 10) + (tens === 1 ? '' : UNIT[tens]) + c.after[10]
  }
  if (unit < 10 && c.after[unit])
    return numberReading(n - unit) + c.after[unit]
  if (unit === 100 && c.after[1] && c.after[6])
    return numberReading(n).slice(0, -1) + c.after[1].slice(1)
  if (unit >= 1000 && c.after[3])
    return numberReading(n) + c.after[3].slice(2)
  return numberReading(n) + c.plain
}

const NUMBER = /[一二三四五六七八九十百千万何]+/u
const NUMERAL_CHAR = /[一二三四五六七八九十百千]/u
/** Pairs that are not a count: 二人称, 一回り, and 何人, which may be なんぴと. */
const NOT_A_COUNT = /^(?:人称|回り)/u
/** 一十二 is how a learner should not write twelve: read as written, not as 十二. */
const STRAY_ONE = /一[十百千]/u
/** 十分 before だ, な or に is "enough", じゅうぶん, not ten minutes. */
const ENOUGH = /^[だなに]/u
const PAIR = new RegExp(`${NUMBER.source}(?:${COUNTER_WORDS.join('|')})`, 'gu')

interface Span { start: number, end: number, segment: FuriganaSegment }

/** Pairs that look like a count but are not one, or are not read as one here. */
function isNotACount(text: string, start: number, end: number, number: string, counter: string): boolean {
  const pair = number + counter
  return number.startsWith('万')
    || NUMERAL_CHAR.test(text[start - 1] ?? '')
    || pair === '何人'
    || (counter.length === 1 && NOT_A_COUNT.test(text.slice(end - 1)))
    || STRAY_ONE.test(number)
    || (pair === '十分' && ENOUGH.test(text.slice(end)))
}

/**
 * The segments with every number and counter read as a pair. A pair inside a
 * longer word the segments already read as a whole (一日中[いちにちじゅう]) is
 * left alone, and so is 何人, which a grammar text may mean as なんぴと,
 * 十分 meaning "enough", and 何時 already read as いつ.
 */
export function withCounterReadings(segments: readonly FuriganaSegment[]): FuriganaSegment[] {
  const text = segments.map(s => s.t).join('')
  const at = spans(segments)
  const edits: Array<{ start: number, end: number, reading: string }> = []
  for (const match of text.matchAll(PAIR)) {
    const start = match.index
    const end = start + match[0].length
    const counter = COUNTER_WORDS.find(c => match[0].endsWith(c))!
    const number = match[0].slice(0, -counter.length)
    if (isNotACount(text, start, end, number, counter))
      continue
    const reading = counterReading(number, counter)
    if (!reading || cutsAReadWord(at, start, end))
      continue
    const now = readingOf(at, start, end)
    if (now !== reading && !(match[0] === '何時' && now === 'いつ'))
      edits.push({ start, end, reading })
  }
  return edits.length === 0 ? [...segments] : rebuild(text, at, edits)
}

function spans(segments: readonly FuriganaSegment[]): Span[] {
  let at = 0
  return segments.map((segment) => {
    const start = at
    at += segment.t.length
    return { start, end: at, segment }
  })
}

function cutsAReadWord(at: readonly Span[], start: number, end: number): boolean {
  return at.some(s => s.segment.r && s.end > start && s.start < end && (s.start < start || s.end > end))
}

/** What the segments show for the stretch now: readings where there are some, the text where not. */
function readingOf(at: readonly Span[], start: number, end: number): string {
  return at
    .filter(s => s.end > start && s.start < end)
    .map(s => s.segment.r ?? s.segment.t.slice(Math.max(0, start - s.start), s.segment.t.length - Math.max(0, s.end - end)))
    .join('')
}

function rebuild(text: string, parts: readonly Span[], edits: ReadonlyArray<{ start: number, end: number, reading: string }>): FuriganaSegment[] {
  const out: FuriganaSegment[] = []
  let next = 0
  for (const s of parts) {
    let at = s.start
    for (const edit of edits) {
      if (edit.end <= at || edit.start >= s.end)
        continue
      if (edit.start > at)
        out.push({ t: s.segment.t.slice(at - s.start, edit.start - s.start) })
      if (edit.start >= next)
        out.push({ t: text.slice(edit.start, edit.end), r: edit.reading })
      next = edit.end
      at = Math.min(edit.end, s.end)
    }
    if (at < s.end)
      out.push(at === s.start ? s.segment : { t: s.segment.t.slice(at - s.start) })
  }
  return out
}
