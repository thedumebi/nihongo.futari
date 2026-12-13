import type { WritingCharacter, WritingQueue } from '@nihongo/shared/types'

import db from '@nihongo/shared/db'
import { characterStrokes, kana, kanji, kanjiReadings, languageLevels, words } from '@nihongo/shared/db/schema'
import { and, asc, eq, inArray, isNotNull, sql } from 'drizzle-orm'

import { languageByCode } from './catalogue.service.js'

/**
 * Handwriting reference data.
 *
 * Serves the stroke paths the canvas grades against. Kana and kanji are both
 * here because `character_strokes` covers both arms of its exclusive arc, and
 * because hiragana is where handwriting practice actually starts.
 *
 * Nothing user-scoped lives in this file — reference strokes are the same for
 * everyone, so there is no ownership filter to get wrong.
 */

/** KanjiVG draws every glyph in a 109x109 box. */
const VIEW_BOX = 109

/**
 * What the character means, in a few words rather than one.
 *
 * A single gloss was all the practice card showed, and for a kanji that is
 * often the least useful one — 生 as "life" says nothing about 生きる, 生まれる
 * or 先生. Three is enough to place it without becoming a dictionary entry.
 */
function meaningOf(meanings: Array<{ gloss: string, lang: string }> | null): string | null {
  const english = meanings?.filter(m => m.lang === 'en') ?? []
  const chosen = (english.length > 0 ? english : meanings ?? []).slice(0, 3)
  return chosen.length > 0 ? chosen.map(m => m.gloss).join(', ') : null
}

async function languageId(languageCode: string): Promise<string | null> {
  return (await languageByCode(languageCode))?.id ?? null
}

async function strokesFor(
  owner: 'kanjiId' | 'kanaId',
  ids: string[]
): Promise<Map<string, WritingCharacter['strokes']>> {
  if (ids.length === 0)
    return new Map()

  const rows = await db
    .select({
      ownerId: characterStrokes[owner],
      index: characterStrokes.strokeIndex,
      path: characterStrokes.path,
      kvgType: characterStrokes.kvgType
    })
    .from(characterStrokes)
    .where(inArray(characterStrokes[owner], ids))
    .orderBy(asc(characterStrokes[owner]), asc(characterStrokes.strokeIndex))

  const byOwner = new Map<string, WritingCharacter['strokes']>()
  for (const row of rows) {
    if (!row.ownerId)
      continue
    const list = byOwner.get(row.ownerId) ?? []
    list.push({ index: row.index, path: row.path, kvgType: row.kvgType })
    byOwner.set(row.ownerId, list)
  }
  return byOwner
}

/** At most this many of each kind: enough to say it aloud, short of a dictionary entry. */
const READINGS_PER_KIND = 2
/** Sort keys for a kun word with no level or frequency, and for a reading that spells no course word. */
const UNRANKED = Number.MAX_SAFE_INTEGER - 1
const NOT_A_WORD = Number.MAX_SAFE_INTEGER

/**
 * How each kanji is read, on-readings first, as KANJIDIC spells them: katakana
 * for on, hiragana for kun with a dot before the okurigana (た.べる).
 *
 * The card showed only the meaning, so a learner knew 一 meant "one" and
 * never that it is いち. Affix forms (-ゆき) are left out: they are not how
 * anyone says the character on its own.
 *
 * KANJIDIC's kun order is not by use: 食 lists く.う before た.べる. Kun
 * readings go in the order a learner meets the word they spell.
 */
