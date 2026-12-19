import type { GrammarExample, GrammarListResponse, GrammarPointView, StudyHint, StudyLesson } from '@nihongo/shared/types'

import { ROUTE_BASE_PATHS } from '@nihongo/shared/constants'
import db from '@nihongo/shared/db'
import {
  curriculumUnitItems,
  curriculumUnits,
  etymologyEntries,
  etymologySources,
  grammarFormations,
  grammarMistakes,
  grammarPointRelationships,
  grammarPoints,
  grammarPointSentences,
  languageLevels,
  languages,
  sentences,
  sentenceTranslations,
  sources,
  studyItems
} from '@nihongo/shared/db/schema'
import { aliasedTable, and, asc, eq, inArray, sql } from 'drizzle-orm'

import { assetUrl } from '../lib/assets.js'
import { lessonProse } from '../lib/lesson-prose.js'
import { cachedContent, languageByCode } from './catalogue.service.js'
import { currentClips } from './clips.service.js'
import { glossary, glossLine } from './glossary.service.js'
import { grammarReadings, needsReading, readingsFor } from './grammar-furigana.service.js'

/**
 * The example sentences for a set of grammar points, ready to render.
 *
 * One loader for both readers — the reference page and the study lesson — so
 * an example cannot look different depending on where you meet it.
 *
 * Tokens come back with `wordId` and a gloss attached, which is what makes a
 * word tappable. The gloss is the first English sense, chosen the same way
 * `import-listening` and the dictionary already choose one; a particle or a
 * punctuation token has no `wordId` and simply is not tappable.
 */
export async function loadExamples(
  languageCode: string,
  pointIds: string[],
  /**
   * `example` teaches the point. `before` and `after` are the minimal pair on
   * the "Last time" card: a sentence from the lesson this one builds on, and
   * the same sentence changed by this one.
   */
  role: 'example' | 'before' | 'after' = 'example'
): Promise<Map<string, GrammarExample[]>> {
  const out = new Map<string, GrammarExample[]>()
  if (pointIds.length === 0)
    return out

  const rows = await db
    .select({
      pointId: grammarPointSentences.grammarPointId,
      sentenceId: sentences.id,
      text: sentences.text,
      reading: sentences.readingKana,
      translation: sentenceTranslations.text
    })
    .from(grammarPointSentences)
    .innerJoin(sentences, eq(sentences.id, grammarPointSentences.sentenceId))
    .leftJoin(sentenceTranslations, and(
      eq(sentenceTranslations.sentenceId, sentences.id),
      eq(sentenceTranslations.lang, 'en')
    ))
    .where(and(
      inArray(grammarPointSentences.grammarPointId, pointIds),
      eq(grammarPointSentences.role, role),
      eq(sentences.published, true)
    ))
    .orderBy(asc(grammarPointSentences.grammarPointId), asc(grammarPointSentences.sortIndex))

  if (rows.length === 0)
    return out

  // The same cutter conversations and cloze cards use, so a word tapped in a
  // lesson teaches exactly what the same word taught anywhere else — and so
  // that は/を/へ romanise as wa/o/e here too, which is the one thing a
  // hand-rolled tokeniser gets wrong every time.
  const g = await glossary(languageCode)
  // Only a recording that says what the sentence says now (see clips.service).
  const clips = await currentClips([...new Set(rows.map(r => r.sentenceId))], [])

  for (const row of rows) {
    const clip = clips.sentences.get(row.sentenceId)
    const list = out.get(row.pointId) ?? []
    list.push({
      sentenceId: row.sentenceId,
      text: row.text,
      reading: row.reading,
      translation: row.translation,
      audio: clip ? assetUrl(clip) : null,
      // The author's word breaks keep a kana word whole, exactly as the stored
      // tokens were cut (`lib/authored-tokens.ts`), so the word you tap here is
      // the chip you order in the quiz.
      tokens: glossLine(row.text, g, row.reading ?? undefined, { regroupKana: true })
    })
    out.set(row.pointId, list)
  }

  return out
}

/**
 * Grammar points shaped for the study loop — the lesson shown before the first
 * question, and the hint available on every one after it.
 *
 * `withExamples` is false for hints: a hint is the pattern and how it attaches,
 * and loading four sentences per card to render two lines would be waste.
 */
