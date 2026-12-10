import type {
  CompleteLessonInput,
  CompleteLessonResult,
  DeferredRecompute,
  GlossedToken,
  LearnerState,
  LessonDetail,
  LessonListResponse,
  LessonStatus,
  LessonSummary
} from '@nihongo/shared/types'

import db from '@nihongo/shared/db'
import {
  curriculumUnitItems,
  curriculumUnits,
  exercisePrompts,
  exerciseTemplates,
  grammarMistakes,
  grammarPoints,
  languageLevels,
  languages,
  learningActivities,
  lessonMisses,
  lessonViews,
  srsCards,
  studyItemFacets,
  studyItems,
  users,
  userSettings
} from '@nihongo/shared/db/schema'
import { DEFAULT_DAY_BOUNDARY_HOUR } from '@nihongo/shared/lib'
import { and, asc, eq, inArray, isNull, sql } from 'drizzle-orm'
import { DateTime } from 'luxon'

import { withAssetUrls } from '../lib/assets.js'
import { readingFor } from '../lib/token-reading.js'
import { answersByTemplate, typedChoicesFor } from '../lib/typed-choices.js'
import { recordActivity } from './activities.service.js'
import { cachedContent, languageByCode } from './catalogue.service.js'
import { withCurrentAudio } from './clips.service.js'
import { glossary, glossLine, withPromptTokens } from './glossary.service.js'
import { loadExamples, loadLessons } from './grammar.service.js'
import { getKanaLesson, KANA_SLUG_PREFIX, kanaLessonItems, kanaLessonSummaries } from './kana-lesson.service.js'
import { learnerState } from './learner-state.service.js'
import { saveStudyItem } from './srs.service.js'
import { choicePools } from './typed-choices.service.js'

/**
 * Japanese embedded in English prose, with readings attached.
 *
 * An explanation is mostly English with Japanese dropped into it — "食べる →
 * 食べます, 食べて, 食べた". The page rendered that as plain text, so a reader on
 * romaji or furigana settings got bare kanji regardless: the setting only ever
 * reached the tokenised parts of the page, and the explanation was not one of
 * them. At N5 that is most of the lesson unreadable.
 *
 * These runs have no line reading to be cut from — they are fragments, not
 * sentences — so every reading comes from the dictionary via `readingFor`, the
 * same routine that gives the word-order chips their ruby.
 *
 * Keyed by the run itself, so the page can find the tokens for any Japanese it
 * meets without the server having to understand the bold markup around it.
 */
const JAPANESE_RUN = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3005]+/g

async function proseFurigana(
  languageCode: string,
  texts: Array<string | null | undefined>
): Promise<Record<string, { text: string, reading: string, tokens: GlossedToken[] }>> {
  const g = await glossary(languageCode)
  const out: Record<string, { text: string, reading: string, tokens: GlossedToken[] }> = {}

  for (const text of texts) {
    for (const run of text?.match(JAPANESE_RUN) ?? []) {
      if (out[run])
        continue
      const tokens = glossLine(run, g).map((token) => {
        const { reading } = readingFor(token)
        return reading ? { ...token, r: reading } : token
      })
      out[run] = { text: run, reading: tokens.map(t => t.r ?? t.t).join(''), tokens }
    }
  }
  return out
}

/**
 * Lessons.
 *
 * The app's main surface, and the thing the owner asked for twice: "Bunpo has
 * this thing where in course you learn things and after learning you get a quiz
 * from what you learnt. There is nothing like that here!"
 *
 * A lesson is one topic — a `grammar_points` row — presented as a swipe deck
 * and then a quiz on the same material. It is NOT a new content type, and
 * nothing here writes prose: everything shown is already authored, and was
 * previously reachable only from a reference page nothing linked to.
 */

/**
 * How far a reader has got with a topic, strongest first.
 *
 * `known` beats `learned` because the SRS is the better witness: having sat the
 * quiz says you met it, having the card at review state says you kept it.
 */
