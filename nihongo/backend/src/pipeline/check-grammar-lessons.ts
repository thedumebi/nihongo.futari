/* eslint-disable no-console */
/**
 * Check every authored grammar lesson.
 *
 *   pnpm -C nihongo/backend check:grammar-lessons
 *   pnpm -C nihongo/backend check:grammar-lessons -- n5     # one level only
 *
 * Fails on:
 * - malformed lessons;
 * - a callback that is not earlier;
 * - a dash;
 * - kanji above the lesson's level;
 * - a reading that does not fit its sentence;
 * - a word the dictionary cannot cut;
 * - a sentence that uses a pattern before the lesson that teaches it.
 *
 * Warnings (⚠) are for a human to look over, not failures.
 */
import { connection } from '@nihongo/shared/db'

import type { AuthoredChapter } from './data/grammar/types.js'

import { grammarPatternsBeforeTaught, grammarWellFormed, lessonsInOrder, sentences } from '../lib/grammar-lesson-checks.js'
import { kanjiAboveLevel, lineFurigana, spansWordBreak, unspacedParticles } from '../lib/reading-checks.js'
import { tokenProblems } from '../lib/token-checks.js'
import { glossary, glossLine } from '../services/glossary.service.js'
import { loadGrammarChapters } from './data/grammar/index.js'
import { kanjiWordRanks } from './lib/kanji-word-ranks.js'

const LANGUAGE = 'ja'

/**
 * A sentence's text minus its set phrases (お願いします, 違います).
 *
 * A set phrase is taught whole, as a chunk with furigana, so its kanji do not
 * count against the level: お願いします is said in the first week, and 願 on
 * its own is not N5. Written in kana instead, the dictionary cannot find the
 * phrase and shreds it.
 */
function outsidePhrases(tokens: ReturnType<typeof glossLine>): string {
  return tokens.filter(t => t.w?.pos !== 'expression').map(t => t.t).join('')
}

export async function checkGrammarLessons(all: AuthoredChapter[], only?: string): Promise<{ problems: string[], warnings: string[] }> {
  const g = await glossary(LANGUAGE)
  const ranks = await kanjiWordRanks(LANGUAGE)
  const mine = (at: string) => !only || at.startsWith(`${only} `)

  // Every sentence cut exactly as the seed stores it: with the author's word
  // breaks, so a kana word stays whole. A mistake's `right` has no reading and
  // is cut plain.
  const readings = new Map(lessonsInOrder(all).flatMap(({ lesson }) =>
    sentences(lesson).map(s => [s.t, s.r] as const)))
  const cut = (text: string) => glossLine(text, g, readings.get(text), { regroupKana: readings.has(text) })

  const problems = [
    ...grammarWellFormed(all),
    ...grammarPatternsBeforeTaught(all, s => cut(s).map(t => ({ t: t.t, phrase: t.w?.pos === 'expression' || t.w?.pos === 'name' })))
  ].filter(p => mine(p) || /^N\d:/.test(p))
  const warnings: string[] = []

  for (const { chapter, lesson, at } of lessonsInOrder(all).filter(l => mine(l.at))) {
    for (const s of sentences(lesson)) {
      const where = `${at} 「${s.t}」`
      // Exactly the cut the seed stores (`lib/authored-tokens.ts`), regrouped
      // by the author's word breaks: these tokens become the tappable words and
      // the word-order chips, so a shredded word here is a broken question there.
      const tokens = cut(s.t)
      const high = kanjiAboveLevel(outsidePhrases(tokens), chapter.level, ranks)
      if (high.length > 0)
        problems.push(`${where}: kanji above ${chapter.level}: ${high.join(' ')}. Write them in kana`)

      const report = tokenProblems(tokens, true)
      const ruby = lineFurigana(tokens)
      // A whole word the dictionary does not know: it stays one chip, but it
      // cannot be tapped for its meaning, so a learner meets it unexplained.
      const unknown = tokens.filter(t => !t.w && [...t.t].length > 1 && /\p{L}/u.test(t.t)).map(t => t.t)
      for (const p of [
        ...report.problems,
        ...ruby.problems,
        ...unspacedParticles(tokens),
        ...spansWordBreak(tokens),
        ...unknown.map(w => `「${w}」 is not in the dictionary, so it cannot be tapped. Choose a word it knows`)
      ])
        problems.push(`${where}: ${p}\n     ${tokens.map(t => t.t).join(' | ')}`)
      for (const w of report.warnings)
        warnings.push(`${where}: ${w}`)
    }
    for (const m of lesson.mistakes) {
      const high = kanjiAboveLevel(outsidePhrases(glossLine(m.right, g)), chapter.level, ranks)
      if (high.length > 0)
        problems.push(`${at} mistake 「${m.right}」: kanji above ${chapter.level}: ${high.join(' ')}`)
    }
  }

  return { problems, warnings }
}

async function main(): Promise<void> {
  const only = process.argv.slice(2).find(a => /^n[1-5]$/.test(a))
  const all = await loadGrammarChapters()
  const { problems, warnings } = await checkGrammarLessons(all, only)
  for (const p of problems) console.log(`✗ ${p}`)
  for (const w of warnings) console.log(`⚠ ${w}`)
  const lessons = lessonsInOrder(all).filter(l => !only || l.at.startsWith(`${only} `)).length
  console.log(`\n${lessons} lessons${only ? ` in ${only.toUpperCase()}` : ''}.`)
  console.log(problems.length === 0 ? 'All checks pass.' : `${problems.length} problem(s).`)
  if (warnings.length > 0)
    console.log(`${warnings.length} to look over, marked ⚠, not counted as failures.`)
  process.exitCode = problems.length > 0 ? 1 : 0
}

// Only when run directly. The seed generator imports `checkGrammarLessons`.
if (import.meta.url === `file://${process.argv[1]}`) {
  main()
    .catch((err) => {
      console.error('Failed:', err instanceof Error ? err.message : err)
      process.exitCode = 1
    })
    .finally(async () => {
      await connection.end()
    })
}
