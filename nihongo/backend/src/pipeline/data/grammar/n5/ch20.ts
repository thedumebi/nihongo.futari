import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 20,
  title: 'The coat comes off: the dictionary form',
  arc: 'Verbs still wear ます. You can\'t look one up in a dictionary, and you can\'t put one anywhere except the end of a sentence.',
  lessons: [
    {
      slug: 'dictionary-form',
      title: 'Dictionary form (ます → る)',
      pattern: 'Verb ます-form → dictionary form',
      category: 'construction',
      register: 'casual',
      meaningShort: 'The plain verb: ます with the coat off, and the form dictionaries list.',
      explanation: `You have said 食べます and 書きます since chapter 9, and each time the verb arrived wearing ます. A dictionary does not list ます. It lists the bare verb, and a friend talking to you drops ます as well. You cannot yet say or look up the bare verb.

You know 食べます. です lost its coat to become だ, and ます loses its in the same way. The groups you learned in chapter 17 decide how. A る-verb puts る where ます was: 食べます becomes **食べる**. A う-verb moves the last sound of its stem from the i row to the u row: 書きます becomes **書く**, 飲みます becomes 飲む, 話します becomes 話す. The two irregular verbs go their own way: します becomes する, and 来ます becomes 来る.

This is the **dictionary form**, and it is also a real sentence ending. 食べる is "I eat" or "I will eat", said to a friend. The sentence around it decides which. 見ます and 起きます look like う-verbs, since their stems end in an i sound, but they are る-verbs, so they give 見る and 起きる.

You can now say any verb plainly, and look it up.`,
      nuance: 'Japanese has no infinitive. 食べる is "eat", "eats" and "will eat", and the context supplies the rest. It is polite to use ます with someone you do not know well. Plain verbs are for friends, family and for the grammar in the next chapters.',
      buildsOn: 'masu',
      bridge: 'ます with the coat off. る-verbs put る where ます was. う-verbs shift the last stem sound from i to u: 書き to 書く. します is する and 来ます is 来る. This is the form dictionaries list.',
      before: { t: 'わたしはパンを食べます。', r: 'わたし わ ぱん お たべます。', e: 'I eat bread.' },
      after: { t: 'わたしはパンを食べる。', r: 'わたし わ ぱん お たべる。', e: 'I eat bread.' },
      formations: [
        { attachesTo: 'verb-ru', rule: 'る-verb stem + る', example: '食べる' },
        { attachesTo: 'verb-u', rule: 'う-verb: last stem sound i → u', example: '書く' },
        { attachesTo: 'verb-irregular', rule: 'します → する, 来ます → 来る', example: 'する' }
      ],
      examples: [
        { t: 'ケンは毎日、ここで本を読む。', r: 'けん わ まいにち、 ここ で ほん お よむ。', e: 'Ken reads a book here every day.' },
        { t: 'アンナは毎日、日本語を書く。', r: 'あんな わ まいにち、 にほんご お かく。', e: 'Anna writes Japanese every day.' },
        { t: 'マリアは毎日、日本語をべんきょうする。', r: 'まりあ わ まいにち、 にほんご お べんきょう する。', e: 'Maria studies Japanese every day.' },
        { t: 'やまださんはあした、ここに来る。', r: 'やまだ さん わ あした、 ここ に くる。', e: 'Ms Yamada will come here tomorrow.' }
      ],
      mistakes: [
        { wrong: '食べるます。', right: '食べる。', why: 'る replaces ます. Choose the plain form or the polite form, never both.' },
        { wrong: '書きる。', right: '書く。', why: 'An う-verb shifts the stem sound from i to u. It does not add る.' }
      ],
      patterns: []
    },
    {
      slug: 'mae-ni',
      title: '〜前に',
      pattern: 'Verb (dictionary) + 前に / Noun + の前に',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Before: the verb stays in the dictionary form.',
      explanation: `You want to say what you do before going to sleep. You can name the sleeping, but you have no way to hang another action on it.

You know 前 from chapter 12: 学校の前で、本を読みます, "I read a book in front of the school". It was a place, and a noun, joined to what it refers to with の. In time, 前 is "before". A noun joins in the same way: ごはんの前に, "before the meal". A verb goes straight in front, with no の, in the dictionary form: ねる前に. "Before sleeping." The whole phrase then tells the reader when the main action happens: ねる前に、本を読みます. "I read a book before I sleep."

The verb before 前に is always in the dictionary form, even when the whole sentence is about the past. The 前に already says the order, so the verb needs no tense of its own: きのう、ねる前に、本を読みました. "Yesterday I read a book before I slept."

You can now put two actions in order, and the main one stays polite.`,
      nuance: 'The action in front of 前に has not happened yet when the main action takes place. The verb is waiting, so it stays in its basic form. The next chapters take this idea further, with the た-form for what has already happened.',
      buildsOn: 'position-nouns',
      bridge: '前 was "in front of" in space: 駅の前. In time it is "before". A noun joins with の as always. A verb goes straight in front, in the dictionary form, whatever the tense of the sentence.',
      before: { t: '学校の前で、本を読みます。', r: 'がっこう の まえ で、 ほん お よみます。', e: 'I read a book in front of the school.' },
      after: { t: 'ねる前に、本を読みます。', r: 'ねる まえ に、 ほん お よみます。', e: 'I read a book before I sleep.' },
      formations: [
        { attachesTo: 'verb-dictionary', rule: 'Verb (dictionary form) + 前に', example: 'ねる前に' },
        { attachesTo: 'noun', rule: 'Noun + の + 前に', example: 'ごはんの前に' }
      ],
      examples: [
        { t: 'ねる前に、本を読みます。', r: 'ねる まえ に、 ほん お よみます。', e: 'I read a book before I sleep.' },
        { t: 'ごはんの前に、手をあらいます。', r: 'ごはん の まえ に、 て お あらいます。', e: 'I wash my hands before the meal.' },
        { t: '食べる前に、「いただきます」と言います。', r: 'たべる まえ に、 いただきます と いいます。', e: 'I say "itadakimasu" before I eat.' },
        { t: 'きのう、ねる前に、電話をしました。', r: 'きのう、 ねる まえ に、 でんわ お しました。', e: 'Yesterday I made a phone call before I slept.' }
      ],
      mistakes: [
        { wrong: 'ねるの前に、本を読みます。', right: 'ねる前に、本を読みます。', why: 'の joins a noun to 前. A verb goes straight in front, with no の.' },
        { wrong: 'ねます前に、本を読みます。', right: 'ねる前に、本を読みます。', why: '前に takes the dictionary form, never the ます-form.' }
      ],
      patterns: []
    },
    {
      slug: 'dekiru-n5',
      title: '〜ことができます',
      pattern: 'Verb (dictionary) + ことができます',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Can do: wraps a verb so it can stand where a noun stands.',
      explanation: `You can say テニスができます. You cannot yet say that you can *write* kanji, because writing is a verb, and できます only takes a noun.

You know テニスができます from chapter 12. できます says that something is possible for you, and what you can do sits in front of it, marked with が. That slot needs a noun. 書く is a verb, so it cannot go straight there.

**こと** fixes this. It means "a thing", in the loosest sense, and it wraps a dictionary-form verb so that the whole phrase stands where a noun stands: 書くこと, "the act of writing". Put it into the old frame and you get かんじを書くことができます. "I can write kanji." The が stays where it was: テニスができます, 書くことができます. Only what sits in front of it has changed, and the object of 書く keeps its を.

The negative is できません. You can now say what you can and cannot do with any verb.`,
      nuance: 'This is the N5 way to say "can", and it is a little formal and long. Native speakers often use a shorter form of the verb that you will meet later. The meaning is the same. こと is explained only inside this pattern for now.',
      buildsOn: 'dekiru',
      bridge: 'できます needed a noun: テニスができます. こと wraps a dictionary-form verb so that it can stand where a noun stands.',
      before: { t: 'テニスができます。', r: 'てにす が できます。', e: 'I can play tennis.' },
      after: { t: 'かんじを書くことができます。', r: 'かんじ お かく こと が できます。', e: 'I can write kanji.' },
      formations: [
        { attachesTo: 'verb-dictionary', rule: 'Verb (dictionary form) + ことができます', example: '書くことができます。' }
      ],
      examples: [
        { t: 'マリアさんは日本語を話すことができます。', r: 'まりあ さん わ にほんご お はなす こと が できます。', e: 'Maria can speak Japanese.' },
        { t: 'ケンさんはおよぐことができます。', r: 'けん さん わ およぐ こと が できます。', e: 'Ken can swim.' },
        { t: 'アンナさんはすしをつくることができます。', r: 'あんな さん わ すし お つくる こと が できます。', e: 'Anna can make sushi.' },
        { t: 'わたしはおよぐことができません。', r: 'わたし わ およぐ こと が できません。', e: 'I cannot swim.' }
      ],
      mistakes: [
        { wrong: 'かんじを書くができます。', right: 'かんじを書くことができます。', why: 'A verb cannot take が on its own. こと turns it into a noun first.' }
      ],
      patterns: ['ことができます']
    },
    {
      slug: 'tsumori',
      title: '〜つもりです',
      pattern: 'Verb (dictionary) + つもり + です',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Intend to: a decision already made.',
      explanation: `A friend asks about your summer. You have decided to go to Japan, and "I would like to go" is not strong enough.

You know 日本に行きたいです. たい is a wish. You would like to, and it may or may not happen. When you have actually decided, a different word is needed: **つもり**. It means "intention", and it follows the dictionary form: 日本に行くつもりです. "I intend to go to Japan." The plan is set.

The shape is the same as the others in this chapter: dictionary-form verb, then the new word, then です. らいねん、日本に行くつもりです. "Next year I intend to go to Japan." To say you do not intend to, keep つもり and change the end: 行くつもりはありません. "I have no intention of going."

You can now tell someone not what you wish for, but what you are going to do.`,
      nuance: 'つもり is a settled intention, not a wish. For something you merely hope for, たい is the honest word. Say 行くつもりです only when you have made up your mind.',
      buildsOn: 'tai',
      bridge: 'たい is a wish. つもり is a decision already made. It follows the dictionary form.',
      before: { t: 'わたしは日本に行きたいです。', r: 'わたし わ にほん に いきたい です。', e: 'I want to go to Japan.' },
      after: { t: 'わたしは日本に行くつもりです。', r: 'わたし わ にほん に いく つもり です。', e: 'I intend to go to Japan.' },
      formations: [
        { attachesTo: 'verb-dictionary', rule: 'Verb (dictionary form) + つもりです', example: '行くつもりです。' }
      ],
      examples: [
        { t: 'らいねん、日本に行くつもりです。', r: 'らいねん、 にほん に いく つもり です。', e: 'I intend to go to Japan next year.' },
        { t: 'あした、ケンさんに電話をするつもりです。', r: 'あした、 けん さん に でんわ お する つもり です。', e: 'I intend to phone Ken tomorrow.' },
        { t: 'あしたはうちで本を読むつもりです。', r: 'あした わ うち で ほん お よむ つもり です。', e: 'I intend to read a book at home tomorrow.' },
        { t: 'ケンさんは行くつもりはありません。', r: 'けん さん わ いく つもり わ ありません。', e: 'Ken has no intention of going.' }
      ],
      mistakes: [
        { wrong: '日本に行きつもりです。', right: '日本に行くつもりです。', why: 'つもり follows the dictionary form. The stem you use with たい does not fit here.' }
      ],
      patterns: ['つもり']
    },
    {
      slug: 'deshou',
      title: '〜でしょう',
      pattern: 'Noun / adjective / plain verb + でしょう',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Probably: です turned into a guess.',
      explanation: `You are looking at the sky and you think it will rain tomorrow. You do not know, so you cannot say あしたは雨です. That would state it as a fact.

You know あしたは雨です. です states a fact. **でしょう** replaces it and makes the same sentence a guess: あしたは雨でしょう. "It will probably rain tomorrow." The noun stays, and only the ending changes.

It follows the same words as です, and more. After a noun or a な-adjective, it goes straight on: 元気でしょう. After an い-adjective, it goes after the adjective as it stands: さむいでしょう. After a verb it follows the plain form, which is why it waited until this chapter: 雨がふるでしょう, "it will probably rain". It is the verb in the dictionary form, with でしょう after it, not ます.

You can now say "probably" about nouns, adjectives and verbs alike.`,
      nuance: 'You hear でしょう constantly in weather forecasts. It is also a gentle way to avoid sounding too sure.',
      buildsOn: 'desu',
      bridge: 'です states a fact. でしょう makes it a guess: "probably". It follows nouns and adjectives directly, and verbs in the plain form, which is why it waited until now.',
      before: { t: 'あしたは雨です。', r: 'あした わ あめ です。', e: 'It will rain tomorrow.' },
      after: { t: 'あしたは雨でしょう。', r: 'あした わ あめ でしょう。', e: 'It will probably rain tomorrow.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + でしょう', example: '雨でしょう。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + でしょう', example: '元気でしょう。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + でしょう', example: 'さむいでしょう。' },
        { attachesTo: 'verb-dictionary', rule: 'Verb (dictionary form) + でしょう', example: 'ふるでしょう。' }
      ],
      examples: [
        { t: 'あしたは雨でしょう。', r: 'あした わ あめ でしょう。', e: 'It will probably rain tomorrow.' },
        { t: 'あしたはさむいでしょう。', r: 'あした わ さむい でしょう。', e: 'It will probably be cold tomorrow.' },
        { t: 'マリアさんは元気でしょう。', r: 'まりあ さん わ げんき でしょう。', e: 'Maria is probably well.' },
        { t: 'ケンさんは来るでしょう。', r: 'けん さん わ くる でしょう。', e: 'Ken will probably come.' }
      ],
      mistakes: [
        { wrong: 'あしたは雨だでしょう。', right: 'あしたは雨でしょう。', why: 'でしょう replaces です, so だ does not go before it.' },
        { wrong: 'ケンさんは来ますでしょう。', right: 'ケンさんは来るでしょう。', why: 'After a verb, でしょう follows the plain form, not ます.' }
      ],
      patterns: ['でしょう']
    },
    {
      slug: 'deshou-confirm',
      title: '〜でしょう？',
      pattern: 'Sentence + でしょう？',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Right?": checks that the listener agrees.',
      explanation: `A friend is packing a thin jacket for tomorrow's trip. You are fairly sure it will be cold, and you want them to agree: あしたはさむいでしょう？

You know あしたはさむいでしょう, a guess with a falling voice. The same words with a rising voice do something else. さむいでしょう？ asks the listener to confirm something you already believe. "It's cold, right?" You are almost sure, and you are inviting a nod.

The question mark in writing shows the rise. Nothing else changes: the words, the order and the form before でしょう are exactly as in the last lesson.

You can now check a thing you believe is true. ね shares something you both already feel: さむいですね. でしょう？ puts forward your view and asks the listener to agree with it.`,
      nuance: 'Use でしょう？ when you think you know the answer. When you really do not, ask with か: あしたは雨ですか. Using でしょう？ for a real question sounds as if you expect agreement. Between friends it shortens to でしょ？.',
      buildsOn: 'deshou',
      bridge: 'With a falling voice, でしょう guesses. With a rising voice it checks that the listener agrees: "right?".',
      before: { t: 'あしたはさむいでしょう。', r: 'あした わ さむい でしょう。', e: 'It will probably be cold tomorrow.' },
      after: { t: 'あしたはさむいでしょう？', r: 'あした わ さむい でしょう？', e: 'It will be cold tomorrow, right?' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence + でしょう？ (rising voice)', example: 'さむいでしょう？' }
      ],
      examples: [
        { t: 'この本、おもしろいでしょう？', r: 'この ほん、 おもしろい でしょう？', e: 'This book is interesting, right?' },
        { t: 'ケンさんは学生でしょう？', r: 'けん さん わ がくせい でしょう？', e: 'Ken is a student, right?' },
        { t: 'あしたは休みでしょう？', r: 'あした わ やすみ でしょう？', e: 'Tomorrow is a day off, right?' },
        { t: 'あしたは雨でしょう？', r: 'あした わ あめ でしょう？', e: 'It will rain tomorrow, right?' }
      ],
      mistakes: [
        { wrong: 'あしたは雨でしょう？(when you really do not know)', right: 'あしたは雨ですか。', why: 'でしょう？ expects a yes. When you truly do not know, ask with か.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
