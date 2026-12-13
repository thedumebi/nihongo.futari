/* eslint-disable no-console */
import db, { connection } from '@nihongo/shared/db'
import { classifyPitch, classifyVerb, conjugate, countMorae } from '@nihongo/shared/lib'
import { sql } from 'drizzle-orm'
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import type { LevelCode, ListLine, ListWord } from './lib/list-words.js'
import type { JmdictEntry } from './sources/jmdict.js'

import { voiceForClip, wordAudioPath } from '../lib/audio-key.js'
import { DATASETS, ensureDataset } from './fetch.js'
import { listKeys } from './lib/bucket.js'
import { curriculumOrderSql } from './lib/curriculum-order.js'
import { jlptKeys } from './lib/jlpt-match.js'
import { entryRank, isCommonEntry, LEVELS, listWordPicker } from './lib/list-words.js'
import { nextSeedNumber } from './lib/seed-number.js'
import { sqlJsonb, sqlText } from './lib/sql.js'
import { loadJlptLevel } from './sources/jlpt-levels.js'
import { parseJmdict } from './sources/jmdict.js'

/**
 * Bring in the JLPT list words the dictionary never took in, as cards.
 *
 *   pnpm -C nihongo/backend seed:list-words                 the words
 *   pnpm -C nihongo/backend audio:words                     their clips
 *   pnpm -C nihongo/backend seed:clip-audio                 which clips exist
 *   pnpm -C nihongo/backend seed:list-words -- --listening  their listening cards
 *
 * Which words: lib/list-words. Each becomes what every other list word is:
 * a dictionary entry (forms, senses, kanji, pitch) at its level, and a study
 * item with a meaning card (pick the English) and a reading card (type the
 * kana), plus the four conjugation drills for an N5 verb, gated on the
 * lessons as the others are. Listening and dictation need the clip, so they
 * come second, from the bucket, like seed:listening.
 *
 * Also gives a study item to a list word the dictionary has, at a level, but
 * never made a card of (その, また: added for the speeches, levelled later).
 *
 * Prompts are written in the shape every card has now, not the importers'
 * first shape, which later seeds filled in (gloss, wordAudio, introWord).
 * Ids and wrong answers are derived from the ent_seq, so a re-run writes the
 * same seed; the seed itself changes nothing a second time.
 */

const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')
const LANGUAGE = 'lang-ja'
const LEVEL_DATASETS = { N5: DATASETS.jlptN5, N4: DATASETS.jlptN4, N3: DATASETS.jlptN3, N2: DATASETS.jlptN2, N1: DATASETS.jlptN1 }
const levelId = (code: LevelCode) => `lvl-ja-${code.toLowerCase()}`
const CHOICES = 3

/**
 * Lines the matcher cannot open, read by hand: a verb listed with する
 * (コピーする), an adverb with its と (ゆっくりと), a word no line names but
 * one that does would cut in two (いくつか, once いくつ is a word), a spelling the dictionary
 * lacks (真中 for 真ん中), fields swapped (いただく|頂く), or a kana line for
 * a word JMdict does not mark as usually kana (かじる 齧る). Each was the one
 * entry with that spelling. Left out, though they look like it: 遣い and 沿い
 * (the suffixes, not つかい "errand"), どころか and だと (grammar lessons),
 * and three whose other spellings would take a common word in every sentence:
 * びら (also written 枚), まさしく (正しく), しめた (占めた).
 */
