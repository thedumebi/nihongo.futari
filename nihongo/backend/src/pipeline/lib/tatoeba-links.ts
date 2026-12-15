/**
 * Whether an empty link on a Tatoeba token may be filled at all.
 *
 * A token with no lemma is one the Tanaka Corpus left unindexed, mostly names
 * (日光 the town, 瞳 a person), so no dictionary word belongs on it. The only
 * entries for さ and な are the wrong ones for most Tatoeba lines: さ is
 * "-ness", where the lines end 本当さ！, and な is "don't". That is right only
 * after a verb's dictionary form, which ends in a u-row kana (入れるな,
 * 読むな, どなるなよ), and wrong for the exclamation (広いな, 行きたいな,
 * 質問だな) and inside 大切なの.
 */
/** A verb's dictionary form ends in a u-row kana: 入れる, 読む, 消す. */
const AFTER_DICTIONARY_FORM = /[うくすつぬふむゆるぐずぶ]$/
/** "Don't" な ends the sentence, or takes only よ or ね after it. */
const ENDS_SENTENCE = /^(?:[。、！？!?…」』よね]|$)/

export function fillable(token: { surface: string, lemma: string | null, start: number }, text: string): boolean {
  if (token.lemma === null || token.surface === 'さ')
    return false
  if (token.surface === 'な')
    return AFTER_DICTIONARY_FORM.test(text.slice(0, token.start)) && ENDS_SENTENCE.test(text.slice(token.start + 1))
  return true
}

/** Katakana ァ..ヶ to hiragana. */
const toHira = (s: string) => s.replace(/[\u30A1-\u30F6]/g, c => String.fromCodePoint(c.codePointAt(0)! - 0x60))
/** Hiragana ぁ..ゖ, katakana ァ..ヺ and ー only. */
const isKana = (s: string) => /^[\u3041-\u3096\u30A1-\u30FA\u30FC]+$/.test(s)

export interface LinkCandidate { id: string, published: boolean, entSeq: number | null, primaryForm: string, primaryReading: string, forms: ReadonlySet<string> }

/**
 * The entry a linked Tatoeba token should have, judged by the corpus's own
 * reading, or undefined to leave the link alone.
 *
 * Where the corpus gave no entry number, the import took the most common
 * entry with that spelling, whatever the corpus said it read: 時 in ７時 went
 * to とき, 中 to ちゅう, 入る to the old いる. The corpus's reading is human
 * checked, so the link moves to the one published entry spelled the same way
 * that reads so, preferring an entry headed by that spelling (家 read うち is
 * the entry 家, not 内, which lists 家 among its spellings). With none, or
 * still more than one, the link is left as it is.
 */
export function entryForReading(reading: string | null, linked: LinkCandidate, spelledLikeIt: readonly LinkCandidate[]): LinkCandidate | undefined {
  if (!reading)
    return undefined
  const reads = (w: LinkCandidate) => new Set([toHira(w.primaryReading), ...[...w.forms].filter(isKana).map(toHira)])
  if (reads(linked).has(toHira(reading)))
    return undefined
  const fits = spelledLikeIt.filter(w => w.published && w.entSeq !== null && reads(w).has(toHira(reading)))
  const headed = fits.filter(w => w.primaryForm === linked.primaryForm)
  const best = headed.length > 0 ? headed : fits
  return best.length === 1 ? best[0] : undefined
}

/**
 * Links the corpus itself gets wrong, by sentence and token, checked by hand
 * against Sudachi's reading of every Tatoeba line. `entSeq` null unlinks.
 */
export const TATOEBA_LINK_FIXES: ReadonlyArray<{ text: string, surface: string, entSeq: number | null }> = [
  // The corpus has 入る; the line means "let me in".
  { text: '中に入れて。', surface: '入れて', entSeq: 1465610 },
  // とばりが下りる, not 下る.
  { text: '夜のとばりが下りつつある。', surface: '下り', entSeq: 1589500 },
  { text: 'あの犬はオスかメスか。', surface: 'メス', entSeq: 1312880 },
  // The corpus has 起きる; a shop opens (開く, あく).
  { text: '店は午前９時にあきます。', surface: 'あきます', entSeq: 1586270 },
  // Sit at the table: 着く, not について "about".
  { text: 'みんなテーブルについて。', surface: 'について', entSeq: 1422970 },
  // A greeting, with no entry in the word list.
  { text: 'よう！元気？', surface: 'よう', entSeq: null },
  // The copula's て-form, not the particle "at": unlinked, as authored lines
  // leave だ and で.
  { text: '元気でね。', surface: 'で', entSeq: null },
  { text: 'お元気で！', surface: 'で', entSeq: null },
  { text: 'それはたいへんで、きたない仕事なのだ。', surface: 'で', entSeq: null }
]
