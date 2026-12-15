/* eslint-disable no-console */
import db, { connection } from '@nihongo/shared/db'
import { toHiragana } from '@nihongo/shared/lib'
import { sql } from 'drizzle-orm'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import type { LinkCandidate } from './lib/tatoeba-links.js'

import { tokenise, wordIdsByForm } from '../lib/authored-tokens.js'
import { glossary } from '../services/glossary.service.js'
import { nextSeedNumber } from './lib/seed-number.js'
import { sqlText } from './lib/sql.js'
import { entryForReading, fillable, TATOEBA_LINK_FIXES } from './lib/tatoeba-links.js'

/**
 * Write the next numbered seed that points every stored token of an authored
 * sentence at the word the glossary now gives it.
 *
 *   pnpm -C nihongo/backend seed:token-links            # what would change
 *   pnpm -C nihongo/backend seed:token-links -- --write # and write the seed
 *
 * Tokens were linked by spelling alone, to the entry with the lowest id, so
 * 先生 went to a Chinese loan read シーサン, 私 to わちき and 店 to てん. Word
 * pages list a sentence under the word its token links to, and the cloze and
 * quiz builders read the same link. The glossary now picks an entry by the
 * line's reading and the word's level, and authored-tokens takes the entry it
 * chose; this carries that to the tokens already stored.
 *
 * Only the link changes, never the cut. A line stored with another cut than
 * today's has its shared tokens relinked, matched by where they start and what
 * they say, and the rest left as they are.
 *
 * Tatoeba lines keep the Tanaka Corpus's human cut. A link the import got
 * wrong moves to the one entry that reads as the corpus says (lib/
 * tatoeba-links.ts), and TATOEBA_LINK_FIXES corrects the few the corpus itself
 * gets wrong. Empty links are filled: the import ran before これ, この, とても, ね and
 * others were in the word list, so those tokens were left unlinked. A token
 * takes the glossary's word only if that word is spelled as the corpus's own
 * lemma (此の, 呉れる), which keeps a kana surface off a homograph (よく, lemma
 * 良く, never 翌).
 */
const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')

interface Stored extends Record<string, unknown> { sentence_id: string, index: number, surface: string, word_id: string | null, char_start: number, lemma: string | null }

interface Change { sentenceId: string, index: number, surface: string, entSeq: number | null }

type Tally = Map<string, { n: number, example: string }>
type WordRows = Map<string, { id: string, ent_seq: number | null, form: string, reading: string, published: boolean }>

function groupBySentence(tokens: readonly Stored[]): Map<string, Stored[]> {
  const out = new Map<string, Stored[]>()
  for (const t of tokens) {
    const list = out.get(t.sentence_id) ?? []
    list.push(t)
    out.set(t.sentence_id, list)
  }
  return out
}

/**
 * Empty links on published Tatoeba lines that the glossary can fill, where the
 * word it gives is spelled as the corpus's own lemma. Existing links and cuts
 * are left as they are.
 */