function statusOf(row: { seen: boolean, completedAt: Date | null, cardState: number | null }): LessonStatus {
  if (row.cardState !== null && row.cardState >= 2)
    return 'known'
  if (row.completedAt !== null)
    return 'learned'
  return row.seen ? 'seen' : 'not-started'
}

/** `grammar_points.category` in the words a reader would use for a heading. */
const CATEGORY_TITLES: Record<string, string> = {
  particle: 'Particles',
  expression: 'Expressions',
  conjunction: 'Joining clauses',
  auxiliary: 'Verb and adjective endings',
  construction: 'Sentence patterns',
  adverb: 'Adverbs'
}

/**
 * Every published topic with what the list shows of it, in list order: the
 * same for every reader, so cached with the catalogue (`cachedContent`). A
 * topic in two units is a row in each.
 */
async function lessonRows(languageId: string) {
  return await db
    .select({
      level: languageLevels.code,
      levelSort: languageLevels.sortIndex,
      slug: grammarPoints.slug,
      title: grammarPoints.title,
      meaningShort: grammarPoints.meaningShort,
      sortIndex: grammarPoints.sortIndex,
      studyItemId: studyItems.id,
      category: grammarPoints.category,
      unitCode: curriculumUnits.code,
      unitTitle: curriculumUnits.title,
      unitDescription: curriculumUnits.description,
      unitImage: curriculumUnits.imageUrl,
      unitSort: curriculumUnits.sortIndex,
      exampleCount: sql<number>`(
        select count(*) from grammar_point_sentences gps
        join sentences s on s.id = gps.sentence_id
        where gps.grammar_point_id = ${grammarPoints.id} and gps.role = 'example' and s.published
      )`.mapWith(Number),
      questionCount: sql<number>`(
        select count(*) from exercise_prompts p
        join study_item_facets f on f.id = p.facet_id
        where f.study_item_id = ${studyItems.id} and p.status = 'published'
      )`.mapWith(Number)
    })
    .from(grammarPoints)
    .innerJoin(studyItems, eq(studyItems.grammarPointId, grammarPoints.id))
    .innerJoin(languageLevels, eq(languageLevels.id, grammarPoints.levelId))
    .leftJoin(curriculumUnitItems, eq(curriculumUnitItems.studyItemId, studyItems.id))
    .leftJoin(curriculumUnits, eq(curriculumUnits.id, curriculumUnitItems.unitId))
    .where(and(
      eq(grammarPoints.languageId, languageId),
      eq(grammarPoints.published, true),
      eq(studyItems.published, true),
      eq(studyItems.active, true)
    ))
    .orderBy(asc(languageLevels.sortIndex), asc(curriculumUnits.sortIndex), asc(grammarPoints.sortIndex))
}

