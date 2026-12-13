/* eslint-disable no-console */
import db, { connection } from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { DATASETS, ensureDataset } from './fetch.js'
import { curriculumOrderSql } from './lib/curriculum-order.js'
import { jlptKeys, levelOf, namedBy } from './lib/jlpt-match.js'
import { nextSeedNumber } from './lib/seed-number.js'
import { sqlText } from './lib/sql.js'
import { loadJlptLevel } from './sources/jlpt-levels.js'

/**
 * Write the next numbered seed that puts every imported word at the easiest
 * JLPT level whose list names it, by spelling and reading.
 *
 *   pnpm -C nihongo/backend seed:word-levels            # what would change
 *   pnpm -C nihongo/backend seed:word-levels -- --write # and write the seed
 *
 * `import:vocab` used to match a list line by its spelling alone, and gave a
 * word the level of whichever list was imported last. So 頭 あたま (N5) sat
 * at N1, where the list has 頭 read かしら; 今日, 来る and 本当 were N3 or N1.
 * And every other entry sharing a listed spelling came in too, 西 read シャー
 * or 下 read げ, on no list at all. The import now matches as lib/jlpt-match
 * does; this carries the same rule to the words already imported.
 *
 * A word on no list keeps its dictionary entry, so it can still be tapped in a
 * sentence, but loses its level, and its study item leaves the queue: an item
 * with no level would be served to every learner as a new card.
 *
 * A word `seed:words` added for the read-aloud speeches has no level and no
 * study item. One a list names (また, N5) takes the list's level, so the
 * dictionary, the games and the glossary know it, but still gets no study
 * item: adding cards is a curriculum change, not a side effect of this.
 */
const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')
const LEVELS = [5, 4, 3, 2, 1] as const
/** Fewer lines than the shortest list (N5, 662) means a broken download. */
const MIN_LIST_LINES = 600
const LEVEL_ID = (n: number) => `lvl-ja-n${n}`
const LIST = { 5: DATASETS.jlptN5, 4: DATASETS.jlptN4, 3: DATASETS.jlptN3, 2: DATASETS.jlptN2, 1: DATASETS.jlptN1 } as const

interface WordRow extends Record<string, unknown> { ent_seq: number, form: string, reading: string, level_id: string | null, is_common: boolean, uk: boolean, kanji: string[], kana: string[], common_kana: string[] }

