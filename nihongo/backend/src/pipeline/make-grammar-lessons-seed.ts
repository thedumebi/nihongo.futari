/* eslint-disable no-console */
/**
 * Write the next numbered seeds carrying one level of the linked grammar
 * curriculum.
 *
 *   pnpm -C nihongo/backend seed:grammar-lessons -- n5
 *
 * Reads `pipeline/data/grammar/<level>/chNN.ts` and refuses to write anything
 * while `check:grammar-lessons` fails.
 *
 * It writes two files:
 * - `NNN-grammar-<level>.sql`: the content.
 * - `NNN+1-grammar-<level>-quiz.seed.ts`: derives the lesson quiz from the
 *   new example sentences and mistakes, once their tokens exist.
 *
 * What the content seed does, for every lesson in the level's spine:
 * - **Upserts the point by slug**, as `status = 'draft'` with a pending
 *   admin-review row. Approving it clears the draft, as for every grammar
 *   point.
 * - **Rebuilds its parts.** Formations, mistakes, sentence links, its
 *   `builds-on` relation and its quiz are DELETED and re-inserted, so the
 *   lesson is exactly what the data file says. Other relations (contrasts)
 *   are left alone.
 * - **Sentences and tokens.** Its sentences are upserted by id with their
 *   tokens, cut by `glossLine` exactly as every page renders them.
 * - **Places it** in its chapter (`curriculum_units`, code `<level>-chNN`)
 *   and in course order.
 *
 * Points of the level that are NOT in the spine are unpublished. They are
 * not deleted, so nothing a learner did with them is lost.
 *
 * A seed runs once per filename. To revise a lesson after it has shipped,
 * change the data and generate again: the new pair of files rebuilds every
 * lesson of the level from the data, so a re-run is the same end state.
 */
import { connection } from '@nihongo/shared/db'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import type { AuthoredChapter, AuthoredLesson, AuthoredSentence } from './data/grammar/types.js'

import { tokenise, tokensSql, wordIdsByForm } from '../lib/authored-tokens.js'
import { lessonsInOrder } from '../lib/grammar-lesson-checks.js'
import { glossary } from '../services/glossary.service.js'
import { checkGrammarLessons } from './check-grammar-lessons.js'
import { loadGrammarChapters } from './data/grammar/index.js'

const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')
const LANGUAGE = 'lang-ja'

const q = (value: string) => `'${value.replace(/'/g, '\'\'')}'`
const qn = (value: string | null | undefined) => value === null || value === undefined || value === '' ? 'NULL' : q(value)
/** A grammar point's id, found by slug: a kept lesson keeps whatever id it already had. */
const pointId = (slug: string) => `(SELECT id FROM grammar_points WHERE language_id = ${q(LANGUAGE)} AND slug = ${q(slug)})`

interface Placed {
  chapter: AuthoredChapter
  lesson: AuthoredLesson
  position: number
}

/** Sentence ids are stable per lesson and role, so a re-generated seed updates rather than duplicates. */
function sentenceRows(level: string, lesson: AuthoredLesson): Array<{ id: string, role: 'before' | 'after' | 'example', sort: number, s: AuthoredSentence }> {
  const base = `sent-${level}-${lesson.slug}`
  return [
    ...(lesson.before ? [{ id: `${base}-before`, role: 'before' as const, sort: 0, s: lesson.before }] : []),
    { id: `${base}-after`, role: 'after' as const, sort: 0, s: lesson.after },
    ...lesson.examples.map((s, i) => ({ id: `${base}-ex${i + 1}`, role: 'example' as const, sort: i, s }))
  ]
}

