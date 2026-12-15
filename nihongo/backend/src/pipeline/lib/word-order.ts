import type { FuriganaSegment } from '@nihongo/shared/lib'

/**
 * The tiles and answer of a word-order exercise, built from a sentence's
 * stored tokens. Shared by `import:word-order`, which makes the prompts, and
 * by seeds that rebuild them after the tokens change.
 */

/**
 * Particles whose spelling and pronunciation differ.
 *
 * は is read わ and へ is read え when they are particles, and a token that is
 * ONE of these characters standing alone is the particle — the syllable
 * inside a word would not be tokenised on its own. The tokenizer left `pos`
 * empty for every row, so this is the only handle available, but it is a
 * reliable one at token granularity.
 *
 * を needs no such test: it has no use in modern Japanese except as the
 * object particle, and it is pronounced お wherever it appears.
 *
 * It matters most in romaji mode, where は would otherwise be taught as
 * "ha" to precisely the reader who cannot yet correct for it.
 */
const SPOKEN_PARTICLE: Record<string, string> = { は: 'わ', へ: 'え', を: 'お' }

/** Too few tiles and there is nothing to arrange; too many and it is a puzzle. */
export const MIN_TILES = 4
export const MAX_TILES = 8

/**
 * Whether a sentence makes a fair word-order exercise: between the limits, no
 * two tiles alike (they could not be told apart), and every word in a tile.
 */
export function playable(tiles: WordOrderTiles, sentenceWithoutPunctuation: string): boolean {
  const n = tiles.tiles.length
  return n >= MIN_TILES && n <= MAX_TILES && new Set(tiles.tiles).size === n && tiles.correct === sentenceWithoutPunctuation
}

/**
 * The clip a word-order prompt stores for its sentence, or null if there is no
 * recording of what it says now. Stored by id, as every prompt is: the server
 * swaps in the recording that says the current text (withCurrentAudio). Clips
 * are named for their text, so the bucket has no file by id to look for.
 */
export function sentenceClip(sentence: { id: string, text: string, audioText: string | null, audioVoice: string | null }): string | null {
  return sentence.audioText === sentence.text && sentence.audioVoice ? `/audio/sentences/${sentence.id}.m4a` : null
}

/** Deterministic shuffle, so re-running does not reshuffle every prompt. */
export function shuffle<T>(items: readonly T[], seed: string): T[] {
  const out = [...items]
  let state = [...seed].reduce((a, c) => (a * 31 + c.codePointAt(0)!) % 2147483647, 7) || 1
  for (let i = out.length - 1; i > 0; i--) {
    state = (state * 1103515245 + 12345) % 2147483648
    const j = state % (i + 1)
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export interface WordOrderToken { surface: string, charStart: number, furigana: FuriganaSegment[] }

export interface WordOrderTiles {
  /** The surfaces, shuffled by the sentence id. */
  tiles: string[]
  /**
   * Per-tile furigana, keyed by surface: the tiles are shuffled, and a
   * sentence with a repeated surface never becomes an exercise.
   */
  tokenFurigana: Record<string, FuriganaSegment[]>
  /** The tiles in sentence order, joined: the sentence minus punctuation. */
  correct: string
}

/**
 * Tiles in the order the words stand in the sentence, by character position.
 * Not by `index`: a word added after import (a name a reviewer gave a reading)
 * is stored at index 1000 + its position, past the corpus's own tokens.
 */
export function wordOrderTiles(tokens: readonly WordOrderToken[], sentenceId: string): WordOrderTiles {
  const ordered = [...tokens].sort((a, b) => a.charStart - b.charStart)
  const tokenFurigana: Record<string, FuriganaSegment[]> = {}
  for (const t of ordered) {
    const spoken = SPOKEN_PARTICLE[t.surface]
    tokenFurigana[t.surface] = spoken ? [{ t: t.surface, r: spoken }] : t.furigana
  }
  const surfaces = ordered.map(t => t.surface)
  return { tiles: shuffle(surfaces, sentenceId), tokenFurigana, correct: surfaces.join('') }
}
