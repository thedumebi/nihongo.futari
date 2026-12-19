import type { FuriganaSegment, GrammarReadings, LessonQuestion, TextReadings } from '@nihongo/shared/types'

import { alignFurigana, conjugateAll, hasKanji, VERB_CLASSES } from '@nihongo/shared/lib'
import { furiganaSegmentSchema, twinSchema } from '@nihongo/shared/types'

import type { glossary } from '../services/glossary.service.js'

import { glossLine } from '../services/glossary.service.js'

/**
 * How the Japanese printed on a card reads, by the text itself.
 *
 * A card's sentence carries its own furigana, but the rest of what it prints
 * did not: the pattern, the options, the answer, the explanation after it.
 * Those showed bare kanji to a reader who had asked for romaji or hiragana.
 *
 * Every reading comes from what the card itself says (the author's reading,
 * the kana it accepts as an answer, the verb engine) or from the checked
 * readings of the grammar pages. The dictionary is asked only about a text
 * none of those covers.
 *
 * Kana, kanji and sound-series cards are left out: their Japanese is what is
 * being asked about, and the page shows a kanji's readings itself.
 */

type Card = Pick<LessonQuestion, 'templateCode' | 'prompt' | 'answer' | 'distractors' | 'typedChoices'>

interface Sources {
  /** The checked readings of the grammar prose, by text. */
  grammar: GrammarReadings
  /** The kana of every typed answer, by how it is written: a picked option is another card's answer. */
  answers: ReadonlyMap<string, string>
  g: Awaited<ReturnType<typeof glossary>>
}

const segmentsSchema = furiganaSegmentSchema.array()
const twinsSchema = twinSchema.array()

const str = (v: unknown): string => typeof v === 'string' ? v : ''

/** The segments, when every kanji in them has a reading that is one. */
function whole(segments: readonly FuriganaSegment[] | undefined): FuriganaSegment[] | null {
  return segments?.length && segments.every(s => s.r ? !hasKanji(s.r) : !hasKanji(s.t)) ? [...segments] : null
}

/** A word or sentence aligned to its kana; null when there is no kana or it does not fit. */
function aligned(text: string, kana: string | undefined): FuriganaSegment[] | null {
  if (!kana || hasKanji(kana))
    return null
  const { segments } = alignFurigana(text, kana.replace(/\s+/g, ''))
  return whole(segments)
}

/** Only a kanji's reading is ruby: は carries わ for romaji, and printed in kana it would misspell the line. */
function written(segments: readonly FuriganaSegment[]): FuriganaSegment[] {
  return segments.map(s => s.r && !hasKanji(s.t) ? { t: s.t } : s)
}

function segmentsIn(value: unknown): FuriganaSegment[] {
  const parsed = segmentsSchema.safeParse(value)
  return parsed.success ? parsed.data : []
}

/** Lays pieces end to end until they spell the text, or null if they cannot. */
function assemble(text: string, pieces: ReadonlyArray<readonly FuriganaSegment[]>): FuriganaSegment[] | null {
  if (text === '')
    return []
  // Two tiles spelled alike (two の) are one choice, not two to try in turn.
  const tried = new Set<string>()
  for (const [i, piece] of pieces.entries()) {
    const spelled = piece.map(s => s.t).join('')
    if (!spelled || tried.has(spelled) || !text.startsWith(spelled))
      continue
    tried.add(spelled)
    const rest = assemble(text.slice(spelled.length), pieces.filter((_, j) => j !== i))
    if (rest)
      return [...piece, ...rest]
  }
  return null
}

const PUNCTUATION = /^[\p{P}\p{S}\s]/u