const BY_HAND: ReadonlyArray<readonly [LevelCode, number, string]> = [
  ['N5', 1050590, 'コピー'],
  ['N5', 1013050, 'ゆっくり'],
  ['N4', 1257040, 'けんか'],
  ['N4', 1587290, 'いただく'],
  ['N4', 1200220, 'けが'],
  ['N4', 1077550, 'チェック'],
  ['N4', 1226360, 'びっくり'],
  ['N4', 1219970, 'いくつか'],
  ['N4', 1001180, 'おいでになる'],
  ['N4', 2015610, 'もうすぐ'],
  ['N4', 1604350, '真ん中'],
  ['N3', 2234080, 'けち'],
  ['N3', 1270680, 'ごめんなさい'],
  ['N3', 2825960, 'できれば'],
  ['N3', 1008960, 'どうぞよろしく'],
  ['N2', 1568910, 'あぶる'],
  ['N2', 2149180, 'いってまいります'],
  ['N2', 2411600, 'おかけください'],
  ['N2', 1001900, 'おかまいなく'],
  ['N2', 1002360, 'おまちどおさま'],
  ['N2', 1647360, 'おめでたい'],
  ['N2', 1610640, 'かじる'],
  ['N2', 1590710, 'かるた'],
  ['N2', 2008040, 'こうして'],
  ['N2', 1004510, 'こちらこそ'],
  ['N2', 1004610, 'こないだ'],
  ['N2', 2547920, 'そのころ'],
  ['N2', 1006850, 'そのため'],
  ['N2', 1585010, 'ねじ'],
  ['N2', 1303280, '惨め'],
  ['N2', 1537780, 'やたら'],
  ['N2', 1612950, 'やっつける'],
  ['N1', 1567270, 'こじれる'],
  ['N1', 1270770, 'ごらんなさい'],
  ['N1', 1565710, 'さえずる'],
  ['N1', 1394760, 'さほど'],
  ['N1', 1394700, 'さも'],
  ['N1', 1506000, 'しかしながら'],
  ['N1', 1594160, 'しきたり'],
  ['N1', 1178980, 'けがらわしい'],
  ['N1', 1599150, 'とりわけ'],
  ['N1', 1599170, 'とろける'],
  ['N1', 1375630, 'なるたけ'],
  ['N1', 1188460, 'なんなり'],
  ['N1', 1009890, 'ねじまわし'],
  ['N1', 1412980, '大まか'],
  ['N1', 1391600, 'おだてる'],
  ['N1', 1372890, 'かさばる'],
  ['N1', 1372880, 'かさむ'],
  ['N1', 1222350, 'かぶれる'],
  ['N1', 1591160, '兆し'],
  ['N1', 1573440, 'きしむ'],
  ['N1', 1254160, 'きまりわるい'],
  ['N1', 1000260, 'あくどい'],
  ['N1', 1572680, 'あつらえる'],
  ['N1', 2007210, 'ありふれる'],
  ['N1', 1006410, 'ずぶぬれ'],
  ['N1', 1298930, 'すれちがい'],
  ['N1', 1006720, 'そこら'],
  ['N1', 1406080, 'それゆえ'],
  ['N1', 1567230, 'つねる'],
  ['N1', 1598070, 'つぶら'],
  ['N1', 1580150, 'できもの'],
  ['N1', 1471740, 'ばかばかしい'],
  ['N1', 1603220, 'へりくだる'],
  ['N1', 1012100, 'まごつく'],
  ['N1', 2017470, 'まみれ'],
  ['N1', 1259180, 'みすぼらしい'],
  ['N1', 1568540, 'むしる'],
  ['N1', 1012710, 'もろに'],
  ['N1', 1260440, 'やりとおす'],
  ['N1', 1260430, 'やりとげる'],
  ['N1', 1605970, 'よって'],
  ['N1', 1601030, 'はまる'],
  ['N1', 1010470, 'ひいては']
]

/**
 * List words left out because the glossary cannot tell them from the commoner
 * thing their spelling also is, and a wrong gloss is worse than none:
 * しまった "darn it!" would take every 〜てしまった, and ところで "by the way"
 * every 〜たところで "even if" and こんなところで; ことに "especially" every
 * ことに (こと + に), ことにほかならない among them. And ぽい, met only as
 * っぽい, whose lesson pattern stops being one once its tail is a word.
 */
const LEFT_OUT = new Set([1005600, 1343110, 2083720, 1328650])

