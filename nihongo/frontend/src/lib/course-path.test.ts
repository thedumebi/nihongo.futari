import type { LessonListResponse, LessonSummary } from '@nihongo/shared/types'

import { describe, expect, it } from 'vitest'

import { buildCourses, CHAPTER_SIZE, checkpointLocked, checkpointRef, defaultCourse, KANA_COURSE, nextInCourse, pathProgress } from './course-path'

function lesson(slug: string, status: LessonSummary['status'] = 'not-started'): LessonSummary {
  return { slug, title: slug, titleFurigana: [], meaningShort: '', meaningFurigana: [], exampleCount: 1, questionCount: 3, status, score: null }
}

function list(overrides: Partial<LessonListResponse> = {}): LessonListResponse {
  return {
    levels: [{
      level: 'N5',
      total: 0,
      completed: 0,
      groups: [
        {
          code: 'writing-system',
          title: 'The writing system',
          description: null,
          descriptionFurigana: [],
          imageUrl: null,
          lessons: [
            lesson('kana-hiragana-basic-vowel', 'learned'),
            lesson('kana-hiragana-basic-k'),
            lesson('kana-katakana-basic-vowel')
          ]
        },
        {
          code: 'particle',
          title: 'Particles',
          description: null,
          descriptionFurigana: [],
          imageUrl: null,
          lessons: Array.from({ length: CHAPTER_SIZE + 2 }, (_, i) => lesson(`p-${i}`, i < 2 ? 'known' : 'not-started'))
        }
      ]
    }],
    next: null,
    checkpoints: [],
    ...overrides
  }
}

describe('buildCourses', () => {
  it('lifts the writing system into its own first course, one section per script', () => {
    const [kana, n5] = buildCourses(list())
    expect(kana!.key).toBe(KANA_COURSE)
    expect(kana!.sections.map(s => s.title)).toEqual(['Hiragana', 'Katakana'])
    expect(kana!.completed).toBe(1)
    expect(kana!.total).toBe(3)
    expect(n5!.key).toBe('N5')
    expect(n5!.sections.flatMap(s => s.chapters.flatMap(c => c.lessons.map(l => l.slug)))).not.toContain('kana-hiragana-basic-k')
  })

  it('cuts a long group into chapters, numbered on through the course', () => {
    const n5 = buildCourses(list())[1]!
    const chapters = n5.sections[0]!.chapters
    expect(chapters.map(c => c.lessons.length)).toEqual([CHAPTER_SIZE, 2])
    expect(chapters.map(c => c.number)).toEqual([1, 2])
    expect(chapters[0]!.completed).toBe(2)
  })

  it('marks a chapter whose checkpoint was recorded as passed', () => {
    const ref = checkpointRef([lesson('p-0')])
    const n5 = buildCourses(list({ checkpoints: [ref] }))[1]!
    expect(n5.sections[0]!.chapters.map(c => c.checkpointPassed)).toEqual([true, false])
  })
})

describe('defaultCourse', () => {
  it('opens on the course holding the next lesson', () => {
    const courses = buildCourses(list())
    expect(defaultCourse(courses, 'p-5')).toBe('N5')
    expect(defaultCourse(courses, 'kana-hiragana-basic-k')).toBe(KANA_COURSE)
  })

  it('falls back to the first unfinished course', () => {
    expect(defaultCourse(buildCourses(list()), null)).toBe(KANA_COURSE)
  })
})

describe('pathProgress', () => {
  function course(statuses: LessonSummary['status'][]) {
    const lessons = statuses.map((s, i) => lesson(`l${i}`, s))
    return buildCourses({
      levels: [{ level: 'N5', total: lessons.length, completed: 0, groups: [{ code: 'particle', title: 'Particles', description: null, descriptionFurigana: [], imageUrl: null, lessons }] }],
      next: null,
      checkpoints: []
    }).find(c => c.key === 'N5')
  }

  it('puts the learner at the first lesson not done, even with later ones done', () => {
    // Done in a later chapter, not in the first: the first chapter is where they are.
    const statuses: LessonSummary['status'][] = Array.from({ length: CHAPTER_SIZE * 2 }, () => 'not-started')
    statuses[0] = 'learned'
    statuses[CHAPTER_SIZE + 3] = 'learned'
    const { current } = pathProgress(course(statuses))
    expect(current?.slug).toBe('l1')
  })

  it('locks every lesson after the current one that is not done, and leaves done ones open', () => {
    const { current, locked } = pathProgress(course(['learned', 'seen', 'not-started', 'learned', 'not-started']))
    expect(current?.slug).toBe('l1')
    expect([...locked]).toEqual(['l2', 'l4'])
  })

  it('locks nothing once the course is finished', () => {
    const { current, locked } = pathProgress(course(['learned', 'known']))
    expect(current).toBeNull()
    expect(locked.size).toBe(0)
  })

  it('locks a checkpoint until its whole chapter is done', () => {
    const open = course(['learned', 'known'])!.sections[0]!.chapters[0]!
    const shut = course(['learned', 'seen'])!.sections[0]!.chapters[0]!
    expect(checkpointLocked(open)).toBe(false)
    expect(checkpointLocked(shut)).toBe(true)
  })

  it('sends a finished lesson on to the first one still not done, not to the next in line', () => {
    const c = course(['seen', 'learned', 'not-started'])!
    // l1 is done already; after it, the learner goes back to l0.
    expect(nextInCourse([c], 'l1')).toEqual({ slug: 'l0', title: 'l0', titleFurigana: [] })
    // Finishing the current lesson itself has nothing new to point at until the list reloads.
    expect(nextInCourse([c], 'l0')).toBeNull()
    expect(nextInCourse([c], 'missing')).toBeNull()
  })
})
