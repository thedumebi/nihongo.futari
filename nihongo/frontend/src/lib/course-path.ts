import type { FuriganaSegment, LessonListResponse, LessonSummary } from '@nihongo/shared/types'

import { KANA_LESSON_PREFIX } from '@nihongo/shared/constants'

/**
 * The lesson list, laid out as a path: courses, sections, chapters, lessons.
 *
 * The server groups lessons by level and then by unit or category, which is
 * the right division of the material and the wrong size for a screen: N5's
 * particles alone are thirty lessons, and the writing system is seventy-one.
 * A chapter is a short run of lessons with a checkpoint at the end, so a
 * group is cut into chapters of at most `CHAPTER_SIZE`, and the writing
 * system becomes a course of its own, the first one, with a section per script.
 *
 * Pure, so the shape of the path is tested without rendering it.
 */

/** Lessons per chapter: enough to be a sitting's worth, few enough to finish. */
export const CHAPTER_SIZE = 8
/** Kana rows are five characters each, so their chapters are shorter. */
export const KANA_CHAPTER_SIZE = 6

/** The key of the writing-system course. Levels use their own code. */
export const KANA_COURSE = 'kana'

const KANA_GROUP = 'writing-system'

const KANA_SECTIONS: ReadonlyArray<{ key: string, title: string, match: (slug: string) => boolean }> = [
  { key: 'hiragana', title: 'Hiragana', match: s => s.startsWith(`${KANA_LESSON_PREFIX}hiragana-`) },
  { key: 'katakana', title: 'Katakana', match: s => s.startsWith(`${KANA_LESSON_PREFIX}katakana-`) }
]

function isDone(lesson: Pick<LessonSummary, 'status'>): boolean {
  return lesson.status === 'learned' || lesson.status === 'known'
}

function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size)
    out.push(items.slice(i, i + size))
  return out
}

/** The id a chapter's checkpoint is recorded under: stable while its first lesson is. */
export function checkpointRef(lessons: ReadonlyArray<Pick<LessonSummary, 'slug'>>): string {
  return `cp:${lessons[0]?.slug ?? 'empty'}`
}

function chaptersOf(lessons: LessonSummary[], size: number, passed: ReadonlySet<string>, start: number) {
  return chunk(lessons, size).map((run, i) => ({
    number: start + i,
    lessons: run,
    completed: run.filter(isDone).length,
    checkpoint: checkpointRef(run),
    checkpointPassed: passed.has(checkpointRef(run))
  }))
}

export function buildCourses(list: LessonListResponse) {
  const passed = new Set(list.checkpoints ?? [])
  const courses = []

  // The writing system, wherever the server put it, comes out as its own course.
  const kanaLessons = list.levels.flatMap(l => l.groups.filter(g => g.code === KANA_GROUP).flatMap(g => g.lessons))
  if (kanaLessons.length > 0) {
    let number = 1
    const sections = KANA_SECTIONS.map((sec) => {
      const lessons = kanaLessons.filter(l => sec.match(l.slug))
      const chapters = chaptersOf(lessons, KANA_CHAPTER_SIZE, passed, number)
      number += chapters.length
      return { key: sec.key, title: sec.title, description: null as string | null, descriptionFurigana: [] as FuriganaSegment[], chapters }
    }).filter(sec => sec.chapters.length > 0)
    courses.push({
      key: KANA_COURSE,
      title: 'Hiragana and Katakana',
      badge: 'あ',
      description: 'The two Japanese alphabets, a row of five sounds at a time. Everything else is written with them.',
      total: kanaLessons.length,
      completed: kanaLessons.filter(isDone).length,
      sections
    })
  }

  for (const level of list.levels) {
    const groups = level.groups.filter(g => g.code !== KANA_GROUP)
    const lessons = groups.flatMap(g => g.lessons)
    if (lessons.length === 0)
      continue
    let number = 1
    const sections = groups.map((g, i) => {
      const chapters = chaptersOf(g.lessons, CHAPTER_SIZE, passed, number)
      number += chapters.length
      // A curriculum chapter carries its story: what you can't yet say.
      return { key: g.code ?? `group-${i}`, title: g.title ?? 'More grammar', description: g.description, descriptionFurigana: g.descriptionFurigana, chapters }
    })
    courses.push({
      key: level.level,
      title: `JLPT ${level.level}`,
      badge: level.level,
      description: `Grammar for ${level.level}: each pattern explained, then a short quiz.`,
      total: lessons.length,
      completed: lessons.filter(isDone).length,
      sections
    })
  }

  return courses
}

/**
 * The course to open on: the one holding the next lesson, otherwise the
 * first with anything left, otherwise the first.
 */
export function defaultCourse(courses: ReturnType<typeof buildCourses>, nextSlug: string | null | undefined): string | null {
  if (nextSlug) {
    const holding = courses.find(c => c.sections.some(s => s.chapters.some(ch => ch.lessons.some(l => l.slug === nextSlug))))
    if (holding)
      return holding.key
  }
  return (courses.find(c => c.completed < c.total) ?? courses[0])?.key ?? null
}

type Course = ReturnType<typeof buildCourses>[number]
type Chapter = Course['sections'][number]['chapters'][number]

/** Where a learner stands on a course; see pathProgress. */
interface PathProgress {
  current: LessonSummary | null
  locked: Set<string>
}

/**
 * Where a learner is on a course: the first lesson not done, in path order,
 * and which lessons are locked behind it.
 *
 * Lessons open in order, one after another, so the plan is followed as it
 * is laid out: everything after the first lesson not done, that is not done
 * itself, waits. A lesson already done stays open wherever it is, to look
 * back at. A chapter's checkpoint opens once its lessons are done.
 */
export function pathProgress(course: Course | null | undefined): PathProgress {
  const lessons = course?.sections.flatMap(s => s.chapters.flatMap(c => c.lessons)) ?? []
  const first = lessons.findIndex(l => !isDone(l))
  if (first === -1)
    return { current: null, locked: new Set() }
  return {
    current: lessons[first] ?? null,
    locked: new Set(lessons.slice(first + 1).filter(l => !isDone(l)).map(l => l.slug))
  }
}

/** A chapter's checkpoint waits until every lesson in the chapter is done. */
export function checkpointLocked(chapter: Chapter): boolean {
  return chapter.completed < chapter.lessons.length
}

/**
 * The lesson to go to after `slug`: the first not done on its own course, as
 * Home opens on, or null when that is `slug` itself or the course is done.
 */
export function nextInCourse(courses: Course[], slug: string): Pick<LessonSummary, 'slug' | 'title' | 'titleFurigana'> | null {
  const course = courses.find(c => c.sections.some(s => s.chapters.some(ch => ch.lessons.some(l => l.slug === slug))))
  const next = pathProgress(course).current
  return next && next.slug !== slug ? { slug: next.slug, title: next.title, titleFurigana: next.titleFurigana } : null
}