/**
 * Nor a word shown as one kanji, bar 足 "foot". The lists name ~110 of them,
 * nearly all a piece of other words (～化, 再～, ～回) or a stem (勝, 長,
 * 重), and each would claim its kanji in every line: 勝って, 長く and 重ねて
 * fall back to their verb only when nothing shorter matches exactly. Counted
 * forms (三回) are glossed already, and the grammar course teaches counters.
 */
const ONE_KANJI_KEPT = new Set([1404630])
const oneKanji = (form: string) => [...form].length === 1 && /\p{Script=Han}/u.test(form)

/** Shown as the list's other spelling: じゃ alone is the じゃ of じゃない. */
const SHOWN_AS = new Map([[1005900, 'じゃあ']])

/** The N5 drills, each unlocked by the lesson that teaches the form. */
const DRILLS = [
  { form: 'masu' as const, label: 'polite (〜ます)', lesson: 'masu' },
  { form: 'te' as const, label: 'te-form (〜て)', lesson: 'te-form-godan' },
  { form: 'ta' as const, label: 'plain past (〜た)', lesson: 'ta-form' },
  { form: 'nai' as const, label: 'plain negative (〜ない)', lesson: 'nai' }
]

const arr = (values: readonly string[]) => values.length === 0 ? `'{}'::text[]` : `ARRAY[${values.map(sqlText).join(', ')}]::text[]`
const audioOf = (entSeq: number) => `/audio/words/${entSeq}.m4a`
const seedOf = (text: string) => createHash('sha256').update(text).digest().readUInt32BE(0)

/** Three wrong answers from the pool, the same ones every run. */
function wrongAnswers(pool: readonly string[], answer: string, key: string): string[] {
  const out: string[] = []
  for (let k = 0; pool.length > 0 && out.length < CHOICES && k < 50; k++) {
    const pick = pool[seedOf(`${key}:${k}`) % pool.length]!
    if (pick !== answer && !out.includes(pick))
      out.push(pick)
  }
  // A card with fewer choices than the rest is a broken card, not a short one.
  if (out.length < CHOICES)
    throw new Error(`${key}: only ${out.length} wrong answers for "${answer}" from a pool of ${pool.length}`)
  return out
}

/** Text for a `--` comment line: a newline would end the comment early. */
const commentText = (text: string) => text.replace(/[\r\n]+/g, ' ')

interface Card {
  entSeq: number
  level: LevelCode
  form: string
  reading: string
  gloss: string
  pos: readonly string[]
}

async function rows<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const res = await db.execute(query)
  return ((res as { rows?: unknown }).rows ?? res) as T[]
}

async function pitchTable(): Promise<Map<string, number[]>> {
  const { filePath } = await ensureDataset(DATASETS.kanjium)
  const accents = new Map<string, number[]>()
  for (const line of (await readFile(filePath, 'utf8')).split('\n')) {
    const [expression, readingField, raw] = line.split('\t')
    if (!expression || !raw)
      continue
    const positions = raw.split(',').map(p => Number.parseInt(p.trim(), 10)).filter(n => Number.isFinite(n) && n >= 0)
    if (positions.length > 0)
      accents.set(`${expression}|${readingField || expression}`, positions)
  }
  return accents
}

function pitchOf(accents: Map<string, number[]>, form: string, reading: string): unknown[] {
  const positions = accents.get(`${form}|${reading}`) ?? accents.get(`${reading}|${reading}`)
  const morae = countMorae(reading)
  return positions && morae > 0 ? [{ reading, positions, pattern: classifyPitch(positions[0]!, morae) }] : []
}

