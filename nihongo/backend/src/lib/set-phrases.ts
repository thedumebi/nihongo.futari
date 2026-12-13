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
import type { VerbClass } from '@nihongo/shared/lib'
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
  ['コーヒー', 'こーひー', 'coffee', 'noun'],
  // The import has no 足 "foot" at all, so the tokeniser took it for the stem
  // of 足す "to add" and swallowed the kana after it: 足がいたいです was one
  // chip, glossed "to add". Every listed form of 足りる, 足す and 足る is
  // longer and still wins; the one that is not, 足りなく, is claimed for
  // 足りる in the glossary (ADVERBIAL_NEGATIVES).
  ['足', 'あし', 'foot, leg', 'noun'],
  // Found through an entry read きがかり until the word lists placed it.
  ['気がかり', 'きがかり', 'worry, concern (気がかりだ: be anxious about)', 'noun'],
  // Compounds the import lacks, kept whole only because no reading of their
  // pieces divided the author's: placed by the word lists, 都 read と and 内
  // read うち did, and 京都 came apart as 京 | 都, 内側 as 内 | 側.
  ['京都', 'きょうと', 'Kyoto', 'noun'],
  ['内側', 'うちがわ', 'inside, the inner side', 'noun'],
  // N4 endings the import holds no entry for.
  ['みたい', 'みたい', 'seems like, like (casual ようだ)', 'auxiliary'],
  ['みたいな', 'みたいな', 'like (before a noun; casual ような)', 'auxiliary'],
  ['みたいに', 'みたいに', 'like, as if (casual ように)', 'auxiliary'],
  ['かもしれない', 'かもしれない', 'maybe, might', 'expression'],
  ['かもしれません', 'かもしれません', 'maybe, might (polite)', 'expression'],
  ['かもしれなかった', 'かもしれなかった', 'might have been', 'expression'],
  // N3 words the import holds no entry for, or only under kanji above N3
  // (振り, 割に) whose kana it shares with another word (ふり 不利).
  ['まるで', 'まるで', 'just like, as if', 'adverb'],
  ['もちろん', 'もちろん', 'of course', 'adverb'],
  ['つまり', 'つまり', 'in other words, that is', 'conjunction'],
  ['ふり', 'ふり', 'pretending, a show of', 'noun'],
  ['わりに', 'わりに', 'for, considering (out of proportion to)', 'expression'],
  ['にとって', 'にとって', 'for, from the point of view of', 'expression'],
  ['駅弁', 'えきべん', 'boxed lunch sold at stations', 'noun'],
  ['それでも', 'それでも', 'even so, and yet', 'conjunction'],
  ['すべき', 'すべき', 'ought to do (する + べき)', 'expression'],
  // N2 words and endings the import holds no entry for, or only under kanji
  // above N2 (序でに, 兎も角, 何れ, 仕様がない).
  ['のみならず', 'のみならず', 'not only (written)', 'expression'],
  ['ついでに', 'ついでに', 'while you are at it, on the way', 'adverb'],
  ['ともかく', 'ともかく', 'leaving aside; anyway', 'adverb'],
  ['いずれ', 'いずれ', 'whichever; sooner or later', 'adverb'],
  ['せよ', 'せよ', 'do (written command of する; にせよ: even if)', 'expression'],
  ['ざる', 'ざる', 'not (old negative, as in ざるを得ない)', 'expression'],
  ['っこない', 'っこない', 'no way that (casual)', 'expression'],
  ['しょうがない', 'しょうがない', 'it cannot be helped; unbearably', 'expression'],
  ['あり得る', 'ありうる', 'possible, could happen', 'expression'],
  ['あり得ない', 'ありえない', 'impossible, cannot happen', 'expression'],
  // The bare stem of ともなう, as notices write にともない.
  ['ともない', 'ともない', 'along with, as (written; ともなう)', 'expression'],
  ['ものの', 'ものの', 'although, but (written)', 'conjunction'],
  ['にしても', 'にしても', 'even if, even granting', 'expression']
]

/** Every phrase and name, longest first so the fuller form is claimed before its start. */
export function setPhrases(): WordGloss[] {
  return [
    ...PHRASES.map(([form, reading, meaning]) => ({ form, reading, meanings: [meaning], pos: 'expression' })),
    ...NAMES.map(([form, reading, meaning]) => ({ form, reading, meanings: [meaning], pos: 'name' })),
    ...CORE.map(([form, reading, meaning, pos]) => ({ form, reading, meanings: [meaning], pos }))
  ].sort((a, b) => b.form.length - a.form.length)
}

