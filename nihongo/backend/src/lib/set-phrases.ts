/**
 * Fixed expressions, which are words to a learner and not to a dictionary.
 *
 * ありがとうございます came apart as あり | が | と | う | ご | ざ | います —
 * seven pieces, one of them the verb 居る, for the first phrase anybody learns.
 * JMdict is not wrong to leave it out: it is 有り難う plus ございます, each with
 * its own entry, and the polite form is generated rather than listed. But a
 * beginner meets it as one thing, and the greetings lesson is about the phrase,
 * not about its etymology.
 *
 * These are the expressions where the pieces are less useful than the whole.
 * Everything else stays decomposed: 手を洗ってください is a request built out of
 * parts a reader should learn to see, and gluing it together would teach less.
 *
 * Claimed after the real words, so anything JMdict does hold keeps its own
 * gloss — すみません is already an entry and stays one.
 */
import type { WordGloss } from '@nihongo/shared/types'

const PHRASES: Array<[form: string, reading: string, meaning: string]> = [
  // Greetings and partings.
  //
  // こんにちは and こんばんは are SPELLED with は and SAID with わ — they end in
  // the topic particle, frozen into the word. The reading is the spoken form
  // because that is what romaji is built from; stored as written, they
  // romanised as konnichiha.
  ['おはよう', 'おはよう', 'good morning (casual)'],
  ['おはようございます', 'おはようございます', 'good morning'],
  ['こんにちは', 'こんにちわ', 'hello, good afternoon'],
  ['こんばんは', 'こんばんわ', 'good evening'],
  ['さようなら', 'さようなら', 'goodbye'],
  ['おやすみ', 'おやすみ', 'good night (casual)'],
  ['おやすみなさい', 'おやすみなさい', 'good night'],
  ['はじめまして', 'はじめまして', 'how do you do (on first meeting)'],

  // Thanks and apologies.
  ['ありがとう', 'ありがとう', 'thank you (casual)'],
  ['ありがとうございます', 'ありがとうございます', 'thank you'],
  ['ありがとうございました', 'ありがとうございました', 'thank you (for something now finished)'],
  ['どうもありがとうございます', 'どうもありがとうございます', 'thank you very much'],
  ['どういたしまして', 'どういたしまして', "you're welcome"],
  ['ごめんなさい', 'ごめんなさい', 'sorry'],
  ['失礼します', 'しつれいします', 'excuse me (on entering or leaving)'],

  // Coming and going.
  ['いってきます', 'いってきます', "I'm off (said when leaving home)"],
  ['いってらっしゃい', 'いってらっしゃい', 'see you (said to someone leaving)'],
  ['ただいま', 'ただいま', "I'm home"],
  ['おかえりなさい', 'おかえりなさい', 'welcome back'],

  // At the table.
  ['いただきます', 'いただきます', 'said before eating'],
  ['ごちそうさま', 'ごちそうさま', 'said after eating'],
  ['ごちそうさまでした', 'ごちそうさまでした', 'said after eating (polite)'],

  // The polite verb the rest are built on, so a phrase this list does not hold
  // still comes apart into two pieces rather than seven.
  ['ございます', 'ございます', 'to be (polite)'],
  ['ございました', 'ございました', 'was (polite)'],

  // The polite tails.
  //
  // Listed rather than left to the pattern indexer, which reads them off the
  // lesson titles and lost ました somewhere between extraction and the index —
  // 246 lines went from き|ました to き|ま|した. They are too common to be
  // subject to that: every polite sentence in the corpus ends in one.
  ['ます', 'ます', 'makes a verb polite'],
  ['ました', 'ました', 'polite past'],
  ['ません', 'ません', 'polite negative'],
  ['ませんでした', 'ませんでした', 'polite negative past'],
  ['ましょう', 'ましょう', "let's (polite)"],
  ['でした', 'でした', 'was (polite)'],
  // The i-adjective past, with the meaning it actually has.
  //
  // The pattern indexer takes this off whichever topic reaches it first, and
  // that was 〜なかった — so 楽しかった and よかった were glossed "plain negative
  // past", the opposite of what they say.
  ['かった', 'かった', 'past tense of an i-adjective'],

  // Everyday exchanges.
  ['そうですか', 'そうですか', 'I see, is that so'],
  ['そうですね', 'そうですね', "that's right, let me think"],
  ['お願いします', 'おねがいします', 'please'],
  // "That's not right", the polite no. Taught whole long before verbs are,
  // and written in kana as often as not.
  ['違います', 'ちがいます', "no, that's not right"],
  ['ちがいます', 'ちがいます', "no, that's not right"],
  ['よろしくお願いします', 'よろしくおねがいします', 'please (on making a request or an introduction)']
]

/**
 * The people in the grammar lessons.
 *
 * A name is in no dictionary, so マリアです came apart as マ | リ | ア and every
 * lesson that introduced someone tokenised as nonsense: the word you tap and
 * the chips you order are cut from those tokens. A small fixed cast keeps the
 * lessons about people without teaching the tokeniser every name there is.
 * Lessons use these and no others; `check:grammar-lessons` refuses the rest.
 */
const NAMES: Array<[form: string, reading: string, meaning: string]> = [
  ['マリア', 'まりあ', 'Maria (a name)'],
  ['ケン', 'けん', 'Ken (a name)'],
  ['アンナ', 'あんな', 'Anna (a name)'],
  ['すずき', 'すずき', 'Suzuki (a family name)'],
  ['やまだ', 'やまだ', 'Yamada (a family name)'],
  ['きむら', 'きむら', 'Kimura (a family name)']
]