function wordSql(w: ListWord, accents: Map<string, number[]>): string {
  const { entry } = w
  const id = `w-jmdict-${entry.entSeq}`
  const rank = entryRank(entry)
  const forms = [
    ...entry.kanji.map((k, i) => `  (${sqlText(`${id}-k${i}`)}, ${sqlText(id)}, ${sqlText(k.form)}, 'kanji', ${k.common}, ${arr(k.tags)}, ${i})`),
    ...entry.readings.map((r, i) => `  (${sqlText(`${id}-r${i}`)}, ${sqlText(id)}, ${sqlText(r.form)}, 'kana', ${r.common}, ${arr(r.tags)}, ${100 + i})`)
  ]
  const senses = entry.senses.map((s, i) => `  (${sqlText(`${id}-s${i}`)}, ${sqlText(id)}, ${i}, ${sqlJsonb(s.glosses.map(text => ({ lang: 'en', text })))}, ${arr(s.pos)}, ${arr(s.fields)}, ${arr(s.misc)}, ${arr(s.dialect)}, ${s.info ? sqlText(s.info) : 'NULL'}, ${arr(s.restrictedToForms)}, ${arr(s.crossRefs)}, ${arr(s.antonyms)})`)
  const loans = entry.senses.flatMap((s, i) => s.loanSources.map((l, j) => `  (${sqlText(`${id}-s${i}-l${j}`)}, ${sqlText(`${id}-s${i}`)}, ${sqlText(l.lang)}, ${l.text ? sqlText(l.text) : 'NULL'}, ${l.wasei}, ${l.partial})`))
  const guard = `WHERE EXISTS (SELECT 1 FROM words WHERE id = ${sqlText(id)})`
  return [
    `-- ${commentText(`${w.form} ${w.reading} · ${entry.senses[0]?.glosses[0] ?? ''} · ${w.lines.join('; ')}`)}
INSERT INTO words (id, language_id, ent_seq, primary_form, primary_reading, level_id, frequency_rank, is_common, pitch_accent, published, source_id, source_ref, source_hash)
VALUES (${sqlText(id)}, ${sqlText(LANGUAGE)}, ${entry.entSeq}, ${sqlText(w.form)}, ${sqlText(w.reading)}, ${sqlText(levelId(w.level))}, ${rank ?? 'NULL'}, ${isCommonEntry(entry)}, ${sqlJsonb(pitchOf(accents, w.form, w.reading))}, true, 'imp-jmdict', ${sqlText(String(entry.entSeq))}, ${sqlText(`${entry.entSeq}:${entry.senses.length}`)})
ON CONFLICT (language_id, ent_seq) DO NOTHING;`,
    `INSERT INTO word_forms (id, word_id, form, kind, is_common, tags, sort_index)
SELECT v.* FROM (VALUES
${forms.join(',\n')}
) AS v(id, word_id, form, kind, is_common, tags, sort_index)
${guard}
ON CONFLICT (id) DO NOTHING;`,
    `INSERT INTO word_senses (id, word_id, sort_index, glosses, pos, fields, misc, dialect, info, restricted_to_forms, cross_refs, antonyms)
SELECT v.* FROM (VALUES
${senses.join(',\n')}
) AS v(id, word_id, sort_index, glosses, pos, fields, misc, dialect, info, restricted_to_forms, cross_refs, antonyms)
${guard}
ON CONFLICT (id) DO NOTHING;`,
    ...(loans.length
      ? [`INSERT INTO word_sense_sources (id, sense_id, source_lang, source_text, is_wasei, partial)
SELECT v.* FROM (VALUES
${loans.join(',\n')}
) AS v(id, sense_id, source_lang, source_text, is_wasei, partial)
${guard}
ON CONFLICT (id) DO NOTHING;`]
      : [])
  ].join('\n\n')
}

