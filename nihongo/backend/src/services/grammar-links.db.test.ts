import db, { connection } from '@nihongo/shared/db'
import {
  curriculumUnitItems,
  curriculumUnits,
  grammarPointRelationships,
  grammarPoints,
  grammarPointSentences,
  sentences,
  sentenceTranslations,
  studyItems
} from '@nihongo/shared/db/schema'
import { inArray } from 'drizzle-orm'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { LANGUAGE_ID } from '@/test/learner-specs.js'

import { loadLessons } from './grammar.service.js'

/**
 * The links that make the curriculum read like Petzold's *Code*: a lesson
 * knows the earlier lesson it builds on, the bridge between them and the
 * before/after pair, and which chapter it opens.
 */
const RUN = `links-${Date.now().toString(36)}`
const DESU = `gp-${RUN}-desu`
const DA = `gp-${RUN}-da`
const UNIT = `unit-${RUN}`
const CODE = 'n5-ch99'

describe('lesson links', () => {
  beforeAll(async () => {
    await db.insert(grammarPoints).values([
      { id: DESU, languageId: LANGUAGE_ID, slug: `${RUN}-desu`, title: 'です', pattern: 'Noun + です', meaningShort: 'Is, politely.', published: true, sortIndex: 1 },
      { id: DA, languageId: LANGUAGE_ID, slug: `${RUN}-da`, title: 'だ', pattern: 'Noun + だ', meaningShort: 'Is, plainly.', published: true, sortIndex: 2 }
    ])
    await db.insert(studyItems).values([
      { id: `si-${DESU}`, languageId: LANGUAGE_ID, kind: 'grammar', grammarPointId: DESU, published: true },
      { id: `si-${DA}`, languageId: LANGUAGE_ID, kind: 'grammar', grammarPointId: DA, published: true }
    ])
    await db.insert(grammarPointRelationships).values({ fromId: DA, toId: DESU, kind: 'builds-on', note: 'だ is です said to a friend.' })
    await db.insert(sentences).values([
      { id: `s-${RUN}-before`, languageId: LANGUAGE_ID, text: '学生です。', readingKana: 'がくせい です。', source: 'authored', published: true },
      { id: `s-${RUN}-after`, languageId: LANGUAGE_ID, text: '学生だ。', readingKana: 'がくせい だ。', source: 'authored', published: true }
    ])
    await db.insert(sentenceTranslations).values([
      { id: `st-${RUN}-before`, sentenceId: `s-${RUN}-before`, lang: 'en', text: 'I am a student.' },
      { id: `st-${RUN}-after`, sentenceId: `s-${RUN}-after`, lang: 'en', text: 'I am a student.' }
    ])
    await db.insert(grammarPointSentences).values([
      { grammarPointId: DA, sentenceId: `s-${RUN}-before`, role: 'before' },
      { grammarPointId: DA, sentenceId: `s-${RUN}-after`, role: 'after' }
    ])
    await db.insert(curriculumUnits).values({ id: UNIT, languageId: LANGUAGE_ID, code: CODE, title: 'Saying what something is', description: 'You cannot yet say what anything is.', published: true })
    await db.insert(curriculumUnitItems).values([
      { unitId: UNIT, studyItemId: `si-${DESU}`, sortIndex: 1 },
      { unitId: UNIT, studyItemId: `si-${DA}`, sortIndex: 2 }
    ])
  })

  afterAll(async () => {
    await db.delete(curriculumUnits).where(inArray(curriculumUnits.id, [UNIT]))
    await db.delete(sentences).where(inArray(sentences.id, [`s-${RUN}-before`, `s-${RUN}-after`]))
    await db.delete(grammarPoints).where(inArray(grammarPoints.id, [DESU, DA]))
    await connection.end()
  })

  it('gives a lesson the one it builds on, with the bridge and the before/after pair', async () => {
    const lessons = await loadLessons('ja', [DA], false)
    const da = lessons.get(DA)!
    expect(da.buildsOn).toMatchObject({
      slug: `${RUN}-desu`,
      title: 'です',
      bridge: 'だ is です said to a friend.',
      before: { text: '学生です。', translation: 'I am a student.' },
      after: { text: '学生だ。', translation: 'I am a student.' }
    })
  })

  it('places each lesson in its chapter, and only the first one opens it', async () => {
    const lessons = await loadLessons('ja', [DESU, DA], false)
    expect(lessons.get(DESU)!.chapter).toEqual({ code: CODE, title: 'Saying what something is', arc: 'You cannot yet say what anything is.', opens: true })
    expect(lessons.get(DA)!.chapter).toEqual({ code: CODE, title: 'Saying what something is', arc: 'You cannot yet say what anything is.', opens: false })
  })

  it('leaves the first lesson, which builds on nothing, without a "Last time"', async () => {
    const lessons = await loadLessons('ja', [DESU], false)
    expect(lessons.get(DESU)!.buildsOn).toBeNull()
  })
})
