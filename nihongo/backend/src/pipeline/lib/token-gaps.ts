/**
 * Stretches of a sentence that no stored token covers, as tokens to add.
 *
 * The Tanaka Corpus indexes only dictionary words, so its Tatoeba lines came
 * in without their names and numbers: トムは生徒です stored は 生徒 です, and the
 * word-order exercise cut from it asked for は生徒です. Punctuation is never a
 * token; ー is part of a word (ジェーン, キーキー).
 */
const PUNCTUATION = /[。、！？「」『』・…\s!?.,，．：:；;（）()〜～―]/

/** The sentence without its punctuation: what its tokens spell, joined. */
export const stripPunctuation = (text: string) => [...text].filter(c => !PUNCTUATION.test(c)).join('')

export interface TokenSpan { charStart: number, charEnd: number }
export interface TokenGap { at: number, t: string }

export function tokenGaps(text: string, tokens: readonly TokenSpan[]): TokenGap[] {
  const covered = Array.from({ length: text.length }, () => false)
  for (const t of tokens) {
    for (let i = t.charStart; i < t.charEnd; i++) covered[i] = true
  }
  const gaps: TokenGap[] = []
  let i = 0
  while (i < text.length) {
    if (covered[i] || PUNCTUATION.test(text[i]!)) {
      i++
      continue
    }
    let j = i
    while (j < text.length && !covered[j] && !PUNCTUATION.test(text[j]!)) j++
    gaps.push({ at: i, t: text.slice(i, j) })
    i = j
  }
  return gaps
}