/** The study item, its meaning and reading cards, and an N5 verb's drills. */
function cardSql(c: Card, pool: readonly string[]): string {
  const item = `si-w-${c.entSeq}`
  const audio = { audio: audioOf(c.entSeq), wordAudio: audioOf(c.entSeq) }
  const prompts: string[] = [
    `(${sqlText(`${item}-meaning-mcq`)}, ${sqlText(`${item}-meaning`)}, 'mcq', 1, ${sqlJsonb({ kind: 'word', word: c.form, reading: c.reading, instruction: 'What does this mean?' })}, ${sqlJsonb({ primary: c.gloss, accepted: [c.gloss] })}, ${sqlJsonb(wrongAnswers(pool, c.gloss, `mcq:${c.entSeq}`))}, ${sqlJsonb(audio)}, NULL)`,
    `(${sqlText(`${item}-reading-input`)}, ${sqlText(`${item}-reading`)}, 'reading-input', 1, ${sqlJsonb({ kind: 'word', word: c.form, gloss: c.gloss, instruction: 'Type the reading in kana' })}, ${sqlJsonb({ primary: c.reading, accepted: [c.reading] })}, '[]'::jsonb, ${sqlJsonb(audio)}, NULL)`
  ]
  const facets = [`(${sqlText(`${item}-meaning`)}, 'meaning', 0)`, `(${sqlText(`${item}-reading`)}, 'reading', 1)`]

  const verbClass = c.level === 'N5' ? classifyVerb(c.pos) : null
  const drills = verbClass ? DRILLS.map(d => ({ ...d, result: conjugate({ surface: c.form, reading: c.reading, verbClass }, d.form) })) : []
  if (verbClass && drills.every(d => d.result)) {
    facets.push(`(${sqlText(`${item}-production`)}, 'production', 2)`)
    drills.forEach((d, i) => prompts.push(`(${sqlText(`${item}-production-${d.form}`)}, ${sqlText(`${item}-production`)}, 'conjugation-drill', ${i + 1}, ${sqlJsonb({ kind: 'conjugation', word: c.form, gloss: c.gloss, reading: c.reading, verbClass, targetForm: d.form, instruction: `Give the ${d.label}` })}, ${sqlJsonb({ primary: d.result!.surface, accepted: [d.result!.surface, d.result!.reading] })}, '[]'::jsonb, ${sqlJsonb({ wordAudio: audioOf(c.entSeq) })}, ${sqlText(d.lesson)})`))
  }

  return `-- ${commentText(`${c.form} ${c.reading} · ${c.gloss}`)}
INSERT INTO study_items (id, language_id, kind, word_id, level_id, published, active)
SELECT ${sqlText(item)}, ${sqlText(LANGUAGE)}, 'word', w.id, w.level_id, true, true
FROM words w
WHERE w.language_id = ${sqlText(LANGUAGE)} AND w.ent_seq = ${c.entSeq} AND w.level_id IS NOT NULL
ON CONFLICT DO NOTHING;

INSERT INTO study_item_facets (id, study_item_id, facet, enabled, intro_order)
SELECT v.id, ${sqlText(item)}, v.facet, true, v.intro_order
FROM (VALUES ${facets.join(', ')}) AS v(id, facet, intro_order)
WHERE EXISTS (SELECT 1 FROM study_items WHERE id = ${sqlText(item)})
ON CONFLICT DO NOTHING;

INSERT INTO exercise_prompts (id, facet_id, template_id, language_id, version, prompt, answer, distractors, assets, requires_grammar_point_id)
SELECT v.id, v.facet_id, t.id, ${sqlText(LANGUAGE)}, v.version, v.prompt, v.answer, v.distractors, v.assets, g.id
FROM (VALUES
  ${prompts.join(',\n  ')}
) AS v(id, facet_id, template, version, prompt, answer, distractors, assets, lesson)
JOIN exercise_templates t ON t.code = v.template
LEFT JOIN grammar_points g ON g.language_id = ${sqlText(LANGUAGE)} AND g.slug = v.lesson
WHERE EXISTS (SELECT 1 FROM study_item_facets WHERE id = v.facet_id)
ON CONFLICT DO NOTHING;`
}

async function writeSeed(slug: string, header: string, statements: string[]): Promise<void> {
  const name = `${nextSeedNumber(await readdir(SEEDS))}-${slug}.sql`
  await writeFile(path.join(SEEDS, name), `${header}\n\n${statements.join('\n\n')}\n`)
  console.log(`Wrote src/db/seeds/${name}`)
}