export async function listLessons(userId: string, languageCode: string, state?: LearnerState): Promise<LessonListResponse> {
  const language = await languageByCode(languageCode)
  if (!language)
    return { levels: [], next: null, checkpoints: [] }

  const [topics, learner] = await Promise.all([
    cachedContent(`lessons:${language.id}`, () => lessonRows(language.id)),
    state ?? learnerState(userId, language.id)
  ])
  const { itemStates, lessonsViewed } = learner
  const rows = topics.map((t) => {
    const view = lessonsViewed.get(t.studyItemId)
    return {
      ...t,
      seen: view !== undefined,
      completedAt: view?.completedAt ?? null,
      quizScore: view?.quizScore ?? null,
      cardState: itemStates.get(t.studyItemId) ?? null
    }
  })

  // Group by level, then by unit within it. A topic belonging to no unit lands
  // in an unnamed group rather than being hidden.
  const levels = new Map<string, {
    level: string
    sort: number
    groups: Map<string, { code: string | null, title: string | null, description: string | null, imageUrl: string | null, lessons: LessonSummary[] }>
  }>()

  let next: LessonListResponse['next'] = null
  let unfinished: LessonListResponse['next'] = null

  for (const r of rows) {
    const status = statusOf(r)
    const level = levels.get(r.level) ?? { level: r.level, sort: r.levelSort ?? 0, groups: new Map() }
    // A unit names the group where one maps. None of the 355 grammar topics is
    // mapped to one, so every lesson below the writing system arrived under a
    // blank heading and the page read as one undifferentiated scroll. The
    // topic's own `category` names it instead — particle, expression,
    // conjunction, auxiliary, construction, adverb — which is a real division
    // of the material and one the data already carried.
    const key = r.unitCode ?? r.category ?? ''
    const group = level.groups.get(key)
      ?? {
        code: r.unitCode ?? r.category,
        title: r.unitTitle ?? CATEGORY_TITLES[r.category ?? ''] ?? null,
        description: r.unitCode ? r.unitDescription : null,
        imageUrl: r.unitImage,
        lessons: []
      }

    group.lessons.push({
      slug: r.slug,
      title: r.title,
      meaningShort: r.meaningShort,
      exampleCount: r.exampleCount,
      questionCount: r.questionCount,
      status,
      score: r.quizScore
    })
    level.groups.set(key, group)
    levels.set(r.level, level)

    // A lesson opened and left unfinished comes before one never opened —
    // "Continue" should continue. It used to skip anything already seen.
    if (status === 'seen' && unfinished === null)
      unfinished = { level: r.level, slug: r.slug, title: r.title }
    if (next === null && status === 'not-started')
      next = { level: r.level, slug: r.slug, title: r.title }
  }

  next = unfinished ?? next

  // The writing system comes first, before any grammar.
  //
  // Furigana IS kana, so every other lesson in the app assumes this one. A
  // reader who has not met あ cannot use the ruby that makes the kanji legible,
  // and Lessons used to open at です.
  const [kanaLessons, passed] = await Promise.all([
    kanaLessonSummaries(userId, language.id),
    // Checkpoints passed on the course path: any day counts, once is enough.
    db.selectDistinct({ refId: learningActivities.refId })
      .from(learningActivities)
      .where(and(
        eq(learningActivities.userId, userId),
        eq(learningActivities.languageId, language.id),
        eq(learningActivities.kind, 'checkpoint')
      ))
  ])
  const first = [...levels.values()].sort((a, b) => a.sort - b.sort)[0]
  if (first && kanaLessons.length > 0) {
    first.groups = new Map([
      ['writing-system', { code: 'writing-system', title: 'The writing system', description: null, imageUrl: null, lessons: kanaLessons }],
      ...first.groups
    ])
    // An unfinished kana lesson first, then the next new one.
    const kanaNext = kanaLessons.find(l => l.status === 'seen') ?? kanaLessons.find(l => l.status === 'not-started')
    if (kanaNext)
      next = { level: first.level, slug: kanaNext.slug, title: kanaNext.title }
  }

  return {
    levels: [...levels.values()]
      .sort((a, b) => a.sort - b.sort)
      .map(l => ({
        level: l.level,
        total: [...l.groups.values()].reduce((n, g) => n + g.lessons.length, 0),
        completed: [...l.groups.values()]
          .reduce((n, g) => n + g.lessons.filter(x => x.status === 'learned' || x.status === 'known').length, 0),
        groups: [...l.groups.values()]
      })),
    next,
    checkpoints: passed.map(p => p.refId)
  }
}

