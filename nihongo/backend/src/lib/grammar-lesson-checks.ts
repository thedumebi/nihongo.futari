import { hasKanji } from '@nihongo/shared/lib'

import type { AuthoredChapter, AuthoredLesson, AuthoredSentence } from '@/pipeline/data/grammar/types.js'

import { LEVEL_RANK } from './reading-checks.js'

/**
 * The rules a grammar lesson must keep before anyone reads it.
 *
 * Pure, so they are tested without a database: `check-grammar-lessons.ts`
 * feeds them the tokeniser, and the seed generator refuses to write anything
 * that fails.
 */

/** Every lesson, in course order: level rank, then chapter, then position. */
export function lessonsInOrder(chapters: AuthoredChapter[]): Array<{ chapter: AuthoredChapter, lesson: AuthoredLesson, at: string }> {
  return [...chapters]
    .sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || a.number - b.number)
    .flatMap(chapter => chapter.lessons.map((lesson, i) => ({
      chapter,
      lesson,
      at: `${chapter.level.toLowerCase()} ${chapter.number}.${i + 1} ${lesson.slug}`
    })))
}

/** The sentences a lesson SHOWS as correct Japanese. A mistake's `wrong` is wrong on purpose and is not one of them. */
export function shownSentences(lesson: AuthoredLesson): string[] {
  return [
    ...(lesson.before ? [lesson.before.t] : []),
    lesson.after.t,
    ...lesson.examples.map(e => e.t),
    ...lesson.mistakes.map(m => m.right)
  ]
}

/** Fewer examples is not enough to see a pattern; more is a lesson padded. */
const MIN_EXAMPLES = 3
const MAX_EXAMPLES = 5
/** Below this an explanation cannot walk through need, have, new and unlocks. */
const MIN_EXPLANATION_CHARS = 200

/** The sentences a lesson shows in full: before, after and examples. */
export function sentences(lesson: AuthoredLesson): AuthoredSentence[] {
  return [...(lesson.before ? [lesson.before] : []), lesson.after, ...lesson.examples]
}

/** Every string a learner will read, for the house-style checks. */
function allText(chapter: AuthoredChapter, lesson: AuthoredLesson): string[] {
  return [
    chapter.title,
    chapter.arc,
    lesson.title,
    lesson.pattern,
    lesson.meaningShort,
    lesson.explanation,
    lesson.nuance ?? '',
    lesson.bridge,
    ...sentences(lesson).flatMap(s => [s.t, s.r, s.e]),
    ...lesson.formations.flatMap(f => [f.rule, f.example ?? '']),
    ...lesson.mistakes.flatMap(m => [m.wrong, m.right, m.why])
  ]
}

/** Shape problems that need nothing but the data. */
export function grammarWellFormed(chapters: AuthoredChapter[]): string[] {
  const problems: string[] = []
  const seen = new Map<string, Set<string>>()

  const byLevel = new Map<string, number[]>()
  for (const c of chapters)
    byLevel.set(c.level, [...(byLevel.get(c.level) ?? []), c.number])
  for (const [level, numbers] of byLevel) {
    const sorted = [...numbers].sort((a, b) => a - b)
    sorted.forEach((n, i) => {
      if (n !== i + 1)
        problems.push(`${level}: chapters must be numbered 1..${sorted.length} with no gaps or repeats (found ${sorted.join(', ')})`)
    })
  }

  for (const { chapter, lesson, at } of lessonsInOrder(chapters)) {
    const level = chapter.level.toLowerCase()
    const slugs = seen.get(level) ?? new Set<string>()

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(lesson.slug))
      problems.push(`${at}: slug must be kebab-case`)
    if (slugs.has(lesson.slug))
      problems.push(`${at}: duplicate slug`)

    // Builds on something earlier: this level (already seen) or a lower one.
    if (lesson.buildsOn === null) {
      if (!(chapter.level === 'N5' && chapter.number === 1 && chapter.lessons[0] === lesson))
        problems.push(`${at}: only the very first lesson may build on nothing`)
    } else {
      const lower = /^(n[1-5]):([a-z0-9-]+)$/.exec(lesson.buildsOn)
      if (lower) {
        const target = lower[1] as string
        if (LEVEL_RANK[target.toUpperCase() as keyof typeof LEVEL_RANK] >= LEVEL_RANK[chapter.level])
          problems.push(`${at}: builds on ${lesson.buildsOn}, which is not a lower level`)
        else if (seen.has(target) && !seen.get(target)!.has(lower[2] as string))
          problems.push(`${at}: builds on ${lesson.buildsOn}, which does not exist`)
      } else if (!slugs.has(lesson.buildsOn)) {
        problems.push(`${at}: builds on ${lesson.buildsOn}, which is not an earlier lesson of ${chapter.level}`)
      }
    }
    slugs.add(lesson.slug)
    seen.set(level, slugs)

    if (!lesson.bridge.trim())
      problems.push(`${at}: no bridge`)
    if (lesson.examples.length < MIN_EXAMPLES || lesson.examples.length > MAX_EXAMPLES)
      problems.push(`${at}: needs ${MIN_EXAMPLES} to ${MAX_EXAMPLES} examples, has ${lesson.examples.length}`)
    if (lesson.mistakes.length < 1)
      problems.push(`${at}: needs at least one mistake (the first is the "which one?" contrast)`)
    if (lesson.explanation.trim().length < MIN_EXPLANATION_CHARS)
      problems.push(`${at}: explanation is too short to teach anything (${lesson.explanation.trim().length} characters)`)

    for (const s of sentences(lesson)) {
      if (hasKanji(s.r))
        problems.push(`${at}: reading of 「${s.t}」 has kanji in it`)
      if (!s.e.trim())
        problems.push(`${at}: 「${s.t}」 has no English`)
      // Japanese is written without spaces; the word breaks belong in the reading.
      if (/\s/.test(s.t))
        problems.push(`${at}: 「${s.t}」 has a space in it; Japanese is written unspaced, the breaks go in the reading`)
      // Spoken particles: は read as わ, を as お, へ as え.
      if (/(?:^|\s)を(?:\s|$)/.test(s.r))
        problems.push(`${at}: reading of 「${s.t}」 writes を; the reading says お`)
    }
    for (const m of lesson.mistakes) {
      if (/\s/.test(m.right))
        problems.push(`${at}: the right half of a mistake, 「${m.right}」, has a space in it`)
      if (m.wrong === m.right)
        problems.push(`${at}: a mistake whose wrong and right are the same`)
    }

    for (const text of allText(chapter, lesson)) {
      if (text.includes('—') || text.includes('–'))
        problems.push(`${at}: has a dash (— or –) in 「${text.slice(0, 40)}」; use a comma, colon or full stop`)
    }
  }
  return problems
}