async function tatoebaChanges(g: Awaited<ReturnType<typeof glossary>>, ids: Map<string, string>, words: WordRows, tally: Tally): Promise<Change[]> {
  const forms = new Map<string, Set<string>>()
  for (const r of (await db.execute<{ word_id: string, form: string }>(sql`select word_id, form from word_forms`)).rows) {
    const set = forms.get(r.word_id) ?? new Set<string>()
    set.add(r.form)
    forms.set(r.word_id, set)
  }
  const { rows: tatoeba } = await db.execute<{ id: string, text: string }>(sql`
    select id, text from sentences where source = 'tatoeba' and published order by id`)
  const { rows: unlinked } = await db.execute<Stored>(sql`
    select t.sentence_id, t.index, t.surface, t.word_id, t.char_start, t.lemma
    from sentence_tokens t join sentences s on s.id = t.sentence_id and s.source = 'tatoeba' and s.published
    where t.word_id is null
    order by t.sentence_id, t.index`)
  const unlinkedBySentence = groupBySentence(unlinked)

  // The hand-checked fixes, resolved first so the fill pass leaves their
  // tokens alone.
  const { rows: all } = await db.execute<Stored & { text: string }>(sql`
    select t.sentence_id, t.index, t.surface, t.word_id, t.char_start, t.lemma, s.text
    from sentence_tokens t join sentences s on s.id = t.sentence_id and s.source = 'tatoeba' and s.published`)
  const tokenAt = new Map(all.map(x => [`${x.sentence_id}|${x.index}`, x]))
  const handFixes = new Map<string, Change>()
  const byEntSeq = new Map([...words.values()].filter(w => w.ent_seq !== null).map(w => [w.ent_seq, w]))
  for (const fix of TATOEBA_LINK_FIXES) {
    const matches = all.filter(x => x.text === fix.text && x.surface === fix.surface)
    if (matches.length !== 1)
      throw new Error(`Tatoeba link fix must match one token, matched ${matches.length}: ${fix.surface} in ${fix.text}`)
    if (fix.entSeq !== null && !byEntSeq.has(fix.entSeq))
      throw new Error(`Tatoeba link fix names an entry the word list lacks: ${fix.entSeq}`)
    const t = matches[0]!
    handFixes.set(`${t.sentence_id}|${t.index}`, { sentenceId: t.sentence_id, index: t.index, surface: t.surface, entSeq: fix.entSeq })
  }

  const changes: Change[] = []
  for (const s of tatoeba) {
    const empty = unlinkedBySentence.get(s.id)
    if (!empty)
      continue
    const live = new Map(tokenise(s.id, s.text, null, g, ids).map(t => [`${t.charStart}|${t.surface}`, t]))
    for (const old of empty) {
      if (handFixes.has(`${s.id}|${old.index}`) || !fillable({ surface: old.surface, lemma: old.lemma, start: old.char_start }, s.text))
        continue
      const wordId = live.get(`${old.char_start}|${old.surface}`)?.wordId
      const to = wordId ? words.get(wordId) : undefined
      if (!wordId || to?.ent_seq == null || !forms.get(wordId)?.has(old.lemma ?? ''))
        continue
      changes.push({ sentenceId: s.id, index: old.index, surface: old.surface, entSeq: to.ent_seq })
      const key = `tatoeba ${old.surface} (${old.lemma}) -> ${to.form} ${to.reading} #${to.ent_seq}`
      const seen = tally.get(key)
      tally.set(key, { n: (seen?.n ?? 0) + 1, example: seen?.example ?? s.text })
    }
  }
  // Links already there that the corpus's own reading says are wrong; the
  // hand-checked fixes win over them.
  const bySpelling = new Map<string, LinkCandidate[]>()
  const candidate = (id: string): LinkCandidate | undefined => {
    const w = words.get(id)
    return w && { id, published: w.published, entSeq: w.ent_seq, primaryForm: w.form, primaryReading: w.reading, forms: forms.get(id) ?? new Set() }
  }
  for (const [id, set] of forms) {
    const c = candidate(id)
    if (!c)
      continue
    for (const f of set) {
      const list = bySpelling.get(f) ?? []
      list.push(c)
      bySpelling.set(f, list)
    }
  }
  const { rows: linked } = await db.execute<Stored & { word_id: string, reading: string | null, text: string }>(sql`
    select t.sentence_id, t.index, t.surface, t.word_id, t.char_start, t.lemma, t.reading, s.text
    from sentence_tokens t join sentences s on s.id = t.sentence_id and s.source = 'tatoeba' and s.published
    where t.word_id is not null
    order by t.sentence_id, t.index`)
  const fixes = new Map<string, Change>()
  for (const t of linked) {
    const from = candidate(t.word_id)
    const to = from && entryForReading(t.reading, from, bySpelling.get(from.primaryForm) ?? [])
    if (to)
      fixes.set(`${t.sentence_id}|${t.index}`, { sentenceId: t.sentence_id, index: t.index, surface: t.surface, entSeq: to.entSeq })
  }
  for (const [key, fix] of handFixes) fixes.set(key, fix)
  for (const [key, fix] of fixes) {
    const t = tokenAt.get(key)
    if (!t)
      throw new Error(`Tatoeba token not found: ${key}`)
    const was = t.word_id ? words.get(t.word_id) : undefined
    if (fix.entSeq === null ? !t.word_id : was?.ent_seq === fix.entSeq)
      continue
    changes.push(fix)
    const to = fix.entSeq === null ? undefined : byEntSeq.get(fix.entSeq)
    const label = `tatoeba fix ${t.surface}: ${was ? `${was.form} ${was.reading}` : '-'} -> ${to ? `${to.form} ${to.reading}` : '-'}`
    const seen = tally.get(label)
    tally.set(label, { n: (seen?.n ?? 0) + 1, example: seen?.example ?? t.text })
  }
  return changes
}

