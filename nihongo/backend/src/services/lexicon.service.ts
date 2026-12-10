import type { Lexicon } from '@nihongo/shared/lib'

import db from '@nihongo/shared/db'
import { words, wordSenses } from '@nihongo/shared/db/schema'
import { buildLexicon } from '@nihongo/shared/lib'
import { and, asc, desc, eq, isNotNull, sql } from 'drizzle-orm'

import { languageByCode } from './catalogue.service.js'

/**
 * The reading lexicon, built once per process.
 *
 * ~8,000 rows and a furigana alignment each, so it is far too much work to do
 * per request and far too little to be worth a table. Built lazily on the
 * first page that needs it and kept for the life of the process.
 *
 * Not invalidated: the word list changes only when an importer runs, and an
 * importer run is followed by a deploy. A stale lexicon would at worst miss
 * readings for words added since boot.
 */
const cache = new Map<string, Promise<Lexicon>>()

/** Parts of speech that never stand alone: suffixes and prefixes. */
const AFFIX_POS = new Set(['suf', 'n-suf', 'pref', 'n-pref'])

export function getLexicon(languageCode: string): Promise<Lexicon> {
  const existing = cache.get(languageCode)
  if (existing)
    return existing

  const built = load(languageCode)
  cache.set(languageCode, built)
  // A failure must not be cached, or the process never recovers.
  built.catch(() => cache.delete(languageCode))
  return built
}

async function load(languageCode: string): Promise<Lexicon> {
  const language = await languageByCode(languageCode)
  if (!language)
    return buildLexicon([])

  const rows = await db
    .select({ form: words.primaryForm, reading: words.primaryReading, pos: wordSenses.pos })
    .from(words)
    .leftJoin(wordSenses, and(eq(wordSenses.wordId, words.id), eq(wordSenses.sortIndex, 0)))
    .where(and(
      eq(words.languageId, language.id),
      eq(words.published, true),
      isNotNull(words.primaryReading)
    ))
    // The first reading of a spelling wins, so the usual word must come first.
    // The import holds 店 as てん, みせ and たな, and 好き as ずき and すき, all
    // at N5 and the same rank: read in table order, every 店 in the grammar
    // prose was てん and every 好き ずき. Those are the suffixes 〜店 and 〜好き,
    // which only ever read that way inside a longer word.
    .orderBy(desc(words.isCommon), sql`${words.frequencyRank} asc nulls last`, asc(words.id))

  const affixOnly = (pos: string[] | null) => !!pos?.length && pos.every(p => AFFIX_POS.has(p))
  const ordered = [...rows.filter(r => !affixOnly(r.pos)), ...rows.filter(r => affixOnly(r.pos))]
  return buildLexicon(ordered.map(r => [r.form, r.reading ?? '']))
}
