/* eslint-disable no-console */
/**
 * Precompute the grammar pages' furigana and ship it as a seed.
 *
 *   pnpm -C nihongo/backend seed:grammar-furigana
 *
 * Run it after any change to grammar prose (a title, pattern, explanation,
 * formation, mistake, or a grammar etymology entry). The DB test
 * `grammar-furigana.db.test.ts` fails CI until you do, naming what is missing.
 *
 * The readings come from the shared annotator over the dictionary, as they
 * used to on every request. They now sit in the diff of the seed this writes,
 * where a wrong one can be seen, and corrected by a later seed that sets the
 * row's `source` to 'corrected'. A re-run never overwrites a correction.
 *
 * The annotator knows only the course's own words and reads one it lacks a
 * kanji at a time (東京 as 東[ひがし]京, 手伝って as 手[て]伝[つた]って). Two
 * passes correct what it writes: the reviewed word rules in
 * data/grammar-readings (rules.jsonl and words.jsonl, each a word that reads
 * the same wherever it appears), then every number and counter read as a pair
 * (lib/counter-readings.ts: 六本 ろっぽん, not ろくぽん).
 *
 * A text that is also one of the course's sentences (the right answer of a
 * mistake question often is) takes the reading its author wrote, not a guess.
 *
 * Writes only what is new or would change. A NEW numbered file every time,
 * never an edit to the last one: `seed_history` records seeds by filename, so
 * an applied seed never runs again however much it is edited.
 */

import type { FuriganaSegment } from '@nihongo/shared/lib'
import type { GrammarReadingRule } from '@nihongo/shared/types'

import db, { connection } from '@nihongo/shared/db'
import { grammarFurigana, sentences, sentenceTokens } from '@nihongo/shared/db/schema'
import { annotate, hasKanji, sentenceFurigana } from '@nihongo/shared/lib'
import { asc, eq } from 'drizzle-orm'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { grammarProseTexts, proseKey } from '../services/grammar-furigana.service.js'
import { getLexicon } from '../services/lexicon.service.js'
import { withCounterReadings } from './lib/counter-readings.js'
import { applyWordFix, readReadingRules } from './lib/reading-fix.js'
import { nextSeedNumber } from './lib/seed-number.js'

const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')
const RULES = ['rules.jsonl', 'words.jsonl'].map(f => path.resolve(process.cwd(), 'src/pipeline/data/grammar-readings', f))

/** The annotator's segments with the word rules and the number readings applied. */
function corrected(segments: FuriganaSegment[], rules: readonly GrammarReadingRule[]): FuriganaSegment[] {
  return withCounterReadings(rules.reduce((acc, rule) => applyWordFix(acc, rule).segments, segments))
}

const q = (s: string) => `'${s.replace(/'/g, '\'\'')}'`

/** Every published sentence's own furigana, where all its kanji are read. */
async function sentenceReadings(): Promise<Map<string, FuriganaSegment[]>> {
  const rows = await db
    .select({ text: sentences.text, charStart: sentenceTokens.charStart, charEnd: sentenceTokens.charEnd, furigana: sentenceTokens.furigana })
    .from(sentences)
    .innerJoin(sentenceTokens, eq(sentenceTokens.sentenceId, sentences.id))
    .where(eq(sentences.published, true))
    .orderBy(asc(sentences.id), asc(sentenceTokens.index))
  const tokens = new Map<string, typeof rows>()
  for (const row of rows) {
    const list = tokens.get(row.text)
    if (list)
      list.push(row)
    else
      tokens.set(row.text, [row])
  }
  return new Map([...tokens].flatMap(([text, of]) => {
    const segments = sentenceFurigana(text, of.map(t => ({ ...t, furigana: t.furigana ?? [] })))
    const read = segments.every(s => s.r ? !hasKanji(s.r) : !hasKanji(s.t))
    return read && segments.map(s => s.t).join('') === text ? [[text, segments] as const] : []
  }))
}

/** Compared by value: jsonb hands objects back with their keys reordered. */
function sameSegments(a: FuriganaSegment[], b: FuriganaSegment[]): boolean {
  return a.length === b.length && a.every((s, i) => s.t === b[i]!.t && (s.r ?? null) === (b[i]!.r ?? null))
}

async function main() {
  const texts = await grammarProseTexts()
  const stored = new Map((await db
    .select({ textHash: grammarFurigana.textHash, segments: grammarFurigana.segments, source: grammarFurigana.source })
    .from(grammarFurigana)).map(r => [r.textHash, r]))

  const rules = await readReadingRules(RULES)
  const authored = await sentenceReadings()
  const rows: Array<{ key: string, text: string, segments: FuriganaSegment[] }> = []
  for (const { languageCode, text } of texts) {
    const key = proseKey(text)
    const before = stored.get(key)
    if (before?.source === 'corrected')
      continue
    const own = authored.get(text)
    // Only for a new text, or one that already has it: a reading stored before stays to its rules.
    const segments = own && (!before || sameSegments(before.segments, own)) ? own : corrected(annotate(text, await getLexicon(languageCode)), rules)
    if (before && sameSegments(before.segments, segments))
      continue
    rows.push({ key, text, segments })
  }

  if (rows.length === 0) {
    console.log(`Grammar furigana is up to date (${texts.length} texts).`)
    return
  }

  const next = nextSeedNumber(await readdir(SEEDS))
  const name = `${next}-grammar-furigana.sql`

  const values = rows.map(r => `  (${q(r.key)}, ${q(r.text)}, ${q(JSON.stringify(r.segments))}::jsonb)`)
  const sql = `-- Grammar prose furigana, precomputed by seed:grammar-furigana
-- (pipeline/make-grammar-furigana-seed.ts). ${rows.length} texts, new or changed.
-- Keyed by sha256 of the text. A row a person corrected (source 'corrected')
-- is never overwritten.
INSERT INTO content.grammar_furigana (text_hash, text, segments)
VALUES
${values.join(',\n')}
ON CONFLICT (text_hash) DO UPDATE
SET segments = excluded.segments, updated_at = now()
WHERE content.grammar_furigana.source = 'annotator';
`
  await writeFile(path.join(SEEDS, name), sql)
  console.log(`Wrote ${name}: ${rows.length} of ${texts.length} texts new or changed.`)
}

main()
  .catch((err) => {
    console.error(err)
    process.exitCode = 1
  })
  .finally(() => connection.end())
