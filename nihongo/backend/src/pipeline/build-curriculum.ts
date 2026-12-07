/* eslint-disable no-console */
import db, { connection } from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'

import { curriculumOrderSql } from './lib/curriculum-order.js'
import { sqlText } from './lib/sql.js'

/**
 * Put the corpus in a teaching order.
 *
 * `study_items.sort_index` was set per kind, and the ranges overlap — words run
 * to 102789 while kana stop at 1070 — so ordering the whole corpus by it
 * interleaved the kinds arbitrarily. A complete beginner's first cards were
 * ああ, 一, あっ, うろうろ and a full sentence. There was no progression because
 * nothing put the material in an order.
 *
 * This rewrites sort_index as a position WITHIN a level, so that ordering by
 * (level, sort_index) is a curriculum.
 *
 * The rule: every kind advances at the same relative pace. Each item gets its
 * position within its own kind, normalised to 0..1, and everything is sorted by
 * that. You meet common words, common kanji and early grammar together rather
 * than finishing one pile before starting the next — which is how a course
 * works and is not how a filtered corpus behaves.
 *
 * Each kind occupies a span of the level, because some genuinely depend on
 * others and one of them has to finish before the rest get going:
 *
 *   kana      0.00–0.06  the writing system comes before anything written in
 *                        it, and there are only 142 of them — spread over the
 *                        whole level, the last kana arrived after 2,800 other
 *                        cards, which is not learning an alphabet
 *   grammar   0.05–1.00  a sentence needs a pattern as much as it needs words
 *   word      0.05–1.00
 *   kanji     0.12–1.00  slightly after words, so the first kanji you meet are
 *                        ones you have already met inside a word
 *   sentence  0.35–1.00  rebuilding a sentence is pointless without vocabulary
 *   dialogue  0.45–1.00  a conversation needs its words and patterns known
 *                        first, or every turn is four unknowns and a guess
 *
 * Within a kind the order is the best evidence available: kana by their
 * gojūon index, words and kanji by frequency rank, grammar by the order its
 * seed files set. Items with no rank sort last — they are the rare tail, and
 * inventing a number for them would sort them against measured ones as if it
 * meant something.
 *
 *   pnpm -C nihongo/backend build:curriculum
 */

async function main() {
  const levels = await db.execute(sql`
    select id, code from language_levels order by sort_index
  `)

  let total = 0
  for (const row of (levels.rows ?? []) as Array<Record<string, unknown>>) {
    const levelId = String(row.id)
    const code = String(row.code)

    // One pass per level; the statement is shared with the seeds that move
    // items between levels (lib/curriculum-order.ts).
    const result = await db.execute(sql.raw(curriculumOrderSql(`si.level_id = ${sqlText(levelId)}`)))

    const changed = result.rowCount ?? 0
    total += changed
    console.log(`${code}: ${changed} items reordered`)
  }

  console.log(`\nTotal reordered: ${total}`)
}

main()
  .catch((err) => {
    console.error('Failed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