async function main(): Promise<void> {
  const write = process.argv.includes('--write')
  const lists: Array<readonly [number, ReturnType<typeof jlptKeys>]> = []
  for (const n of LEVELS) {
    const lines = await loadJlptLevel((await ensureDataset(LIST[n])).filePath)
    // The lists have 662 to 3,427 lines. A truncated download would send most
    // words to "no list" and pull their study items, so stop instead.
    if (lines.length < MIN_LIST_LINES)
      throw new Error(`N${n}: ${lines.length} lines in the list. Has the source changed?`)
    lists.push([n, jlptKeys(lines)])
  }

  const { rows } = await db.execute<WordRow>(sql`
    select w.ent_seq, w.primary_form as form, w.primary_reading as reading, w.level_id, w.is_common,
      exists (select 1 from word_senses s where s.word_id = w.id and 'uk' = any(s.misc)) as uk,
      coalesce(array_agg(f.form order by f.sort_index) filter (where f.kind = 'kanji'), '{}') as kanji,
      coalesce(array_agg(f.form order by f.sort_index) filter (where f.kind = 'kana'), '{}') as kana,
      coalesce(array_agg(f.form order by f.sort_index) filter (where f.kind = 'kana' and f.is_common), '{}') as common_kana
    from words w
    left join word_forms f on f.word_id = w.id
    where w.language_id = 'lang-ja' and w.ent_seq is not null
    group by w.id`)

  const moves: Array<{ entSeq: number, form: string, reading: string, from: string | null, to: string | null, common: boolean, byKana: boolean }> = []
  const kept: string[] = []
  for (const w of rows) {
    const level = levelOf(lists, { kanji: w.kanji, readings: w.kana, kanaSpellings: w.common_kana, usuallyKana: w.uk, primary: w.form })
    const to = level === undefined ? null : LEVEL_ID(level)
    const byKana = level !== undefined && !lists.some(([, k]) => namedBy(k, w.kanji, w.kana))
    if (to !== w.level_id)
      moves.push({ entSeq: w.ent_seq, form: w.form, reading: w.reading, from: w.level_id, to, common: w.is_common, byKana })
    else if (byKana)
      kept.push(`${w.form} ${w.reading} ${w.level_id}`)
  }

  const tally = new Map<string, number>()
  for (const m of moves) tally.set(`${m.from} -> ${m.to ?? 'no list'}`, (tally.get(`${m.from} -> ${m.to ?? 'no list'}`) ?? 0) + 1)
  console.log(`${rows.length} words; ${moves.length} move`)
  console.log([...tally].sort().map(([k, n]) => `  ${k}: ${n}`).join('\n'))

  if (!write) {
    for (const m of moves) console.log(`${m.to ? 'MOVE' : 'DROP'}\t${m.form}\t${m.reading}\t${m.from}\t${m.to ?? '-'}\t${m.common ? 'common' : ''}\t${m.byKana ? 'by-kana' : ''}`)
    console.log(`KEPT-BY-KANA\t${kept.join('; ')}`)
    await connection.end()
    return
  }

  const relevelled = moves.filter(m => m.to).length
  const unlisted = moves.length - relevelled
  const values = moves.map(m => `  (${m.entSeq}, ${m.to ? sqlText(m.to) : 'NULL'})`).join(',\n')
  const next = nextSeedNumber(await readdir(SEEDS))
  const name = `${next}-word-jlpt-levels.sql`
  const body = `-- Every imported word at the easiest JLPT level whose list names it, by
-- spelling AND reading: ${relevelled} words move level, ${unlisted} on no list lose theirs.
--
-- Generated by \`pnpm -C nihongo/backend seed:word-levels -- --write\`. The
-- vocabulary import matched a list line by its spelling alone and kept the
-- level of the list imported last: 頭 あたま (N5) sat at N1, where the list has
-- 頭 read かしら, and 今日, 来る and 本当 at N3 or N1. Every other entry sharing
-- a listed spelling came in with it, such as 西 read シャー or 下 read げ.
--
-- A word on no list keeps its dictionary entry, so a sentence can still show
-- it, but loses its level, and its study item is unpublished: an item with no
-- level would be served to every learner as a new card. No learner had a card
-- on any of them.
--
-- Then each word's study item follows its word, and every Japanese level is
-- re-ordered by the statement build:curriculum runs (lib/curriculum-order.ts).
--
-- Words are found by JMdict's ent_seq, not by id. Idempotent: each statement
-- changes only rows not already right.

UPDATE words w SET level_id = v.level_id, updated_at = now()
FROM (VALUES
${values}
) AS v(ent_seq, level_id)
WHERE w.language_id = 'lang-ja' AND w.ent_seq = v.ent_seq
  AND w.level_id IS DISTINCT FROM v.level_id;

UPDATE study_items si SET level_id = w.level_id, updated_at = now()
FROM words w
WHERE si.word_id = w.id AND w.language_id = 'lang-ja' AND w.level_id IS NOT NULL
  AND si.level_id IS DISTINCT FROM w.level_id;

${unlisted === 0
  ? ''
  : `UPDATE study_items si SET published = false, level_id = NULL, updated_at = now()
FROM words w
WHERE si.word_id = w.id AND w.language_id = 'lang-ja' AND w.level_id IS NULL
  AND w.ent_seq IN (${moves.filter(m => !m.to).map(m => m.entSeq).join(', ')})
  AND (si.published OR si.level_id IS NOT NULL);
`}
${curriculumOrderSql('si.level_id in (select id from language_levels where language_id = \'lang-ja\')')};
`
  await writeFile(path.join(SEEDS, name), body)
  console.log(`Wrote src/db/seeds/${name}`)
  await connection.end()
}

void main()