/**
 * Sentences that use a pattern before the lesson that introduces it.
 *
 * `tokensOf` returns a sentence's tokens, each marked when it is a set phrase.
 * A pattern of ONE kana (に, で, と) is matched against whole tokens, so it
 * never fires on 二 or にく; anything longer is matched as a substring of the
 * text outside set phrases, the way `check:speak` matches it.
 */
export function grammarPatternsBeforeTaught(
  chapters: AuthoredChapter[],
  tokensOf: (sentence: string) => Array<{ t: string, phrase: boolean }>
): string[] {
  const problems: string[] = []
  const ordered = lessonsInOrder(chapters)
  const firstTaught = new Map<string, number>()
  ordered.forEach(({ lesson }, i) => {
    for (const p of lesson.patterns) {
      if (!firstTaught.has(p))
        firstTaught.set(p, i)
    }
  })

  ordered.forEach(({ lesson, at }, i) => {
    for (const text of shownSentences(lesson)) {
      // A set phrase is taught whole, so the grammar frozen inside it does not
      // count: ごちそうさまでした is said in chapter 1, long before でした is
      // taught, and nobody is meant to see the でした in it yet.
      const tokens = tokensOf(text).filter(t => !t.phrase)
      const surfaces = new Set(tokens.map(t => t.t))
      const outside = tokens.map(t => t.t).join('')
      // Where each token ends, in characters of \`outside\`.
      const ends = new Set<number>([0])
      let end = 0
      for (const t of tokens) {
        end += [...t.t].length
        ends.add(end)
      }
      // Whether a match starting at `start` has a word break strictly inside it.
      const spansWordBreak = (start: number, length: number) => {
        for (let k = 1; k < length; k++) {
          if (ends.has(start + k))
            return true
        }
        return false
      }
      // A longer pattern counts only where it ends on a word boundary, so
      // なので is not found in な|の|です, nor どこか in どこ|から. And it must
      // either start on one too, or sit inside a single word: ませんか inside
      // 食べませんか counts, but のに across かいもの|に is two words touching.
      const chars = [...outside]
      const startsOf = (pattern: string) => {
        const want = [...pattern]
        const starts: number[] = []
        for (let k = 0; k + want.length <= chars.length; k++) {
          if (want.every((c, j) => chars[k + j] === c))
            starts.push(k)
        }
        return starts
      }
      // Where a pattern really occurs: ending on a word boundary, and starting
      // on one too or sitting inside a single word.
      const occurrences = (pattern: string) => {
        const length = [...pattern].length
        return startsOf(pattern).filter(k => ends.has(k + length) && (ends.has(k) || !spansWordBreak(k, length)))
      }
      // A later pattern inside a longer one the learner already knows is not a
      // use of it: the にして in いながらにして (taught before にして) and the
      // とは in とはいえ belong to the pattern that holds them. One kana is
      // never a span: those patterns are matched as whole tokens.
      const known: Array<[start: number, end: number]> = []
      for (const [pattern, from] of firstTaught) {
        const length = [...pattern].length
        if (from <= i && length > 1)
          known.push(...occurrences(pattern).map(k => [k, k + length] as [number, number]))
      }
      const insideKnown = (start: number, length: number) => known.some(([a, b]) => {
        const longer = b - a > length
        return longer && a <= start && start + length <= b
      })
      const endsOnBoundary = (pattern: string) => {
        const length = [...pattern].length
        return occurrences(pattern).some(k => !insideKnown(k, length))
      }
      for (const [pattern, from] of firstTaught) {
        if (from <= i)
          continue
        const used = [...pattern].length === 1 ? surfaces.has(pattern) : endsOnBoundary(pattern)
        if (used)
          problems.push(`${at}: 「${text}」 uses 「${pattern}」, which is not taught until ${ordered[from]!.at}`)
      }
    }
  })
  return problems
}