/** Every published word card's headline gloss, by level: the wrong answers come from the same level. */
async function glossPools(extra: ReadonlyArray<{ level: LevelCode, gloss: string }>): Promise<Map<LevelCode, string[]>> {
  const existing = await rows<{ code: LevelCode, gloss: string }>(sql`
    select l.code, s.glosses->0->>'text' as gloss
    from content.study_items si
    join content.words w on w.id = si.word_id
    join content.language_levels l on l.id = w.level_id
    join content.word_senses s on s.word_id = w.id and s.sort_index = 0
    where si.published and si.kind = 'word'`)
  const pools = new Map<LevelCode, Set<string>>(LEVELS.map(l => [l, new Set()]))
  for (const { level: code, gloss } of [...existing.map(r => ({ level: r.code, gloss: r.gloss })), ...extra]) {
    if (gloss)
      pools.get(code)?.add(gloss)
  }
  return new Map([...pools].map(([l, s]) => [l, [...s].sort()]))
}

async function words(): Promise<void> {
  const lines: ListLine[] = []
  const loaded = await Promise.all(LEVELS.map(async level =>
    [level, await loadJlptLevel((await ensureDataset(LEVEL_DATASETS[level])).filePath)] as const))
  // Gathered in level order, not in the order the files finished loading, so
  // a re-run writes the same seed.
  for (const [level, list] of loaded)
    lines.push(...list.map(l => ({ ...l, level })))
  const lists = loaded.map(([level, list]) => [level, jlptKeys(list)] as const)

  const known = new Map((await rows<{ ent_seq: number, level: LevelCode | null, has_item: boolean }>(sql`
    select w.ent_seq, l.code as level, exists (select 1 from content.study_items si where si.word_id = w.id) as has_item
    from content.words w left join content.language_levels l on l.id = w.level_id
    where w.language_id = 'lang-ja'`)).map(r => [Number(r.ent_seq), r]))

  const picker = listWordPicker(lines, lists)
  const byHand = new Map(BY_HAND.map(([level, entSeq, form]) => [entSeq, { level, form }]))
  const handEntries = new Map<number, JmdictEntry>()
  await parseJmdict((await ensureDataset(DATASETS.jmdict)).filePath, (entry) => {
    picker.offer(entry)
    if (byHand.has(entry.entSeq))
      handEntries.set(entry.entSeq, entry)
  })
  const { words: picked, unmatched } = picker.pick(entSeq => Boolean(known.get(entSeq)?.level))

  // By hand: a new entry is imported as written in the table; one the
  // dictionary has without a level (ゆっくり) is given the line's.
  const relevel: Array<{ entSeq: number, level: LevelCode }> = []
  for (const [entSeq, { level, form }] of byHand) {
    const entry = handEntries.get(entSeq)
    if (!entry)
      throw new Error(`BY_HAND names ent_seq ${entSeq}, which JMdict does not have`)
    const row = known.get(entSeq)
    if (row?.level)
      continue
    if (row) {
      relevel.push({ entSeq, level })
      continue
    }
    if (picked.some(w => w.entry.entSeq === entSeq))
      continue
    const reading = entry.readings.some(r => r.form === form) ? form : entry.readings[0]!.form
    picked.push({ entry, level, form, reading, lines: [`${level} by hand`] })
  }

  const fresh = picked
    .filter(w => !known.has(w.entry.entSeq) && !LEFT_OUT.has(w.entry.entSeq) && (!oneKanji(w.form) || ONE_KANJI_KEPT.has(w.entry.entSeq)))
    .map(w => SHOWN_AS.has(w.entry.entSeq) ? { ...w, form: SHOWN_AS.get(w.entry.entSeq)!, reading: SHOWN_AS.get(w.entry.entSeq)! } : w)
  const glossOf = (e: JmdictEntry) => e.senses[0]?.glosses[0] ?? ''
  const cards: Card[] = fresh.map(w => ({ entSeq: w.entry.entSeq, level: w.level, form: w.form, reading: w.reading, gloss: glossOf(w.entry), pos: w.entry.senses[0]?.pos ?? [] }))

  // Words the dictionary has at a level with no card, and those relevelled.
  const levelled = new Map(relevel.map(r => [r.entSeq, r.level]))
  const cardless = await rows<{ ent_seq: number, form: string, reading: string, level: LevelCode | null, gloss: string, pos: string[] }>(sql`
    select w.ent_seq, w.primary_form as form, w.primary_reading as reading, l.code as level, s.glosses->0->>'text' as gloss, s.pos
    from content.words w
    left join content.language_levels l on l.id = w.level_id
    join content.word_senses s on s.word_id = w.id and s.sort_index = 0
    where w.language_id = 'lang-ja' and w.published
      and not exists (select 1 from content.study_items si where si.word_id = w.id)`)
  for (const r of cardless) {
    const level = r.level ?? levelled.get(Number(r.ent_seq))
    if (level && r.gloss)
      cards.push({ entSeq: Number(r.ent_seq), level, form: r.form, reading: r.reading, gloss: r.gloss, pos: r.pos })
  }

  if (cards.length === 0) {
    console.log('Every list word is in the dictionary with a card. Nothing to write.')
    return
  }

  const pools = await glossPools(cards)
  const accents = await pitchTable()
  const tally = LEVELS.map(l => `${l} ${fresh.filter(w => w.level === l).length}`).join(', ')
  const header = `-- The JLPT list words the dictionary never took in: ${fresh.length} words (${tally}),
-- and ${cards.length} new cards, with ${cards.length - fresh.length} for words it had at a level but never made a card of.
--
-- Generated by \`pnpm -C nihongo/backend seed:list-words\` (lib/list-words.ts) from
-- JMdict (CC BY-SA 4.0, EDRDG), the JLPT lists and Kanjium. Do not edit: fix
-- the generator. The commonest words of N5 were missing: ここ, いつ, どこ,
-- ちょっと, コーヒー. A list line written in kana reached an entry the
-- dictionary spells in kanji only by a rule the import predates.
--
-- Each is what every list word is: forms, senses, kanji, pitch, a meaning and
-- a reading card, and an N5 verb's four drills, gated on the lessons. Their
-- listening cards follow in a later seed, once the clips are recorded.
--
-- ${unmatched.length} list lines name no entry as written; ${BY_HAND.length} of them were read by
-- hand (BY_HAND), the rest are phrases (お待ちください) or parts of words (～歌).
--
-- Idempotent: keyed on ent_seq and fixed ids; a second run inserts nothing.`

  const statements = [
    ...fresh.map(w => wordSql(w, accents)),
    ...(relevel.length
      ? [`-- In the dictionary already, on no list as written: the line by hand gives the level.
UPDATE words w SET level_id = v.level_id, updated_at = now()
FROM (VALUES ${relevel.map(r => `(${r.entSeq}, ${sqlText(levelId(r.level))})`).join(', ')}) AS v(ent_seq, level_id)
WHERE w.language_id = ${sqlText(LANGUAGE)} AND w.ent_seq = v.ent_seq AND w.level_id IS NULL;`]
      : []),
    ...(fresh.length
      ? [`-- Their kanji, as the import links them.
INSERT INTO word_kanji (id, word_id, kanji_id, position)
SELECT w.id || '-kj' || c.position, w.id, k.id, c.position - 1
FROM words w
CROSS JOIN LATERAL regexp_split_to_table(w.primary_form, '') WITH ORDINALITY AS c(ch, position)
JOIN kanji k ON k.language_id = w.language_id AND k.character = c.ch
WHERE w.language_id = ${sqlText(LANGUAGE)} AND w.ent_seq IN (${fresh.map(w => w.entry.entSeq).join(', ')})
ON CONFLICT DO NOTHING;`]
      : []),
    ...cards.map(c => cardSql(c, pools.get(c.level)!)),
    `-- Where each new card sits in its level.
${curriculumOrderSql(`si.level_id in (select id from language_levels where language_id = ${sqlText(LANGUAGE)})`)};`
  ]
  await writeSeed('list-words', header, statements)
  console.log(`${fresh.length} new words (${tally}); ${cards.length} cards; ${relevel.length} relevelled`)
  console.log(`${unmatched.length} list lines name no entry as written (${BY_HAND.length} read by hand)`)
}