function lessonSql(level: string, levelId: string, { chapter, lesson, position }: Placed): string[] {
  const id = pointId(lesson.slug)
  const out: string[] = [`-- ${level.toUpperCase()} ${chapter.number}. ${lesson.slug}`]

  out.push(`INSERT INTO grammar_points (id, language_id, slug, title, pattern, level_id, category, register, meaning_short, meaning_long, nuance, status, published, sort_index)
VALUES (${q(`gp-${level}-${lesson.slug}`)}, ${q(LANGUAGE)}, ${q(lesson.slug)}, ${q(lesson.title)}, ${q(lesson.pattern)}, ${q(levelId)}, ${q(lesson.category)}, ${qn(lesson.register)}, ${q(lesson.meaningShort)}, ${q(lesson.explanation)}, ${qn(lesson.nuance)}, 'draft', true, ${position})
ON CONFLICT (language_id, slug) DO UPDATE SET
  title = EXCLUDED.title, pattern = EXCLUDED.pattern, level_id = EXCLUDED.level_id, category = EXCLUDED.category,
  register = EXCLUDED.register, meaning_short = EXCLUDED.meaning_short, meaning_long = EXCLUDED.meaning_long,
  nuance = EXCLUDED.nuance, status = 'draft', published = true, reviewed_by = NULL, reviewed_at = NULL,
  sort_index = EXCLUDED.sort_index, updated_at = now();`)

  // The lesson's parts, rebuilt from the data. Its quiz goes too: every
  // derived question is cut from a sentence or a mistake that is replaced here.
  out.push(`DELETE FROM exercise_prompts WHERE facet_id IN (
  SELECT f.id FROM study_item_facets f JOIN study_items si ON si.id = f.study_item_id WHERE si.grammar_point_id = ${id});
DELETE FROM grammar_formations WHERE grammar_point_id = ${id};
DELETE FROM grammar_mistakes WHERE grammar_point_id = ${id};
DELETE FROM grammar_point_sentences WHERE grammar_point_id = ${id};
DELETE FROM grammar_relations WHERE from_id = ${id} AND kind = 'builds-on';`)

  if (lesson.formations.length > 0) {
    out.push(`INSERT INTO grammar_formations (id, grammar_point_id, attaches_to, rule_template, example, sort_index) VALUES
${lesson.formations.map((f, i) => `  (${q(`gf-${level}-${lesson.slug}-${i + 1}`)}, ${id}, ${q(f.attachesTo)}, ${q(f.rule)}, ${qn(f.example)}, ${i})`).join(',\n')}
ON CONFLICT (id) DO UPDATE SET grammar_point_id = EXCLUDED.grammar_point_id, attaches_to = EXCLUDED.attaches_to,
  rule_template = EXCLUDED.rule_template, example = EXCLUDED.example, sort_index = EXCLUDED.sort_index;`)
  }

  out.push(`INSERT INTO grammar_mistakes (id, grammar_point_id, wrong, "right", why_wrong, sort_index) VALUES
${lesson.mistakes.map((m, i) => `  (${q(`gm-${level}-${lesson.slug}-${i + 1}`)}, ${id}, ${q(m.wrong)}, ${q(m.right)}, ${q(m.why)}, ${i})`).join(',\n')}
ON CONFLICT (id) DO UPDATE SET grammar_point_id = EXCLUDED.grammar_point_id, wrong = EXCLUDED.wrong,
  "right" = EXCLUDED."right", why_wrong = EXCLUDED.why_wrong, sort_index = EXCLUDED.sort_index;`)

  const rows = sentenceRows(level, lesson)
  out.push(`INSERT INTO sentences (id, language_id, text, reading_kana, level_id, source, published) VALUES
${rows.map(r => `  (${q(r.id)}, ${q(LANGUAGE)}, ${q(r.s.t)}, ${q(r.s.r)}, ${q(levelId)}, 'authored', true)`).join(',\n')}
ON CONFLICT (id) DO UPDATE SET text = EXCLUDED.text, reading_kana = EXCLUDED.reading_kana, level_id = EXCLUDED.level_id, published = true, updated_at = now();
INSERT INTO sentence_translations (id, sentence_id, lang, text, source) VALUES
${rows.map(r => `  (${q(`st-${r.id}`)}, ${q(r.id)}, 'en', ${q(r.s.e)}, 'authored')`).join(',\n')}
ON CONFLICT (id) DO UPDATE SET text = EXCLUDED.text, updated_at = now();
INSERT INTO grammar_point_sentences (grammar_point_id, sentence_id, role, sort_index) VALUES
${rows.map(r => `  (${id}, ${q(r.id)}, ${q(r.role)}, ${r.sort})`).join(',\n')}
ON CONFLICT DO NOTHING;`)

  if (lesson.buildsOn) {
    const target = lesson.buildsOn.includes(':') ? lesson.buildsOn.split(':')[1]! : lesson.buildsOn
    out.push(`INSERT INTO grammar_relations (from_id, to_id, kind, note)
SELECT ${id}, ${pointId(target)}, 'builds-on', ${q(lesson.bridge)}
WHERE ${pointId(target)} IS NOT NULL
ON CONFLICT (from_id, to_id, kind) DO UPDATE SET note = EXCLUDED.note, updated_at = now();`)
  }

  return out
}