export async function loadLessons(
  languageCode: string,
  pointIds: string[],
  withExamples: boolean
): Promise<Map<string, StudyLesson>> {
  const language = pointIds.length === 0 ? null : await languageByCode(languageCode)
  if (!language)
    return new Map()
  // Content, the same for every learner, so each point is shaped once and kept.
  // The cache fills as points are asked for: a point it does not hold yet (one
  // just approved, say) is shaped on the spot, never missed, and nothing is
  // ever rebuilt wholesale. When the catalogue goes stale the map starts afresh.
  const held = await cachedContent(`study-lessons:${language.id}:${withExamples}`, async () => new Map<string, StudyLesson>())
  const missing = pointIds.filter(id => !held.has(id))
  if (missing.length > 0) {
    for (const [id, lesson] of await shapeLessons(languageCode, missing, withExamples))
      held.set(id, lesson)
  }
  return new Map(pointIds.flatMap((id) => {
    const lesson = held.get(id)
    return lesson ? [[id, lesson] as const] : []
  }))
}

async function shapeLessons(
  languageCode: string,
  pointIds: string[],
  withExamples: boolean
): Promise<Map<string, StudyLesson>> {
  const out = new Map<string, StudyLesson>()
  if (pointIds.length === 0)
    return out

  const points = await db
    .select({
      id: grammarPoints.id,
      slug: grammarPoints.slug,
      title: grammarPoints.title,
      pattern: grammarPoints.pattern,
      meaningShort: grammarPoints.meaningShort,
      meaningLong: grammarPoints.meaningLong,
      nuance: grammarPoints.nuance
    })
    .from(grammarPoints)
    .where(inArray(grammarPoints.id, pointIds))

  if (points.length === 0)
    return out

  const formations = await db
    .select({
      grammarPointId: grammarFormations.grammarPointId,
      ruleTemplate: grammarFormations.ruleTemplate,
      example: grammarFormations.example
    })
    .from(grammarFormations)
    .where(inArray(grammarFormations.grammarPointId, points.map(p => p.id)))
    .orderBy(asc(grammarFormations.sortIndex))

  // One mistake, not all of them. A lesson card is read once before a question;
  // the full list belongs on the reference page.
  const mistakes = await db
    .select({
      grammarPointId: grammarMistakes.grammarPointId,
      wrong: grammarMistakes.wrong,
      right: grammarMistakes.right,
      whyWrong: grammarMistakes.whyWrong
    })
    .from(grammarMistakes)
    .where(inArray(grammarMistakes.grammarPointId, points.map(p => p.id)))
    .orderBy(asc(grammarMistakes.sortIndex))

  const ids = points.map(p => p.id)
  const examples = withExamples ? await loadExamples(languageCode, ids) : new Map()
  const readings = await grammarReadings()
  const { buildsOn, chapters } = await lessonLinks(languageCode, ids)

  const g = withExamples ? await glossary(languageCode) : null

  for (const p of points) {
    const attaches = formations.filter(f => f.grammarPointId === p.id).map(({ grammarPointId: _d, ...r }) => r)
    const mistake = mistakes.find(m => m.grammarPointId === p.id)
    const bridge = buildsOn.get(p.id)
    const chapter = chapters.get(p.id)
    out.set(p.id, {
      slug: p.slug,
      title: p.title,
      titleFurigana: readingsFor(readings, p.title),
      pattern: p.pattern,
      patternFurigana: readingsFor(readings, p.pattern),
      // Every text the lesson's cards print, and only where the cards are shown.
      prose: g
        ? lessonProse([
            p.meaningLong,
            p.nuance,
            bridge?.bridge,
            chapter?.arc,
            ...attaches.flatMap(f => [f.ruleTemplate, f.example]),
            mistake?.right,
            mistake?.wrong,
            mistake?.whyWrong
          ], g, readings)
        : {},
      meaningShort: p.meaningShort,
      meaningFurigana: readingsFor(readings, p.meaningShort),
      meaningLong: p.meaningLong,
      nuance: p.nuance,
      formations: attaches,
      mistake: mistake ? (({ grammarPointId: _d, ...r }) => r)(mistake) : null,
      examples: examples.get(p.id) ?? [],
      href: `${ROUTE_BASE_PATHS.GRAMMAR}/${encodeURIComponent(p.slug)}`,
      buildsOn: bridge ? { ...bridge, titleFurigana: readingsFor(readings, bridge.title) } : null,
      chapter: chapter ?? null
    })
  }

  return out
}

/** The point a relation leads to, joined alongside the point it leads from. */
const callbackPoint = aliasedTable(grammarPoints, 'callback_point')

/** A curriculum chapter's unit code (`n5-ch01`), as opposed to a scenario deck's. */
const CHAPTER_CODE = '^n[1-5]-ch[0-9]{2}$'

/**
 * What links a lesson into the curriculum: the earlier lesson it builds on,
 * with the bridge and the before/after pair, and the chapter it sits in.
 */