export async function getLesson(userId: string, languageCode: string, slug: string): Promise<LessonDetail | null> {
  // The writing system is taught by a different kind of lesson entirely — five
  // characters and their sounds, not one pattern explained — so it takes its
  // own path rather than being forced through the grammar shape.
  if (slug.startsWith(KANA_SLUG_PREFIX)) {
    const language = await languageByCode(languageCode)
    return language ? getKanaLesson(userId, language.id, slug) : null
  }

  const [point] = await db
    .select({
      id: grammarPoints.id,
      studyItemId: studyItems.id,
      seen: sql<boolean>`${lessonViews.userId} is not null`,
      completedAt: lessonViews.completedAt,
      cardState: sql<number | null>`max(${srsCards.state})`
    })
    .from(grammarPoints)
    .innerJoin(languages, eq(languages.id, grammarPoints.languageId))
    .innerJoin(studyItems, eq(studyItems.grammarPointId, grammarPoints.id))
    .leftJoin(lessonViews, and(eq(lessonViews.studyItemId, studyItems.id), eq(lessonViews.userId, userId)))
    .leftJoin(studyItemFacets, eq(studyItemFacets.studyItemId, studyItems.id))
    .leftJoin(srsCards, and(eq(srsCards.facetId, studyItemFacets.id), eq(srsCards.userId, userId)))
    .where(and(eq(languages.code, languageCode), eq(grammarPoints.slug, slug), eq(grammarPoints.published, true)))
    .groupBy(grammarPoints.id, studyItems.id, lessonViews.userId, lessonViews.completedAt)
    .limit(1)

  if (!point)
    return null

  const [lessons, examples, mistakes, questions] = await Promise.all([
    loadLessons(languageCode, [point.id], true),
    loadExamples(languageCode, [point.id]),
    db.select({
      wrong: grammarMistakes.wrong,
      right: grammarMistakes.right,
      whyWrong: grammarMistakes.whyWrong,
      explanation: grammarMistakes.explanation
    })
      .from(grammarMistakes)
      .where(eq(grammarMistakes.grammarPointId, point.id))
      .orderBy(asc(grammarMistakes.sortIndex)),
    // EVERY published prompt on the topic, not the one-per-facet the review
    // queue picks: a lesson quiz asks the whole set in one sitting.
    db.select({
      id: exercisePrompts.id,
      templateCode: exerciseTemplates.code,
      inputMode: exerciseTemplates.inputMode,
      graderCode: exerciseTemplates.graderCode,
      prompt: exercisePrompts.prompt,
      answer: exercisePrompts.answer,
      distractors: exercisePrompts.distractors,
      assets: exercisePrompts.assets,
      firstExposureOnly: exerciseTemplates.firstExposureOnly
    })
      .from(exercisePrompts)
      .innerJoin(studyItemFacets, eq(studyItemFacets.id, exercisePrompts.facetId))
      .innerJoin(exerciseTemplates, eq(exerciseTemplates.id, exercisePrompts.templateId))
      .where(and(
        eq(studyItemFacets.studyItemId, point.studyItemId),
        eq(exercisePrompts.status, 'published')
      ))
  ])

  const lesson = lessons.get(point.id)
  if (!lesson)
    return null
  const g = await glossary(languageCode)

  // Easiest first: the meaning question introduces, the rest build on it.
  // Clips only while they say what the sentence says now (see clips.service).
  const pools = await choicePools()
  const alongside = answersByTemplate(questions)
  const ordered = [...await withCurrentAudio(questions)].sort((a, b) => Number(b.firstExposureOnly) - Number(a.firstExposureOnly))

  return {
    lesson,
    mistakes,
    prose: await proseFurigana(languageCode, [
      lesson.meaningLong,
      lesson.nuance,
      // The "Last time" card and a chapter's opening card.
      lesson.buildsOn?.bridge,
      lesson.chapter?.arc,
      // "How it attaches" is the slide that actually teaches the conjugation —
      // 食べる → 食べ + ます / て / た / ない — so it is the LAST place that
      // should be printing kanji a beginner cannot read.
      ...lesson.formations.flatMap(f => [f.ruleTemplate, f.example]),
      // Both the full list and the single one the teach deck shows: they are
      // loaded separately and need not be the same row.
      ...mistakes.flatMap(m => [m.right, m.wrong, m.whyWrong]),
      lesson.mistake?.right,
      lesson.mistake?.wrong,
      lesson.mistake?.whyWrong
    ]),
    examples: examples.get(point.id) ?? [],
    // Through `withAssetUrls`, like the study queue does.
    //
    // The paths stored on a prompt are bucket-relative — /audio/sentences/… —
    // and the bucket is the only place they exist. Returning them raw made the
    // lesson's own audio a 404: the dictation question played nothing, which is
    // the fault the play button was added to fix.
    // Tokens and readings for each sentence, the same treatment the review
    // queue gives them. Every spelling an answer accepts is stored on it (seed
    // 180), so the answer goes out as it is.
    questions: ordered.map(({ firstExposureOnly: _drop, ...q }) => ({
      ...q,
      prompt: withPromptTokens(q.prompt as Record<string, unknown>, g, q.answer) as typeof q.prompt,
      typedChoices: typedChoicesFor(q, pools, alongside),
      assets: withAssetUrls(q.assets)
    })),
    status: statusOf(point),
    studyItemId: point.studyItemId
  }
}