async function main(): Promise<void> {
  const level = process.argv.slice(2).find(a => /^n[1-5]$/.test(a))
  if (!level)
    throw new Error('Name the level: seed:grammar-lessons -- n5')
  const levelId = `lvl-ja-${level}`

  const all = await loadGrammarChapters()
  const { problems } = await checkGrammarLessons(all, level)
  if (problems.length > 0) {
    for (const p of problems) console.log(`✗ ${p}`)
    throw new Error(`${problems.length} problem(s); fix them with check:grammar-lessons first`)
  }

  const placed: Placed[] = lessonsInOrder(all)
    .filter(l => l.chapter.level.toLowerCase() === level)
    .map((l, i) => ({ chapter: l.chapter, lesson: l.lesson, position: i + 1 }))
  if (placed.length === 0)
    throw new Error(`No ${level} chapters in pipeline/data/grammar/${level}`)
  const chapters = [...new Set(placed.map(p => p.chapter))]
  const slugs = placed.map(p => q(p.lesson.slug)).join(', ')

  const statements: string[] = []

  // Chapters: one unit each, which the lesson path shows as a section.
  statements.push(`INSERT INTO curriculum_units (id, language_id, level_id, code, title, description, published, sort_index) VALUES
${chapters.map((c) => {
  const code = `${level}-ch${String(c.number).padStart(2, '0')}`
  return `  (${q(`unit-ja-${code}`)}, ${q(LANGUAGE)}, ${q(levelId)}, ${q(code)}, ${q(c.title)}, ${q(c.arc)}, true, ${100 + c.number})`
}).join(',\n')}
ON CONFLICT (language_id, code) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, published = true, sort_index = EXCLUDED.sort_index, updated_at = now();`)

  for (const p of placed)
    statements.push(...lessonSql(level, levelId, p))

  // Tokens, cut now by the same glossLine every page renders with.
  const g = await glossary('ja')
  const ids = await wordIdsByForm()
  const sentences = placed.flatMap(p => sentenceRows(level, p.lesson))
  statements.push(tokensSql(sentences.map(s => s.id), sentences.flatMap(s => tokenise(s.id, s.s.t, s.s.r, g, ids))))

  // Study items: one per lesson, a usage facet, and the meaning question.
  statements.push(`INSERT INTO study_items (id, language_id, kind, grammar_point_id, level_id, sort_index, published, active)
SELECT 'si-'||g.id, g.language_id, 'grammar', g.id, g.level_id, g.sort_index, true, true
FROM grammar_points g
WHERE g.language_id = ${q(LANGUAGE)} AND g.slug IN (${slugs})
ON CONFLICT (id) DO NOTHING;
UPDATE study_items si SET published = true, active = true, level_id = g.level_id
FROM grammar_points g
WHERE si.grammar_point_id = g.id AND g.language_id = ${q(LANGUAGE)} AND g.slug IN (${slugs})
  AND (NOT si.published OR NOT si.active OR si.level_id IS DISTINCT FROM g.level_id);
INSERT INTO study_item_facets (id, study_item_id, facet, enabled, weight, intro_order)
SELECT 'sif-'||si.id||'-usage', si.id, 'usage', true, 1, 0
FROM study_items si JOIN grammar_points g ON g.id = si.grammar_point_id
WHERE g.language_id = ${q(LANGUAGE)} AND g.slug IN (${slugs})
ON CONFLICT (study_item_id, facet) DO NOTHING;
INSERT INTO exercise_prompts (id, facet_id, template_id, language_id, prompt, answer, distractors, status)
SELECT
  'ep-'||f.id, f.id, 'tpl-mcq', g.language_id,
  jsonb_build_object('kind', 'grammar', 'character', g.title, 'pattern', g.pattern,
                     'instruction', 'What does this pattern mean?'),
  jsonb_build_object('primary', g.meaning_short, 'accepted', jsonb_build_array(g.meaning_short)),
  (SELECT jsonb_agg(m) FROM (
     SELECT o.meaning_short AS m FROM grammar_points o
     WHERE o.language_id = g.language_id AND o.level_id = g.level_id AND o.published
       AND o.id <> g.id AND o.meaning_short <> g.meaning_short
     ORDER BY md5(o.id || g.id) LIMIT 3) picked),
  'published'
FROM study_item_facets f
JOIN study_items si ON si.id = f.study_item_id
JOIN grammar_points g ON g.id = si.grammar_point_id
WHERE f.facet = 'usage' AND g.language_id = ${q(LANGUAGE)} AND g.slug IN (${slugs})
ON CONFLICT (id) DO UPDATE SET prompt = EXCLUDED.prompt, answer = EXCLUDED.answer, distractors = EXCLUDED.distractors, status = 'published';`)

  // Chapter membership, rebuilt: the level's grammar leaves whatever unit it
  // was in and joins its chapter, in course order.
  statements.push(`DELETE FROM curriculum_unit_items cui USING study_items si, grammar_points g
WHERE cui.study_item_id = si.id AND si.grammar_point_id = g.id AND g.level_id = ${q(levelId)};
INSERT INTO curriculum_unit_items (unit_id, study_item_id, sort_index) VALUES
${placed.map(p => `  (${q(`unit-ja-${level}-ch${String(p.chapter.number).padStart(2, '0')}`)}, (SELECT si.id FROM study_items si WHERE si.grammar_point_id = ${pointId(p.lesson.slug)}), ${p.position})`).join(',\n')}
ON CONFLICT DO NOTHING;`)

  // The old lessons of this level that the spine does not keep.
  statements.push(`UPDATE study_items si SET published = false
FROM grammar_points g
WHERE si.grammar_point_id = g.id AND g.level_id = ${q(levelId)} AND g.slug NOT IN (${slugs}) AND si.published;
UPDATE grammar_points SET published = false, updated_at = now()
WHERE level_id = ${q(levelId)} AND slug NOT IN (${slugs}) AND published;`)

  // One pending review per lesson, carrying what the reviewer needs to judge
  // the link: the callback, the bridge and the pair.
  statements.push(`INSERT INTO content_review_queue (id, language_id, target_table, target_id, change_type, proposed, origin, priority, status) VALUES
${placed.map(p => `  (${q(`crq-curriculum-${p.lesson.slug}-${Date.now().toString(36)}`)}, ${q(LANGUAGE)}, 'grammar_points', ${pointId(p.lesson.slug)}, 'update', ${q(JSON.stringify({
  curriculum: true,
  chapter: `${p.chapter.number}. ${p.chapter.title}`,
  title: p.lesson.title,
  pattern: p.lesson.pattern,
  meaningShort: p.lesson.meaningShort,
  buildsOn: p.lesson.buildsOn,
  bridge: p.lesson.bridge,
  before: p.lesson.before?.t ?? null,
  after: p.lesson.after.t
}))}::jsonb, 'ai', ${p.position}, 'pending')`).join(',\n')}
ON CONFLICT DO NOTHING;`)

  const files = (await readdir(SEEDS)).filter(f => /^\d{3}-/.test(f)).sort()
  const next = Number.parseInt(files.at(-1)?.slice(0, 3) ?? '0', 10) + 1
  const pad = (n: number) => String(n).padStart(3, '0')
  const sqlName = `${pad(next)}-grammar-${level}.sql`
  const quizName = `${pad(next + 1)}-grammar-${level}-quiz.seed.ts`

  const header = `-- The ${level.toUpperCase()} grammar curriculum, linked: ${placed.length} lessons in ${chapters.length} chapters.
--
-- Generated by \`pnpm -C nihongo/backend seed:grammar-lessons -- ${level}\` from
-- backend/src/pipeline/data/grammar/${level}. Do not edit: change the data and
-- generate a new seed. Every lesson passed check:grammar-lessons first.
--
-- Each lesson builds on one earlier lesson (grammar_relations 'builds-on',
-- the bridge in its note) and carries a before/after pair (sentence roles
-- 'before' and 'after'). Lessons arrive as drafts with a pending review.
-- ${level.toUpperCase()} points not in the spine are unpublished, not deleted.
-- The quiz is derived by ${quizName}, which runs next.
`
  await writeFile(path.join(SEEDS, sqlName), `${header}\n${statements.join('\n\n')}\n`)
  await writeFile(path.join(SEEDS, quizName), `/**
 * Quiz questions for the ${level.toUpperCase()} curriculum lessons in ${sqlName}, which sorts first.
 *
 * Generated by \`seed:grammar-lessons\`.
 */
import { deriveQuizPrompts } from './lib/derive-quiz-prompts.js'

export async function run(): Promise<void> {
  await deriveQuizPrompts()
}
`)
  console.log(`Wrote ${sqlName} and ${quizName}: ${placed.length} lessons, ${chapters.length} chapters, ${sentences.length} sentences.`)
}

main()
  .catch((err) => {
    console.error('Failed:', err instanceof Error ? err.message : err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
