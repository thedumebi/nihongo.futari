import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 10,
  title: 'Not as planned',
  arc: 'You can\'t yet talk about what should have happened and did not.',
  lessons: [
    {
      slug: 'noni-regret',
      title: '〜のに (if only)',
      pattern: 'Condition + のに。 (sentence ends)',
      category: 'expression',
      meaningShort: '"If only…": a regret, with the rest left unsaid.',
      explanation: `You saw a jacket you loved, but it cost too much, so you left it in the shop. You want to say you would have bought it if it had been cheaper, and you want to sound put out.

You already know のに from N4. 安いのに、買わなかった means "although it was cheap, I did not buy it", with a note of annoyance. The のに joins two facts that do not fit together. Now say the first half as a condition that did not hold: もっと安ければ. Then say what you would have done, in the past: 買った. Join them with のに and stop. もっと安ければ、買ったのに.

The sentence ends on のに and says nothing more. The unsaid part is "but it was not". All that is left of the old annoyance is the regret, and that is what you hear: "if only it had been cheaper, I would have bought it". The last word is often said with a drop or a sigh.

Now you can regret out loud. This のに belongs to speech, and it sits at the end of a sentence where you used to find it in the middle.`,
      nuance: 'The part before のに is usually a たら or ば condition that did not come true, and the verb before のに is often in the past. A friendly use is a gentle reproach: 言ってくれればよかったのに, "you could have told me".',
      buildsOn: 'n4:noni-although',
      bridge: 'のに means "although", with annoyance. End a sentence on it after a condition, and only the annoyance is left.',
      before: { t: '安いのに、買わなかった。', r: 'やすい のに、 かわなかった。', e: 'It was cheap, but I did not buy it.' },
      after: { t: 'もっと安ければ、買ったのに。', r: 'もっと やすければ、 かった のに。', e: 'If it had been cheaper, I would have bought it.' },
      formations: [
        { attachesTo: 'conditional + past', rule: 'ば / たら clause, then plain past + のに', example: '安ければ、買ったのに' },
        { attachesTo: 'plain', rule: 'Plain form + のに (sentence ends)', example: '言ってくれればよかったのに' }
      ],
      examples: [
        { t: '早く言ってくれれば、手伝ったのに。', r: 'はやく いって くれれば、 てつだった のに。', e: 'If you had told me earlier, I would have helped.' },
        { t: '天気がよければ、海に行ったのに。', r: 'てんき が よければ、 うみ に いった のに。', e: 'If the weather had been good, we would have gone to the sea.' },
        { t: '電話してくれれば、駅まで迎えに行ったのに。', r: 'でんわ して くれれば、 えき まで むかえ に いった のに。', e: 'If you had phoned, I would have come to the station for you.' },
        { t: 'お金があれば、旅行に行けるのに。', r: 'おかね が あれば、 りょこう に いける のに。', e: 'If I had the money, I could go travelling.' }
      ],
      mistakes: [
        { wrong: 'もっと安ければ、買ったのに。(you mean the jacket was cheap and you still left it)', right: '安いのに、買わなかった。', why: 'In the middle of a sentence, のに is "although". Ending on it with a condition before it is the regret.' }
      ],
      patterns: ['のに。']
    },
    {
      slug: 'beki-datta',
      title: '〜べきだった',
      pattern: 'Verb plain + べきだった',
      category: 'expression',
      meaningShort: '"Should have done": what would have been right.',
      explanation: `The exam result comes back, and it is worse than you hoped. You think about the nights you spent with your friends. You want to say that you ought to have studied more.

You already know べきだ. 勉強するべきだ says that studying is the right thing to do, in your judgement. Put the だ into the past. 勉強するべきだった says that studying would have been the right thing to do, and the time for it has gone. There is no way to change it now, and that is the feeling the past carries.

The thing you should have done is still a plain verb. The negative goes on べき, as in べきではない: 言うべきではなかった, "I should not have said it". The する verb gives both するべきだった and すべきだった.

Now you can look back with a frown. This is how adults talk about their own mistakes.`,
      nuance: 'べきだった is a judgement that comes with the benefit of hindsight, often with a touch of regret. Said about another person, it is a sharp criticism, so keep it for yourself.',
      buildsOn: 'beki',
      bridge: 'べきだ says what is right. べきだった says what would have been right.',
      before: { t: 'もっと勉強するべきだ。', r: 'もっと べんきょう する べき だ。', e: 'I should study more.' },
      after: { t: 'もっと勉強するべきだった。', r: 'もっと べんきょう する べき だった。', e: 'I should have studied more.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb plain + べきだった', example: '言うべきだった' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + べきではなかった', example: '言うべきではなかった' }
      ],
      examples: [
        { t: '出かける前に、地図を見るべきだった。', r: 'でかける まえ に、 ちず お みる べき だった。', e: 'I should have looked at the map before going out.' },
        { t: '友だちにもっと早く話すべきでした。', r: 'ともだち に もっと はやく はなす べき でした。', e: 'I should have talked to my friend earlier.' },
        { t: 'あんなことは言うべきではなかった。', r: 'あんな こと わ いう べき で わ なかった。', e: 'I should not have said such a thing.' },
        { t: 'マリアさんの話をちゃんと聞くべきだった。', r: 'マリア さん の はなし お ちゃんと きく べき だった。', e: 'I should have listened properly to what Maria said.' }
      ],
      mistakes: [
        { wrong: 'もっと勉強するべきだ。(the exam is over and you failed)', right: 'もっと勉強するべきだった。', why: 'べきだ judges what is right now. Looking back at what did not happen needs だった.' },
        { wrong: 'あんなことは言わないべきだった。', right: 'あんなことは言うべきではなかった。', why: 'The negative of べきだった is べきではなかった. A ない-form in front of べき sounds clumsy.' }
      ],
      patterns: ['べきだった', 'べきでした', 'べきではなかった']
    },
    {
      slug: 'hazu-datta',
      title: '〜はずだった',
      pattern: 'Plain form + はずだった',
      category: 'expression',
      meaningShort: '"Was supposed to": what you expected and did not get.',
      explanation: `You ordered a book online. The shop said it would come on Tuesday, and you stayed in all day for it. Now it is Wednesday and nothing has come. You want to say that it was supposed to arrive.

You already know はず from N4. 荷物は今日着くはずだ says that you expect the parcel today, because you have good reason to. Put だ into the past. 荷物は昨日着くはずだった means "it was supposed to arrive yesterday". The expectation is real, and it belonged to before the day went another way.

The first half can be any plain form. Do not mix it up with 着いたはずだ, "it should have arrived by now", which is still an expectation about the present. Often a が or けど follows, to say what went wrong: 着くはずだったが、まだ来ていません.

Now you can name a plan that fell through, without blaming anyone.`,
      nuance: 'はずだった can also mean "I was sure that" and was wrong: 彼は日本人のはずだったが, "I thought he was Japanese". The expectation and the fact are what you set side by side.',
      buildsOn: 'n4:hazu',
      bridge: 'はずだ is what you expect. はずだった is what you expected before things went another way.',
      before: { t: '荷物は今日着くはずだ。', r: 'にもつ わ きょう つく はず だ。', e: 'The parcel should arrive today.' },
      after: { t: '荷物は昨日着くはずだった。', r: 'にもつ わ きのう つく はず だった。', e: 'The parcel was supposed to arrive yesterday.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb plain + はずだった', example: '着くはずだった' },
        { attachesTo: 'i-adj', rule: 'い-adjective plain + はずだった', example: '安いはずだった' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + はずだった', example: '静かなはずだった' },
        { attachesTo: 'noun', rule: 'Noun + の + はずだった', example: '休みのはずだった' }
      ],
      examples: [
        { t: '今日は会議がないはずだったのに。', r: 'きょう わ かいぎ が ない はず だった のに。', e: 'There was not supposed to be a meeting today.' },
        { t: 'ケンさんは九時に来るはずでした。', r: 'ケン さん わ くじ に くる はず でした。', e: 'Ken was supposed to come at nine.' },
        { t: 'このホテルは静かなはずだったが、そうではなかった。', r: 'この ホテル わ しずか な はず だった が、 そう で わ なかった。', e: 'This hotel was supposed to be quiet, but it was not.' },
        { t: '今日は休みのはずだったけど、仕事になった。', r: 'きょう わ やすみ の はず だった けど、 しごと に なった。', e: 'Today was supposed to be a day off, but I ended up working.' }
      ],
      mistakes: [
        { wrong: '荷物は昨日着くはずだ。(it is Wednesday, and it was due yesterday)', right: '荷物は昨日着くはずだった。', why: 'はずだ is an expectation that still stands. When the day has passed and it did not happen, the はず goes into the past.' },
        { wrong: 'このホテルは静かのはずだった。', right: 'このホテルは静かなはずだった。', why: 'A na-adjective takes な before はず, as it does before a noun.' }
      ],
      patterns: ['はずだった', 'はずでした']
    },
    {
      slug: 'tsumori-datta',
      title: '〜つもりだった',
      pattern: 'Verb plain + つもりだった',
      category: 'expression',
      meaningShort: '"I meant to": a plan that did not come off.',
      explanation: `Yesterday you meant to visit your mother, and in the end you stayed in the office. When she asks why you did not come, you want to say that you were going to.

You already know つもり from N5. 明日行くつもりです says that you plan to go tomorrow. The つもり is what you have in mind. Put the だ into the past. 昨日行くつもりだった says that you had it in mind yesterday. The plan is old news, and the way the sentence is built hints that it did not happen.

You can say so out loud by adding a が or けど: 昨日行くつもりだったが、行けなかった. "I meant to go yesterday, but I could not." Without the second half, the listener still hears it: the plan was there, and something got in the way.

Now you can say what you intended, and say it softly. It does not excuse you, but it says that the failure was not on purpose.`,
      nuance: 'つもりだった has a mirror image. The next lesson puts つもり after a た form and gets something else: what you believe you have already done.',
      buildsOn: 'n5:tsumori',
      bridge: 'つもりだ is a plan. つもりだった is a plan that did not come off.',
      before: { t: '明日行くつもりだ。', r: 'あした いく つもり だ。', e: 'I plan to go tomorrow.' },
      after: { t: '昨日行くつもりだったが、行けなかった。', r: 'きのう いく つもり だった が、 いけなかった。', e: 'I meant to go yesterday, but I could not.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb plain + つもりだった', example: '行くつもりだった' },
        { attachesTo: 'verb-neg', rule: 'ない-form + つもりだった', example: '言わないつもりだった' }
      ],
      examples: [
        { t: '先週、母に会いに行くつもりでした。', r: 'せんしゅう、 はは に あい に いく つもり でした。', e: 'I meant to go and see my mother last week.' },
        { t: '今日はパーティーに行くつもりだったけど、熱が出た。', r: 'きょう わ パーティー に いく つもり だった けど、 ねつ が でた。', e: 'I was going to go to the party today, but I got a fever.' },
        { t: 'すずきさんには言わないつもりだった。', r: 'すずき さん に わ いわない つもり だった。', e: 'I had meant not to tell Mr Suzuki.' },
        { t: 'アンナさんは大学院に進むつもりだったが、働くことにした。', r: 'アンナ さん わ だいがくいん に すすむ つもり だった が、 はたらく こと に した。', e: 'Anna had meant to go on to graduate school, but decided to work.' }
      ],
      mistakes: [
        { wrong: '昨日行くつもりです。(yesterday has passed and you did not go)', right: '昨日行くつもりでした。', why: 'つもりです is a plan that stands. A plan that belonged to yesterday needs the past.' }
      ],
      patterns: ['つもりだった', 'つもりでした']
    },
    {
      slug: 'ta-tsumori',
      title: '〜たつもり',
      pattern: 'Verb た-form + つもり',
      category: 'expression',
      meaningShort: '"I thought I had": what you believe you did.',
      explanation: `You are at the station and cannot remember if you locked the door. You believe you did, but you cannot check, and the evidence is not in front of you. How do you say that you believe you did?

You know つもりだった from the lesson before: a plan that did not come off. Before, a plain verb stood in front of つもり, and it was a plan. 行くつもりだった means that you meant to go. Now swap the verb in front of つもり for its past, た. かぎをかけたつもりだった. This is no plan. What is in your mind is what you believe is already done: "I thought I had locked it".

The sentence is not about the future at all. The speaker believes it is so, and the facts may disagree. The same shape works in the present: 説明したつもりです, "I believe I explained it". Often the next words say so: かぎをかけたつもりだったが、かかっていなかった. "I thought I had locked it, but it was not locked."

Now you can say what you believed, and admit that you may be wrong.`,
      nuance: 'たつもり can also mean "acting as if": 学生になったつもりで勉強する, "to study as if I were a student again". The speaker pretends, and knows that it is not so.',
      buildsOn: 'tsumori-datta',
      bridge: 'After a た form, つもり is not a plan. It is what you believe you did, and the facts may differ.',
      before: { t: 'かぎをかけるつもりだった。', r: 'かぎ お かける つもり だった。', e: 'I meant to lock the door.' },
      after: { t: 'かぎをかけたつもりだった。', r: 'かぎ お かけた つもり だった。', e: 'I thought I had locked the door.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た-form + つもりだ / つもりだった', example: 'かけたつもりだった' }
      ],
      examples: [
        { t: 'ちゃんと説明したつもりだったのに、伝わらなかった。', r: 'ちゃんと せつめい した つもり だった のに、 つたわらなかった。', e: 'I thought I had explained it properly, but it did not get across.' },
        { t: 'お金は払ったつもりでしたが、まだでした。', r: 'おかね わ はらった つもり でした が、 まだ でした。', e: 'I thought I had paid, but I had not yet.' },
        { t: 'ケンさんは静かに話したつもりだったが、みんなに聞こえていた。', r: 'ケン さん わ しずか に はなした つもり だった が、 みんな に きこえて いた。', e: 'Ken thought he had spoken quietly, but everyone had heard.' },
        { t: '一生懸命やったつもりだったが、足りなかった。', r: 'いっしょうけんめい やった つもり だった が、 たりなかった。', e: 'I thought I had done my best, but it was not enough.' }
      ],
      mistakes: [
        { wrong: 'かぎをかけるつもりだった。(you are sure it is done, but it was not)', right: 'かぎをかけたつもりだった。', why: 'る-form with つもり is a plan. The た-form says that the speaker believes it was done.' }
      ],
      patterns: ['たつもり', 'だつもり']
    },
    {
      slug: 'tokoro-datta',
      title: '〜ところだった',
      pattern: 'Verb plain + ところだった',
      category: 'expression',
      meaningShort: '"Nearly did": a near miss.',
      explanation: `You are halfway to the station when you stop on the pavement. You almost left your wallet at home, and you remembered just in time. You want to say how close it came.

You already know ところ from N4. 今、出かけるところだ says that you are on the point of going out, right now. るところだ means "about to". Put だ into the past. 出かけるところだった means that you were on the point of going out. When what you were about to do is something you did not want, the same shape tells the listener that it did not happen. もう少しで、さいふを忘れるところだった. "I very nearly forgot my wallet."

もう少しで ("with a little more") often comes first, since it sets up the near miss. The ところだった sentence ends with a breath of relief.

Now you can tell a near miss, from the late train to the cup that almost fell. The words say how close the accident was, and also that it did not occur.`,
      nuance: 'ところだった can also say a thing was about to happen and then the person was interrupted, with no relief: 出かけるところだったのに、電話が来た. Context tells you which.',
      buildsOn: 'n4:ru-tokoro',
      bridge: 'るところだ: about to. るところだった: was about to, and it did not happen. A near miss.',
      before: { t: '今、出かけるところだ。', r: 'いま、 でかける ところ だ。', e: 'I am about to go out now.' },
      after: { t: 'もう少しで、さいふを忘れるところだった。', r: 'もう すこし で、 さいふ お わすれる ところ だった。', e: 'I very nearly forgot my wallet.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb plain + ところだった', example: '忘れるところだった' }
      ],
      examples: [
        { t: 'もう少しで、電車に乗り遅れるところだった。', r: 'もう すこし で、 でんしゃ に のりおくれる ところ だった。', e: 'I very nearly missed the train.' },
        { t: '雨の中で、車にひかれるところでした。', r: 'あめ の なか で、 くるま に ひかれる ところ でした。', e: 'In the rain, I was nearly run over by a car.' },
        { t: 'もう少しでカメラを落とすところだった。', r: 'もう すこし で カメラ お おとす ところ だった。', e: 'I nearly dropped the camera.' },
        { t: 'ケンさんに会わなかったら、道に迷うところだった。', r: 'ケン さん に あわなかったら、 みち に まよう ところ だった。', e: 'If I had not met Ken, I would have got lost.' }
      ],
      mistakes: [
        { wrong: 'もう少しで、さいふを忘れるところだ。(you remembered in time, and it is over)', right: 'もう少しで、さいふを忘れるところだった。', why: 'るところだ is about to, now. A near miss that is over needs だった.' },
        { wrong: 'もう少しでさいふを忘れたところだった。', right: 'もう少しでさいふを忘れるところだった。', why: 'The verb before ところだった stays in the plain present form, because you were on the point of doing it.' }
      ],
      patterns: ['ところだった', 'ところでした']
    }
  ]
}

export default chapter