/** The three words spelled そう; the word before one decides which (`withSouSense`). */
export const SOU_SENSES = {
  so: { meaning: 'so, like that (そうです: that\'s right)', pos: 'adverb' },
  hearsay: { meaning: 'I hear that, they say (passing on what you were told)', pos: 'auxiliary' },
  looks: { meaning: 'looks, seems (judging by how it looks)', pos: 'auxiliary' }
} as const

/**
 * Short N5 words found ONLY where an author's spaced reading marks them as one
 * word (`regroupKana`), and claimed there before any dictionary word.
 *
 * Too short for the main index: なか sits inside なかった and おなか, じゃ inside
 * plenty. And the dictionary's own claim is wrong for a beginner: えん went to
 * 塩 "salt", and 中 and 円 are labelled above N5, so a counter lesson could
 * write neither 円 nor えん.
 */
export function kanaWords(): Array<Pick<WordGloss, 'form' | 'reading' | 'meanings' | 'pos'> & { claimsForm?: boolean }> {
  // `claimsForm`: found wherever it is written, not only where a reading spaces
  // it off, because the dictionary's own entry for the spelling would win.
  const words: Array<[form: string, reading: string, meaning: string, pos: string, claimsForm?: boolean]> = [
    ['じゃ', 'じゃ', 'casual では (じゃない: is not; じゃ、: well then)', 'particle'],
    ['なか', 'なか', 'inside, in', 'noun'],
    ['えん', 'えん', 'yen', 'counter'],
    ['さつ', 'さつ', 'counter for books', 'counter'],
    ['ひき', 'ひき', 'counter for small animals', 'counter'],
    ['ぴき', 'ぴき', 'counter for small animals', 'counter'],
    ['びき', 'びき', 'counter for small animals', 'counter'],
    ['ぱい', 'ぱい', 'counter for cupfuls', 'counter'],
    ['ばい', 'ばい', 'counter for cupfuls', 'counter'],
    // The dictionary's only kana そう is the N3 ending 〜そう, "appearing that",
    // so はい、そうです glossed as "yes, appearing that is". This is the N5 word.
    ['そう', 'そう', SOU_SENSES.so.meaning, SOU_SENSES.so.pos, true],
    // いい and ない take an extra さ before そう, so no stem rule reaches them.
    ['よさそう', 'よさそう', 'looks good', 'adjective', true],
    ['なさそう', 'なさそう', 'seems not (to be)', 'adjective', true],
    // N4 words the import holds no entry for at all.
    ['けれども', 'けれども', 'but, however (polite けど)', 'conjunction', true],
    ['それに', 'それに', 'besides, on top of that', 'conjunction', true],
    ['いけない', 'いけない', 'must not, no good (plain いけません)', 'expression'],
    ['せずに', 'せずに', 'without doing (する + ずに)', 'expression'],
    ['せず', 'せず', 'without doing (written; する + ず)', 'expression'],
    // N1's old forms, which the import holds no entry for. Found only where
    // the author spaces them off: written whole they would take ものを from
    // 食べるものを, したところで from 宿題をしたところです and であれ from
    // であれば.
    ['であれ', 'であれ', 'whether, be it (written command of である)', 'expression'],
    ['ごとく', 'ごとく', 'like, as (written; old ように)', 'expression'],
    ['ごとし', 'ごとし', 'is like (old ようだ)', 'expression'],
    ['いかん', 'いかん', 'depending on, what (it) is (いかんで, いかんによらず)', 'expression'],
    ['よらず', 'よらず', 'regardless of (written; によらず)', 'expression'],
    ['とて', 'とて', 'even, as for (written; でも)', 'particle'],
    ['すら', 'すら', 'even (written さえ)', 'particle'],
    ['だに', 'だに', 'even (set phrases: 想像だにしない)', 'particle'],
    ['いわず', 'いわず', 'not only (〜といわず〜といわず: X and Y alike)', 'expression'],
    ['べからざる', 'べからざる', 'must not, unforgivable (before a noun)', 'expression'],
    ['べくも', 'べくも', 'could not possibly (べくもない)', 'expression'],
    ['べくして', 'べくして', 'as was bound to (起こるべくして起こった)', 'expression'],
    ['あるまじき', 'あるまじき', 'unbecoming of, should never be', 'expression'],
    ['しかるべき', 'しかるべき', 'proper, ought to (てしかるべきだ)', 'expression'],
    ['はおろか', 'はおろか', 'let alone, not to mention', 'expression'],
    ['はさておき', 'はさておき', 'setting aside', 'expression'],
    ['とはいえ', 'とはいえ', 'even so, although (written)', 'conjunction'],
    ['ならまだしも', 'ならまだしも', 'if it were X it would be one thing, but', 'expression'],
    ['にもまして', 'にもまして', 'even more than', 'expression'],
    ['にひきかえ', 'にひきかえ', 'in contrast to', 'expression'],
    ['かこつけて', 'かこつけて', 'using (it) as an excuse (にかこつけて)', 'expression'],
    ['ものともせず', 'ものともせず', 'in defiance of, undaunted by (をものともせず)', 'expression'],
    ['ともなく', 'ともなく', 'without really meaning to', 'expression'],
    ['したところで', 'したところで', 'even if (someone) does; for (someone) too (にしたところで)', 'expression'],
    ['までも', 'までも', 'even if not (ないまでも); even to', 'expression'],
    ['ものを', 'ものを', 'if only, and yet (regret: 言えばよかったものを)', 'expression'],
    ['がてら', 'がてら', 'while also, on the way (散歩がてら)', 'expression'],
    ['かたわら', 'かたわら', 'while also (doing), alongside', 'expression'],
    ['まみれ', 'まみれ', 'covered in, smeared with', 'suffix'],
    ['ずくめ', 'ずくめ', 'nothing but, entirely', 'suffix'],
    ['ずじまい', 'ずじまい', 'ended up never (doing)', 'expression'],
    ['せざる', 'せざる', 'not doing (する + ざる, before a noun)', 'expression'],
    ['めいた', 'めいた', '-like, with a touch of (めく)', 'suffix'],
    ['めいて', 'めいて', 'becoming -like, with a touch of (めく)', 'suffix'],
    // Grammar pieces the JLPT word lists leave to the grammar course. Each was
    // found through some other entry that happened to share its kana and sat
    // at a low enough level: たち through 質 "nature", どおり through a
    // suffix entry of 通り, なり through 形 "shape". Those entries are on no
    // list, and placed by the lists they lost the level that made them
    // readable, so the pieces are named here, with what they mean.
    ['たち', 'たち', 'plural for people (私たち: we; 学生たち: students)', 'suffix'],
    ['どおり', 'どおり', 'just as, in line with (予定どおり: as planned)', 'suffix'],
    ['がち', 'がち', 'tending to, prone to (なりがち: tends to become)', 'suffix'],
    ['なり', 'なり', 'as soon as; in its own way; either ... or', 'particle'],
    ['よね', 'よね', 'right?, isn\'t it? (よ + ね)', 'particle'],
    ['ねえ', 'ねえ', 'hey; isn\'t it (drawn-out ね)', 'particle'],
    ['つい', 'つい', 'without meaning to; just (つい今: just now)', 'adverb']
  ]
  return words.map(([form, reading, meaning, pos, claimsForm]) => ({ form, reading, meanings: [meaning], pos, claimsForm }))
}

