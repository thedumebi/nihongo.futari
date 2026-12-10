import type { ChoicePools, LessonQuestion, TypedChoices } from '@nihongo/shared/types'

import { conjugateAll, normaliseJapanese, normaliseRomaji, toHiragana, VERB_CLASSES } from '@nihongo/shared/lib'

/**
 * A typed question's options, for a learner who would rather pick than type.
 *
 * Built where the question is served, because good wrong answers need the
 * rest of the content: a reading question offers other readings of the same
 * shape, a conjugation offers the same verb in other forms, a cloze offers
 * other pieces that fill blanks like it. A wrong option that looks nothing
 * like the right one teaches nothing, so every option is chosen to sit beside
 * the answer: same script, nearly the same length.
 *
 * A sentence dictation is not offered four sentences, which would be guessed
 * from the first word. It is cut into its own words to put in order.
 *
 * Seeded by the question's id, so the same question shows the same options in
 * the same order every time it is served.
 */

type Typed = Pick<LessonQuestion, 'id' | 'templateCode' | 'inputMode' | 'graderCode' | 'prompt' | 'answer'>

/** Three wrong and the right one. */
const WRONG = 3

/** How much longer or shorter than the answer a wrong option may be, in characters. */
const MAX_LENGTH_DISTANCE = 2

/** Punctuation is not a word to place: the grader does not hear it. */
const PUNCTUATION = /^[\s\p{P}\p{S}]+$/u

/** What a learner sees first in an option: which script it is written in. */
function shape(text: string): string {
  if (/\p{Script=Han}/u.test(text))
    return 'kanji'
  if (/^[\p{Script=Katakana}ー]+$/u.test(text))
    return 'katakana'
  if (/^[\p{Script=Hiragana}ー]+$/u.test(text))
    return 'hiragana'
  if (/^[a-z' -]+$/i.test(text))
    return 'latin'
  return 'mixed'
}

/** A small seeded generator (mulberry32), so options are stable per question. */
function seeded(id: string): () => number {
  let h = 2166136261
  for (const c of id)
    h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  let a = h >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled<T>(items: T[], rand: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Whether `text` would be marked right: an option that is secretly right is not a wrong option. */
function acceptedBy(q: Typed): (text: string) => boolean {
  const romaji = q.graderCode === 'fuzzy-romaji'
  const norm = (s: string) => romaji ? normaliseRomaji(s) : toHiragana(normaliseJapanese(s))
  const right = new Set([q.answer.primary, ...q.answer.accepted].map(norm))
  return text => right.has(norm(text))
}

/** The same verb in other forms: the best wrong answers a conjugation can have. */
function otherForms(q: Typed): string[] {
  const { word, reading, verbClass } = q.prompt
  if (typeof word !== 'string' || typeof reading !== 'string')
    return []
  const known = VERB_CLASSES.find(v => v === verbClass)
  if (!known)
    return []
  return conjugateAll({ surface: word, reading, verbClass: known }).map(c => c.surface)
}

/** An answer without its 。 and 、, which say nothing about what it looks like. */
const bare = (text: string) => text.replace(/[\s\p{P}]/gu, '')

/** Where an answer sits in a pool's index: its script and its length. */
const keyOf = (shapeOf: string, length: number) => `${shapeOf}:${length}`

/**
 * A pool indexed by script and length, built once per pool. Scanning the whole
 * pool for every question served would cost thousands of regex tests a
 * question, on every lesson and review queue.
 */
const indexes = new WeakMap<string[], Map<string, string[]>>()
function indexOf(pool: string[]): Map<string, string[]> {
  let index = indexes.get(pool)
  if (!index) {
    index = new Map()
    for (const answer of pool) {
      const b = bare(answer)
      const key = keyOf(shape(b), [...b].length)
      const bucket = index.get(key)
      if (bucket)
        bucket.push(answer)
      else
        index.set(key, [answer])
    }
    indexes.set(pool, index)
  }
  return index
}

/**
 * Answers from the pool that look like this one: the same script, and the
 * nearest lengths first, so a particle is offered particles and a four-kana
 * reading other four-kana readings.
 */
function lookalikes(primary: string, pool: string[]): string[][] {
  const b = bare(primary)
  const want = shape(b)
  const length = [...b].length
  const index = indexOf(pool)
  return Array.from({ length: MAX_LENGTH_DISTANCE + 1 }, (_, d) => [
    ...(index.get(keyOf(want, length - d)) ?? []),
    ...(d > 0 ? index.get(keyOf(want, length + d)) ?? [] : [])
  ])
}

/**
 * The answers of the questions served alongside, by template: the lesson's
 * own, or the session's. Wrong options come from here first, so a greeting
 * is offered the other greetings just taught rather than a sentence from a
 * chapter the reader has not reached.
 */
export function answersByTemplate(questions: Pick<Typed, 'templateCode' | 'inputMode' | 'answer'>[]): ChoicePools {
  const out: ChoicePools = new Map()
  for (const q of questions) {
    if (q.inputMode !== 'text')
      continue
    const list = out.get(q.templateCode)
    if (list)
      list.push(q.answer.primary)
    else
      out.set(q.templateCode, [q.answer.primary])
  }
  return out
}

export function typedChoicesFor(q: Typed, pools: ChoicePools, alongside: ChoicePools = new Map()): TypedChoices | null {
  if (q.inputMode !== 'text')
    return null
  const rand = seeded(q.id)

  // A sentence, cut into the words its answer is already graded by. One word
  // (おはようございます。) is no sentence to build: it gets options instead.
  const words = q.templateCode === 'dictation'
    ? (q.answer.tokens ?? []).map(t => t[0] ?? '').filter(t => t && !PUNCTUATION.test(t))
    : []
  if (words.length >= 2) {
    let tiles = shuffled(words, rand)
    // Never served already in order: that is not a question.
    if (tiles.join('') === words.join(''))
      tiles = [...tiles.slice(1), tiles[0]!]
    return { kind: 'tiles', tiles }
  }

  const right = acceptedBy(q)
  const wrong: string[] = []
  // A partial shuffle: only as far as three good ones, never the whole tier.
  const take = (candidates: string[]) => {
    const pool = [...candidates]
    for (let i = 0; i < pool.length && wrong.length < WRONG; i++) {
      const j = i + Math.floor(rand() * (pool.length - i))
      ;[pool[i], pool[j]] = [pool[j]!, pool[i]!]
      const c = pool[i]!
      if (!right(c) && !wrong.includes(c))
        wrong.push(c)
    }
  }
  if (q.templateCode === 'conjugation-drill')
    take(otherForms(q))
  take(alongside.get(q.templateCode) ?? [])
  for (const tier of lookalikes(q.answer.primary, pools.get(q.templateCode) ?? []))
    take(tier)

  if (wrong.length < WRONG)
    return null
  return { kind: 'pick', options: shuffled([q.answer.primary, ...wrong], rand) }
}