/**
 * Everyday N5 words the imported dictionary does not hold.
 *
 * JMdict files ここ under 此処, a rare spelling the importer drops, and has no
 * entry the import kept for どこ, どれ, いくら or ちょっと, so the first lessons
 * on pointing, asking and pricing shredded every one. Claimed after every real
 * word, so anything the dictionary does hold keeps its own entry.
 */
const CORE: Array<[form: string, reading: string, meaning: string, pos: string]> = [
  ['ここ', 'ここ', 'here', 'pronoun'],
  ['そこ', 'そこ', 'there (near you)', 'pronoun'],
  ['あそこ', 'あそこ', 'over there', 'pronoun'],
  ['どこ', 'どこ', 'where', 'pronoun'],
  ['どれ', 'どれ', 'which one (of three or more)', 'pronoun'],
  ['こちら', 'こちら', 'this way, this one (polite)', 'pronoun'],
  ['そちら', 'そちら', 'that way, that one (polite)', 'pronoun'],
  ['あちら', 'あちら', 'that way over there (polite)', 'pronoun'],
  ['どちら', 'どちら', 'which way, which of two (polite)', 'pronoun'],
  ['いくら', 'いくら', 'how much (money)', 'adverb'],
  ['いくつ', 'いくつ', 'how many, how old', 'adverb'],
  ['どうして', 'どうして', 'why', 'adverb'],
  ['とても', 'とても', 'very', 'adverb'],
  ['ちょっと', 'ちょっと', 'a little, a moment', 'adverb'],
  ['いい', 'いい', 'good', 'adjective'],
  ['あなた', 'あなた', 'you', 'pronoun'],
  ['それから', 'それから', 'and then, after that', 'conjunction'],
  ['どうやって', 'どうやって', 'how, by what means', 'adverb'],
  ['すし', 'すし', 'sushi', 'noun'],
  ['みかん', 'みかん', 'mandarin orange', 'noun'],
  ['ううん', 'ううん', 'no, uh-uh (casual)', 'interjection'],
  ['アメリカ', 'あめりか', 'America', 'noun'],
  ['どのくらい', 'どのくらい', 'how long, how much', 'adverb'],
  // 出来る is missing from the import altogether, and できます is how N5 says
  // "can". The list does not conjugate, so the forms N5 uses are listed.
  ['できる', 'できる', 'can, be able to', 'verb'],
  ['できます', 'できます', 'can, be able to (polite)', 'verb'],
  ['できません', 'できません', 'cannot (polite)', 'verb'],
  ['できました', 'できました', 'could, was able to (polite)', 'verb'],
  ['できない', 'できない', 'cannot', 'verb'],
  ['できた', 'できた', 'could, was able to', 'verb'],
  // 〜すぎる after a な-adjective or noun, written apart: しずか すぎます.
  // 過ぎる is not marked usually-kana, so its kana forms are listed here.
  ['すぎる', 'すぎる', 'too (much)', 'verb'],
  ['すぎます', 'すぎます', 'too (much) (polite)', 'verb'],
  ['すぎました', 'すぎました', 'was too (much) (polite)', 'verb'],
  ['すぎません', 'すぎません', 'not too (much) (polite)', 'verb'],
  ['コーヒー', 'こーひー', 'coffee', 'noun']
]

/** Every phrase and name, longest first so the fuller form is claimed before its start. */
export function setPhrases(): WordGloss[] {
  return [
    ...PHRASES.map(([form, reading, meaning]) => ({ form, reading, meanings: [meaning], pos: 'expression' })),
    ...NAMES.map(([form, reading, meaning]) => ({ form, reading, meanings: [meaning], pos: 'name' })),
    ...CORE.map(([form, reading, meaning, pos]) => ({ form, reading, meanings: [meaning], pos }))
  ].sort((a, b) => b.form.length - a.form.length)
}

/**
 * Short N5 words found ONLY where an author's spaced reading marks them as one
 * word (`regroupKana`), and claimed there before any dictionary word.
 *
 * Too short for the main index: なか sits inside なかった and おなか, じゃ inside
 * plenty. And the dictionary's own claim is wrong for a beginner: えん went to
 * 塩 "salt", and 中 and 円 are labelled above N5, so a counter lesson could
 * write neither 円 nor えん.
 */
export function kanaWords(): Array<{ form: string, reading: string, meanings: string[], pos: string }> {
  const words: Array<[form: string, reading: string, meaning: string, pos: string]> = [
    ['じゃ', 'じゃ', 'casual では (じゃない: is not; じゃ、: well then)', 'particle'],
    ['なか', 'なか', 'inside, in', 'noun'],
    ['えん', 'えん', 'yen', 'counter'],
    ['さつ', 'さつ', 'counter for books', 'counter'],
    ['ひき', 'ひき', 'counter for small animals', 'counter'],
    ['ぴき', 'ぴき', 'counter for small animals', 'counter'],
    ['びき', 'びき', 'counter for small animals', 'counter'],
    ['ぱい', 'ぱい', 'counter for cupfuls', 'counter'],
    ['ばい', 'ばい', 'counter for cupfuls', 'counter']
  ]
  return words.map(([form, reading, meaning, pos]) => ({ form, reading, meanings: [meaning], pos }))
}
