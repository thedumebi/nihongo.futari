/* eslint-disable no-console */
import type { FuriganaSegment } from '@nihongo/shared/lib'

import db, { connection } from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { curriculumOrderSql } from './lib/curriculum-order.js'
import { nextSeedNumber } from './lib/seed-number.js'
import { sqlJsonb, sqlText } from './lib/sql.js'
import { stripPunctuation, tokenGaps } from './lib/token-gaps.js'
import { playable, sentenceClip, wordOrderTiles } from './lib/word-order.js'

/**
 * Write the next numbered seed that gives Tatoeba lines the words the Tanaka
 * Corpus never indexed, and rebuilds the word-order exercises cut from them.
 *
 *   pnpm -C nihongo/backend seed:tatoeba-gaps            # what would change
 *   pnpm -C nihongo/backend seed:tatoeba-gaps -- --write # and write the seed
 *
 * The corpus indexes dictionary words only, so names and numbers came in with
 * no token: トムは生徒です stored は 生徒 です. The word-order exercise for it
 * offered three tiles and took は生徒です as the right answer. Names a reviewer
 * later gave a reading were stored at index 1000 + their position, and the
 * exercises, built in index order, put them last or left them out.
 *
 * A missing stretch becomes a token of its own, unlinked and with no reading,
 * at index 1000 + its position, the convention the review queue already uses.
 * Every Tatoeba word-order prompt is then rebuilt from its tokens in sentence
 * order, and written only where its tiles or answer change.
 *
 * A line that had too few tiles to be an exercise before its missing words
 * came back (トムは生徒です) gets one now, made as import:word-order makes them:
 * a sentence study item with a usage facet and a word-order prompt, ordered
 * into its level by curriculumOrderSql.
 */
const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')
/** Where the review queue puts a word it adds: past the corpus's own tokens. */
const ADDED_TOKEN_INDEX = 1000
const LANGUAGE = 'lang-ja'

interface Token extends Record<string, unknown> { sentence_id: string, surface: string, char_start: number, char_end: number, furigana: FuriganaSegment[] }
/** A line that becomes a word-order exercise, with what its prompt stores. */
interface NewExercise {
  sentenceId: string
  levelId: string
  prompt: { kind: 'word-order', tokens: string[], tokenFurigana: Record<string, FuriganaSegment[]>, translation: string | null, instruction: string }
  answer: { primary: string, accepted: string[] }
  assets: { audio?: string }
}
interface Prompt extends Record<string, unknown> { sentence_id: string, text: string, tiles: string[], token_furigana: unknown, answer: { primary?: string } | null }