async function lessonLinks(languageCode: string, pointIds: string[]): Promise<{
  buildsOn: Map<string, Omit<NonNullable<StudyLesson['buildsOn']>, 'titleFurigana'>>
  chapters: Map<string, NonNullable<StudyLesson['chapter']>>
}> {
  const [links, before, after, units] = await Promise.all([
    db.select({
      fromId: grammarPointRelationships.fromId,
      slug: callbackPoint.slug,
      title: callbackPoint.title,
      bridge: grammarPointRelationships.note
    })
      .from(grammarPointRelationships)
      .innerJoin(callbackPoint, eq(callbackPoint.id, grammarPointRelationships.toId))
      .where(and(
        inArray(grammarPointRelationships.fromId, pointIds),
        eq(grammarPointRelationships.kind, 'builds-on'),
        eq(callbackPoint.published, true)
      )),
    loadExamples(languageCode, pointIds, 'before'),
    loadExamples(languageCode, pointIds, 'after'),
    db.select({
      pointId: studyItems.grammarPointId,
      code: curriculumUnits.code,
      title: curriculumUnits.title,
      arc: curriculumUnits.description,
      opens: sql<boolean>`${curriculumUnitItems.sortIndex} = (
        select min(x.sort_index) from curriculum_unit_items x where x.unit_id = ${curriculumUnitItems.unitId}
      )`
    })
      .from(studyItems)
      .innerJoin(curriculumUnitItems, eq(curriculumUnitItems.studyItemId, studyItems.id))
      .innerJoin(curriculumUnits, eq(curriculumUnits.id, curriculumUnitItems.unitId))
      .where(and(
        inArray(studyItems.grammarPointId, pointIds),
        eq(curriculumUnits.published, true),
        sql`${curriculumUnits.code} ~ ${CHAPTER_CODE}`
      ))
  ])

  const buildsOn = new Map<string, Omit<NonNullable<StudyLesson['buildsOn']>, 'titleFurigana'>>()
  for (const l of links) {
    buildsOn.set(l.fromId, {
      slug: l.slug,
      title: l.title,
      bridge: l.bridge ?? '',
      before: before.get(l.fromId)?.[0] ?? null,
      after: after.get(l.fromId)?.[0] ?? null
    })
  }
  const chapters = new Map<string, NonNullable<StudyLesson['chapter']>>()
  for (const u of units) {
    if (u.pointId)
      chapters.set(u.pointId, { code: u.code, title: u.title, arc: u.arc, opens: u.opens })
  }
  return { buildsOn, chapters }
}

/** The Show Hints payload: the pattern and how it attaches, never the answer. */
export async function hintFromLesson(lesson: StudyLesson): Promise<StudyHint> {
  const readings = await grammarReadings()
  const texts = [lesson.pattern, ...lesson.formations.flatMap(f => [f.ruleTemplate, f.example])]
  return {
    pattern: lesson.pattern,
    formations: lesson.formations,
    readings: Object.fromEntries(texts.flatMap(t => t && needsReading(t) ? [[t, readingsFor(readings, t)]] : [])),
    href: lesson.href
  }
}

/**
 * Grammar reference.
 *
 * Only PUBLISHED etymology is returned. An entry sitting at 'in-review' is
 * invisible to readers — that is the whole point of the review gate, and it is
 * enforced here as well as by the CHECK constraints on the table.
 */

export async function listGrammar(languageCode: string): Promise<GrammarListResponse> {
  const rows = await db
    .select({
      slug: grammarPoints.slug,
      title: grammarPoints.title,
      pattern: grammarPoints.pattern,
      meaningShort: grammarPoints.meaningShort,
      category: grammarPoints.category,
      level: languageLevels.code,
      etymologyId: etymologyEntries.id
    })
    .from(grammarPoints)
    .innerJoin(languages, eq(languages.id, grammarPoints.languageId))
    .leftJoin(languageLevels, eq(languageLevels.id, grammarPoints.levelId))
    .leftJoin(etymologyEntries, and(
      eq(etymologyEntries.grammarPointId, grammarPoints.id),
      eq(etymologyEntries.status, 'published')
    ))
    .where(and(eq(languages.code, languageCode), eq(grammarPoints.published, true)))
    .orderBy(asc(grammarPoints.sortIndex))

  const readings = await grammarReadings()

  return {
    points: rows.map(r => ({
      slug: r.slug,
      title: r.title,
      titleFurigana: readingsFor(readings, r.title),
      pattern: r.pattern,
      meaningShort: r.meaningShort,
      meaningFurigana: readingsFor(readings, r.meaningShort),
      category: r.category,
      level: r.level,
      hasEtymology: r.etymologyId !== null
    }))
  }
}