/**
 * Verbs N4 writes in kana that the import holds no entry for. Conjugated like
 * any dictionary verb, so やります and もらえませんか are found whole.
 */
export function kanaVerbs(): Array<{ form: string, meaning: string, verbClass: VerbClass, ahead?: boolean }> {
  return [
    { form: 'やる', meaning: 'to give (to someone lower, a plant, an animal); to do (casual)', verbClass: 'godan' },
    { form: 'もらえる', meaning: 'can receive, could get (もらう, potential)', verbClass: 'ichidan' },
    { form: 'ほしがる', meaning: '(someone else) wants, shows they want', verbClass: 'godan' },
    // After a stem: 帰りたがっています. Found through the entry たい until the
    // word lists placed it, and たい is on none of them.
    { form: 'たがる', meaning: '(someone else) wants to (stem + たがる)', verbClass: 'godan' },
    { form: 'おっしゃる', meaning: 'to say (respectful: someone else says)', verbClass: 'honorific' },
    { form: 'いらっしゃる', meaning: 'to come, go, be (respectful)', verbClass: 'honorific' },
    { form: 'なさる', meaning: 'to do (respectful)', verbClass: 'honorific' },
    { form: 'くださる', meaning: 'to give me (respectful)', verbClass: 'honorific' },
    { form: 'いただく', meaning: 'to receive (humble); to eat, drink (humble)', verbClass: 'godan' },
    { form: 'いただける', meaning: 'can receive (humble; いただけませんか: could you)', verbClass: 'ichidan' },
    { form: 'させる', meaning: 'to make or let (someone) do (する, causative)', verbClass: 'ichidan' },
    { form: 'かかる', meaning: 'to take (time or money)', verbClass: 'godan', ahead: true },
    // The import files 来る under N1, so its kana is never read; after a て
    // form くる is written in kana: 買ってきます, 寒くなってきました.
    { form: 'くる', meaning: 'to come (after a て form: towards now)', verbClass: 'kuru' },
    // N2: てはいられない and ずにはいられない, and 伴 is above N2.
    { form: 'いられる', meaning: 'can stay, can keep on (いる, potential)', verbClass: 'ichidan' },
    { form: 'ともなう', meaning: 'to go with, accompany (にともなって: along with)', verbClass: 'godan' }
  ]
}
