/**
 * The authoring format for grammar lessons, one chapter per file.
 *
 * The curriculum is written in the manner of Charles Petzold's *Code*: every
 * lesson adds ONE idea, built only from earlier lessons, and says out loud
 * which earlier lesson it builds on. The spine (order, callbacks, bridges) is
 * designed in `curriculum/<level>.md` at the repo root; these files are the
 * lessons themselves.
 *
 * Sentences are `{ t, r, e }`:
 *   t  the sentence as written
 *   r  its reading in kana, particles as SPOKEN (は→わ, を→お, へ→え) and a
 *      space at every word break, exactly like `sentences.reading_kana`
 *   e  its English
 *
 * `patterns` lists the surface forms this lesson is the FIRST to teach (だ。,
 * じゃない, ません). `check:grammar-lessons` refuses any sentence that uses one
 * of them before the lesson that introduces it. Particles that are one kana
 * long are matched as whole tokens, never as substrings, so に never fires on
 * 二 or にく.
 *
 * There is no status: lessons ship through `seed:grammar-lessons` as drafts
 * with a pending row in the admin review queue.
 */

export type GrammarLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

export type GrammarCategory = 'particle' | 'auxiliary' | 'conjunction' | 'construction' | 'expression' | 'adverb'

export interface AuthoredSentence {
  t: string
  r: string
  e: string
}

export interface AuthoredFormation {
  /** verb-plain | verb-te | verb-masu-stem | i-adj-stem | na-adj | noun | … */
  attachesTo: string
  /** N + です, Vて + ください */
  rule: string
  example?: string
}

export interface AuthoredMistake {
  wrong: string
  right: string
  /** One line: why the wrong one is wrong. Learner-facing. */
  why: string
}

export interface AuthoredLesson {
  slug: string
  title: string
  /** How it attaches, in one line: Noun + だ */
  pattern: string
  category: GrammarCategory
  register?: 'polite' | 'casual' | 'formal' | 'written' | 'humble' | 'honorific'
  /** One line, the list and the quiz show it: The plain copula, "is". */
  meaningShort: string
  /**
   * The lesson. Opens with the need ("you can't yet say X"), builds the new
   * piece from what the learner already has, and ends with what it unlocks.
   * Paragraphs split on a blank line; **bold** is the only markup.
   */
  explanation: string
  /** The finer point, shown on its own card. */
  nuance?: string
  /**
   * The ONE earlier lesson this builds on: a slug of this level (earlier in
   * the order), `n5:<slug>` for a lower level, or null only for the very
   * first lesson of the course.
   */
  buildsOn: string | null
  /** One line on how this relates to or differs from `buildsOn`. */
  bridge: string
  /** A sentence from the callback's world, and the same sentence changed by this lesson. */
  before: AuthoredSentence | null
  after: AuthoredSentence
  formations: AuthoredFormation[]
  /** Three or four; they become the deck's examples and the quiz. */
  examples: AuthoredSentence[]
  /**
   * The first one is the "which one?" contrast with the callback: the
   * callback's form used where this lesson's belongs (or the reverse).
   */
  mistakes: AuthoredMistake[]
  patterns: string[]
}

export interface AuthoredChapter {
  level: GrammarLevel
  /** 1-based, the chapter number in `curriculum/<level>.md`. */
  number: number
  title: string
  /** What the learner can't yet say. Shown on the chapter's opening card. */
  arc: string
  lessons: AuthoredLesson[]
}
