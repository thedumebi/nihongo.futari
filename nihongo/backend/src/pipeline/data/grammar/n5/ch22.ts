import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 22,
  title: 'The coat comes off: the た-form',
  arc: 'You can\'t yet say a plain past, and with it come experience, advice, lists of actions and "if".',
  lessons: [
    {
      slug: 'ta-form',
      title: '〜た',
      pattern: 'Verb (た-form)',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain past of a verb: "did".',
      explanation: `A friend asks what you did yesterday. Among friends you will not say 行きました every time, and you can already say 行く. You cannot yet say "I went" in plain speech.

You know 食べました. ました is the polite past. Take the coat off and what is left is **た**, and you have almost nothing new to learn, because you already know the て-form. Take the て-form and change て to た. 食べて becomes 食べた. 書いて becomes 書いた. 行って becomes 行った. When the て-form ends in で, the た-form ends in だ: 読んで becomes 読んだ.

The irregular verbs follow the same rule: して becomes した, and 来て becomes 来た, read きた.

Now you can say a plain past for any verb. You also have the base for a good many patterns in this chapter.`,
      nuance: 'た is not only a past. It can say that something has been reached, as in 分かった, "I get it", or あった, "there it is". It is closer to "done" than to "back then".',
      buildsOn: 'mashita',
      bridge: 'ました with the coat off. There is nothing new to memorise: take the て-form and change て to た, or で to だ.',
      before: { t: 'きのう、本を読みました。', r: 'きのう、 ほん お よみました。', e: 'I read a book yesterday.' },
      after: { t: 'きのう、本を読んだ。', r: 'きのう、 ほん お よんだ。', e: 'I read a book yesterday.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form, て becomes た', example: '食べて → 食べた、行って → 行った' },
        { attachesTo: 'verb-te', rule: 'て-form, で becomes だ', example: '読んで → 読んだ' },
        { attachesTo: 'verb-irregular', rule: 'して → した, 来て → 来た', example: 'した、来た' }
      ],
      examples: [
        { t: 'きのう、本を読んだ。', r: 'きのう、 ほん お よんだ。', e: 'I read a book yesterday.' },
        { t: 'きのう、学校に行った。', r: 'きのう、 がっこう に いった。', e: 'I went to school yesterday.' },
        { t: '駅でケンに会った。', r: 'えき で けん に あった。', e: 'I met Ken at the station.' },
        { t: 'きのうはテニスをした。', r: 'きのう わ てにす お した。', e: 'I played tennis yesterday.' }
      ],
      mistakes: [
        { wrong: 'きのう、本を読んだです。', right: 'きのう、本を読んだ。', why: 'ました is polite and た is plain. Do not put です after a verb in the た-form.' },
        { wrong: 'きのう、本を読むた。', right: 'きのう、本を読んだ。', why: 'The た-form is built from the て-form: 読んで becomes 読んだ.' }
      ],
      patterns: ['んだ', 'いた', 'いだ', 'べた', 'みた', 'ねた', 'きた', '行った', '会った', '言った']
    },
    {
      slug: 'nakatta',
      title: '〜なかった',
      pattern: 'Verb (ない-form, い → かった)',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain negative past: "did not".',
      explanation: `You asked a friend whether they ate breakfast, and they did not. You can say 食べない for "I do not eat", and 食べた for "I ate". You cannot yet say "I did not eat" in plain speech.

You know 食べませんでした, the polite negative past. Take the coat off and it is **なかった**: 食べなかった. The reason it works is something you have noticed since chapter 19. ない is shaped like an い-adjective. An い-adjective makes its past by turning い into かった, as 高い becomes 高かった, so ない becomes なかった.

You have seen this before, in じゃなかった. It is the same word doing the same job. Put it after the ない-form of any verb: 行かない becomes 行かなかった, 来ない becomes 来なかった, and ない on its own becomes なかった.

Now you can say what did not happen, in plain speech.`,
      nuance: 'Every learner tries ないでした at least once. It is not standard Japanese. The polite past is ませんでした, and you will also hear なかったです.',
      buildsOn: 'masen-deshita',
      bridge: 'ませんでした with the coat off. ない makes its past as an い-adjective does, exactly as in じゃなかった.',
      before: { t: 'きのうは朝ごはんを食べませんでした。', r: 'きのう わ あさごはん お たべませんでした。', e: 'I did not eat breakfast yesterday.' },
      after: { t: 'きのうは朝ごはんを食べなかった。', r: 'きのう わ あさごはん お たべ なかった。', e: 'I did not eat breakfast yesterday.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form, い becomes かった', example: '食べない → 食べなかった' }
      ],
      examples: [
        { t: 'きのうは朝ごはんを食べなかった。', r: 'きのう わ あさごはん お たべ なかった。', e: 'I did not eat breakfast yesterday.' },
        { t: 'ケンは学校に来なかった。', r: 'けん わ がっこう に こ なかった。', e: 'Ken did not come to school.' },
        { t: 'けさ、コーヒーを飲まなかった。', r: 'けさ、 こーひー お のま なかった。', e: 'I did not drink coffee this morning.' },
        { t: 'きのうはお金がなかった。', r: 'きのう わ おかね が なかった。', e: 'I had no money yesterday.' }
      ],
      mistakes: [
        { wrong: 'きのうは食べないでした。', right: 'きのうは食べませんでした。', why: 'The polite past of a verb is ませんでした. ないでした is not standard.' },
        { wrong: 'きのうは食べなかった。(to a teacher)', right: 'きのうは食べませんでした。', why: 'なかった is plain, so it belongs among friends. To a teacher, keep the coat on.' }
      ],
      patterns: ['かなかった', 'さなかった', 'たなかった', 'まなかった', 'らなかった', 'わなかった', 'べなかった', 'みなかった', 'ねなかった', 'しなかった', 'こなかった']
    },
    {
      slug: 'ta-koto-ga-aru',
      title: '〜たことがあります',
      pattern: 'Verb (た-form) + ことがあります',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Have done: experience, not a past event.',
      explanation: `You are talking with a new friend about Japan. You want to say that you have been there, as part of your life, not that you went on a particular day.

You know わたしは時間があります, "I have time". あります says you have something. Now put a た-form verb in front of こと, which turns the action into a thing. 日本に行ったこと is "the fact of having gone to Japan". It is something you can have: 日本に行ったことがあります. "I have been to Japan."

The pieces are all familiar. が marks what you have, あります says you have it, and the thing you have is an experience. The た-form tells you it is already done.

Now you can tell people what is in your history. The question is 〜たことがありますか, and the answer is あります or ありません.`,
      nuance: 'This is about experience, not about a past event. 日本に行きました says that you went. 日本に行ったことがあります says that going is among the things you have done. It does not take a time word for one recent occasion: not きのう日本に行ったことがあります. For that, use 行きました.',
      buildsOn: 'aru-iru-possession',
      bridge: 'あります says you have something. With a た-form verb wrapped in こと, what you have is an experience.',
      before: { t: 'わたしは時間があります。', r: 'わたし わ じかん が あります。', e: 'I have time.' },
      after: { t: 'わたしは日本に行ったことがあります。', r: 'わたし わ にほん に いった こと が あります。', e: 'I have been to Japan.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ことがあります', example: '行ったことがあります。' },
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ことがありません', example: '食べたことがありません。' }
      ],
      examples: [
        { t: 'わたしは日本に行ったことがあります。', r: 'わたし わ にほん に いった こと が あります。', e: 'I have been to Japan.' },
        { t: 'すしを食べたことがありますか。', r: 'すし お たべた こと が あります か。', e: 'Have you ever eaten sushi?' },
        { t: 'まだ食べたことがありません。', r: 'まだ たべた こと が ありません。', e: 'I have not eaten it yet.' },
        { t: 'マリアさんは日本の本を読んだことがあります。', r: 'まりあ さん わ にほん の ほん お よんだ こと が あります。', e: 'Maria has read a Japanese book.' }
      ],
      mistakes: [
        { wrong: 'わたしは日本に行くことがあります。(meaning "I have been to Japan")', right: 'わたしは日本に行ったことがあります。', why: 'Experience needs the た-form. 行くことがあります means that it happens now and then.' },
        { wrong: 'わたしは日本に行きましたことがあります。', right: 'わたしは日本に行ったことがあります。', why: 'こと follows the plain た-form, never ました.' }
      ],
      patterns: ['たことが', 'だことが']
    },
    {
      slug: 'ato-de',
      title: '〜た後で',
      pattern: 'Verb (た-form) + 後で / Noun + の後で',
      category: 'expression',
      register: 'polite',
      meaningShort: 'After doing: the first action is done, then the next.',
      explanation: `You want to say what you do after dinner. You can say what you do before it, but not after.

You know 食べる前に、本を読みます. 前に takes the dictionary form, because the action in front of it has not happened yet. When you look at it the other way, from after, the action is already done. So 後で takes the **た-form**: 食べた後で、本を読みます. "After I eat, I read a book."

With a noun it is easier: put の between, as you always do. 学校の後で、友だちに会います. "After school, I meet a friend."

The tense of the sentence does not depend on the part before 後で. The last verb decides it. 食べた後で、本を読みます is a habit or a plan, and 食べた後で、本を読みました is a past.

Now you can put two actions in order, and the first one is the one that is done.`,
      nuance: '後で on its own, with nothing before it, means "later".',
      buildsOn: 'mae-ni',
      bridge: '前に took the dictionary form, because the action had not happened yet. 後で takes the た-form, because by then it has. A noun joins with の.',
      before: { t: '食べる前に、本を読みます。', r: 'たべる まえ に、 ほん お よみます。', e: 'I read a book before I eat.' },
      after: { t: '食べた後で、本を読みます。', r: 'たべた あとで、 ほん お よみます。', e: 'I read a book after I eat.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + 後で', example: '食べた後で、読みます。' },
        { attachesTo: 'noun', rule: 'Noun + の後で', example: '学校の後で、会います。' }
      ],
      examples: [
        { t: '食べた後で、本を読みます。', r: 'たべた あとで、 ほん お よみます。', e: 'I read a book after I eat.' },
        { t: '学校の後で、友だちに会います。', r: 'がっこう の あとで、 ともだち に あいます。', e: 'After school, I meet a friend.' },
        { t: 'おふろに入った後で、ねます。', r: 'おふろ に はいった あとで、 ねます。', e: 'I go to bed after I take a bath.' },
        { t: '手紙を書いた後で、出かけました。', r: 'てがみ お かいた あとで、 でかけました。', e: 'I went out after I wrote a letter.' }
      ],
      mistakes: [
        { wrong: '食べる後で、本を読みます。', right: '食べた後で、本を読みます。', why: '前に takes the dictionary form, but 後で takes the た-form. The first action is already done.' },
        { wrong: '食べた前に、本を読みます。', right: '食べる前に、本を読みます。', why: '前に takes the dictionary form, even when the sentence is in the past.' }
      ],
      patterns: ['後で']
    },
    {
      slug: 'ta-hou-ga-ii',
      title: '〜たほうがいい / 〜ないほうがいい',
      pattern: 'Verb (た-form / ない-form) + ほうがいいです',
      category: 'expression',
      register: 'polite',
      meaningShort: 'You should: advice to do something, or not to.',
      explanation: `A colleague tells you they have a bad cold and a long day ahead. You want to give them some advice. You can say 休んでください, but that is a request, not advice.

You know この本のほうがいいです, "this book is the better one". のほうが picked the better of two things. Put a た-form verb in front of ほうがいい, and you pick the better course of action: 休んだほうがいいです. "You should rest." The thing being compared is not written out. It is "doing it" against "not doing it", and you are saying that doing it is better.

The advice can also point the other way. For "you should not", put the ない-form where the た-form was: 行かないほうがいいです. "You should not go." Do not use なかった here. This surprises a lot of learners, because the advice is about something still to come. The た-form says "take that course", and the ない-form says "do not take it". The past is in neither.

The た-form here does not make a past. It marks the action as a whole, as an option to take. Now you can advise for or against an action, in a gentle form, instead of giving orders.`,
      nuance: 'Between colleagues and friends, this is ordinary advice. To someone above you, soften it or ask a question instead. The negative never takes なかった here, even though the positive takes た.',
      buildsOn: 'hou-ga',
      bridge: 'のほうが picked the better of two things. Put a た-form verb before ほうがいい and you pick the better course of action: advice. For advice against, use the ない-form as it is.',
      before: { t: 'この本のほうがいいです。', r: 'この ほん の ほう が いい です。', e: 'This book is better.' },
      after: { t: '今日は休んだほうがいいです。', r: 'きょう わ やすんだ ほう が いい です。', e: 'You should rest today.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ほうがいいです', example: '休んだほうがいいです。' },
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + ほうがいいです', example: '行かないほうがいいです。' }
      ],
      examples: [
        { t: '今日は休んだほうがいいです。', r: 'きょう わ やすんだ ほう が いい です。', e: 'You should rest today.' },
        { t: 'もう帰ったほうがいいです。', r: 'もう かえった ほう が いい です。', e: 'You should go home now.' },
        { t: 'あしたは行かないほうがいいです。', r: 'あした わ いか ない ほう が いい です。', e: 'You should not go tomorrow.' },
        { t: 'この水は飲まないほうがいいです。', r: 'この みず わ のま ない ほう が いい です。', e: 'You should not drink this water.' }
      ],
      mistakes: [
        { wrong: '今日は休んだのほうがいいです。', right: '今日は休んだほうがいいです。', why: 'の joined a noun to ほう. A verb goes straight in front.' },
        { wrong: '行かなかったほうがいいです。', right: '行かないほうがいいです。', why: 'Advice not to do something uses the plain ない-form, not the past なかった.' }
      ],
      patterns: ['たほうがいい', 'だほうがいい', 'ないほうがいい']
    },
    {
      slug: 'tari',
      title: '〜たり〜たりします',
      pattern: 'Verb (た-form) + り, Verb (た-form) + り + します',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Do things like this and that: examples of actions.',
      explanation: `You are asked what you do on your days off, and the answer is not one thing. You read, you listen to music, you meet friends. You can give them one at a time, but that makes a list, and the list sounds like a timetable.

You know 休みの日は、本やざっしを読みます. や listed a few nouns as examples of a bigger group. **たり** does the same job for actions. Put the た-form of each verb and then り: 本を読んだり、おんがくを聞いたりします. "I do things like reading books and listening to music." The last verb is followed by します, and します carries the tense.

The order does not matter. The two actions are only examples, and there may be more. This is the difference from the て-form, which lines actions up in a strict order.

Now you can describe a day off without naming everything, and without sounding like a schedule.`,
      nuance: 'Use one たり for a single example and the other action is implied: 本を読んだりします. In a pair, each action takes たり, and one します closes the group.',
      buildsOn: 'ya-particle',
      bridge: 'や listed a few nouns as examples. たり does the same for actions: た-form plus り on each one, and します to close. The order does not matter.',
      before: { t: '休みの日は、本やざっしを読みます。', r: 'やすみ の ひ わ、 ほん や ざっし お よみます。', e: 'On my days off, I read books and magazines.' },
      after: { t: '休みの日は、本を読んだり、おんがくを聞いたりします。', r: 'やすみ の ひ わ、 ほん お よんだり、 おんがく お きいたり します。', e: 'On my days off, I do things like reading books and listening to music.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + り, repeated, then します', example: '読んだり、聞いたりします。' }
      ],
      examples: [
        { t: '休みの日は、本を読んだり、おんがくを聞いたりします。', r: 'やすみ の ひ わ、 ほん お よんだり、 おんがく お きいたり します。', e: 'On my days off, I do things like reading books and listening to music.' },
        { t: '日曜日は、友だちに会ったり、かいものに行ったりします。', r: 'にちようび わ、 ともだち に あったり、 かいもの に いったり します。', e: 'On Sundays, I do things like meeting friends and going shopping.' },
        { t: '毎朝、新聞を読んだり、コーヒーを飲んだりします。', r: 'まいあさ、 しんぶん お よんだり、 こーひー お のんだり します。', e: 'Every morning, I do things like reading the paper and drinking coffee.' },
        { t: '日曜日は、食べたり、飲んだりしました。', r: 'にちようび わ、 たべたり、 のんだり しました。', e: 'On Sunday, I did things like eating and drinking.' }
      ],
      mistakes: [
        { wrong: '本を読んで、おんがくを聞きます。(meaning "I do things like reading and listening")', right: '本を読んだり、おんがくを聞いたりします。', why: 'て lines up actions in order. たり gives examples of what you do, and the order is free.' },
        { wrong: '本を読んだり、おんがくを聞きます。', right: '本を読んだり、おんがくを聞いたりします。', why: 'Each action takes its own たり. Then します closes the whole group.' }
      ],
      patterns: ['たり', 'だり']
    },
    {
      slug: 'tara',
      title: '〜たら',
      pattern: 'Verb (た-form) + ら',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'If, or once: a condition and what follows.',
      explanation: `It might rain tomorrow, and you want to say what you will do if it does. You can say it will rain, and you can say you will stay at home. You cannot yet say how the two are tied.

You know 雨がふった, "it rained". The た-form says an action is complete. Add **ら** and it is a condition: 雨がふったら、行きません. "If it rains, I will not go." Or, a little more exactly, "once it has rained". The first half is complete, and then the second half follows.

The same shape works with other words. A noun or a な-adjective takes the past だったら, and an い-adjective takes the past かったら: 安かったら、買います. "If it is cheap, I will buy it."

Now you can say what depends on what. The first part is the condition, and the second part is what happens, or what you want, once it is met.`,
      nuance: 'たら is the most flexible way to say "if" or "when" at this level. It allows a request or a wish in the second half, as in ひまだったら、来てください. Although it is built on the た-form, たら does not make the sentence past: 雨がふったら is about rain that has not fallen yet.',
      buildsOn: 'ta-form',
      bridge: 'The た-form says an action is complete. Add ら and it becomes a condition: once that is complete, or if it is, then the rest follows.',
      before: { t: '雨がふった。', r: 'あめ が ふった。', e: 'It rained.' },
      after: { t: '雨がふったら、行きません。', r: 'あめ が ふったら、 いきません。', e: 'If it rains, I will not go.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ら', example: 'ふったら' },
        { attachesTo: 'i-adj', rule: 'い-adjective past (かった) + ら', example: '安かったら' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だったら', example: '休みだったら' }
      ],
      examples: [
        { t: '雨がふったら、行きません。', r: 'あめ が ふったら、 いきません。', e: 'If it rains, I will not go.' },
        { t: '安かったら、買います。', r: 'やすかったら、 かいます。', e: 'If it is cheap, I will buy it.' },
        { t: 'あした休みだったら、行きましょう。', r: 'あした やすみ だったら、 いきましょう。', e: 'If tomorrow is a day off, let\'s go.' },
        { t: 'ひまだったら、あした来てください。', r: 'ひま だったら、 あした きて ください。', e: 'If you are free, please come tomorrow.' }
      ],
      mistakes: [
        { wrong: '雨がふった。行きません。(meaning "if it rains, I will not go")', right: '雨がふったら、行きません。', why: 'The た-form alone says it has rained. Add ら to make it a condition.' }
      ],
      patterns: ['たら', 'だら']
    }
  ]
}

export default chapter
