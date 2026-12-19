import type { FuriganaSegment } from '../furigana/index.js'

/**
 * English prose with Japanese in it: where the Japanese is, and how each
 * stretch of it is found again.
 *
 * The server attaches readings to the Japanese in an explanation and the page
 * draws it, so both have to cut the text in the same places. They used to each
 * hold a copy of the pattern, and to find a stretch by its own spelling, which
 * cannot tell the 時 of 時は (とき) from the 時 of 三時 (じ) in one lesson.
 */

/**
 * Kana, kanji, the repeat mark 々 and the long vowel ー. Latin, digits, arrows
 * and punctuation read the same in every mode, so they are not Japanese here.
 */
const JAPANESE_RUN = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3005]+/g

/** A stretch of a text in one script, and where in the text it starts. */
export interface ScriptRun {
  ja: boolean
  text: string
  at: number
}

/** A text cut into its Japanese and its other stretches, in order. */
export function scriptRuns(text: string): ScriptRun[] {
  const out: ScriptRun[] = []
  let from = 0
  for (const hit of text.matchAll(JAPANESE_RUN)) {
    if (hit.index > from)
      out.push({ ja: false, text: text.slice(from, hit.index), at: from })
    out.push({ ja: true, text: hit[0], at: hit.index })
    from = hit.index + hit[0].length
  }
  if (from < text.length)
    out.push({ ja: false, text: text.slice(from), at: from })
  return out
}

/**
 * The key one Japanese stretch's readings are sent under: the text it stands
 * in and its place there. The text is hashed (FNV-1a) to keep the payload
 * small; a lesson has a few dozen texts, so two never share a key in practice.
 */
export function proseRunKey(text: string, at: number): string {
  let h = 2166136261
  for (let i = 0; i < text.length; i++)
    h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return `${(h >>> 0).toString(36)}:${at}`
}

/** A stretch of a paragraph, with its place in the whole text. */
export interface ProsePart {
  text: string
  bold: boolean
  at: number
}

/**
 * `**bold**` and blank-line paragraphs, and nothing else.
 *
 * The explanations are authored prose, and the ones that teach a system rather
 * than a single pattern need headings: the verb-class lesson is three groups
 * with a name each. Two markers are a few lines here; a markdown library would
 * ship a parser and an HTML sink into a page that only ever needs emphasis.
 */
export function proseParagraphs(text: string): ProsePart[][] {
  const out: ProsePart[][] = []
  let from = 0
  for (const gap of [...text.matchAll(/\n\s*\n/g), null]) {
    const para = text.slice(from, gap?.index ?? text.length)
    let at = from
    out.push(para.split('**').map((part, i) => {
      const piece = { text: part, bold: i % 2 === 1, at }
      at += part.length + 2
      return piece
    }).filter(p => p.text !== ''))
    if (gap)
      from = gap.index + gap[0].length
  }
  return out
}

/**
 * The part of a text's furigana that covers [start, end). A reading that
 * reaches outside the stretch cannot be divided, so that piece comes back
 * without one.
 */
export function sliceSegments(segments: readonly FuriganaSegment[], start: number, end: number): FuriganaSegment[] {
  const out: FuriganaSegment[] = []
  let pos = 0
  for (const s of segments) {
    const a = pos
    pos += s.t.length
    if (pos <= start || a >= end)
      continue
    out.push(a >= start && pos <= end ? s : { t: s.t.slice(Math.max(start, a) - a, Math.min(end, pos) - a) })
  }
  return out
}

/**
 * A text's furigana from the readings known for it, or for the parts of it
 * that are known: "What does 食べる mean?" takes 食べる's. Null-safe: whatever is
 * not covered comes back plain. Longest first, so 食べ物 is not read as 食べ + 物.
 */
export function segmentsFrom(text: string, readings: Readonly<Record<string, FuriganaSegment[]>>): FuriganaSegment[] {
  // An own key: "constructor" is English here, not a property of every object.
  const whole = Object.hasOwn(readings, text) ? readings[text] : undefined
  if (whole)
    return whole
  const known = Object.keys(readings).filter(k => k && text.includes(k)).sort((a, b) => b.length - a.length)
  const out: FuriganaSegment[] = []
  let plain = ''
  for (let at = 0; at < text.length;) {
    const hit = known.find(k => text.startsWith(k, at))
    if (hit) {
      if (plain)
        out.push({ t: plain })
      plain = ''
      out.push(...readings[hit]!)
      at += hit.length
    } else {
      plain += text[at]
      at += 1
    }
  }
  if (plain)
    out.push({ t: plain })
  return out
}
