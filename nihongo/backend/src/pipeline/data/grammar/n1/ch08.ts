import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 8,
  title: 'Two things at once',
  arc: 'You can say ながら and ついでに, but you can\'t yet say "alongside my job", "while I\'m at it" politely, or "just as it is".',
  lessons: [
    {
      slug: 'katawara',
      title: '〜かたわら',
      pattern: 'Verb (dictionary form) / Noun + の + かたわら',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Alongside": a second activity kept up beside the main one.',
      explanation: `You are introducing a writer to a group. By day she works at a company, and in her own time she writes novels. She has done both for years. You want to say that the writing runs beside the job, as a second strand of her life.

You know **ながら** from N5: 歌を聞きながら、小説を書いている. It joins two actions in the same minute, and the person does them together. For a whole life, ながら is the wrong size. **かたわら** joins two activities across months and years. 会社で働くかたわら、小説を書いている. "Alongside working at a company, she writes novels." 傍ら (かたわら) is "the side", so the second activity stands at the side of the first.

The first half is the main work, and the second half is the other thing kept up beside it. Both are done over a long stretch of time, not in one moment. After a verb use the dictionary form. After a noun use の: 仕事のかたわら.

This is a written link, found in profiles, obituaries and news. Now you can describe a person who lives two working lives at once.`,
      nuance: 'かたわら is for activities that go on over time, such as a job, a study or a cause. It is never used for two actions at once. 歩くかたわら話す is wrong, because walking and talking are the same minute. Use ながら for that. The main activity comes first and the side activity second. On its own, 傍ら also means "beside" in space: 道の傍らに花が咲いている.',
      buildsOn: 'n5:nagara',
      bridge: 'ながら is two actions in the same minute. かたわら is two activities in the same life: a main one, and another kept up beside it.',
      before: { t: '歌を聞きながら、小説を書いている。', r: 'うた お きき ながら、 しょうせつ お かいて いる。', e: 'She writes a novel while listening to songs.' },
      after: { t: '会社で働くかたわら、小説を書いている。', r: 'かいしゃ で はたらく かたわら、 しょうせつ お かいて いる。', e: 'Alongside working at a company, she writes novels.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + かたわら', example: '働くかたわら' },
        { attachesTo: 'noun', rule: 'Noun + の + かたわら', example: '仕事のかたわら' }
      ],
      examples: [
        { t: 'きむらさんは医者として働くかたわら、地域の子どもに絵を教えている。', r: 'きむら さん わ いしゃ として はたらく かたわら、 ちいき の こども に え お おしえて いる。', e: 'Ms Kimura works as a doctor and also teaches painting to local children.' },
        { t: 'すずき先生は大学で研究するかたわら、一般向けの本も書いている。', r: 'すずき せんせい わ だいがく で けんきゅう する かたわら、 いっぱんむけ の ほん も かいて いる。', e: 'Professor Suzuki does research at a university and also writes books for the general reader.' },
        { t: 'ケンは会社勤めのかたわら、夜は日本語を勉強している。', r: 'けん わ かいしゃづとめ の かたわら、 よる わ にほんご お べんきょう して いる。', e: 'Ken works for a company and studies Japanese at night.' },
        { t: 'この作家は、教師を続けるかたわら、多くの詩を発表した。', r: 'この さっか わ、 きょうし お つづける かたわら、 おおく の し お はっぴょう した。', e: 'This writer kept teaching and also published many poems.' }
      ],
      mistakes: [
        { wrong: '電車で本を読むかたわら、音楽を聞いている。(both are done at the same moment)', right: '電車で本を読みながら、音楽を聞いている。', why: 'かたわら joins two long-running activities. For two actions in the same minute, use ながら.' },
        { wrong: '昨日は仕事のかたわら、友だちに電話した。', right: '昨日は仕事をしながら、友だちに電話した。', why: 'かたわら needs something that goes on over time, not one afternoon.' }
      ],
      patterns: ['かたわら']
    },
    {
      slug: 'gatera',
      title: '〜がてら',
      pattern: 'Verb (masu stem) / Noun + がてら',
      category: 'conjunction',
      meaningShort: '"While at it": one outing with two aims at once.',
      explanation: `You are going for a walk, and the letter on your desk needs posting. You do not make two trips. You post the letter on the walk.

You know **ついでに** from N2: 散歩のついでに、手紙を出した. It says that the walk was happening anyway, and the letter rode along on it. **がてら** gives the walk itself two aims. 散歩がてら、手紙を出した. "I took a walk, and posted the letter as I went." The walk and the letter belong together.

After a noun of movement or a visit, add がてら: 散歩がてら, 買い物がてら. After a verb, use the masu stem: 歩きがてら. The second half is what you also do or get done. The main activity is usually a short outing, and the second purpose is a small errand.

It is natural in plain speech and in writing. Now you can say you fit one small job inside another, and made it part of the plan.`,
      nuance: 'The first part is a movement or an outing (散歩, 買い物, 見学), and the second part is the small thing you also do. ついでに can follow almost any noun, but がてら wants a noun of going out or a verb of moving about.',
      buildsOn: 'n2:tsuide-ni',
      bridge: 'ついでに does a second job because you were doing the first anyway. がてら gives one outing two aims at once.',
      before: { t: '散歩のついでに、手紙を出した。', r: 'さんぽ の ついで に、 てがみ お だした。', e: 'On my walk, I took the chance to post a letter.' },
      after: { t: '散歩がてら、手紙を出した。', r: 'さんぽ がてら、 てがみ お だした。', e: 'I posted a letter as part of my walk.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun of going out + がてら', example: '散歩がてら' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb masu stem + がてら', example: '歩きがてら' }
      ],
      examples: [
        { t: '買い物がてら、駅前の本屋にも寄ってきた。', r: 'かいもの がてら、 えきまえ の ほんや に も よって きた。', e: 'I did the shopping and called in at the bookshop by the station as well.' },
        { t: 'マリアは犬の散歩がてら、パンを買ってきた。', r: 'まりあ わ いぬ の さんぽ がてら、 ぱん お かって きた。', e: 'Maria walked the dog and picked up some bread on the way.' },
        { t: '運動がてら、一駅分歩いて帰った。', r: 'うんどう がてら、 ひと えき ぶん あるいて かえった。', e: 'I walked one station home to get some exercise.' },
        { t: 'ケンは見学がてら、大学の食堂で昼ごはんを食べた。', r: 'けん わ けんがく がてら、 だいがく の しょくどう で ひるごはん お たべた。', e: 'Ken ate lunch in the university canteen while looking round the campus.' },
        { t: '挨拶がてら、寄ってみた。', r: 'あいさつ がてら、 よって みた。', e: 'I dropped in, as a way of saying hello.' }
      ],
      mistakes: [
        { wrong: '洗濯がてら、ふろも掃除した。', right: '洗濯のついでに、ふろも掃除した。', why: 'ついでに can ride on any task you were doing anyway. がてら needs an outing or a movement, such as a walk or a trip to the shops.' },
        { wrong: '手紙を書きがてら、お茶を飲んだ。', right: '手紙を書きながら、お茶を飲んだ。', why: 'がてら needs an outing or a movement. Two actions at once at your desk are ながら.' }
      ],
      patterns: ['がてら']
    },
    {
      slug: 'katagata',
      title: '〜かたがた',
      pattern: 'Noun + かたがた',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"By way of, and also": がてら in formal dress, for visits and letters.',
      explanation: `You are writing to a teacher who helped you last year. You want to visit her, and you also want to thank her. In a message to a friend you might write 挨拶がてら寄ってみた. To a teacher, that sounds too light.

You know **がてら** from the last lesson: one outing with two purposes. **かたがた** does the same job in formal dress. ご挨拶かたがた、うかがいました. "I called by way of greeting you." The noun in front is a courtesy: お礼, ご挨拶, お見舞い, ご報告. The second half is what you actually do, usually a visit or a letter.

Add かたがた straight after the noun. The first noun says the courtesy, and the main verb says the act. Letters often close with a set line: まずはお礼かたがたご報告まで, "first, my thanks, and this news". It is stiff on purpose, and it carries respect.

Now you can combine a visit with a thank you in the voice a formal letter expects.`,
      nuance: 'かたがた stays with a small set of courtesy nouns: お礼, ご挨拶, お見舞い, ご報告, お祝い. It belongs in letters, formal messages to superiors and speeches. Do not use it for casual things like 散歩: that is がてら.',
      buildsOn: 'gatera',
      bridge: 'がてら in formal dress. It is used for visits and letters, with words like お礼, ご挨拶 and お見舞い.',
      before: { t: '挨拶がてら、寄ってみた。', r: 'あいさつ がてら、 よって みた。', e: 'I dropped in, as a way of saying hello.' },
      after: { t: 'ご挨拶かたがた、うかがいました。', r: 'ご あいさつ かたがた、 うかがいました。', e: 'I called on you by way of greeting.' },
      formations: [
        { attachesTo: 'noun', rule: 'Courtesy noun + かたがた', example: 'お礼かたがた' }
      ],
      examples: [
        { t: 'お礼かたがた、先生のお宅にうかがいました。', r: 'おれい かたがた、 せんせい の おたく に うかがいました。', e: 'I called at the teacher\'s house to thank her.' },
        { t: 'すずき部長のお見舞いかたがた、仕事の報告にうかがいました。', r: 'すずき ぶちょう の おみまい かたがた、 しごと の ほうこく に うかがいました。', e: 'I called on Mr Suzuki to wish him well, and to report on the work.' },
        { t: 'ご挨拶かたがた、近況をお知らせいたします。', r: 'ご あいさつ かたがた、 きんきょう お おしらせ いたします。', e: 'By way of greeting, I write to let you know how things are.' },
        { t: 'ご挨拶かたがた、新しい担当者を連れてまいりました。', r: 'ご あいさつ かたがた、 あたらしい たんとうしゃ お つれて まいりました。', e: 'I have brought our new person in charge, by way of introduction.' }
      ],
      mistakes: [
        { wrong: '友だちと散歩かたがた、手紙を出した。', right: '友だちと散歩がてら、手紙を出した。', why: 'かたがた is for courtesy nouns in formal talk. A casual walk uses がてら.' },
        { wrong: 'ご挨拶かたがた寄ってみた。(a letter to your former teacher)', right: 'ご挨拶かたがた、うかがいました。', why: 'かたがた is formal, so the verb that follows must be too: うかがう, まいる. 寄ってみた is casual and clashes with it.' }
      ],
      patterns: ['かたがた']
    },
    {
      slug: 'nagara-ni',
      title: '〜ながらに',
      pattern: 'Noun / Verb masu stem + ながらに',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"As one is": a state kept unchanged. Lives only in a few set phrases.',
      explanation: `A witness at a trial describes what she saw, and her voice shakes with tears. You want to write that she told it in tears. 泣きながら話した is about two actions at once: she cried and she talked. What you want is that she was in a state of tears while she spoke.

You know **ながら** from N5: 泣きながら、話した. It joins two actions. **ながらに** is the old ながら, and it takes a state, not an action. It keeps that state unchanged: "in that state, as one is". 涙ながらに、話した. "She told it in tears."

This is a fixed-phrase pattern. Only a small set of words works: 涙ながらに (in tears), 生まれながらに (from birth), 昔ながらに (as it always was), which you will mostly see before a noun as 昔ながらの, and いながらにして (next lesson). Do not invent new ones. 悲しみながらに does not exist, even though the pattern seems to allow it.

Now you can read the set phrases, and use the ones that exist.`,
      nuance: 'The set is small: 涙ながらに, 生まれながらに, 昔ながらに, and 昔ながらの before a noun. 生まれながらの才能 is the same idea in front of a noun. You may meet ながらにして too, which is the same ながらに with the extra して. There is no rule for making new ones, so learn each phrase whole.',
      buildsOn: 'n5:nagara',
      bridge: 'ながら needs an action. ながらに takes a state and keeps it unchanged: "in that state, as one is". It lives in a few fixed words.',
      before: { t: '泣きながら、話した。', r: 'なきながら、 はなした。', e: 'She talked while crying.' },
      after: { t: '涙ながらに、話した。', r: 'なみだ ながらに、 はなした。', e: 'She told it in tears.' },
      formations: [
        { attachesTo: 'noun', rule: 'Set noun + ながらに (涙, 昔)', example: '涙ながらに' },
        { attachesTo: 'verb-masu-stem', rule: 'Set verb stem + ながらに (生まれ)', example: '生まれながらに' }
      ],
      examples: [
        { t: 'アンナは、事故の様子を涙ながらに語った。', r: 'あんな わ、 じこ の ようす お なみだ ながらに かたった。', e: 'Anna told what happened in the accident in tears.' },
        { t: 'この子は、生まれながらに音楽の才能を持っている。', r: 'この こ わ、 うまれ ながらに おんがく の さいのう お もって いる。', e: 'This child has a gift for music from birth.' },
        { t: 'この村では、昔ながらの方法で米を作っている。', r: 'この むら で わ、 むかし ながら の ほうほう で こめ お つくって いる。', e: 'In this village, rice is grown the way it always was.' },
        { t: 'この店のそばは、昔ながらの味を守っている。', r: 'この みせ の そば わ、 むかし ながら の あじ お まもって いる。', e: 'This shop\'s soba keeps the taste it always had.' }
      ],
      mistakes: [
        { wrong: '歩きながらに、話した。(you mean two things together)', right: '歩きながら、話した。', why: 'ながらに keeps a state unchanged. For an action done at the same time, use ながら.' },
        { wrong: '悲しみながらに、手紙を書いた。', right: '悲しい気持ちで、手紙を書いた。', why: 'ながらに lives only in set phrases such as 涙ながらに. Do not make new ones.' }
      ],
      patterns: ['ながらに']
    },
    {
      slug: 'inagara-ni-shite',
      title: '〜いながらにして',
      pattern: 'Noun + に + いながらにして',
      category: 'expression',
      register: 'written',
      meaningShort: '"Without leaving where one is": getting something that once needed travel.',
      explanation: `A hundred years ago, to hear the news of the world, you had to go out and find it. Now you can sit at home and read it. You want a phrase for that surprise: you do not move, and the world comes to you.

You know **ながらに** from the last lesson: 涙ながらに keeps a state as it is. The best-known ながらに phrase is **いながらにして**. い is the verb いる, "to be (somewhere)". 家にいながらにして、世界のニュースがわかる. "Without leaving home, you can learn the news of the world." It means "while staying put, even so".

The place comes in front: 家に, 部屋に, 自宅に. The second half tells what you now get, something that once needed travel or effort. It carries a sense of wonder, so it fits modern technology, the internet, and big ideas.

You have met the plain version, 家にいても. いながらにして is the phrase writers use when they want you to feel the distance that has vanished. Now you can write the sentence every article about technology reaches for.`,
      nuance: 'It is a written phrase and it marvels. 家にいても can state any fact, but いながらにして is used when a surprise or a benefit is the point. It is also fine in speeches and advertisements. The phrase is fixed: no other verb takes ながらにして this way.',
      buildsOn: 'nagara-ni',
      bridge: 'The best-known ながらに phrase. い is いる: "while staying put", you still get something that used to need travel.',
      before: { t: '家で、世界のニュースがわかる。', r: 'いえ で、 せかい の にゅーす が わかる。', e: 'At home, you can learn the news of the world.' },
      after: { t: '家にいながらにして、世界のニュースがわかる。', r: 'いえ に いながらにして、 せかい の にゅーす が わかる。', e: 'Without leaving home, you can learn the news of the world.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + に + いながらにして', example: '家にいながらにして' }
      ],
      examples: [
        { t: '今は、自宅にいながらにして世界中の美術館を見ることができる。', r: 'いま わ、 じたく に いながらにして せかいじゅう の びじゅつかん お みる こと が できる。', e: 'Today you can see museums all over the world without leaving your house.' },
        { t: '通信技術のおかげで、部屋にいながらにして買い物ができる。', r: 'つうしん ぎじゅつ の おかげ で、 へや に いながらにして かいもの が できる。', e: 'Thanks to communications technology, you can shop without leaving your room.' },
        { t: '社長は東京にいながらにして、各地の工場の様子を知ることができる。', r: 'しゃちょう わ とうきょう に いながらにして、 かくち の こうじょう の ようす お しる こと が できる。', e: 'The president can see how the factories in each region are doing without leaving Tokyo.' },
        { t: 'マリアは日本にいながらにして、母国の大学の授業を受けている。', r: 'まりあ わ にほん に いながらにして、 ぼこく の だいがく の じゅぎょう お うけて いる。', e: 'Maria takes classes at her home country\'s university while staying in Japan.' }
      ],
      mistakes: [
        { wrong: '家にいながらにして、昼ごはんを食べた。(nothing is gained from staying put)', right: '家で昼ごはんを食べた。', why: 'いながらにして marvels that you get something that once needed travel. An ordinary lunch does not fit.' },
        { wrong: '家でいながらにして、世界のニュースがわかる。', right: '家にいながらにして、世界のニュースがわかる。', why: 'いる marks where you are with に, not で.' }
      ],
      patterns: ['いながらにして']
    },
    {
      slug: 'tsu-tsu',
      title: '〜つ〜つ',
      pattern: 'Verb masu stem + つ + Verb masu stem (opposite) + つ',
      category: 'expression',
      register: 'written',
      meaningShort: '"Back and forth": one pair of opposites, swinging between them. Set pairs only.',
      explanation: `You are standing outside a friend's door. You do not know whether to knock. You walk up, then away, then up again. You want to say that you went back and forth.

You know **たり〜たり** from N5: 家の前を行ったり来たりした. It lists any actions, and any pair will do. **つ〜つ** is stricter. It takes one pair of opposite actions and swings between them: 行きつ戻りつ. つ is an old verb ending that once listed actions, much as たり does now. Here it links the pair, one action then its opposite, again and again.

Only set pairs are used: 行きつ戻りつ (back and forth), 抜きつ抜かれつ (passing and being passed), 持ちつ持たれつ (give and take), 追いつ追われつ (chasing and being chased). Learn each whole. Do not invent your own.

This pattern lives in essays, sports reports and proverbs. Now you can read a close race, a friendship, and a dilemma in a single phrase.`,
      nuance: 'つ〜つ is not a productive pattern. If a pair is not in the set, use たり〜たり. The pairs are a verb and its opposite, or a verb and its own passive. Because the pair is frozen, a dictionary lookup of the whole phrase is more useful than the grammar.',
      buildsOn: 'n5:tari',
      bridge: 'たり〜たり lists any actions. つ〜つ takes one pair of opposites and swings between them. Only set pairs are used.',
      before: { t: '家の前を行ったり来たりした。', r: 'いえ の まえ お いったり きたり した。', e: 'I went back and forth in front of the house.' },
      after: { t: '家の前を行きつ戻りつした。', r: 'いえ の まえ お いき つ もどり つ した。', e: 'I paced to and fro in front of the house.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Stem + つ + opposite stem + つ', example: '行きつ戻りつ' }
      ],
      examples: [
        { t: 'マラソンは、二人が抜きつ抜かれつの接戦になった。', r: 'まらそん わ、 ふたり が ぬき つ ぬかれ つ の せっせん に なった。', e: 'The marathon became a close race, with the two runners passing each other in turn.' },
        { t: '世の中は持ちつ持たれつだ。', r: 'よ の なか わ もち つ もたれ つ だ。', e: 'In this world, we depend on one another.' },
        { t: '二台の車は、追いつ追われつしながら、レースを続けた。', r: 'にだい の くるま わ、 おい つ おわれ つ しながら、 れーす お つづけた。', e: 'The two cars kept racing, chasing and being chased.' },
        { t: 'ケンは、どう話すかを考えながら、きむらさんの家の前を行きつ戻りつしていた。', r: 'けん わ、 どう はなす か お かんがえ ながら、 きむら さん の いえ の まえ お いき つ もどり つ して いた。', e: 'Ken paced back and forth in front of Ms Kimura\'s house, thinking how to say it.' }
      ],
      mistakes: [
        { wrong: '本を読みつ寝つしていた。(any pair of actions)', right: '本を読んだり寝たりしていた。', why: 'つ〜つ has a set of pairs only. For any two actions, list them with たり〜たり.' },
        { wrong: '家の前を行きつ戻りした。', right: '家の前を行きつ戻りつした。', why: 'Both halves take つ.' }
      ],
      patterns: ['行きつ戻りつ', '抜きつ抜かれつ', '持ちつ持たれつ', '追いつ追われつ']
    }
  ]
}

export default chapter
