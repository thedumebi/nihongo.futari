/* eslint-disable no-console */
import type { FuriganaSegment } from '@nihongo/shared/lib'

import db, { connection } from '@nihongo/shared/db'
import {
  exercisePrompts,
  exerciseTemplates,
  languages,
  sentences,
  sentenceTokens,
  sentenceTranslations,
  studyItemFacets,
  studyItems
} from '@nihongo/shared/db/schema'
import { and, asc, eq } from 'drizzle-orm'

import type { WordOrderToken } from './lib/word-order.js'

import { listKeys } from './lib/bucket.js'
import { wordOrderTiles } from './lib/word-order.js'

/**
 * Word-order exercises: rebuild a sentence from its shuffled words.
 *
 * This is the one drill that tests word ORDER rather than vocabulary, which is
 * most of what makes Japanese sentences hard for an English speaker — particles
 * do the work that position does in English.
 *
 * Sentences become study items in their own right here (the `sentence` arm of
 * the study_items arc), so they can be scheduled and appear as their own deck.
 *
 *   pnpm -C nihongo/backend import:word-order
 */

/** Too few tokens and there is nothing to arrange; too many and it is a puzzle. */
const MIN_TOKENS = 4
const MAX_TOKENS = 8

async function main() {
  // Which clips exist is a question for the BUCKET, not the filesystem: the
  // local tree is a staging area that gets cleared after upload, so asking disk
  // would report every generated clip as missing.
  const clips = await listKeys('audio/sentences/')

  const [language] = await db.select({ id: languages.id }).from(languages).where(eq(languages.code, 'ja')).limit(1)
  if (!language)
    throw new Error('Japanese language row missing')

  const [template] = await db
    .select({ id: exerciseTemplates.id })
    .from(exerciseTemplates)
    .where(eq(exerciseTemplates.code, 'word-order'))
    .limit(1)
  if (!template)
    throw new Error('word-order template missing — run the seeds')

  const sentenceRows = await db
    .select({ id: sentences.id, text: sentences.text, levelId: sentences.levelId })
    .from(sentences)
    .where(and(eq(sentences.languageId, language.id), eq(sentences.published, true)))
    .orderBy(asc(sentences.text))

  // Gathered per sentence and turned into tiles by wordOrderTiles, which
  // orders them by position and carries each tile's furigana.
  const tokensBySentence = new Map<string, WordOrderToken[]>()
  for (const token of await db
    .select({
      sentenceId: sentenceTokens.sentenceId,
      surface: sentenceTokens.surface,
      charStart: sentenceTokens.charStart,
      furigana: sentenceTokens.furigana
    })
    .from(sentenceTokens)
    .orderBy(asc(sentenceTokens.sentenceId), asc(sentenceTokens.charStart))) {
    const list = tokensBySentence.get(token.sentenceId) ?? []
    // jsonb comes back untyped; sentence_tokens.furigana is always segments.
    list.push({ surface: token.surface, charStart: token.charStart, furigana: token.furigana as FuriganaSegment[] })
    tokensBySentence.set(token.sentenceId, list)
  }

  const translations = new Map<string, string>()
  for (const row of await db
    .select({ sentenceId: sentenceTranslations.sentenceId, text: sentenceTranslations.text })
    .from(sentenceTranslations)
    .where(eq(sentenceTranslations.lang, 'en'))) {
    translations.set(row.sentenceId, row.text)
  }

  let items = 0
  let facets = 0
  let prompts = 0
  let skipped = 0

  for (const [index, sentence] of sentenceRows.entries()) {
    const stored = tokensBySentence.get(sentence.id) ?? []
    const { tiles, tokenFurigana, correct } = wordOrderTiles(stored, sentence.id)
    if (tiles.length < MIN_TOKENS || tiles.length > MAX_TOKENS) {
      skipped++
      continue
    }
    // Repeated surfaces make the arrangement ambiguous to grade and to play:
    // two identical tiles have no distinguishable correct position.
    if (new Set(tiles).size !== tiles.length) {
      skipped++
      continue
    }

    const [created] = await db.insert(studyItems).values({
      languageId: language.id,
      sentenceId: sentence.id,
      kind: 'sentence',
      levelId: sentence.levelId,
      sortIndex: index,
      published: true,
      active: true
    }).onConflictDoNothing().returning({ id: studyItems.id })

    const studyItemId = created?.id ?? (await db
      .select({ id: studyItems.id })
      .from(studyItems)
      .where(eq(studyItems.sentenceId, sentence.id))
      .limit(1))[0]?.id
    if (!studyItemId)
      continue
    if (created)
      items++

    const [insertedFacet] = await db.insert(studyItemFacets).values({
      studyItemId,
      facet: 'usage',
      enabled: true,
      introOrder: 3
    }).onConflictDoNothing().returning({ id: studyItemFacets.id })

    const facetId = insertedFacet?.id ?? (await db
      .select({ id: studyItemFacets.id })
      .from(studyItemFacets)
      .where(and(eq(studyItemFacets.studyItemId, studyItemId), eq(studyItemFacets.facet, 'usage')))
      .limit(1))[0]?.id
    if (!facetId)
      continue
    if (insertedFacet)
      facets++

    const audio = clips.has(`audio/sentences/${sentence.id}.m4a`)
      ? `/audio/sentences/${sentence.id}.m4a`
      : null

    const [prompt] = await db.insert(exercisePrompts).values({
      facetId,
      templateId: template.id,
      languageId: language.id,
      prompt: {
        kind: 'word-order',
        tokens: tiles,
        tokenFurigana,
        translation: translations.get(sentence.id) ?? null,
        instruction: 'Put the words in order'
      },
      // Both forms accepted: tokens do not include the trailing 。, so the
      // arrangement is the sentence minus its punctuation.
      answer: { primary: correct, accepted: [correct, sentence.text] },
      assets: audio ? { audio } : {}
    }).onConflictDoUpdate({
      target: [exercisePrompts.facetId, exercisePrompts.templateId, exercisePrompts.version],
      set: {
        prompt: {
          kind: 'word-order',
          tokens: tiles,
          tokenFurigana,
          translation: translations.get(sentence.id) ?? null,
          instruction: 'Put the words in order'
        },
        answer: { primary: correct, accepted: [correct, sentence.text] },
        assets: audio ? { audio } : {},
        updatedAt: new Date()
      }
    }).returning({ id: exercisePrompts.id })
    if (prompt)
      prompts++
  }

  console.log(`Sentence study items: ${items}`)
  console.log(`Usage facets:         ${facets}`)
  console.log(`Word-order prompts:   ${prompts}`)
  console.log(`Skipped (length or repeated words): ${skipped}`)
}

main()
  .catch((err) => {
    console.error('Failed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