export async function getGrammarPoint(languageCode: string, slug: string): Promise<GrammarPointView | null> {
  const [point] = await db
    .select({
      id: grammarPoints.id,
      slug: grammarPoints.slug,
      title: grammarPoints.title,
      pattern: grammarPoints.pattern,
      category: grammarPoints.category,
      register: grammarPoints.register,
      level: languageLevels.code,
      meaningShort: grammarPoints.meaningShort,
      meaningLong: grammarPoints.meaningLong,
      nuance: grammarPoints.nuance,
      status: grammarPoints.status
    })
    .from(grammarPoints)
    .innerJoin(languages, eq(languages.id, grammarPoints.languageId))
    .leftJoin(languageLevels, eq(languageLevels.id, grammarPoints.levelId))
    .where(and(
      eq(languages.code, languageCode),
      eq(grammarPoints.slug, slug),
      eq(grammarPoints.published, true)
    ))
    .limit(1)

  if (!point)
    return null

  const formations = await db
    .select({
      attachesTo: grammarFormations.attachesTo,
      ruleTemplate: grammarFormations.ruleTemplate,
      example: grammarFormations.example,
      notes: grammarFormations.notes
    })
    .from(grammarFormations)
    .where(eq(grammarFormations.grammarPointId, point.id))
    .orderBy(asc(grammarFormations.sortIndex))

  const mistakes = await db
    .select({
      wrong: grammarMistakes.wrong,
      right: grammarMistakes.right,
      whyWrong: grammarMistakes.whyWrong,
      explanation: grammarMistakes.explanation
    })
    .from(grammarMistakes)
    .where(eq(grammarMistakes.grammarPointId, point.id))
    .orderBy(asc(grammarMistakes.sortIndex))

  const entries = await db
    .select({
      id: etymologyEntries.id,
      aspect: etymologyEntries.aspect,
      claim: etymologyEntries.claim,
      body: etymologyEntries.body,
      period: etymologyEntries.period,
      confidence: etymologyEntries.confidence,
      isDisputed: etymologyEntries.isDisputed
    })
    .from(etymologyEntries)
    .where(and(
      eq(etymologyEntries.grammarPointId, point.id),
      eq(etymologyEntries.status, 'published')
    ))
    .orderBy(asc(etymologyEntries.isPrimary))

  const citations = entries.length === 0
    ? []
    : await db
        .select({
          etymologyId: etymologySources.etymologyId,
          source: sources.title,
          abbreviation: sources.abbreviation,
          url: sources.url,
          locator: etymologySources.locator,
          quote: etymologySources.quote,
          reliabilityTier: sources.reliabilityTier
        })
        .from(etymologySources)
        .innerJoin(sources, eq(sources.id, etymologySources.sourceId))
        .where(inArray(etymologySources.etymologyId, entries.map(e => e.id)))
        .orderBy(asc(sources.reliabilityTier), asc(etymologySources.sortIndex))

  // Contrasts, resolved to the other point's slug so the page can link across.
  const related = await db
    .select({
      slug: grammarPoints.slug,
      title: grammarPoints.title,
      kind: grammarPointRelationships.kind,
      note: grammarPointRelationships.note
    })
    .from(grammarPointRelationships)
    .innerJoin(grammarPoints, eq(grammarPoints.id, grammarPointRelationships.toId))
    .where(eq(grammarPointRelationships.fromId, point.id))

  const resolved = entries.map(e => ({
    ...e,
    citations: citations
      .filter(c => c.etymologyId === e.id)
      .map(({ etymologyId: _drop, ...rest }) => rest)
  }))

  // Ruby for the prose. Every explanation on this page is written in mixed
  // English and Japanese, and the Japanese half carried no readings at all,
  // which made the pages that explain the language the least readable thing in
  // the app. The readings are precomputed (seed:grammar-furigana), never made
  // here.
  const readings = await grammarReadings()
  const ruby = (text: string | null) => readingsFor(readings, text)

  const examples = (await loadExamples(languageCode, [point.id])).get(point.id) ?? []

  return {
    ...point,
    inReview: point.status !== 'published',
    formations,
    mistakes,
    related: related.map(r => ({ ...r, titleFurigana: ruby(r.title), noteFurigana: ruby(r.note) })),
    examples,
    etymology: resolved,
    furigana: {
      meaningShort: ruby(point.meaningShort),
      title: ruby(point.title),
      pattern: ruby(point.pattern),
      meaningLong: ruby(point.meaningLong),
      nuance: ruby(point.nuance),
      formations: formations.map(f => ({
        ruleTemplate: ruby(f.ruleTemplate),
        example: ruby(f.example),
        notes: ruby(f.notes)
      })),
      mistakes: mistakes.map(m => ({
        wrong: ruby(m.wrong),
        right: ruby(m.right),
        whyWrong: ruby(m.whyWrong),
        explanation: ruby(m.explanation)
      })),
      etymology: resolved.map(e => ({
        claim: ruby(e.claim),
        body: ruby(e.body)
      }))
    }
  }
}