async function readingsFor(kanjiRows: Array<{ id: string, character: string }>): Promise<Map<string, string[]>> {
  if (kanjiRows.length === 0)
    return new Map()

  const rows = await db
    .select({ kanjiId: kanjiReadings.kanjiId, type: kanjiReadings.type, reading: kanjiReadings.reading })
    .from(kanjiReadings)
    .where(and(inArray(kanjiReadings.kanjiId, kanjiRows.map(k => k.id)), inArray(kanjiReadings.type, ['on', 'kun'])))
    .orderBy(asc(kanjiReadings.sortIndex))

  const characterOf = new Map(kanjiRows.map(k => [k.id, k.character]))
  /** 食 + た.べる is 食べる; a kun reading with no dot is the kanji alone. */
  const kunForm = (id: string, reading: string) => `${characterOf.get(id) ?? ''}${reading.split('.')[1] ?? ''}`

  const kunForms = [...new Set(rows.filter(r => r.type === 'kun').map(r => kunForm(r.kanjiId, r.reading)))]
  /**
   * How early a learner meets each kun word: its JLPT level, then how common
   * it is. Frequency alone is coarse: it puts 行う ahead of 行く, but N5
   * meets いく and N4 おこなう.
   */
  const orderOf = new Map<string, [number, number]>()
  if (kunForms.length > 0) {
    const known = await db
      .select({
        form: words.primaryForm,
        level: sql<number | null>`min(${languageLevels.rank})`,
        frequency: sql<number | null>`min(${words.frequencyRank})`
      })
      .from(words)
      .leftJoin(languageLevels, eq(languageLevels.id, words.levelId))
      .where(and(eq(words.published, true), inArray(words.primaryForm, kunForms)))
      .groupBy(words.primaryForm)
    for (const w of known)
      orderOf.set(w.form, [w.level ?? UNRANKED, w.frequency ?? UNRANKED])
  }

  const ownRows = new Map<string, typeof rows>()
  for (const r of rows) {
    if (r.reading.includes('-'))
      continue
    const list = ownRows.get(r.kanjiId) ?? []
    list.push(r)
    ownRows.set(r.kanjiId, list)
  }

  const byKanji = new Map<string, string[]>()
  for (const { id } of kanjiRows) {
    const own = ownRows.get(id) ?? []
    const on = [...new Set(own.filter(r => r.type === 'on').map(r => r.reading))]
    const kun = [...new Set(own.filter(r => r.type === 'kun').map(r => r.reading))]
    // A stable sort: the earliest, commonest course word first; readings
    // that spell no course word last, in KANJIDIC's order.
    const order = (reading: string) => orderOf.get(kunForm(id, reading)) ?? [NOT_A_WORD, NOT_A_WORD]
    kun.sort((a, b) => order(a)[0] - order(b)[0] || order(a)[1] - order(b)[1])
    byKanji.set(id, [...on.slice(0, READINGS_PER_KIND), ...kun.slice(0, READINGS_PER_KIND)])
  }
  return byKanji
}

/**
 * The same readings, looked up by character, for a review card that asks you
 * to write a kanji: the queue holds the character, not the kanji row.
 */
export async function kanjiReadingsByCharacter(languageId: string, characters: readonly string[]): Promise<Map<string, string[]>> {
  if (characters.length === 0)
    return new Map()
  const rows = await db
    .select({ id: kanji.id, character: kanji.character })
    .from(kanji)
    .where(and(eq(kanji.languageId, languageId), inArray(kanji.character, [...characters])))
  const byId = await readingsFor(rows)
  return new Map(rows.map(r => [r.character, byId.get(r.id) ?? []]))
}

/** One character's reference strokes, looked up by the character itself. */
export async function getCharacter(languageCode: string, character: string): Promise<WritingCharacter | null> {
  const langId = await languageId(languageCode)
  if (!langId)
    return null

  const [kanjiRow] = await db
    .select({ id: kanji.id, character: kanji.character, meanings: kanji.meanings, strokeCount: kanji.strokeCount })
    .from(kanji)
    .where(and(eq(kanji.languageId, langId), eq(kanji.character, character)))
    .limit(1)

  if (kanjiRow) {
    const strokes = (await strokesFor('kanjiId', [kanjiRow.id])).get(kanjiRow.id) ?? []
    // Not filtered on `isCommon`: KANJIDIC has no notion of a common reading
    // and the importer leaves the flag false on every row.
    const readings = (await readingsFor([kanjiRow])).get(kanjiRow.id) ?? []

    return {
      character: kanjiRow.character,
      kind: 'kanji',
      viewBox: VIEW_BOX,
      label: meaningOf(kanjiRow.meanings),
      readings,
      // KanjiVG is authoritative for drawing: it is what the grader compares
      // against, so a KANJIDIC count that disagrees would be a wrong target.
      strokeCount: strokes.length || (kanjiRow.strokeCount ?? 0),
      strokes,
      // Kanji belong to no syllabary line.
      row: null,
      variant: null
    }
  }

  const [kanaRow] = await db
    .select({
      id: kana.id,
      character: kana.character,
      romaji: kana.romaji,
      script: kana.script,
      row: kana.row,
      variant: kana.variant
    })
    .from(kana)
    .where(and(eq(kana.languageId, langId), eq(kana.character, character)))
    .limit(1)

  if (!kanaRow)
    return null

  const strokes = (await strokesFor('kanaId', [kanaRow.id])).get(kanaRow.id) ?? []
  return {
    character: kanaRow.character,
    kind: 'kana',
    viewBox: VIEW_BOX,
    label: kanaRow.romaji,
    readings: [kanaRow.romaji],
    strokeCount: strokes.length,
    strokes,
    row: kanaRow.row,
    variant: kanaRow.variant
  }
}

