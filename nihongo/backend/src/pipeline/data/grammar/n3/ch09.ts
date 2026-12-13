import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 9,
  title: 'Hopes and advice',
  arc: 'You can hope with といい. You can\'t yet say what you would advise, pray for something, or say someone will not even try.',
  lessons: [
    {
      slug: 'tara-ii',
      title: '〜たらいい / 〜ばいい',
      pattern: 'Verb た-form + らいい / Verb ば-form + いい',
      category: 'expression',
      meaningShort: '"You could…": advice, or a request for it.',
      explanation: `A colleague has a bad cold and asks what to do. You know a good answer, and you want to give it as a suggestion, not an order. 早く治るといいですね says you hope she gets better, but it gives her nothing to act on.

You already know といい from N4: 早く治るといいですね hopes for something nobody can do. といい can advise too (薬を飲むといいですよ), but the usual advice is **たらいい** or **ばいい**: the verb in its たら form (飲んだら) or its ば form (飲めば), then いい. 薬を飲んだらいいですよ. Now the first half is something the listener can do.

Turn it into a question and the listener becomes the adviser: どうしたらいいですか, "what should I do?" You will hear this one every week. You met どうすればいいですか in N4. Now it is the main road. Both endings mean the same here. たらいい is a little softer and more usual in speech. ばいい sounds a little more matter-of-fact.

Now you can advise, and you can ask for advice. Hope and advice both ride on いい. The ending tells them apart: ね or な hopes, よ advises, a question asks.`,
      nuance: 'Like といい, たらいいな and ばいいな can also hope: 晴れたらいいな. Said to someone who has not asked, ばいい can sound curt, as if the answer were obvious: 自分でやればいい.',
      buildsOn: 'n4:to-ii',
      bridge: 'You know といい, "I hope it will". たらいい and ばいい point the same いい at something the listener can do: advice.',
      before: { t: '早く治るといいですね。', r: 'はやく なおる と いい です ね。', e: 'I hope you get better soon.' },
      after: { t: '薬を飲んだらいいですよ。', r: 'くすり お のんだら いい です よ。', e: 'You could take some medicine.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た-form + らいい', example: '飲んだらいい' },
        { attachesTo: 'verb-ba', rule: 'ば-form + いい', example: '飲めばいい' },
        { attachesTo: 'question', rule: 'どう + Vたら / Vば + いいですか', example: 'どうしたらいいですか' }
      ],
      examples: [
        { t: 'ぐあいが悪いなら、早く帰ればいいですよ。', r: 'ぐあい が わるい なら、 はやく かえれば いい です よ。', e: 'If you feel unwell, you should go home early.' },
        { t: 'マリアさん、いつ出かけたらいいですか。', r: 'マリア さん、 いつ でかけたら いい です か。', e: 'Maria, when should I set out?' },
        { t: '分からなかったら、先生に聞いたらいいよ。', r: 'わからなかったら、 せんせい に きいたら いい よ。', e: 'If you do not understand, you could ask the teacher.' },
        { t: 'ケンさんはどの電車に乗ればいいか、聞きました。', r: 'ケン さん わ どの でんしゃ に のれば いい か、 ききました。', e: 'Ken asked which train he should take.' }
      ],
      mistakes: [
        { wrong: '早く治ったらいいですよ。(you are wishing a sick friend well)', right: '早く治るといいですね。', why: 'Getting better is not something she can do, so this is a hope. Advice with よ must point at something she can do: 薬を飲んだらいいですよ.' },
        { wrong: 'この漢字が読めません。どうしますか。(you are asking for advice)', right: 'この漢字が読めません。どうしたらいいですか。', why: 'どうしますか asks what someone will do. To ask what you should do, use どうしたらいい.' }
      ],
      patterns: ['たらいい', 'ばいい', 'んだらいい']
    },
    {
      slug: 'you-ni-wish',
      title: '〜ますように',
      pattern: 'Verb ます-form + ように',
      category: 'expression',
      meaningShort: '"May it happen": a prayer or wish.',
      explanation: `On New Year's Day you stand at a shrine and clap your hands. You want to ask for something, and you do not have a request to make to a person. What do you say?

You already know ように from N4. In 合格できるように、毎日勉強する it points at a goal: "so that I can pass". The first half is the goal, and the second half is what you do about it. Now take the second half away. Stop the sentence after ように, and put the verb before it in ます form. 合格できますように. Nobody is told to do anything. The goal is left standing alone, and it turns into a wish: "may I pass".

That is why you meet it on the paper wishes hung at shrines and in the last line of a letter. 雨がやみますように is a perfectly ordinary thing to say as you look at the sky.

Now you can wish for things that no one can promise. A negative wish is built the same way: ませんように.`,
      nuance: 'ます is the polite, careful form, and a wish needs it. 合格できるように on its own means "so that I can pass" and waits for the rest of the sentence. A wish about yourself is natural. A wish about another person can be said too: ケンさんが元気になりますように.',
      buildsOn: 'n4:you-ni-purpose',
      bridge: 'ように points at a goal. Stop the sentence there, in ます form, and the goal becomes a prayer.',
      before: { t: '合格できるように、毎日勉強する。', r: 'ごうかく できる よう に、 まいにち べんきょう する。', e: 'I study every day so that I can pass.' },
      after: { t: '合格できますように。', r: 'ごうかく できます よう に。', e: 'May I pass.' },
      formations: [
        { attachesTo: 'verb-masu', rule: 'ます-form + ように', example: '合格できますように' },
        { attachesTo: 'verb-masu-neg', rule: 'ません + ように', example: '遅れませんように' }
      ],
      examples: [
        { t: '明日、天気がよくなりますように。', r: 'あした、 てんき が よく なります よう に。', e: 'May the weather be good tomorrow.' },
        { t: '試験に合格しますように。', r: 'しけん に ごうかく します よう に。', e: 'May I pass the exam.' },
        { t: '電車に遅れませんように。', r: 'でんしゃ に おくれません よう に。', e: 'May I not be late for the train.' },
        { t: 'アンナさんの仕事がうまくいきますように。', r: 'アンナ さん の しごと が うまく いきます よう に。', e: 'May Anna\'s work go well.' }
      ],
      mistakes: [
        { wrong: '合格できるように。(you are making a wish at the shrine)', right: '合格できますように。', why: 'A sentence that stops on ように with a plain verb is only half a sentence, the goal waiting for its action. A wish needs ます.' },
        { wrong: '合格できますように、毎日勉強します。(you say what you do in order to pass)', right: '合格できるように、毎日勉強します。', why: 'ますように is a wish and ends the sentence. A goal followed by an action stays as ように with a plain verb.' }
      ],
      patterns: ['ますように', 'ませんように']
    },
    {
      slug: 'you-to-shinai',
      title: '〜ようとしない',
      pattern: 'Verb volitional + とする → ようとしない',
      category: 'construction',
      meaningShort: '"Will not even try to": someone makes no move.',
      explanation: `Your little brother pushes his carrots to the side of the plate. You have told him many times, and he does not even pick up his fork. You want to say that he will not try.

You already know ようとする from N4. 弟は野菜を食べようとした means that he tried to eat his vegetables, or that he was about to. The form 食べよう is the volitional ("let's eat"), and とする says someone makes that move. Now turn the とする into its negative. 食べようとしない means the move never comes, however much you wish it would.

The tense matters. 食べようとしない describes how someone is, or has been: the stubbornness goes on. 食べようとしなかった says that on that occasion he made no move. In both, the speaker is usually someone who watches and cannot do anything about it, and a little frustration is in the air.

Now you can describe someone who will not make a move: the child who will not listen, the father who will not see a doctor.`,
      nuance: 'Because it describes what you can see, it is used mostly about other people. About yourself, 食べたくない ("I do not want to eat") is the usual way.',
      buildsOn: 'n4:you-to-suru',
      bridge: 'ようとする is making a move. ようとしない is someone else making no move at all, however much you wish.',
      before: { t: '弟は野菜を食べようとした。', r: 'おとうと わ やさい お たべよう と した。', e: 'My little brother tried to eat his vegetables.' },
      after: { t: '弟は野菜を食べようとしない。', r: 'おとうと わ やさい お たべよう と しない。', e: 'My little brother will not even try to eat his vegetables.' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional + としない', example: '食べようとしない' },
        { attachesTo: 'verb-volitional-past', rule: 'Volitional + としなかった', example: '聞こうとしなかった' }
      ],
      examples: [
        { t: 'ケンさんは私の話を聞こうとしません。', r: 'ケン さん わ わたし の はなし お きこう と しません。', e: 'Ken will not even try to listen to me.' },
        { t: '犬が散歩に行こうとしない。', r: 'いぬ が さんぽ に いこう と しない。', e: 'The dog refuses to go for a walk.' },
        { t: '息子は自分で調べようとしなかった。', r: 'むすこ わ じぶん で しらべよう と しなかった。', e: 'My son did not even try to look it up himself.' },
        { t: '父は病院に行こうとしないんです。', r: 'ちち わ びょういん に いこう と しない ん です。', e: 'My father refuses to go to the hospital.' }
      ],
      mistakes: [
        { wrong: '弟は野菜を食べようとしました。(he pushed them away and would not eat)', right: '弟は野菜を食べようとしませんでした。', why: 'ようとする is a try. To say no try was made, the とする goes negative.' }
      ],
      patterns: ['ようとしない', 'ようとしなかった', 'ようとしません']
    }
  ]
}

export default chapter