/**
 * Finishing a lesson.
 *
 * Two things happen and a third deliberately does not.
 *
 * It records the completion, which is what the list shows and what admits the
 * topic to review — `getQueue` will not offer a grammar item until a
 * `lesson_views` row exists for it, so reading the lesson IS how a topic enters
 * the schedule.
 *
 * It records the questions that were missed, so the next time the topic comes
 * round in review the reader meets the one they got wrong rather than a random
 * sibling of it. That was the owner's ask: "if I do a lesson I can review the
 * questions later."
 *
 * What it does NOT do is write review history. A question answered thirty
 * seconds after reading the explanation is not evidence you will remember it in
 * a week, and `srs_cards` is a fold over `srs_review_logs` — a fabricated entry
 * would inflate every interval after it, permanently.
 */
export async function completeLesson(
  userId: string,
  languageCode: string,
  slug: string,
  input: CompleteLessonInput,
  deferred?: DeferredRecompute
): Promise<CompleteLessonResult | null> {
  if (slug.startsWith(KANA_SLUG_PREFIX)) {
    const language = await languageByCode(languageCode)
    const items = language ? await kanaLessonItems(language.id, slug) : null
    if (!items || items.length === 0)
      return null

    // A row is five separate study items, so finishing it records five views.
    // Marking only the first would leave four characters looking untaught and,
    // worse, still barred from Review.
    let added = false
    for (const studyItemId of items) {
      await db
        .insert(lessonViews)
        .values({ userId, studyItemId, completedAt: new Date(), quizScore: input.score })
        .onConflictDoUpdate({
          target: [lessonViews.userId, lessonViews.studyItemId],
          set: { completedAt: sql`coalesce(${lessonViews.completedAt}, now())`, quizScore: input.score }
        })
      // The characters just taught go into review now, while they are fresh.
      // Kana used to wait for the queue to reach them in course order, which
      // could be days after the lesson — the lesson and the review never met.
      // These cards are the learner's choice, so they do not count against the
      // day's new-card limit.
      const saved = await saveStudyItem(userId, studyItemId, 'kana-lesson')
      added ||= saved?.added ?? false
    }
    const { xp } = await recordActivity(userId, language!.id, { kind: 'kana-lesson', refId: slug, score: input.score }, { deferred })
    return {
      studyItemId: items[0]!,
      completedAt: new Date().toISOString(),
      score: input.score,
      addedToReview: added,
      xp
    }
  }

  const [point] = await db
    .select({ studyItemId: studyItems.id, languageId: languages.id })
    .from(grammarPoints)
    .innerJoin(languages, eq(languages.id, grammarPoints.languageId))
    .innerJoin(studyItems, eq(studyItems.grammarPointId, grammarPoints.id))
    .where(and(eq(languages.code, languageCode), eq(grammarPoints.slug, slug)))
    .limit(1)

  if (!point)
    return null

  const now = new Date()
  const [row] = await db
    .insert(lessonViews)
    .values({ userId, studyItemId: point.studyItemId, completedAt: now, quizScore: input.score })
    .onConflictDoUpdate({
      target: [lessonViews.userId, lessonViews.studyItemId],
      // `first_seen_at` is never touched: the interesting fact is when the
      // topic was FIRST met, and re-taking a quiz does not change that.
      set: { completedAt: now, quizScore: input.score, updatedAt: now }
    })
    .returning({ completedAt: lessonViews.completedAt, studyItemId: lessonViews.studyItemId })

  if (input.missedPromptIds.length > 0) {
    await db
      .insert(lessonMisses)
      .values(input.missedPromptIds.map(promptId => ({ userId, promptId, missedAt: now })))
      .onConflictDoUpdate({
        target: [lessonMisses.userId, lessonMisses.promptId],
        // Missing it again re-opens it, even if a previous miss was cleared.
        set: { missedAt: now, clearedAt: null, updatedAt: now }
      })
  }

  const addedToReview = await enterReview(userId, point.studyItemId, input, now)
  const { xp } = await recordActivity(userId, point.languageId, { kind: 'lesson', refId: slug, score: input.score }, { now, deferred })

  return {
    studyItemId: row!.studyItemId,
    completedAt: row!.completedAt!.toISOString(),
    score: input.score,
    addedToReview,
    xp
  }
}