export interface WritingQueueFilters {
  languageCode: string
  kind: 'kana' | 'kanji'
  /** hiragana | katakana, kana only. */
  script?: string
  /** base | dakuten | handakuten, kana only. */
  variant?: string
  /** The consonant line — k, s, g, z — or '' for the vowel line. Kana only. */
  row?: string
  /** Kanji only: a JLPT level code, or several comma-separated — 'N5,N4'. */
  levelCode?: string
  limit: number
}

/**
 * Characters to practise, in teaching order.
 *
 * Filtered to characters that HAVE stroke data — offering a character the
 * grader has no reference for would fail every attempt through no fault of the
 * writer.
 */
export async function getQueue(filters: WritingQueueFilters): Promise<WritingQueue> {
  const langId = await languageId(filters.languageCode)
  if (!langId)
    return { items: [], total: 0 }

  if (filters.kind === 'kana') {
    const rows = await db
      .select({
        id: kana.id,
        character: kana.character,
        romaji: kana.romaji,
        row: kana.row,
        variant: kana.variant
      })
      .from(kana)
      .where(and(
        eq(kana.languageId, langId),
        filters.script ? eq(kana.script, filters.script) : undefined,
        // Dakuten rows used to be excluded here, on the grounds that だ adds no
        // strokes to た. It adds two, and asking to practise the が line is a
        // reasonable thing to want — every one of the 142 kana has stroke data,
        // so there was nothing to protect against.
        filters.variant ? eq(kana.variant, filters.variant) : undefined,
        filters.row === undefined ? undefined : eq(kana.row, filters.row),
        sql`exists (select 1 from character_strokes cs where cs.kana_id = ${kana.id})`
      ))
      .orderBy(asc(kana.orderIndex))
      .limit(filters.limit)

    const strokes = await strokesFor('kanaId', rows.map(r => r.id))
    return {
      items: rows.map(row => ({
        character: row.character,
        kind: 'kana' as const,
        viewBox: VIEW_BOX,
        label: row.romaji,
        readings: [row.romaji],
        strokeCount: strokes.get(row.id)?.length ?? 0,
        strokes: strokes.get(row.id) ?? [],
        row: row.row,
        variant: row.variant
      })),
      total: rows.length
    }
  }

  const levelCodes = (filters.levelCode ?? '')
    .split(',')
    .map(c => c.trim())
    .filter(Boolean)

  const rows = await db
    .select({
      id: kanji.id,
      character: kanji.character,
      meanings: kanji.meanings,
      strokeCount: kanji.strokeCount
    })
    .from(kanji)
    .where(and(
      eq(kanji.languageId, langId),
      // Published only: the other ~1,700 jōyō are reference data imported for
      // the dictionary and sound series, not a practice list.
      eq(kanji.published, true),
      isNotNull(kanji.strokeCount),
      // The level picker: a kanji's JLPT level from the standard lists (seed
      // 190), so N5 is the 79 an N5 learner studies, not every kanji in an N5 word.
      levelCodes.length > 0
        ? sql`exists (
            select 1 from language_levels l
            where l.id = ${kanji.levelId}
              and l.code in (${sql.join(levelCodes.map(c => sql`${c}`), sql`, `)})
          )`
        : undefined,
      sql`exists (select 1 from character_strokes cs where cs.kanji_id = ${kanji.id})`
    ))
    .orderBy(asc(kanji.strokeCount), asc(kanji.frequencyRank))
    .limit(filters.limit)

  const strokes = await strokesFor('kanjiId', rows.map(r => r.id))
  const readings = await readingsFor(rows)
  return {
    items: rows.map(row => ({
      character: row.character,
      kind: 'kanji' as const,
      viewBox: VIEW_BOX,
      label: meaningOf(row.meanings),
      readings: readings.get(row.id) ?? [],
      strokeCount: strokes.get(row.id)?.length ?? row.strokeCount ?? 0,
      strokes: strokes.get(row.id) ?? [],
      row: null,
      variant: null
    })),
    total: rows.length
  }
}
