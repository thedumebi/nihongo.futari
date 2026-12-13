import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 20,
  title: 'Reasons with feeling',
  arc: 'から and ので give a reason. You can\'t yet thank someone for a result, or blame them for it.',
  lessons: [
    {
      slug: 'okage-de',
      title: '〜おかげで',
      pattern: 'Plain form / Noun の + おかげで',
      category: 'expression',
      meaningShort: '"Thanks to": a cause you are grateful for.',
      explanation: `You had a pile of work to get through, and a friend stayed late to help. It was done by six, and you know who to thank. You can say 友だちが手伝ってくれたため、早く終わった, but the reason comes out as a bare fact. It sounds like a report. It does not sound like someone who is glad.

You have **ため** from N4: the plain cause, the one a notice or a news story uses. Swap it for **おかげで** and the same cause carries a feeling: 友だちが手伝ってくれたおかげで、早く終わった. "Thanks to my friend's help, we finished early." The result is good, and the speaker is grateful to the cause.

おかげで attaches the way ため does. A verb or an い-adjective goes in its plain form: 手伝ってくれた. A な-adjective keeps な: 静かなおかげで. A noun takes の first: 友だちのおかげで. What comes after must be a good result, or at least one you are glad of.

You can now give credit in a sentence. It is the everyday way to say thank you for an outcome without making a speech.`,
      nuance: 'おかげで is for results you welcome. Use it for a bad result and it becomes sarcasm: "thanks a lot for that". おかげさまで by itself is a set phrase that thanks nobody in particular: おかげさまで、元気です.',
      buildsOn: 'n4:tame-ni-cause',
      bridge: 'ため is a plain cause. おかげで is a cause you are grateful for.',
      before: { t: '友だちが手伝ってくれたため、早く終わった。', r: 'ともだち が てつだって くれた ため、 はやく おわった。', e: 'Because my friend helped, we finished early.' },
      after: { t: '友だちが手伝ってくれたおかげで、早く終わった。', r: 'ともだち が てつだって くれた おかげ で、 はやく おわった。', e: 'Thanks to my friend\'s help, we finished early.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + おかげで', example: '手伝ってくれたおかげで' },
        { attachesTo: 'i-adj', rule: 'い-adjective + おかげで', example: '天気がよかったおかげで' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + おかげで', example: '部屋が静かなおかげで' },
        { attachesTo: 'noun', rule: 'Noun + の + おかげで', example: '先生のおかげで' }
      ],
      examples: [
        { t: '先生が教えてくれたおかげで、試験に合格しました。', r: 'せんせい が おしえて くれた おかげ で、 しけん に ごうかく しました。', e: 'Thanks to my teacher\'s help, I passed the exam.' },
        { t: '薬を飲んだおかげで、熱が下がった。', r: 'くすり お のんだ おかげ で、 ねつ が さがった。', e: 'Thanks to taking the medicine, my fever went down.' },
        { t: 'マリアのおかげで、日本の生活に慣れた。', r: 'まりあ の おかげ で、 にほん の せいかつ に なれた。', e: 'Thanks to Maria, I got used to life in Japan.' },
        { t: '天気がよかったおかげで、旅行は楽しかった。', r: 'てんき が よかった おかげ で、 りょこう わ たのしかった。', e: 'Thanks to the good weather, the trip was fun.' }
      ],
      mistakes: [
        { wrong: '雨が降ったおかげで、試合が中止になった。(you are sorry the match was cancelled)', right: '雨が降ったため、試合が中止になった。', why: 'おかげで carries thanks. For a plain cause with no feeling, ため is the word.' },
        { wrong: '友だちおかげで、早く終わった。', right: '友だちのおかげで、早く終わった。', why: 'A noun needs の before おかげで. A verb goes in the plain form.' }
      ],
      patterns: ['おかげで']
    },
    {
      slug: 'sei-de',
      title: '〜せいで',
      pattern: 'Plain form / Noun の + せいで',
      category: 'expression',
      meaningShort: '"Because of": a cause you blame.',
      explanation: `The same friend turns up, and this time you are late. They talked to you on the platform, you missed the train, and the meeting began without you. You want to say whose fault it is, and おかげで will not do. It would thank them.

You have **おかげで** from the last lesson: a cause you are grateful for, as in 友だちのおかげで、早く終わった. **せいで** is its mirror. 友だちのせいで、遅くなった. "Because of my friend, I was late." The cause is the same kind of thing, a person, an event, a state. What changes is the feeling. The speaker is not thankful. The speaker is pointing a finger.

The grammar is the same as おかげで. A plain verb or い-adjective stands in front: 雨が降ったせいで. A な-adjective keeps な: 下手なせいで. A noun takes の: 雨のせいで. The result is something you do not like: late, cancelled, broken.

You can now say whose fault it is, and say it in one phrase. You can also say it about yourself: 私のせいで.`,
      nuance: 'せい puts the blame on something. If the result is good, せいで sounds sarcastic. If you want the cause to be a bare fact, use ため. People often use せいで about themselves too, as a way of apologising: 私のせいで、すみません.',
      buildsOn: 'okage-de',
      bridge: 'The mirror image. おかげで gives thanks. せいで lays blame.',
      before: { t: '友だちのおかげで、早く終わった。', r: 'ともだち の おかげ で、 はやく おわった。', e: 'Thanks to my friend, we finished early.' },
      after: { t: '友だちのせいで、遅くなった。', r: 'ともだち の せい で、 おそく なった。', e: 'Because of my friend, I was late.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + せいで', example: '電車が遅れたせいで' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + せいで', example: '下手なせいで' },
        { attachesTo: 'noun', rule: 'Noun + の + せいで', example: '雨のせいで' }
      ],
      examples: [
        { t: '雨のせいで、試合が中止になった。', r: 'あめ の せい で、 しあい が ちゅうし に なった。', e: 'The match was cancelled because of the rain.' },
        { t: '電車が遅れたせいで、会議に間に合わなかった。', r: 'でんしゃ が おくれた せい で、 かいぎ に まにあわ なかった。', e: 'Because the train was late, I did not make the meeting.' },
        { t: '熱を出したせいで、旅行に行けなかった。', r: 'ねつ お だした せい で、 りょこう に いけ なかった。', e: 'Because I ran a fever, I could not go on the trip.' },
        { t: '私のせいで、みんなが遅れてしまった。', r: 'わたし の せい で、 みんな が おくれて しまった。', e: 'Because of me, everyone ended up late.' }
      ],
      mistakes: [
        { wrong: '先生のせいで、試験に合格しました。(the teacher helped you pass)', right: '先生のおかげで、試験に合格しました。', why: 'せいで blames. For a result you are glad of, おかげで is the word.' },
        { wrong: '雨せいで、試合が中止になった。', right: '雨のせいで、試合が中止になった。', why: 'A noun needs の in front of せいで, as it does for おかげで.' }
      ],
      patterns: ['せいで']
    },
    {
      slug: 'sei-ka',
      title: '〜せいか',
      pattern: 'Plain form / Noun の + せいか',
      category: 'expression',
      meaningShort: '"Perhaps because": a cause you only suspect.',
      explanation: `Your café has been quiet all week. It has rained all week too. You think the rain is the reason, but you do not know. 雨のせいで、客が少ない says it as a fact, and you cannot be that sure.

You have **せいで** from the last lesson: 雨のせいで、客が少ない, "few customers because of the rain". It names the cause outright. Add the question particle か and the sentence changes its mind: 雨のせいか、客が少ない. "Perhaps because of the rain, there are few customers." You can see a cause, and you are guessing it is the one.

The か here is the same か that you know from questions. It leaves the answer open. It is why the result need not be bad: 運動を始めたせいか、よく眠れる, "perhaps because I started exercising, I sleep well". When you are only guessing, the feeling of blame can drop away.

You can now point at a likely cause without swearing to it. It is how people talk about their moods, their health and the weather.`,
      nuance: 'せいか is for a cause you cannot confirm. The second half is something you can see or feel for yourself: it is quiet, I am tired, I sleep well. It is not a guess about the result.',
      buildsOn: 'sei-de',
      bridge: 'Add か and you are no longer sure: "perhaps because". The result need not be bad.',
      before: { t: '雨のせいで、客が少ない。', r: 'あめ の せい で、 きゃく が すくない。', e: 'There are few customers because of the rain.' },
      after: { t: '雨のせいか、客が少ない。', r: 'あめ の せい か、 きゃく が すくない。', e: 'Perhaps because of the rain, there are few customers.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + せいか', example: '疲れているせいか' },
        { attachesTo: 'noun', rule: 'Noun + の + せいか', example: '薬のせいか' }
      ],
      examples: [
        { t: '疲れているせいか、今日は頭が痛い。', r: 'つかれて いる せい か、 きょう わ あたま が いたい。', e: 'Perhaps because I am tired, my head hurts today.' },
        { t: '年を取ったせいか、朝早く目が覚める。', r: 'とし お とった せい か、 あさ はやく め が さめる。', e: 'Perhaps because I am older, I wake early in the morning.' },
        { t: '運動を始めたせいか、よく眠れるようになった。', r: 'うんどう お はじめた せい か、 よく ねむれる よう に なった。', e: 'Perhaps because I started exercising, I have begun to sleep well.' },
        { t: '薬のせいか、ケンは今日よく寝ている。', r: 'くすり の せい か、 けん わ きょう よく ねて いる。', e: 'Perhaps because of the medicine, Ken is sleeping a lot today.' }
      ],
      mistakes: [
        { wrong: '雨のせいで、客が少ない。(you are only guessing the rain is the reason)', right: '雨のせいか、客が少ない。', why: 'せいで states the cause as fact. か keeps it a guess.' },
        { wrong: '運動を始めたせいで、よく眠れるようになった。(you are not sure why you sleep well)', right: '運動を始めたせいか、よく眠れるようになった。', why: 'せいで blames. A good result with a guessed cause takes せいか.' }
      ],
      patterns: ['せいか']
    },
    {
      slug: 'kara-da',
      title: '〜のは〜からだ',
      pattern: 'Plain clause + のは + reason + からだ',
      category: 'construction',
      meaningShort: '"The reason I do it is that...": the result first, the reason at the end.',
      explanation: `Your friend asks why you are not coming to the park. You know the answer, and you can say it the usual way: 雨だから、行かない. But your friend has asked about the not-going, and you would like to answer that exactly, with the not-going in front and the reason waiting at the end.

You have **から** from N5: 雨だから、行かない, with the reason first and the result second. Turn it round. Take the result, make it a topic with **のは**, and put the reason in the answer slot, closed with **からだ**: 行かないのは、雨だからだ. "The reason I am not going is that it is raining."

The first half is a noun phrase. 行かない becomes 行かないの, a thing you can talk about, and は makes it the topic. The second half is an answer: 雨だから, then だ to close it. The reason sits at the end, where it carries the weight.

You can now answer a "why" directly, and you can write the reason last for emphasis. It is the shape of every careful explanation.`,
      nuance: 'The ending だ is the plain copula. Politely it is です: 行かないのは、雨だからです. The sentence suits explaining something that has already been raised. A first mention does not need it.',
      buildsOn: 'n5:kara-reason',
      bridge: 'The same から, turned round. The result goes first as the topic and the reason lands at the end.',
      before: { t: '雨だから、行かない。', r: 'あめ だ から、 いかない。', e: 'It is raining, so I am not going.' },
      after: { t: '行かないのは、雨だからだ。', r: 'いかない の わ、 あめ だ から だ。', e: 'The reason I am not going is that it is raining.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Result (plain) + のは + reason (plain) + からだ', example: '遅れたのは、電車が止まったからだ' },
        { attachesTo: 'noun', rule: 'Reason noun + だからだ', example: '雨だからだ' }
      ],
      examples: [
        { t: '遅れたのは、電車が止まったからだ。', r: 'おくれた の わ、 でんしゃ が とまった から だ。', e: 'The reason I am late is that the train stopped.' },
        { t: '日本に来たのは、日本の音楽が好きだからです。', r: 'にほん に きた の わ、 にほん の おんがく が すき だ から です。', e: 'The reason I came to Japan is that I like Japanese music.' },
        { t: 'マリアが日本語を勉強しているのは、日本で働きたいからだ。', r: 'まりあ が にほんご お べんきょうして いる の わ、 にほん で はたらきたい から だ。', e: 'The reason Maria is studying Japanese is that she wants to work in Japan.' },
        { t: '試合に負けたのは、練習しなかったからだ。', r: 'しあい に まけた の わ、 れんしゅうしなかった から だ。', e: 'The reason we lost the match is that we did not practise.' }
      ],
      mistakes: [
        { wrong: '行かないのは、雨だ。(you want to say the reason is the rain)', right: '行かないのは、雨だからだ。', why: 'Once the result is the topic, the reason must be closed with からだ. A bare だ names a thing, not a reason.' },
        { wrong: '行かないは、雨だからだ。', right: '行かないのは、雨だからだ。', why: 'The result needs の before は to become a noun phrase.' }
      ],
      patterns: ['からだ']
    }
  ]
}

export default chapter
