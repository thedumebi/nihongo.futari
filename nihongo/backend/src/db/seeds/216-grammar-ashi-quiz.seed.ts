/**
 * Three quiz questions cut from the sentences 215-grammar-ashi-tokens.sql
 * re-cut, rebuilt from their new tokens.
 *
 * Word-order and dictation questions are insert-only (`deriveQuizPrompts`
 * skips a question that exists), so they still held 足がいたいです and
 * 足りなくなりがちだ whole. They are deleted and derived again under the same
 * ids.
 *
 * A learner's misses on them are kept, and never leave the database. Deleting
 * a question cascades to its misses, so they are copied to a stash table in
 * the same transaction as the delete, and put back from it once all three
 * questions exist again. A run that dies anywhere in between leaves the
 * stash, and the next run restores from it.
 *
 * `deriveQuizPrompts` covers every level, as each level's quiz seed does.
 * Every other question already exists, so it only rebuilds these three.
 *
 * The N4 word-order question (ep-wo-gp-n4-sore-de-3) is left as it is. Its
 * chips carry no gloss and 足 already has its ruby あし, while a rebuilt one
 * would fold 足, which has no word row, into the chip before it: それで足が.
 */
import db from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'

import { deriveQuizPrompts } from './lib/derive-quiz-prompts.js'

const PROMPTS = ['ep-dict-gp-n4-sore-de-3', 'ep-wo-gp-gachi-0', 'ep-dict-gp-gachi-0']
const ids = sql.join(PROMPTS.map(id => sql`${id}`), sql`, `)
const STASH = sql.raw('learner.lesson_misses_216_stash')

export async function run(): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.execute(sql`CREATE TABLE IF NOT EXISTS ${STASH} (LIKE learner.lesson_misses INCLUDING ALL)`)
    await tx.execute(sql`INSERT INTO ${STASH}
      SELECT * FROM learner.lesson_misses WHERE prompt_id IN (${ids})
      ON CONFLICT DO NOTHING`)
    await tx.execute(sql`DELETE FROM exercise_prompts WHERE id IN (${ids})`)
  })

  await deriveQuizPrompts()

  const rebuilt = await db.execute(sql`SELECT id FROM exercise_prompts WHERE id IN (${ids})`)
  if (rebuilt.rows.length !== PROMPTS.length)
    throw new Error(`216: rebuilt ${rebuilt.rows.length} of ${PROMPTS.length} quiz questions; the misses stay in learner.lesson_misses_216_stash`)

  await db.transaction(async (tx) => {
    await tx.execute(sql`INSERT INTO learner.lesson_misses SELECT * FROM ${STASH} ON CONFLICT DO NOTHING`)
    await tx.execute(sql`DROP TABLE ${STASH}`)
  })
}
