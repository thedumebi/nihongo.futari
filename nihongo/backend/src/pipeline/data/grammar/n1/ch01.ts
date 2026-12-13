import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 1,
  title: 'The old negative',
  arc: 'You know ず and ぬ from clauses and set phrases, but signs, proverbs and essays also say ざる and あらず, and you can\'t yet read them.',
  lessons: [
    {
      slug: 'zaru',
      title: '〜ざる',
      pattern: 'Verb ない-stem + ざる + Noun',
      category: 'auxiliary',
      register: 'written',
      meaningShort: 'The old negative before a noun: "un-", "not", in a solemn voice.',
      explanation: `You are reading a magazine feature, and the headline says 知られざる京都. You know 知らない and 知らぬ, but 知られざる looks like a typing error. It is not. It is the same old negative, one step more solemn, and it is the form that titles, essays and proverbs reach for when they want a noun to sound weighty.

You met **ぬ** at N2: 知らぬ間に眠っていた. ざる does the same job. It follows the ない-stem, it sits in front of a noun, and it means "not". 知られぬ名所 and 知られざる名所 both mean "a sight nobody knows about", but the second one sounds like a title. Think of ざる as ぬ dressed for a ceremony.

You have been saying this since N2, too, without opening it up. ざる is the first half of ざるを得ない, "cannot help but". There it stood in front of を得ない. Here it stands in front of a noun, and the meaning is the plain "not".

The verbs follow ない exactly: 招く becomes 招かれざる, 許す becomes 許されざる. する is irregular and becomes せざる: 予期せざる事態, "an unforeseen situation".

Now you can read the old negative in headlines, in proverbs, and in the odd phrase that has outlived everything around it.`,
      nuance: 'ざる is almost always met in set phrases: 知られざる, 招かれざる客, 許されざる, 見えざる手, 予期せざる, 持たざる者. Learn them as words. Do not coin new ones in everyday writing, and never in speech, where ざる sounds theatrical. The before-sentence 見えぬ力 is a stepping stone to show the contrast, not a model sentence.',
      buildsOn: 'n2:nu',
      bridge: 'ざる does ぬ\'s job before a noun, only more solemnly. You have already seen it inside 〜ざるを得ない.',
      before: { t: '見えぬ力が働いている。', r: 'みえぬ ちから が はたらいて いる。', e: 'An unseen force is at work.' },
      after: { t: '見えざる力が働いている。', r: 'みえざる ちから が はたらいて いる。', e: 'An unseen force is at work.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ざる + noun', example: '知られざる歴史' },
        { attachesTo: 'verb-irregular', rule: 'する → せざる + noun', example: '予期せざる事態' }
      ],
      examples: [
        { t: '招かれざる客が、パーティーにやって来た。', r: 'まねかれざる きゃく が、 ぱーてぃー に やって きた。', e: 'An uninvited guest arrived at the party.' },
        { t: 'この町には、知られざる名所が多い。', r: 'この まち に わ、 しられざる めいしょ が おおい。', e: 'This town has many little-known sights.' },
        { t: '予期せざる事態に、会社は対応を迫られた。', r: 'よきせざる じたい に、 かいしゃ わ たいおう お せまられた。', e: 'The company was forced to respond to an unforeseen situation.' },
        { t: '市場は「見えざる手」に導かれると言われる。', r: 'しじょう わ 「 みえざる て 」 に みちびかれる と いわれる。', e: 'It is said that the market is guided by an "invisible hand".' },
        { t: '許されざる行為だと、新聞は厳しく書いた。', r: 'ゆるされざる こうい だ と、 しんぶん わ きびしく かいた。', e: 'The newspaper wrote sternly that it was an unforgivable act.' }
      ],
      mistakes: [
        { wrong: '彼は何も言わざるまま、部屋を出ていった。', right: '彼は何も言わぬまま、部屋を出ていった。', why: 'ざる belongs to a handful of set phrases. For a plain "without saying", the ぬ you know is the one that fits before まま.' },
        { wrong: '予期しざる事態が起きた。', right: '予期せざる事態が起きた。', why: 'する is irregular: it becomes せ before ざる, as it did before ぬ.' }
      ],
      patterns: ['ざる']
    },
    {
      slug: 'ni-arazu',
      title: '〜にあらず',
      pattern: 'Noun + にあらず',
      category: 'expression',
      register: 'written',
      meaningShort: 'The old "is not": ではない in mottoes, quotations and speeches.',
      explanation: `You are writing the closing line of a speech. You want to say that a politician's job is not to enrich himself, and ではない sounds flat for the last line. You want the sentence to ring, the way a motto does.

You know **ず** from N3: 何も言わず出ていった. It is the old negative. Now take the verb ある, "to be", and put ず on it. The ない-stem of ある is あら, and あら plus ず gives **あらず**: "is not". Put に in front, and you have the old way to say ではない: 夢にあらず, "it is not a dream". Here に does the job that で does in ではない: 夢ではない, 夢にあらず.

Where do you meet it? In slogans and mottoes, in newspaper columns that want weight, in speeches, and in famous lines such as 人にあらず, "not even human". Often it comes in a pair: 政治家の仕事は私利私欲にあらず、国民への奉仕である. The first half denies, the second half says what is true.

Now you can read the grand style at a glance, and use it once, on purpose, to end a speech.`,
      nuance: 'にあらず is a deliberate archaism, kept for mottoes, quotations and rhetoric. In an ordinary report or in speech it sounds like a costume. It is also a fixed shape: it follows a noun only, and it does not change for tense.',
      buildsOn: 'n3:zu',
      bridge: 'ある with ず is あらず. Put に in front and you have the old way to say ではない.',
      before: { t: 'これは夢ではない。', r: 'これ わ ゆめ で わ ない。', e: 'This is not a dream.' },
      after: { t: 'これは夢にあらず。', r: 'これ わ ゆめ に あらず。', e: 'This is not a dream.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にあらず', example: '夢にあらず' }
      ],
      examples: [
        { t: '政治家の仕事は、私利私欲にあらず、国民への奉仕である。', r: 'せいじか の しごと わ、 しりしよく に あらず、 こくみん え の ほうし で ある。', e: 'A politician\'s job is not private gain but service to the people.' },
        { t: 'スポーツの目的は、勝つことだけにあらず。', r: 'すぽーつ の もくてき わ、 かつ こと だけ に あらず。', e: 'The aim of sport is not winning alone.' },
        { t: 'これは単なる偶然にあらず、必然である。', r: 'これ わ たんなる ぐうぜん に あらず、 ひつぜん で ある。', e: 'This is no mere chance. It is necessity.' },
        { t: 'これは作り話にあらず、実際にあったことだ。', r: 'これ わ つくりばなし に あらず、 じっさい に あった こと だ。', e: 'This is no invention. It really happened.' }
      ],
      mistakes: [
        { wrong: 'ケン、これは私のかさにあらず。(chatting to a friend)', right: 'ケン、これは私のかさじゃないよ。', why: 'にあらず is a speech and motto form. Among friends it sounds like a joke, so use じゃない.' },
        { wrong: 'この水は冷たいにあらず。', right: 'この水は冷たくはない。', why: 'にあらず follows a noun only. For an い-adjective, use the く form with はない.' }
      ],
      patterns: ['にあらず']
    },
    {
      slug: 'zu-jimai',
      title: '〜ずじまい',
      pattern: 'Verb ない-stem + ずじまい',
      category: 'expression',
      meaningShort: '"Ended up not doing": a chance went by and it never happened.',
      explanation: `You meant to visit an old teacher before she retired. You kept saying "next week", and now she has moved away. What you want to say is not just that you did not go. It is that the time ran out and you never did. 行かなかった is true, but it has no regret in it.

You know **ず** from N3: 何も言わず出ていった. It says "without doing". Now add **じまい**. しまい is the noun "the end", the same word you hear in おしまい, and its first sound turns to じ after ず. 行かずじまい is "ended without going": the whole story closed, and the thing never happened.

So the meaning is "in the end, I did not", with a feeling that you could have and did not. 買おうと思っていた本は、買わずじまいだった. "I meant to buy that book and never did." It follows the ない-stem, and する becomes せずじまい. The ending is だった, because the story is over.

Now you can say what you never got round to, with the small ache that goes with it.`,
      nuance: 'You say it after the chance has gone, and it carries regret or a shrug. It is always about something you meant or could have done. A fact with no intention behind it is just なかった. The polite form is ずじまいでした.',
      buildsOn: 'n3:zu',
      bridge: 'ず says you did not do it. ずじまい adds regret: the chance closed (しまい) and you never did.',
      before: { t: '結局、彼に会わなかった。', r: 'けっきょく、 かれ に あわなかった。', e: 'In the end I did not meet him.' },
      after: { t: '結局、彼に会わずじまいだった。', r: 'けっきょく、 かれ に あわずじまい だった。', e: 'In the end I never did get to meet him.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ずじまい', example: '会わずじまい' },
        { attachesTo: 'verb-irregular', rule: 'する → せずじまい', example: 'せずじまい' }
      ],
      examples: [
        { t: '買おうと思っていた本は、買わずじまいだった。', r: 'かおう と おもって いた ほん わ、 かわずじまい だった。', e: 'The book I had meant to buy, I never did buy.' },
        { t: '忙しくて、先生にお礼を言えずじまいになってしまった。', r: 'いそがしくて、 せんせい に おれい お いえずじまい に なって しまった。', e: 'I was busy, and I never managed to thank my teacher.' },
        { t: '京都に住んでいたのに、金閣寺は見ずじまいだった。', r: 'きょうと に すんで いた のに、 きんかくじ わ みずじまい だった。', e: 'I lived in Kyoto, yet I never did see the Golden Pavilion.' },
        { t: '雨がやむのを待っていたが、結局、散歩にも行かずじまいだった。', r: 'あめ が やむ の お まって いた が、 けっきょく、 さんぽ に も いかずじまい だった。', e: 'I waited for the rain to stop, but in the end I did not even go for a walk.' }
      ],
      mistakes: [
        { wrong: '今日は日曜なので、会社に行かずじまいだった。(you never meant to go)', right: '今日は日曜なので、会社に行かなかった。', why: 'ずじまい is for something you meant or could have done. A plain fact with no intention is なかった.' },
        { wrong: '彼に会ったずじまいだった。', right: '彼に会わずじまいだった。', why: 'ずじまい attaches to the ない-stem and says "did not". It never follows た.' }
      ],
      patterns: ['ずじまい']
    },
    {
      slug: 'tomonaku',
      title: '〜ともなく',
      pattern: 'Verb dictionary form + ともなく',
      category: 'expression',
      register: 'written',
      meaningShort: '"Without really meaning to": doing something with no aim or attention.',
      explanation: `You are sitting on a train, and your eyes are on the window. You are looking, but you are not looking at anything. When a writer describes that state, 見ていた says too much: it sounds as if you were watching with a purpose.

You know ことなく from N2: 休むことなく働いた, "worked without ever resting". It says you never did the thing. **ともなく** says the opposite on the surface: you did do it, but without any aim or attention. Repeat the verb in dictionary form, and put ともなく between the two: 見るともなく見ている, "looking without really looking".

The same pattern works with a question word, and then it means "I cannot say which": どこからともなく音楽が聞こえてきた. "From somewhere, I do not know where, music came." 誰からともなく拍手が起こった: "applause began, no one could say who started it".

It is a gentle, literary phrase, at home in novels and essays that describe a mood.

Now you can say that you were looking, and not looking, and that a sound came from nowhere.`,
      nuance: 'In the first shape the verb is repeated: 聞くともなく聞いている. In the second, a question word comes first: どこからともなく, 誰からともなく, いつからともなく. It describes a mood, not an action, so it suits narration more than reports.',
      buildsOn: 'n2:koto-naku',
      bridge: 'ことなく says you never did it. ともなく says you did do it, but with no real aim or attention.',
      before: { t: 'テレビを見ていた。', r: 'てれび お みて いた。', e: 'I was watching television.' },
      after: { t: '見るともなく、テレビを見ていた。', r: 'みる ともなく、 てれび お みて いた。', e: 'I was looking at the television without really looking.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + ともなく + same verb', example: '見るともなく見ている' },
        { attachesTo: 'question-word', rule: 'Question word (+ particle) + ともなく', example: 'どこからともなく' }
      ],
      examples: [
        { t: '窓の外を眺めるともなく眺めていたら、友だちの姿が見えた。', r: 'まど の そと お ながめる ともなく ながめて いたら、 ともだち の すがた が みえた。', e: 'I was looking out of the window without really looking, and I saw my friend.' },
        { t: 'ラジオを聞くともなく聞いていると、懐かしい歌が流れてきた。', r: 'らじお お きく ともなく きいて いる と、 なつかしい うた が ながれて きた。', e: 'I had the radio on without really listening, and a song I remembered came on.' },
        { t: 'どこからともなく、パンのいいにおいがしてきた。', r: 'どこ から ともなく、 ぱん の いい におい が して きた。', e: 'From somewhere, there came the good smell of bread.' },
        { t: '誰からともなく、みんなが歌い始めた。', r: 'だれ から ともなく、 みんな が うたい はじめた。', e: 'Someone started, nobody knew who, and everybody began to sing.' }
      ],
      mistakes: [
        { wrong: '一度も休むともなく、十年間働いた。', right: '一度も休むことなく、十年間働いた。', why: 'ことなく says you never did it. ともなく says you did it half-heartedly, so it cannot mean "never".' },
        { wrong: '見たともなく、テレビを見ていた。', right: '見るともなく、テレビを見ていた。', why: 'ともなく follows the dictionary form, never た.' }
      ],
      patterns: ['ともなく']
    }
  ]
}

export default chapter
