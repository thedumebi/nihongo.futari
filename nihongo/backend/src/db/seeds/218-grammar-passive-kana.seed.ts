/**
 * One N4 passive example in kana: わたしは友だちにたすけられました。
 *
 * It was written 助けられました, but 助 and 助ける are N3, so an N4 lesson
 * may not show the kanji (check:grammar-lessons). The kanji passed until now
 * only because the vocabulary import had filed an unlisted entry, 助 read
 * すけ, at N5; 217-word-jlpt-levels.sql took that level away. The reading
 * does not change, and neither does the lesson around it, which stays
 * approved; data/grammar/n4/ch20.ts carries the same text for a fresh build.
 *
 * The sentence's tokens are cut again, written out here as tokensSql from
 * lib/authored-tokens.ts cut them (its word lookup, by spelling and reading),
 * and its two quiz questions are deleted and derived again under the same ids,
 * as 216-grammar-ashi-quiz.seed.ts did: `deriveQuizPrompts` skips a question
 * that exists. A learner's misses on them are kept, through a stash table, in
 * the same way.
 *
 * The recording is of the old text, so the clip is not played until the
 * sentence is recorded again: the audio path follows the text.
 */
import db from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'

import { deriveQuizPrompts } from './lib/derive-quiz-prompts.js'

const SENTENCE = 'sent-n4-passive-ex2'
const OLD = 'わたしは友だちに助けられました。'
const NEW = 'わたしは友だちにたすけられました。'
const PROMPTS = ['ep-wo-gp-passive-1', 'ep-dict-gp-passive-1']
const ids = sql.join(PROMPTS.map(id => sql`${id}`), sql`, `)
const STASH = sql.raw('learner.lesson_misses_218_stash')

function word(form: string, reading: string) {
  return sql`(select id from words where primary_form = ${form} and language_id = 'lang-ja' and published order by (primary_reading = ${reading}) desc, (level_id is null), id limit 1)`
}

const TOKENS = [
  sql`(gen_random_uuid()::text, ${SENTENCE}, 0, 'わたし', 'わたし', ${word('私', 'わたし')}, 0, 3, '[{"t":"わたし"}]'::jsonb)`,
  sql`(gen_random_uuid()::text, ${SENTENCE}, 1, 'は', 'は', ${word('は', 'は')}, 3, 4, '[{"t":"は"}]'::jsonb)`,
  sql`(gen_random_uuid()::text, ${SENTENCE}, 2, '友だち', 'ともだち', ${word('友達', 'ともだち')}, 4, 7, '[{"t":"友","r":"とも"},{"t":"だち"}]'::jsonb)`,
  sql`(gen_random_uuid()::text, ${SENTENCE}, 3, 'に', 'に', ${word('に', 'に')}, 7, 8, '[{"t":"に"}]'::jsonb)`,
  sql`(gen_random_uuid()::text, ${SENTENCE}, 4, 'たすけられました', 'たすけられました', ${word('助ける', 'たすける')}, 8, 16, '[{"t":"たすけられました"}]'::jsonb)`,
  sql`(gen_random_uuid()::text, ${SENTENCE}, 5, '。', '。', NULL, 16, 17, '[{"t":"。"}]'::jsonb)`
]

export async function run(): Promise<void> {
  await db.transaction(async (tx) => {
    const changed = await tx.execute(sql`UPDATE sentences SET text = ${NEW}, updated_at = now() WHERE id = ${SENTENCE} AND text = ${OLD}`)
    if (changed.rowCount === 0)
      return
    await tx.execute(sql`DELETE FROM sentence_tokens WHERE sentence_id = ${SENTENCE}`)
    await tx.execute(sql`INSERT INTO sentence_tokens (id, sentence_id, index, surface, reading, word_id, char_start, char_end, furigana) VALUES ${sql.join(TOKENS, sql`, `)}`)
    await tx.execute(sql`CREATE TABLE IF NOT EXISTS ${STASH} (LIKE learner.lesson_misses INCLUDING ALL)`)
    await tx.execute(sql`INSERT INTO ${STASH}
      SELECT * FROM learner.lesson_misses WHERE prompt_id IN (${ids})
      ON CONFLICT DO NOTHING`)
    await tx.execute(sql`DELETE FROM exercise_prompts WHERE id IN (${ids})`)
  })

  const stashed = await db.execute<{ t: string | null }>(sql`SELECT to_regclass('learner.lesson_misses_218_stash')::text AS t`)
  if (stashed.rows[0]?.t == null)
    return

  await deriveQuizPrompts()

  const rebuilt = await db.execute(sql`SELECT id FROM exercise_prompts WHERE id IN (${ids})`)
  if (rebuilt.rows.length !== PROMPTS.length)
    throw new Error(`218: rebuilt ${rebuilt.rows.length} of ${PROMPTS.length} quiz questions; the misses stay in learner.lesson_misses_218_stash`)

  await db.transaction(async (tx) => {
    await tx.execute(sql`INSERT INTO learner.lesson_misses SELECT * FROM ${STASH} ON CONFLICT DO NOTHING`)
    await tx.execute(sql`DROP TABLE ${STASH}`)
  })
}