async function listening(): Promise<void> {
  const clips = await listKeys('audio/words/')
  const targets = await rows<{ item: string, ent_seq: number, form: string, reading: string, gloss: string, level: LevelCode }>(sql`
    select si.id as item, w.ent_seq, w.primary_form as form, w.primary_reading as reading, s.glosses->0->>'text' as gloss, l.code as level
    from content.study_items si
    join content.words w on w.id = si.word_id
    join content.language_levels l on l.id = w.level_id
    join content.word_senses s on s.word_id = w.id and s.sort_index = 0
    where si.published and si.kind = 'word'
      and not exists (select 1 from content.study_item_facets f where f.study_item_id = si.id and f.facet = 'listening')
    order by w.ent_seq`)
  const silent = targets.filter(t => !clips.has(wordAudioPath(t.reading, voiceForClip(Number(t.ent_seq))).slice(1)))
  if (silent.length)
    throw new Error(`${silent.length} word(s) without a clip (${silent.slice(0, 10).map(t => t.form).join(', ')}…): run \`pnpm audio:words\` first`)
  if (targets.length === 0) {
    console.log('Every word card has its listening card. Nothing to write.')
    return
  }
  const pools = await glossPools([])
  const statements = targets.map((t) => {
    const facet = `${t.item}-listening`
    const audio = { audio: audioOf(Number(t.ent_seq)), wordAudio: audioOf(Number(t.ent_seq)) }
    const intro = { introWord: t.form, introReading: t.reading }
    return `-- ${commentText(`${t.form} ${t.reading}`)}
INSERT INTO study_item_facets (id, study_item_id, facet, enabled, intro_order)
VALUES (${sqlText(facet)}, ${sqlText(t.item)}, 'listening', true, 6)
ON CONFLICT DO NOTHING;
INSERT INTO exercise_prompts (id, facet_id, template_id, language_id, version, prompt, answer, distractors, assets)
SELECT v.id, f.id, tpl.id, ${sqlText(LANGUAGE)}, 1, v.prompt, v.answer, v.distractors, ${sqlJsonb(audio)}
FROM (VALUES
  (${sqlText(`${facet}-listening`)}, 'listening', ${sqlJsonb({ kind: 'listening', ...intro, instruction: 'Listen. What does it mean?' })}, ${sqlJsonb({ primary: t.gloss, accepted: [t.gloss] })}, ${sqlJsonb(wrongAnswers(pools.get(t.level)!, t.gloss, `listening:${t.ent_seq}`))}),
  (${sqlText(`${facet}-dictation`)}, 'dictation', ${sqlJsonb({ hint: t.gloss, kind: 'dictation', ...intro, instruction: 'Listen and type what you hear, in kana' })}, ${sqlJsonb({ primary: t.reading, accepted: [...new Set([t.reading, t.form])] })}, '[]'::jsonb)
) AS v(id, template, prompt, answer, distractors)
JOIN exercise_templates tpl ON tpl.code = v.template
JOIN study_item_facets f ON f.study_item_id = ${sqlText(t.item)} AND f.facet = 'listening'
ON CONFLICT DO NOTHING;`
  })
  await writeSeed('list-words-listening', `-- Listening and dictation cards for the ${targets.length} word cards that had none: the
-- list words seed:list-words brought in, now that their clips are recorded.
--
-- Generated by \`pnpm -C nihongo/backend seed:list-words -- --listening\`, which
-- refuses while any of them has no clip. Idempotent by fixed ids.`, statements)
}

;(process.argv.includes('--listening') ? listening() : words())
  .catch((err) => {
    console.error('Failed:', err instanceof Error ? err.message : err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