/**
 * Finishing a lesson is what puts the topic into Review.
 *
 * This was the whole point of the lesson flow and it was never wired up. The
 * function recorded the view, recorded the questions missed, and then returned
 * `addedToReview: true` without creating anything — so a finished lesson
 * produced a topic with no card, which no queue can serve. The missed questions
 * were stored faithfully and could never come back, because `pickPrompt` only
 * chooses a prompt for a card that is already in the queue.
 *
 * `state = 1` (Learning) rather than 0, so it counts as due under the canonical
 * predicate immediately instead of waiting behind the new-card limit.
 *
 * No `srs_review_logs` row is written. Answers given thirty seconds after
 * reading the explanation are not evidence of retention, and `srs_cards` is a
 * fold over those logs — fabricating history would inflate every future
 * interval permanently.
 */
async function enterReview(
  userId: string,
  studyItemId: string,
  input: CompleteLessonInput,
  now: Date
): Promise<boolean> {
  const [facet] = await db
    .select({ id: studyItemFacets.id, languageId: studyItems.languageId })
    .from(studyItemFacets)
    .innerJoin(studyItems, eq(studyItems.id, studyItemFacets.studyItemId))
    .where(and(
      eq(studyItemFacets.studyItemId, studyItemId),
      eq(studyItemFacets.facet, 'usage'),
      eq(studyItemFacets.enabled, true)
    ))
    .limit(1)

  if (!facet)
    return false

  // Anything missed and the topic comes back today; a clean run waits for the
  // next study day. The score sets the first interval and nothing else.
  const due = input.missedPromptIds.length > 0 || input.score < 100
    ? now
    : await nextDayBoundary(userId, now)

  const created = await db
    .insert(srsCards)
    .values({
      userId,
      facetId: facet.id,
      languageId: facet.languageId,
      due,
      state: 1,
      firstSeenAt: now,
      origin: 'lesson'
    })
    // Re-taking a lesson must never reset a schedule the reader has earned.
    .onConflictDoNothing()
    .returning({ id: srsCards.id })

  return created.length > 0
}

/** The start of the reader's next study day, in their own timezone. */
async function nextDayBoundary(userId: string, now: Date): Promise<Date> {
  const [row] = await db
    .select({ timezone: users.timezone, hour: userSettings.dayBoundaryHour })
    .from(users)
    .leftJoin(userSettings, eq(userSettings.userId, users.id))
    .where(eq(users.id, userId))
    .limit(1)

  const zone = row?.timezone ?? 'UTC'
  const hour = row?.hour ?? DEFAULT_DAY_BOUNDARY_HOUR
  const local = DateTime.fromJSDate(now, { zone })
  if (!local.isValid)
    return new Date(now.getTime() + 20 * 60 * 60 * 1000)

  // Before the boundary the "next" day starts later today; after it, tomorrow.
  const todayBoundary = local.startOf('day').plus({ hours: hour })
  const next = local < todayBoundary ? todayBoundary : todayBoundary.plus({ days: 1 })
  return next.toJSDate()
}

/** Clear a miss once it has been answered correctly in review. */
export async function clearMiss(userId: string, promptIds: string[]): Promise<void> {
  if (promptIds.length === 0)
    return
  await db
    .update(lessonMisses)
    .set({ clearedAt: new Date(), updatedAt: new Date() })
    .where(and(
      eq(lessonMisses.userId, userId),
      inArray(lessonMisses.promptId, promptIds),
      isNull(lessonMisses.clearedAt)
    ))
}