export function cardReadings(card: Card, { grammar, answers, g }: Sources): TextReadings {
  const { prompt, answer } = card
  const kind = str(prompt.kind)
  const out: TextReadings = {}
  if (['kana', 'kanji', 'handwriting', 'sound-series'].includes(kind))
    return out

  const add = (text: string, segments: FuriganaSegment[] | null) => {
    if (text && hasKanji(text) && segments && !out[text])
      out[text] = written(segments)
  }

  // Grammar: everything is checked prose.
  for (const key of ['character', 'pattern', 'point', 'explanation', 'gloss', 'introWord'])
    add(str(prompt[key]), whole(grammar.get(str(prompt[key]))))

  // A word with its reading beside it.
  add(str(prompt.introWord), aligned(str(prompt.introWord), str(prompt.introReading)))
  add(str(prompt.word), aligned(str(prompt.word), str(prompt.reading)))

  // The same verb in every form: a conjugation card's answer and its options.
  const verbClass = VERB_CLASSES.find(v => v === prompt.verbClass)
  if (verbClass && str(prompt.word) && str(prompt.reading)) {
    for (const c of conjugateAll({ surface: str(prompt.word), reading: str(prompt.reading), verbClass }))
      add(c.surface, aligned(c.surface, c.reading))
  }

  const twins = twinsSchema.safeParse(prompt.twins)
  for (const twin of twins.success ? twins.data : [])
    add(twin.form, aligned(twin.form, twin.reading))

  // A dictation's words, each stored with the ways it may be written.
  const words = (answer.tokens ?? []).flatMap(([surface, ...ways]) => {
    if (!surface)
      return []
    const segments = hasKanji(surface)
      ? aligned(surface, ways.find(w => !hasKanji(w))) ?? whole(grammar.get(surface)) ?? [{ t: surface }]
      : [{ t: surface }]
    add(surface, whole(segments))
    return [segments]
  })
  add(answer.primary, whole(words.flat()))

  // A sentence put in order: its tiles, laid out as the answer has them.
  if (prompt.tokenFurigana && typeof prompt.tokenFurigana === 'object' && Array.isArray(prompt.tokens)) {
    const tiles = prompt.tokenFurigana as Record<string, unknown>
    const pieces = prompt.tokens.map(t => segmentsIn(tiles[String(t)]))
    const marks = [...answer.primary].filter(ch => PUNCTUATION.test(ch)).map(ch => [{ t: ch }])
    add(answer.primary, whole(assemble(answer.primary, [...pieces, ...marks]) ?? undefined))
  }

  // A Speak line is already cut into words with their readings.
  if (Array.isArray(prompt.tokens) && kind === 'speak') {
    const line = prompt.tokens.flatMap(t => segmentsIn((t as { f?: unknown }).f ?? [{ t: str((t as { t?: unknown }).t) }]))
    add(str(prompt.text), whole(line))
  }

  // The answer by the kana it accepts, then the options by theirs.
  add(answer.primary, aligned(answer.primary, answer.accepted.find(a => !hasKanji(a))))
  const options = [
    answer.primary,
    ...card.distractors.filter((d): d is string => typeof d === 'string'),
    ...(card.typedChoices?.kind === 'pick' ? card.typedChoices.options : card.typedChoices?.tiles ?? [])
  ]
  for (const option of options) {
    if (!hasKanji(option) || out[option])
      continue
    add(option, whole(grammar.get(option)) ?? aligned(option, answers.get(option)))
    // Last, the dictionary, word by word.
    if (!out[option]) {
      add(option, whole(glossLine(option, g).flatMap(t =>
        hasKanji(t.t) ? aligned(t.t, t.w?.form === t.t ? t.w.reading : undefined) ?? [{ t: t.t }] : [{ t: t.t }])))
    }
  }

  // A fill-in's whole sentence, shown when its word is introduced.
  if (kind === 'cloze' && str(prompt.sentence)) {
    const blank = hasKanji(answer.primary) ? out[answer.primary] : [{ t: answer.primary }]
    const line = [...segmentsIn(prompt.beforeFurigana), ...blank ?? [], ...segmentsIn(prompt.afterFurigana)]
    if (line.map(s => s.t).join('') === prompt.sentence)
      add(prompt.sentence, whole(line))
  }
  return out
}