async function main(): Promise<void> {
  const write = process.argv.includes('--write')
  const g = await glossary('ja')
  const ids = await wordIdsByForm()
  const words: WordRows = new Map((await db.execute<{ id: string, ent_seq: number | null, form: string, reading: string, published: boolean }>(sql`
    select id, ent_seq, primary_form as form, primary_reading as reading, published from words where language_id = 'lang-ja'`)).rows.map(r => [r.id, r]))
  const { rows: sentences } = await db.execute<{ id: string, text: string, reading: string | null }>(sql`
    select id, text, reading_kana as reading from sentences where source = 'authored' order by id`)
  const { rows: stored } = await db.execute<Stored>(sql`
    select t.sentence_id, t.index, t.surface, t.word_id, t.char_start, t.lemma
    from sentence_tokens t join sentences s on s.id = t.sentence_id and s.source = 'authored'
    order by t.sentence_id, t.index`)
  const bySentence = groupBySentence(stored)

  const changes: Change[] = []
  const tally: Tally = new Map()
  for (const s of sentences) {
    const live = new Map(tokenise(s.id, s.text, s.reading, g, ids).map(t => [`${t.charStart}|${t.surface}`, t]))
    for (const old of bySentence.get(s.id) ?? []) {
      const now = live.get(`${old.char_start}|${old.surface}`)
      if (!now || now.wordId === old.word_id)
        continue
      const from = old.word_id ? words.get(old.word_id) : undefined
      // Kept, not unlinked, where the stored word reads exactly as the token
      // does: the glossary may lose a word the author wrote whole (一生けんめい,
      // once 一生 is a word of its own) without the link having been wrong.
      if (!now.wordId && from && now.reading !== null && toHiragana(now.reading.replace(/\s/g, '')) === toHiragana(from.reading))
        continue
      const to = now.wordId ? words.get(now.wordId) : undefined
      // A seed finds words by ent_seq. A word without one (seed:words adds a
      // few) is left to the next tokenise run rather than linked by id.
      if (now.wordId && to?.ent_seq == null)
        continue
      changes.push({ sentenceId: s.id, index: old.index, surface: old.surface, entSeq: to?.ent_seq ?? null })
      const key = `${from ? `${from.form} ${from.reading}` : '-'} -> ${to ? `${to.form} ${to.reading}` : '-'}`
      const seen = tally.get(key)
      tally.set(key, { n: (seen?.n ?? 0) + 1, example: seen?.example ?? s.text })
    }
  }

  const authored = changes.length
  changes.push(...await tatoebaChanges(g, ids, words, tally))

  console.log(`${changes.length} token links change: ${authored} authored, ${changes.length - authored} Tatoeba`)
  if (!write) {
    for (const [k, { n, example }] of [...tally].sort((a, b) => b[1].n - a[1].n)) console.log(`${n}\t${k}\t${example}`)
    await connection.end()
    return
  }
  if (changes.length === 0) {
    await connection.end()
    return
  }

  const values = changes.map(c => `  (${sqlText(c.sentenceId)}, ${c.index}, ${sqlText(c.surface)}, ${c.entSeq ?? 'NULL'}::int)`).join(',\n')
  const name = `${nextSeedNumber(await readdir(SEEDS))}-sentence-token-links.sql`
  const body = `-- Every stored token of an authored sentence linked to the word the glossary
-- gives it. On Tatoeba lines: an empty link filled where the glossary's word
-- is spelled as the corpus's own lemma, a link moved to the one entry that
-- reads as the corpus says (時 in ７時 was とき, 入る was the old いる), and a
-- short hand-checked list of the corpus's own mistakes. ${changes.length} links change
-- (${authored} authored, ${changes.length - authored} Tatoeba).
--
-- Generated by \`pnpm -C nihongo/backend seed:token-links -- --write\`. Tokens
-- were linked by spelling alone, to the entry with the lowest id, so 先生 went
-- to a Chinese loan read シーサン, 私 to わちき and 店 to てん. Word pages list a
-- sentence under the word its token links to, and the cloze and quiz builders
-- read the same link. Now an entry is chosen by the line's reading and the
-- word's JLPT level. A NULL unlinks a token whose only entry was a wrong one
-- (なり was linked to 形, もん to 門). Tatoeba lines keep the Tanaka Corpus's
-- human cut and links; their empty links date from an import that ran before
-- これ, この, とても, ね and others were in the word list.
--
-- Only the link changes, never the cut. Tokens are found by sentence, index and
-- surface, words by JMdict's ent_seq. Idempotent: only rows not already right.

UPDATE sentence_tokens t SET word_id = w.id
FROM (VALUES
${values}
) AS v(sentence_id, index, surface, ent_seq)
LEFT JOIN words w ON w.language_id = 'lang-ja' AND w.ent_seq = v.ent_seq
WHERE t.sentence_id = v.sentence_id AND t.index = v.index AND t.surface = v.surface
  AND (v.ent_seq IS NULL OR w.id IS NOT NULL)
  AND t.word_id IS DISTINCT FROM w.id;
`
  await writeFile(path.join(SEEDS, name), body)
  console.log(`Wrote src/db/seeds/${name}`)
  await connection.end()
}

void main()
