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
