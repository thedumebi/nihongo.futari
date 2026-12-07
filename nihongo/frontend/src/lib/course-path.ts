import type { LessonListResponse, LessonSummary } from '@nihongo/shared/types'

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
      return { key: sec.key, title: sec.title, chapters }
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
      return { key: g.code ?? `group-${i}`, title: g.title ?? 'More grammar', chapters }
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
