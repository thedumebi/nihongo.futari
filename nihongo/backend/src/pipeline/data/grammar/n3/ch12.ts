import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 12,
  title: 'How sure are you',
  arc: 'You have "maybe", "should be" and "no way". You can\'t yet say "it makes no sense that", "it must be" or wonder on paper.',
  lessons: [
    {
      slug: 'wake-ga-nai',
      title: '〜わけがない',
      pattern: 'Plain form + わけがない',
      category: 'expression',
      meaningShort: '"There is no way that": it makes no sense.',
      explanation: `A friend tells you that a brand-new flat in the middle of Tokyo costs fifty thousand yen a month. You do not believe it, and you want to say so strongly.

You already know はずがない from N4. そんなに安いはずがない says that, by what you expect, it cannot be so cheap. はず speaks from your expectation. **わけ** is the noun you met in the last chapter, the way things fit together and make sense. Put が and ない after it. そんなに安いわけがない. "There is no way it is that cheap." The sentence now says that the facts do not add up, not that your guess says otherwise.

Everything before わけがない is a plain form, the same as before わけだ and わけではない: a na-adjective or noun takes な, a verb is plain. Spoken, it is often わけない, or わけがないでしょう, to ask the listener to agree.

Now you can reject something because it makes no sense, and be firm about it.`,
      nuance: 'The difference from はずがない is slight, and speakers swap them freely. If there is a tendency, はず reasons from what you know, and わけ from whether the thing makes sense. Both are firm. In polite speech, use わけがありません.',
      buildsOn: 'n4:hazu-ga-nai',
      bridge: 'Nearly the same "no way". はず speaks from what you expect, わけ from what makes sense.',
      before: { t: 'そんなに安いはずがない。', r: 'そんなに やすい はず が ない。', e: 'It cannot be that cheap.' },
      after: { t: 'そんなに安いわけがない。', r: 'そんなに やすい わけ が ない。', e: 'There is no way it is that cheap.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + わけがない', example: '知っているわけがない' },
        { attachesTo: 'i-adj', rule: 'い-adjective + わけがない', example: '安いわけがない' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + わけがない', example: '簡単なわけがない' },
        { attachesTo: 'noun', rule: 'Noun + な + わけがない', example: '本物なわけがない' }
      ],
      examples: [
        { t: 'ケンさんが私の秘密を知っているわけがない。', r: 'けん さん が わたし の ひみつ お しって いる わけ が ない。', e: 'There is no way Ken knows my secret.' },
        { t: 'この問題が簡単なわけがありません。', r: 'この もんだい が かんたん な わけ が ありません。', e: 'There is no way this problem is easy.' },
        { t: 'そんな高い時計が一万円なわけがない。', r: 'そんな たかい とけい が いちまん えん な わけ が ない。', e: 'There is no way such an expensive watch costs ten thousand yen.' },
        { t: 'マリアさんがうそをつくわけないよ。', r: 'まりあ さん が うそ お つく わけ ない よ。', e: 'There is no way Maria would tell a lie.' }
      ],
      mistakes: [
        { wrong: 'あんな店に、私が行くはずがない。(a friend invites you, and you are saying no)', right: 'あんな店に、私が行くわけがない。', why: 'はず is what you expect, and you do not expect your own choices. To refuse flatly, use わけがない.' },
        { wrong: 'この問題が簡単のわけがない。', right: 'この問題が簡単なわけがない。', why: 'After a na-adjective, わけ takes な, just as in わけだ.' }
      ],
      patterns: ['わけがない', 'わけない', 'わけがありません']
    },
    {
      slug: 'ni-chigainai',
      title: '〜に違いない',
      pattern: 'Plain form + に違いない',
      category: 'expression',
      meaningShort: '"It must be": there is no mistaking it.',
      explanation: `There is a green umbrella on the office shelf with no name on it. すずきさん carried one exactly like it this morning. You want to say whose it is with more weight than "maybe".

You already know かもしれない from N4. これはすずきさんのかさかもしれない says that it might be Mr Suzuki's, and that is all. The chance could be one in five. To rule out other owners, put **に違いない** in its place: これはすずきさんのかさに違いない. "This must be Mr Suzuki's umbrella." 違い means a difference, and ない says there is none: there is no difference between what you think and what is so.

It follows a plain form, and a noun or a na-adjective stands bare in front of it, with no だ: 本物に違いない, 親切に違いない. The strong feeling comes from your own reasoning and clues. You saw him with it this morning, so you are sure.

Now you can state a conclusion you feel is certain. It is firmer than かもしれない and than はず, and it is the usual form of a reasoned guess in writing.`,
      nuance: 'Firmer than はず. はず rests on a reason you could state, such as a timetable; に違いない is your own reading of the clues, held with conviction. It is common in writing; in conversation people often say きっと〜と思う.',
      buildsOn: 'n4:kamoshirenai',
      bridge: 'かもしれない: maybe. に違いない: there is no mistaking it.',
      before: { t: 'これはすずきさんのかさかもしれない。', r: 'これ わ すずき さん の かさ かも しれない。', e: 'This may be Mr Suzuki\'s umbrella.' },
      after: { t: 'これはすずきさんのかさに違いない。', r: 'これ わ すずき さん の かさ に ちがいない。', e: 'This must be Mr Suzuki\'s umbrella.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + に違いない', example: '来るに違いない' },
        { attachesTo: 'i-adj', rule: 'い-adjective + に違いない', example: '高いに違いない' },
        { attachesTo: 'na-adj', rule: 'na-adjective + に違いない (no だ)', example: '親切に違いない' },
        { attachesTo: 'noun', rule: 'Noun + に違いない (no だ)', example: '本物に違いない' }
      ],
      examples: [
        { t: '彼が勝つに違いない。', r: 'かれ が かつ に ちがいない。', e: 'He is sure to win.' },
        { t: 'こんなに大きな音がしたので、何かあったに違いない。', r: 'こんな に おおきな おと が した ので、 なにか あった に ちがいない。', e: 'With a noise that loud, something must have happened.' },
        { t: '彼の説明は正しいに違いありません。', r: 'かれ の せつめい わ ただしい に ちがい ありません。', e: 'His explanation must be correct.' },
        { t: 'この店は人が多いから、おいしいに違いない。', r: 'この みせ わ ひと が おおい から、 おいしい に ちがいない。', e: 'This shop has lots of people, so it must be good.' }
      ],
      mistakes: [
        { wrong: 'これはすずきさんのかさかもしれない。(it is the green one すずきさん carried this morning)', right: 'これはすずきさんのかさに違いない。', why: 'かもしれない leaves room for other owners. に違いない says that you do not think there are any.' },
        { wrong: 'これは本物だに違いない。', right: 'これは本物に違いない。', why: 'A noun or a na-adjective goes straight before に違いない, with no だ.' }
      ],
      patterns: ['に違いない', 'に違いありません']
    },
    {
      slug: 'ni-kimatte-iru',
      title: '〜に決まっている',
      pattern: 'Plain form + に決まっている',
      category: 'expression',
      meaningShort: '"Of course it is": no need to argue.',
      explanation: `Two friends are watching a match. One says that the home team might lose, and you will not hear of it. You want to say that of course they will win, and the idea is not even worth debating.

You know に違いない. 彼が勝つに違いない says that, by your reasoning, there is no mistaking it. You gather your clues and arrive at the verdict. Swap the ending for **に決まっている**. 彼が勝つに決まっている. 決まっている is "has been decided". The thing is already settled, and you do not need to show your working. "Obviously he will win."

It is a spoken form, and it carries a note of impatience, as in "it goes without saying". Casual speech often drops the ている to 決まってる.

Now you can wave a doubt away. Say it to friends who share your view, because said to an elder it sounds rude.`,
      nuance: 'A spoken pattern. In reports and essays に違いない is the usual choice, and に決まっている would sound like a raised voice. Both attach to the plain form the same way.',
      buildsOn: 'ni-chigainai',
      bridge: 'に違いない reasons its way there. に決まっている does not bother: obviously. A spoken form.',
      before: { t: '彼が勝つに違いない。', r: 'かれ が かつ に ちがいない。', e: 'He is sure to win.' },
      after: { t: '彼が勝つに決まっている。', r: 'かれ が かつ に きまって いる。', e: 'Obviously he will win.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + に決まっている', example: '勝つに決まっている' },
        { attachesTo: 'na-adj', rule: 'na-adjective / noun + に決まっている (no だ)', example: '無理に決まってる' }
      ],
      examples: [
        { t: '今から走っても間に合わないに決まってる。', r: 'いま から はしって も まにあわない に きまってる。', e: 'Even if we run now, we obviously will not make it.' },
        { t: '勉強しなければ、落ちるに決まっているよ。', r: 'べんきょう しなければ、 おちる に きまって いる よ。', e: 'If you do not study, you will obviously fail.' },
        { t: 'そんなこと、ケンさんが怒るに決まっている。', r: 'そんな こと、 けん さん が おこる に きまって いる。', e: 'Of course Ken will be angry about that.' },
        { t: 'あんなに高いんだから、いいものに決まってるよ。', r: 'あんな に たかい ん だから、 いい もの に きまってる よ。', e: 'It is that expensive, so of course it is a good one.' }
      ],
      mistakes: [
        { wrong: '事故の原因は雨に決まっている。(in a written report)', right: '事故の原因は雨に違いない。', why: 'に決まっている is a spoken, impatient "obviously". In writing, use the reasoned に違いない.' },
        { wrong: '彼が勝つに決まっているです。', right: '彼が勝つに決まっています。', why: 'です does not follow ている. The polite form changes the ます ending: 決まっています.' }
      ],
      patterns: ['に決まっている', 'に決まってる', 'に決まっています']
    },
    {
      slug: 'darou-ka',
      title: '〜だろうか',
      pattern: 'Plain form + だろうか',
      category: 'expression',
      meaningShort: '"I wonder": a question put on paper.',
      explanation: `You are writing a diary entry, or a short report, and a question comes to mind. You are not asking anyone. You want to put it down on the page: will he come?

You already know かな from N4. 彼は来るかな says that you wonder aloud. It is soft and speaks to yourself, but it sounds like talk. For paper, swap it for **だろうか**. 彼は来るだろうか. The だろう is the "probably" you know from N4, and か is the question marker you have used since N5. Together they say "is it likely that…?", and in practice, "I wonder".

It follows the plain form, with na-adjectives and nouns bare in front: 大丈夫だろうか, 本当だろうか. The question is rhetorical most of the time. Essays use it to bring up a doubt, and then go on to answer it.

Now you can wonder in writing. The pattern also gives a polite, indirect way to ask a real question in a formal speech: これでよいのでしょうか.`,
      nuance: 'かな is for talking to yourself or a close friend. だろうか is for writing and speeches, and it sounds a little stiff in chat. The polite version is でしょうか.',
      buildsOn: 'n4:kana',
      bridge: 'かな wonders aloud. だろうか wonders on paper.',
      before: { t: '彼は来るかな。', r: 'かれ わ くる かな。', e: 'I wonder if he will come.' },
      after: { t: '彼は来るだろうか。', r: 'かれ わ くる だろう か。', e: 'I wonder whether he will come.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + だろうか', example: '来るだろうか' },
        { attachesTo: 'na-adj', rule: 'na-adjective / noun + だろうか', example: '大丈夫だろうか' },
        { attachesTo: 'polite', rule: 'Plain form + でしょうか', example: '来るでしょうか' }
      ],
      examples: [
        { t: 'この方法で本当にいいのだろうか。', r: 'この ほうほう で ほんとう に いい の だろう か。', e: 'Is this method really all right, I wonder.' },
        { t: 'マリアさんは今、何をしているだろうか。', r: 'まりあ さん わ いま、 なに お して いる だろう か。', e: 'What is Maria doing now, I wonder.' },
        { t: '十年後、この町はどうなっているだろうか。', r: 'じゅうねん ご、 この まち わ どう なって いる だろう か。', e: 'What will this town be like in ten years, I wonder.' },
        { t: 'ケンさんの話は本当だろうか。', r: 'けん さん の はなし わ ほんとう だろう か。', e: 'Is what Ken says true, I wonder.' }
      ],
      mistakes: [
        { wrong: '彼は来るかな。(you are writing a report for your teacher)', right: '彼は来るだろうか。', why: 'かな is the voice of speech. On paper, だろうか is the natural wondering.' },
        { wrong: '彼は来るだろうか。(you are asking your friend across the table)', right: '彼、来る？', why: 'だろうか wonders to oneself. To put a real question to a person, ask it directly.' }
      ],
      patterns: ['だろうか', 'でしょうか']
    },
    {
      slug: 'no-dewa-nai-ka',
      title: '〜のではないか',
      pattern: 'Plain form + のではないか',
      category: 'expression',
      meaningShort: '"Isn\'t it that…": a careful guess on paper.',
      explanation: `You are writing a report about a plan, and you think that it will be difficult. You are fairly sure, but you do not have the figures, and a flat claim would be too bold. You want to put it forward as a careful guess.

You already know んじゃない？ from the first chapter. この計画は難しいんじゃない？ asks a friend if they do not think that it is difficult, a soft guess in speech. In a report, んじゃない is too casual. Dress it up. ん becomes の, じゃ becomes では, and the question mark is gone: この計画は難しいのではないか. "Isn't this plan difficult? / I suspect it is difficult."

It is often followed by と思う: 難しいのではないかと思う, "I am inclined to think that it is difficult". That is how writers put themselves forward carefully. The polite form is のではないでしょうか.

Now you can write a view without pretending to be sure, in the voice that essays and reports use.`,
      nuance: 'のではないでしょうか also softens a guess in polite speech, as in 明日は雨が降るのではないでしょうか. Since it is a mild guess, do not use it when you know the fact.',
      buildsOn: 'n-janai',
      bridge: 'んじゃない？ in its written clothes. Often followed by と思う.',
      before: { t: 'この計画は難しいんじゃない？', r: 'この けいかく わ むずかしい ん じゃ ない？', e: 'Isn\'t this plan difficult?' },
      after: { t: 'この計画は難しいのではないか。', r: 'この けいかく わ むずかしい の で わ ない か。', e: 'This plan may well be difficult.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + のではないか', example: '難しいのではないか' },
        { attachesTo: 'na-adj', rule: 'na-adjective + なのではないか', example: '無理なのではないか' },
        { attachesTo: 'polite', rule: 'のではないでしょうか', example: '難しいのではないでしょうか' }
      ],
      examples: [
        { t: '計画を変えた方がいいのではないかと思う。', r: 'けいかく お かえた ほう が いい の で わ ない か と おもう。', e: 'I think we might be better off changing the plan.' },
        { t: 'この問題は、思ったより複雑なのではないか。', r: 'この もんだい わ、 おもった より ふくざつ な の で わ ない か。', e: 'This problem may be more complicated than we thought.' },
        { t: '一人で行くのは危ないのではないでしょうか。', r: 'ひとり で いく の わ あぶない の で わ ない でしょう か。', e: 'Isn\'t it dangerous to go alone?' },
        { t: 'アンナさんは、もう帰ったのではないかと思います。', r: 'あんな さん わ、 もう かえった の で わ ない か と おもいます。', e: 'I think Anna may already have gone home.' }
      ],
      mistakes: [
        { wrong: 'この計画は難しいんじゃない？(you are writing a report for work)', right: 'この計画は難しいのではないか。', why: 'んじゃない？ is the casual form, and sounds like chat. In a report, のではないか is the written version of the same guess.' },
        { wrong: 'この計画は難しいのではないと思う。', right: 'この計画は難しいのではないかと思う。', why: 'Without か, のではない only denies. The か makes it a guess.' }
      ],
      patterns: ['のではないか', 'のではないでしょうか']
    },
    {
      slug: 'to-omowareru',
      title: '〜と思われる',
      pattern: 'Plain form + と思われる',
      category: 'expression',
      register: 'written',
      meaningShort: '"It seems that": the thought comes of its own accord.',
      explanation: `You are writing up the cause of a delay. You think it was the rain, but a report with "I think" in every line sounds like a diary. You want the thought to stand on its own, without you in it.

You already know と思う from N4. 原因は雨だと思う says "I think", with you as the one who thinks. Writers sometimes want to leave themselves out. Take the verb 思う and give it the れる ending, as in the passive: 思われる. 原因は雨だと思われる. "The cause seems to be the rain." Nobody is named as the thinker. The thought is there, as if it arrived by itself.

This is not a true passive, because no one is doing the thinking to someone. It is the spontaneous use of れる: things that happen to the mind. It works with a few verbs only, 思われる, 考えられる (is thought) and 感じられる (is felt), as a set.

Now you can write a careful statement, as reports and news do: 原因は雨だと思われる, 問題は多いと考えられる. It lives in writing. Do not use it to talk about your own feelings with friends.`,
      nuance: '考えられる is also the potential you know from N4, "can think". In a report, と考えられる is the spontaneous reading: "it is thought".',
      buildsOn: 'n4:to-omou',
      bridge: 'と思う: I think. と思われる: the thought comes of its own accord. Writers use it to keep "I" out of a report.',
      before: { t: '原因は雨だと思う。', r: 'げんいん わ あめ だ と おもう。', e: 'I think the cause is the rain.' },
      after: { t: '原因は雨だと思われる。', r: 'げんいん わ あめ だ と おもわれる。', e: 'The cause seems to be the rain.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + と思われる', example: '雨だと思われる' },
        { attachesTo: 'plain', rule: 'Plain form + と考えられる', example: '問題は多いと考えられる' },
        { attachesTo: 'plain', rule: 'Plain form + と感じられる', example: '重要だと感じられる' }
      ],
      examples: [
        { t: 'この事故の原因は、道が悪かったためだと思われる。', r: 'この じこ の げんいん わ、 みち が わるかった ため だ と おもわれる。', e: 'The cause of this accident seems to be the poor road.' },
        { t: '新しい方法のほうが安全だと考えられる。', r: 'あたらしい ほうほう の ほう が あんぜん だ と かんがえられる。', e: 'The new method is thought to be safer.' },
        { t: '町の人口は、これから減っていくと思われる。', r: 'まち の じんこう わ、 これから へって いく と おもわれる。', e: 'The population of the town seems likely to decline from now on.' },
        { t: '彼の話し方からは、自信があるように感じられる。', r: 'かれ の はなしかた から わ、 じしん が ある よう に かんじられる。', e: 'From his way of speaking, he comes across as confident.' }
      ],
      mistakes: [
        { wrong: '原因は雨だと思う。(you are writing a formal report and want to keep yourself out of it)', right: '原因は雨だと思われる。', why: 'と思う has an "I" in it. と思われる removes the thinker, which is how reports are written.' },
        { wrong: '友だちが来ると思われる。(you are chatting about a friend)', right: '友だちが来ると思う。', why: 'と思われる lives in writing. In chat, と思う is the natural choice.' }
      ],
      patterns: ['と思われる', 'と考えられる', 'と感じられる']
    }
  ]
}

export default chapter
