import type { LessonListResponse, LessonSummary } from '@nihongo/shared/types'

import { describe, expect, it } from 'vitest'

import { buildCourses, CHAPTER_SIZE, checkpointRef, defaultCourse, KANA_COURSE } from './course-path'

function lesson(slug: string, status: LessonSummary['status'] = 'not-started'): LessonSummary {
  return { slug, title: slug, meaningShort: '', exampleCount: 1, questionCount: 3, status, score: null }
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