async function main(): Promise<void> {
  const write = process.argv.includes('--write')
  const { rows: lines } = await db.execute<{ id: string, text: string }>(sql`
    select id, text from sentences where source = 'tatoeba' and published order by id`)
  const { rows: stored } = await db.execute<Token>(sql`
    select t.sentence_id, t.surface, t.char_start, t.char_end, t.furigana
    from sentence_tokens t join sentences s on s.id = t.sentence_id and s.source = 'tatoeba' and s.published
    order by t.sentence_id, t.char_start`)
  const tokensOf = new Map<string, Token[]>()
  for (const t of stored) {
    const list = tokensOf.get(t.sentence_id) ?? []
    list.push(t)
    tokensOf.set(t.sentence_id, list)
  }

  const gaps: Array<{ sentenceId: string, at: number, t: string }> = []
  for (const line of lines) {
    const tokens = tokensOf.get(line.id) ?? []
    for (const gap of tokenGaps(line.text, tokens.map(t => ({ charStart: t.char_start, charEnd: t.char_end })))) {
      gaps.push({ sentenceId: line.id, ...gap })
      tokens.push({ sentence_id: line.id, surface: gap.t, char_start: gap.at, char_end: gap.at + gap.t.length, furigana: [{ t: gap.t }] })
    }
    tokensOf.set(line.id, tokens)
  }

  const { rows: prompts } = await db.execute<Prompt>(sql`
    select s.id as sentence_id, s.text, p.prompt->'tokens' as tiles, p.prompt->'tokenFurigana' as token_furigana, p.answer
    from exercise_prompts p
    join study_item_facets f on f.id = p.facet_id
    join study_items si on si.id = f.study_item_id
    join sentences s on s.id = si.sentence_id and s.source = 'tatoeba' and s.published
    where p.prompt->>'kind' = 'word-order'
    order by s.id`)
  const rebuilt: Array<{ sentenceId: string, tiles: string[], tokenFurigana: Record<string, FuriganaSegment[]>, correct: string, text: string, was: string }> = []
  const wrong: string[] = []
  for (const p of prompts) {
    const { tiles, tokenFurigana, correct } = wordOrderTiles(
      (tokensOf.get(p.sentence_id) ?? []).map(t => ({ surface: t.surface, charStart: t.char_start, furigana: t.furigana })),
      p.sentence_id
    )
    // Every tile in place spells the sentence, and no two tiles are the same
    // (they could not be told apart); anything else is left for a person to
    // look at rather than written. A rebuilt prompt may pass the importer's
    // eight tiles: a ninth tile beats a wrong answer.
    if (correct !== stripPunctuation(p.text) || new Set(tiles).size !== tiles.length) {
      wrong.push(`${p.text}\t${correct}`)
      continue
    }
    const answer = { primary: correct, accepted: [correct, p.text] }
    if (JSON.stringify(tiles) === JSON.stringify(p.tiles) && JSON.stringify(sortKeys(answer)) === JSON.stringify(sortKeys(p.answer))
      && JSON.stringify(sortKeys(tokenFurigana)) === JSON.stringify(sortKeys(p.token_furigana))) {
      continue
    }
    rebuilt.push({ sentenceId: p.sentence_id, tiles, tokenFurigana, correct, text: p.text, was: p.answer?.primary ?? '' })
  }

  const { rows: bare } = await db.execute<{ id: string, text: string, level_id: string | null, translation: string | null, audio_text: string | null, audio_voice: string | null }>(sql`
    select s.id, s.text, s.level_id, s.audio_text, s.audio_voice,
      (select tr.text from sentence_translations tr where tr.sentence_id = s.id and tr.lang = 'en' order by tr.id limit 1) as translation
    from sentences s
    where s.source = 'tatoeba' and s.published and s.level_id is not null
      and not exists (select 1 from study_items si where si.sentence_id = s.id)
    order by s.id`)
  const fresh: NewExercise[] = []
  for (const line of bare) {
    const clip = sentenceClip({ id: line.id, text: line.text, audioText: line.audio_text, audioVoice: line.audio_voice })
    const built = wordOrderTiles(
      (tokensOf.get(line.id) ?? []).map(t => ({ surface: t.surface, charStart: t.char_start, furigana: t.furigana })),
      line.id
    )
    if (!line.level_id || !playable(built, stripPunctuation(line.text)))
      continue
    fresh.push({
      sentenceId: line.id,
      levelId: line.level_id,
      prompt: { kind: 'word-order', tokens: built.tiles, tokenFurigana: built.tokenFurigana, translation: line.translation, instruction: 'Put the words in order' },
      answer: { primary: built.correct, accepted: [built.correct, line.text] },
      assets: clip ? { audio: clip } : {}
    })
  }

  console.log(`${fresh.length} lines become word-order exercises; ${fresh.filter(f => !f.assets.audio).length} of them without a clip`)
  console.log(`${gaps.length} missing words in ${new Set(gaps.map(g => g.sentenceId)).size} lines; ${rebuilt.length} of ${prompts.length} word-order prompts rebuilt; ${wrong.length} still not spelling their sentence`)
  if (!write) {
    for (const r of rebuilt) console.log(`${r.was}\t-> ${r.correct}`)
    for (const w of wrong) console.log(`NOT WRITTEN\t${w}`)
    for (const f of fresh) console.log(`NEW\t${f.answer.primary}`)
    await connection.end()
    return
  }

  if (gaps.length === 0 && rebuilt.length === 0 && fresh.length === 0) {
    console.log('Nothing to write')
    await connection.end()
    return
  }
  const insertSql = `INSERT INTO sentence_tokens (id, sentence_id, index, surface, reading, word_id, char_start, char_end, furigana, alignment_confidence)
SELECT gen_random_uuid()::text, v.sentence_id, ${ADDED_TOKEN_INDEX} + v.at, v.t, NULL, NULL, v.at, v.at + length(v.t), jsonb_build_array(jsonb_build_object('t', v.t)), 1
FROM (VALUES
${gaps.map(g => `  (${sqlText(g.sentenceId)}, ${g.at}, ${sqlText(g.t)})`).join(',\n')}
) AS v(sentence_id, at, t)
JOIN sentences s ON s.id = v.sentence_id AND substr(s.text, v.at + 1, length(v.t)) = v.t
WHERE NOT EXISTS (
  SELECT 1 FROM sentence_tokens x
  WHERE x.sentence_id = v.sentence_id AND x.char_start < v.at + length(v.t) AND x.char_end > v.at
)
ON CONFLICT (sentence_id, index) DO NOTHING;`
  const updateSql = `UPDATE exercise_prompts p SET
  prompt = p.prompt || jsonb_build_object('tokens', v.tiles, 'tokenFurigana', v.furigana),
  answer = jsonb_build_object('primary', v.correct, 'accepted', jsonb_build_array(v.correct, s.text)),
  updated_at = now()
FROM (VALUES
${rebuilt.map(r => `  (${sqlText(r.sentenceId)}, ${sqlJsonb(r.tiles)}, ${sqlJsonb(r.tokenFurigana)}, ${sqlText(r.correct)})`).join(',\n')}
) AS v(sentence_id, tiles, furigana, correct)
JOIN sentences s ON s.id = v.sentence_id
JOIN study_items si ON si.sentence_id = s.id
JOIN study_item_facets f ON f.study_item_id = si.id
WHERE p.facet_id = f.id AND p.prompt->>'kind' = 'word-order'
  AND (p.prompt->'tokens', p.prompt->'tokenFurigana', p.answer)
    IS DISTINCT FROM (v.tiles, v.furigana, jsonb_build_object('primary', v.correct, 'accepted', jsonb_build_array(v.correct, s.text)));`
  const ids = (f: NewExercise) => `si-wo-${f.sentenceId}`
  const freshIds = fresh.map(f => `  (${sqlText(ids(f))}, ${sqlText(f.sentenceId)})`).join(',\n')
  const freshPrompts = fresh.map(f => `  (${sqlText(ids(f))}, ${sqlJsonb(f.prompt)}, ${sqlJsonb(f.answer)}, ${sqlJsonb(f.assets)})`).join(',\n')
  const freshSql = `-- New word-order exercises, made as import:word-order makes them: a sentence
-- study item, its usage facet and the prompt.
INSERT INTO study_items (id, language_id, kind, sentence_id, level_id, published, active)
SELECT v.id, s.language_id, 'sentence', s.id, s.level_id, true, true
FROM (VALUES
${freshIds}
) AS v(id, sentence_id)
JOIN sentences s ON s.id = v.sentence_id AND s.published
WHERE NOT EXISTS (SELECT 1 FROM study_items x WHERE x.sentence_id = s.id)
ON CONFLICT DO NOTHING;

INSERT INTO study_item_facets (id, study_item_id, facet, enabled, intro_order)
SELECT si.id || '-usage', si.id, 'usage', true, 3
FROM study_items si
WHERE si.id IN (${fresh.map(f => sqlText(ids(f))).join(', ')})
ON CONFLICT DO NOTHING;

INSERT INTO exercise_prompts (id, facet_id, template_id, language_id, prompt, answer, assets)
SELECT v.id || '-word-order', f.id, t.id, ${sqlText(LANGUAGE)}, v.prompt, v.answer, v.assets
FROM (VALUES
${freshPrompts}
) AS v(id, prompt, answer, assets)
JOIN study_item_facets f ON f.id = v.id || '-usage'
-- Templates are shared by every language: none has one.
JOIN exercise_templates t ON t.code = 'word-order'
ON CONFLICT DO NOTHING;

-- Where each new exercise sits in its level.
${curriculumOrderSql(`si.level_id in (${[...new Set(fresh.map(f => f.levelId))].map(sqlText).join(', ')})`)};`
  const name = `${nextSeedNumber(await readdir(SEEDS))}-tatoeba-gaps.sql`
  const gapsNote = `-- ${gaps.length} names and numbers the Tanaka Corpus never indexed, in ${new Set(gaps.map(g => g.sentenceId)).size} lines, as
-- tokens of their own. トムは生徒です stored は 生徒 です, so its word-order
-- exercise offered three tiles and took は生徒です as the right answer. A new
-- token sits at index ${ADDED_TOKEN_INDEX} + its position, as the review queue's do, with no
-- reading and no word, and only where the sentence still reads so there and
-- no token covers it.`
  const rebuiltNote = `-- ${rebuilt.length} word-order exercises rebuilt from their tokens in sentence order,
-- in place and only where they differ. Names a reviewer gave a reading sit at
-- index 1000 + their position, and exercises built in index order put them
-- last or left them out.`
  const freshNote = `-- ${fresh.length} lines that now have enough tiles for a word-order exercise, which
-- they could not have while their names and numbers had no token.`
  const body = `-- Tatoeba lines. Generated by \`pnpm -C nihongo/backend seed:tatoeba-gaps -- --write\`.
-- Idempotent.
--
${[gaps.length > 0 && gapsNote, rebuilt.length > 0 && rebuiltNote, fresh.length > 0 && freshNote].filter(Boolean).join('\n--\n')}

${[gaps.length > 0 && insertSql, rebuilt.length > 0 && updateSql, fresh.length > 0 && freshSql].filter(Boolean).join('\n\n')}
`
  await writeFile(path.join(SEEDS, name), body)
  console.log(`Wrote src/db/seeds/${name}`)
  await connection.end()
}

/** Key order is not meaning: jsonb sorts keys, a JS object keeps insertion order. */
function sortKeys(value: unknown): unknown {
  if (Array.isArray(value))
    return value.map(sortKeys)
  if (value === null || typeof value !== 'object')
    return value
  return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, sortKeys(v)]))
}

void main()
