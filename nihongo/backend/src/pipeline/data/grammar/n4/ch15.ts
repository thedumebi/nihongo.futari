import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 15,
  title: 'Purpose',
  arc: 'You can go somewhere to do something (買いに行く). You can\'t yet say "in order to" about anything else.',
  lessons: [
    {
      slug: 'tame-ni',
      title: '〜ために (in order to)',
      pattern: 'Verb (dictionary form) + ために',
      category: 'construction',
      meaningShort: '"In order to": the aim behind an action you choose.',
      explanation: `You want to say why you work on Saturdays: to buy a book. You can already say 本を買いに行きます, but there is no going in this sentence. You are not travelling anywhere to buy it. You are working for it, and the stem plus に you learnt in N5 has no verb of going to lean on.

You know 買いに行きます. Stem plus に is a purpose, but it only ever works with going and coming. To give a purpose to any other action, put the plain dictionary form in front of **ために**. 本を買うために、アルバイトをします. "I do a part-time job in order to buy a book." ため is a noun meaning "the benefit, the aim", and に points at it, the same に that points at a destination in 学校に行く. The first half is the aim, and the second half is what you do about it.

Two things must be true. The first half is something you can choose to do: 買う, 行く, 勉強する. And both halves have the same person doing them. If somebody else does the second thing, ために does not fit.

Now you can give a reason for almost any action in one sentence. The next lessons use the same ため for other jobs.`,
      nuance: 'ために names a deliberate aim. Both halves belong to the same person, and the first is something that person decides to do.',
      buildsOn: 'n5:ni-purpose',
      bridge: 'Stem + に only works with going and coming. ために works with any action. The verb before it is something you can choose to do, and both halves have the same doer.',
      before: { t: '本を買いに行きます。', r: 'ほん お かい に いきます。', e: 'I go to buy a book.' },
      after: { t: '本を買うために、アルバイトをします。', r: 'ほん お かう ため に、 あるばいと お します。', e: 'I work part-time in order to buy a book.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + ために', example: '買うために' }
      ],
      examples: [
        { t: '日本語を勉強するために、日本に来ました。', r: 'にほんご お べんきょう する ため に、 にほん に きました。', e: 'I came to Japan in order to study Japanese.' },
        { t: '車を買うために、毎日働いています。', r: 'くるま お かう ため に、 まいにち はたらいて います。', e: 'I work every day in order to buy a car.' },
        { t: '大学に入るために、勉強します。', r: 'だいがく に はいる ため に、 べんきょう します。', e: 'I study in order to get into university.' },
        { t: '友だちに会うために、京都へ行きました。', r: 'ともだち に あう ため に、 きょうと え いきました。', e: 'I went to Kyoto in order to meet a friend.' }
      ],
      mistakes: [
        { wrong: '本を買いにアルバイトをします。', right: '本を買うために、アルバイトをします。', why: 'Stem + に needs a verb of going or coming after it. For any other action, use the dictionary form and ために.' },
        { wrong: '母が来るために、そうじをします。', right: '母が来るから、そうじをします。', why: 'ために needs one doer for both halves. Here your mother comes and you clean, so the reason is から.' }
      ],
      patterns: ['ために']
    },
    {
      slug: 'no-tame-ni',
      title: '〜のために (for the sake of)',
      pattern: 'Noun + のために',
      category: 'construction',
      meaningShort: '"For the sake of": the person or thing you do it for.',
      explanation: `You work every day, and a friend asks who it is all for. The answer is not an action you want to take. It is a person: your family.

You know 車を買うために、働きます. The part before ために was a verb, an aim. But ため is a noun, "the benefit, the aim", and you have joined nouns together since N5 with の, as in わたしの本. So a noun can sit in front of ため in the same way: 家族のために、働きます. "I work for my family."

Nothing else changes. What you have is not a goal to reach but a someone, or a something, who benefits. That is why the phrase says "for the sake of" and not "in order to".

Now you can name who or what you do things for: 子どものために, 友だちのために, 体のために.`,
      nuance: '母に花を買いました names who gets the flowers. 母のために says she is the reason, and works for actions that give nothing: 母のために、料理を作りました.',
      buildsOn: 'tame-ni',
      bridge: 'ため is a noun, so another noun joins it with の. Now the aim is a person or thing you do it for.',
      before: { t: '車を買うために、働きます。', r: 'くるま お かう ため に、 はたらきます。', e: 'I work in order to buy a car.' },
      after: { t: '家族のために、働きます。', r: 'かぞく の ため に、 はたらきます。', e: 'I work for my family.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + のために', example: '家族のために' }
      ],
      examples: [
        { t: '子どものために、料理を作ります。', r: 'こども の ため に、 りょうり お つくります。', e: 'I cook for my children.' },
        { t: '友だちのために、ケーキを買いました。', r: 'ともだち の ため に、 けーき お かいました。', e: 'I bought a cake for my friend.' },
        { t: '体のために、毎日歩きます。', r: 'からだ の ため に、 まいにち あるきます。', e: 'I walk every day for my health.' },
        { t: 'アンナさんのために、花を買いました。', r: 'あんな さん の ため に、 はな お かいました。', e: 'I bought flowers for Anna.' }
      ],
      mistakes: [
        { wrong: '家族ために、働きます。', right: '家族のために、働きます。', why: 'After a verb, ために follows directly. After a noun, you need の, because ため is itself a noun.' }
      ],
      patterns: ['のために']
    },
    {
      slug: 'tame-ni-cause',
      title: '〜ために (because of)',
      pattern: 'Noun の / Plain form + ために',
      category: 'construction',
      register: 'formal',
      meaningShort: '"Because of": a cause, in the voice of news and notices.',
      explanation: `You are reading a notice at the station. It says the trains have stopped, and it gives a reason: snow. Nobody chose the snow, and the notice is not telling you whom the stopping was for.

You know 家族のために、働きます. The noun before ため was a person who benefits. Put a noun there that nobody chooses, such as 雪, 雨, or an illness, and the same shape changes its meaning. 雪のために、電車が止まりました. "Because of the snow, the trains stopped." The one who benefits has gone, and what is left is a cause.

You can tell the two meanings apart by what comes before ため. If it is something a person would aim at, ため is a purpose. If it is something that happens, it is a cause. The second half is almost always a past or present fact, never a wish or a request.

This is the voice of news reports, notices and writing. You will read it often, and you can say it, but with friends you will use から.`,
      nuance: 'The cause ため is stiff. In everyday talk, say 雨だから or 雨で instead. It belongs in announcements, reports and written explanations.',
      buildsOn: 'no-tame-ni',
      bridge: 'The same ため after something nobody chose, such as 雪 or an illness, gives a cause. It is formal: you will meet it in news and notices.',
      before: { t: '家族のために、働きます。', r: 'かぞく の ため に、 はたらきます。', e: 'I work for my family.' },
      after: { t: '雪のために、電車が止まりました。', r: 'ゆき の ため に、 でんしゃ が とまりました。', e: 'Because of the snow, the trains stopped.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + のために + result', example: '雪のために' },
        { attachesTo: 'verb-plain', rule: 'Plain form + ために + result', example: '雨が降ったために' }
      ],
      examples: [
        { t: '雪のために、電車が止まりました。', r: 'ゆき の ため に、 でんしゃ が とまりました。', e: 'Because of the snow, the trains stopped.' },
        { t: '病気のために、学校を休みました。', r: 'びょうき の ため に、 がっこう お やすみました。', e: 'I was absent from school because of an illness.' },
        { t: '台風のために、飛行機がとびませんでした。', r: 'たいふう の ため に、 ひこうき が とびませんでした。', e: 'Because of the typhoon, the plane did not fly.' },
        { t: '雨が降ったために、道がぬれています。', r: 'あめ が ふった ため に、 みち が ぬれて います。', e: 'Because it rained, the road is wet.' }
      ],
      mistakes: [
        { wrong: 'かぜをひくために、学校を休みました。(you did not choose to be ill)', right: 'かぜをひいたために、学校を休みました。', why: 'A cause has already happened, so the verb is in the past. The dictionary form makes it a purpose: "in order to catch a cold".' }
      ],
      patterns: []
    },
    {
      slug: 'you-ni-purpose',
      title: '〜ように (so that)',
      pattern: 'Verb (dictionary form / negative / potential) + ように',
      category: 'construction',
      meaningShort: '"So that": the aim is an outcome, not an action you choose.',
      explanation: `You study hard, and the reason is that you want to get into university. In 大学に入るために、勉強します the aim is something you can do yourself: you enter. But now you want to say something you cannot do at will. You want to be able to enter.

You know 大学に入るために、勉強します. ために works when the first half is an action you choose. When it is not, the choice does not exist. You cannot decide to be able to, or not to forget, or to be heard. For these you need an outcome, not an action, and that is **ように**: 大学に入れるように、勉強します. "I study so that I can get into university."

The よう is a word meaning "way, manner", and に points at it as it did in ために. You will often see ように after a potential verb like 入れる, a negative like 忘れない, a verb of perceiving like 見える and 分かる, or something someone else does. If you could not choose it, it is ように.

Now you can say what you are working towards, including the things that are not entirely in your hands.`,
      nuance: 'Both ために and ように can follow a verb you could choose. Some verbs fit either one. The question is whether you are aiming at doing it (ために) or at the result being the case (ように).',
      buildsOn: 'tame-ni',
      bridge: 'ために aims at an action you choose. ように aims at an outcome you cannot choose outright: potential verbs, negatives, 分かる, 見える, and what other people do.',
      before: { t: '大学に入るために、勉強します。', r: 'だいがく に はいる ため に、 べんきょう します。', e: 'I study in order to get into university.' },
      after: { t: '大学に入れるように、勉強します。', r: 'だいがく に はいれる よう に、 べんきょう します。', e: 'I study so that I can get into university.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Potential verb + ように', example: '入れるように' },
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) + ように', example: '忘れないように' },
        { attachesTo: 'verb-plain', rule: 'Verb of perceiving (見える, 分かる) + ように', example: '分かるように' }
      ],
      examples: [
        { t: '忘れないように、メモします。', r: 'わすれない よう に、 めも します。', e: 'I make a note so that I do not forget.' },
        { t: '後ろの人にも見えるように、大きく書きました。', r: 'うしろ の ひと に も みえる よう に、 おおきく かきました。', e: 'I wrote it large so that the people at the back could see too.' },
        { t: '子どもが分かるように、ゆっくり話しました。', r: 'こども が わかる よう に、 ゆっくり はなしました。', e: 'I spoke slowly so that the child could understand.' },
        { t: '雨にぬれないように、かさを持って行きます。', r: 'あめ に ぬれない よう に、 かさ お もって いきます。', e: 'I take an umbrella so that I do not get wet in the rain.' }
      ],
      mistakes: [
        { wrong: '日本語が話せるために、勉強します。', right: '日本語が話せるように、勉強します。', why: 'You cannot choose to be able to speak. A result you hope for is ように. ために needs an action you decide to do.' }
      ],
      patterns: ['入れるように', '忘れないように', '見えるように', '分かるように', 'ぬれないように']
    },
    {
      slug: 'you-ni-iu',
      title: '〜ように言う',
      pattern: 'Verb (dictionary form / negative) + ように言う',
      category: 'construction',
      meaningShort: '"Tell someone to do": the aim, reported as what you asked.',
      explanation: `Your brother keeps forgetting his keys, so you told him not to. Later, you want to tell a friend what you said, without repeating every word.

You know 忘れないように、メモします. ように points at an outcome you hope for. When the one hoping is you, and the outcome depends on someone else, the next step is natural: you ask that person for it. Put 言う after it and you have a report of a request: 弟に、忘れないように言いました. "I told my brother not to forget."

The person you speak to takes に. The words you passed on are not in quotation marks, since this is not a direct quote like the と you know. It is the gist of the request. 頼む, "to ask", fits in the same place: 友だちにまどを開けるように頼みました.

This is how 〜てください and 〜ないでください are usually passed on. Now you can report what you asked, or what was asked of you, in a single clause.`,
      nuance: 'The words after ように言う can be an order, a request or advice. The verb 言う itself does not tell you how strong it was. The tone comes from context.',
      buildsOn: 'you-ni-purpose',
      bridge: '"So that it happens" plus 言う or 頼む: you tell or ask someone to do it. This is how 〜てください and 〜ないでください are reported.',
      before: { t: '忘れないように、メモします。', r: 'わすれない よう に、 めも します。', e: 'I make a note so that I do not forget.' },
      after: { t: '弟に、忘れないように言いました。', r: 'おとうと に、 わすれない よう に いいました。', e: 'I told my brother not to forget.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Person + に + dictionary form + ように言う', example: '弟に来るように言う' },
        { attachesTo: 'verb-nai', rule: 'Person + に + ない form + ように言う', example: '弟に忘れないように言う' }
      ],
      examples: [
        { t: '先生は学生に、しずかにするように言いました。', r: 'せんせい わ がくせい に、 しずか に する よう に いいました。', e: 'The teacher told the students to be quiet.' },
        { t: '母は私に、早くねるように言いました。', r: 'はは わ わたし に、 はやく ねる よう に いいました。', e: 'My mother told me to go to bed early.' },
        { t: '医者は、お酒を飲まないように言いました。', r: 'いしゃ わ、 おさけ お のまない よう に いいました。', e: 'The doctor told me not to drink alcohol.' },
        { t: 'きむらさんに、あした来るように言いました。', r: 'きむら さん に、 あした くる よう に いいました。', e: 'I told Ms Kimura to come tomorrow.' }
      ],
      mistakes: [
        { wrong: '弟に、忘れないために言いました。', right: '弟に、忘れないように言いました。', why: 'What you want from him is an outcome, not an action you choose, so it is ように, not ために.' },
        { wrong: '弟を、忘れないように言いました。', right: '弟に、忘れないように言いました。', why: 'The person you speak to takes に.' }
      ],
      patterns: ['ように言いました', 'ように言う']
    },
    {
      slug: 'noni-purpose',
      title: '〜のに (for doing)',
      pattern: 'Verb (dictionary form) + のに',
      category: 'construction',
      meaningShort: '"For doing": what a thing is used for or what a job takes.',
      explanation: `A friend picks up the glasses lying on your desk and asks about them. You do not want to say "I use them in order to read", as if you had a plan. You want to name what the glasses are for.

You know 本を読むのが好きです. In chapter 2 you saw の wrap an action in a thing, "reading books", so that it could be liked, seen or heard. **のに** is that の, with に pointing at it as it points at a goal: 本を読むのに使います. "I use them for reading books." The whole action is a thing, and the thing is what the tool is for.

You will mostly find it in front of a few words: 使う, "to use", 便利, "handy", いい, "good", and 時間がかかる, "time is needed". It describes what something is for or what a task requires. It does not say who is aiming at what, so there is no doer to match.

It is not the のに of "although", which comes after a finished statement and carries surprise. That one is a different lesson. Here, のに sits in the middle of a sentence and answers "for doing what?".`,
      nuance: 'Compare the "although" のに: 薬を飲んだのに、治りません has a finished action before it and a complaint after it. For doing, the sentence after のに is a plain statement of use.',
      buildsOn: 'nominalise-no',
      bridge: 'The の that turns an action into a thing, plus に: "for doing". It comes before 使う, 便利, いい and 時間がかかる. It is not the のに of "although", which follows a finished statement.',
      before: { t: '本を読むのが好きです。', r: 'ほん お よむ の が すき です。', e: 'I like reading books.' },
      after: { t: 'このめがねは本を読むのに使います。', r: 'この めがね わ ほん お よむ の に つかいます。', e: 'I use these glasses for reading books.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + のに + 使う / 便利 / いい / かかる', example: '本を読むのに使う' }
      ],
      examples: [
        { t: 'この辞書は、日本語を勉強するのに便利です。', r: 'この じしょ わ、 にほんご お べんきょう する の に べんり です。', e: 'This dictionary is handy for studying Japanese.' },
        { t: '大学に行くのに、電車が便利です。', r: 'だいがく に いく の に、 でんしゃ が べんり です。', e: 'The train is handy for getting to university.' },
        { t: 'この部屋は、勉強するのにいいです。', r: 'この へや わ、 べんきょう する の に いい です。', e: 'This room is good for studying.' },
        { t: '駅まで歩くのに、二十分かかります。', r: 'えき まで あるく の に、 にじゅっぷん かかります。', e: 'It takes twenty minutes to walk to the station.' }
      ],
      mistakes: [
        { wrong: 'このめがねは本を読むのが使います。', right: 'このめがねは本を読むのに使います。', why: 'が would make reading books the thing that does the using. For the use of a tool, it is のに.' }
      ],
      patterns: ['のに']
    }
  ]
}

export default chapter
