import type { FuriganaSegment, GlossedToken, LessonQuestion } from '@nihongo/shared/types'

import db, { connection } from '@nihongo/shared/db'
import { alignFurigana, hasKanji, segmentsFrom } from '@nihongo/shared/lib'
import { sql } from 'drizzle-orm'
import { afterAll, describe, expect, it } from 'vitest'

import { cardReadings } from '../lib/card-readings.js'
import { getDialogue, listDialogues } from './dialogues.service.js'
import { glossary, withPromptTokens } from './glossary.service.js'
import { grammarReadings } from './grammar-furigana.service.js'
import { getGrammarPoint, listGrammar } from './grammar.service.js'
import { getLesson, listLessons } from './lesson.service.js'
import { getReading, listReadings } from './readings.service.js'
import { getSpeakSession, listSpeak } from './speak.service.js'
import { choiceReadings } from './typed-choices.service.js'

/**
 * Every kanji the lessons and cards show can be read.
 *
 * A learner on romaji or hiragana was shown 何 and 人 bare, and some kanji had
 * themselves as their reading. This walks what the pages are really served,
 * built from the same migrations and seeds as production, and lists any kanji
 * that has no reading or has a kanji for one.
 */

const NOBODY = '00000000-0000-0000-0000-000000000000'

/** The kanji these segments leave unread. */
function unread(segments: readonly FuriganaSegment[]): string[] {
  return segments.filter(s => s.r ? hasKanji(s.r) : hasKanji(s.t)).map(s => s.t)
}

function unreadTokens(tokens: readonly GlossedToken[]): string[] {
  return tokens.flatMap((t) => {
    if (!hasKanji(t.t))
      return []
    if (!t.r || hasKanji(t.r))
      return [t.t]
    return unread(t.f?.length ? t.f : alignFurigana(t.t, t.r).segments)
  })
}

/**
 * Everything in a response that comes with readings beside it: tokens, and a
 * `title` with its `titleFurigana`. A text with kanji and no such partner is
 * unread too, unless it is one of `plain`: fields read some other way, or not
 * printed at all.
 */
function walk(node: unknown, where: string, plain: ReadonlySet<string>, out: string[]): void {
  if (Array.isArray(node)) {
    node.forEach((n, i) => walk(n, `${where}[${i}]`, plain, out))
    return
  }
  if (!node || typeof node !== 'object')
    return
  const o = node as Record<string, unknown>
  // A line's text is read through its tokens, whatever else it carries.
  const line = Array.isArray(o.tokens) && o.tokens.length > 0 && typeof o.text === 'string'
  if (line)
    out.push(...unreadTokens(o.tokens as GlossedToken[]).map(k => `${where}: ${k} in ${String(o.text)}`))
  for (const [key, value] of Object.entries(o)) {
    if (line && (key === 'text' || key === 'tokens'))
      continue
    if (typeof value === 'string') {
      if (!hasKanji(value) || plain.has(key))
        continue
      const partner = o[key === 'meaningShort' ? 'meaningFurigana' : `${key}Furigana`]
      if (!Array.isArray(partner) || partner.length === 0)
        out.push(`${where}.${key} has no readings: ${value.slice(0, 60)}`)
      else
        out.push(...unread(partner as FuriganaSegment[]).map(k => `${where}.${key}: ${k} in ${value.slice(0, 60)}`))
    } else if (!key.endsWith('Furigana')) {
      walk(value, `${where}.${key}`, plain, out)
    }
  }
}

describe('every kanji shown can be read', () => {
  afterAll(async () => {
    await connection.end()
  })

  it('in the lists of lessons, grammar, speeches and Speak sessions', async () => {
    const out: string[] = []
    walk(await listLessons(NOBODY, 'ja'), 'lessons', new Set(), out)
    // The grammar list searches `pattern`; it does not print it.
    walk(await listGrammar('ja'), 'grammar', new Set(['pattern']), out)
    walk(await listReadings('ja', undefined, NOBODY), 'speeches', new Set(), out)
    walk(await listSpeak(NOBODY, 'ja'), 'speak', new Set(), out)
    expect(out).toEqual([])
  }, 60_000)

  it('on every grammar lesson and its page', async () => {
    const { points } = await listGrammar('ja')
    expect(points.length).toBeGreaterThan(300)
    const out: string[] = []
    // The explanations are read through `prose`, stretch by stretch.
    const inProse = new Set(['meaningLong', 'nuance', 'bridge', 'arc', 'ruleTemplate', 'example', 'right', 'wrong', 'whyWrong'])
    for (const { slug } of points) {
      const detail = await getLesson(NOBODY, 'ja', slug)
      walk(detail?.lesson, `lesson ${slug}`, inProse, out)
      const page = await getGrammarPoint('ja', slug)
      const read = (node: unknown): void => {
        if (Array.isArray(node) && typeof node[0]?.t === 'string')
          out.push(...unread(node as FuriganaSegment[]).map(k => `page ${slug}: ${k}`))
        else if (node && typeof node === 'object')
          Object.values(node).forEach(read)
      }
      read(page?.furigana)
      walk(page?.related, `page ${slug}`, new Set(), out)
    }
    expect(out).toEqual([])
  }, 300_000)

  it('in every line of every speech, Speak session and conversation', async () => {
    const out: string[] = []
    const lines = (node: unknown, where: string) => walk(node, where, new Set(), out)
    const speeches = (await listReadings('ja', undefined, NOBODY)).readings
    expect(speeches.length).toBeGreaterThan(0)
    for (const { code } of speeches)
      lines(await getReading('ja', code), `speech ${code}`)
    for (const { code } of (await listSpeak(NOBODY, 'ja')).sessions)
      lines(await getSpeakSession('ja', code), `speak ${code}`)
    for (const { code } of (await listDialogues('ja', NOBODY)).dialogues)
      lines(await getDialogue('ja', code), `conversation ${code}`)
    expect(out).toEqual([])
  }, 300_000)

  it('on every question: its pattern, options, answer and explanation', async () => {
    const sources = { grammar: await grammarReadings(), answers: await choiceReadings(), g: await glossary('ja') }
    const { rows } = await db.execute<Pick<LessonQuestion, 'id' | 'templateCode' | 'prompt' | 'answer' | 'distractors'>>(sql`
      select p.id, t.code as "templateCode", p.prompt, p.answer, p.distractors
      from content.exercise_prompts p
      join content.exercise_templates t on t.id = p.template_id
      where p.status = 'published' and p.prompt ->> 'kind' not in ('kana', 'kanji', 'handwriting', 'sound-series')
    `)
    expect(rows.length).toBeGreaterThan(10_000)
    const out: string[] = []
    for (const r of rows) {
      const prompt = withPromptTokens(r.prompt, sources.g, r.answer)
      const readings = cardReadings({ ...r, prompt, typedChoices: null }, sources)
      const printed = prompt.kind === 'grammar' ? ['pattern', 'point', 'explanation', 'introWord', 'character', 'gloss'] : ['introWord']
      for (const text of [r.answer.primary, ...r.distractors, ...printed.map(k => prompt[k])]) {
        if (typeof text === 'string' && hasKanji(text))
          out.push(...unread(segmentsFrom(text, readings)).map(k => `${r.templateCode} ${r.id}: ${k} in ${text.slice(0, 60)}`))
      }
    }
    expect(out).toEqual([])
  }, 300_000)
})
