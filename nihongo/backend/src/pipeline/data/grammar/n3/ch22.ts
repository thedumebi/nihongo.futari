import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 22,
  title: 'Signposts',
  arc: 'Your sentences are fine one at a time. You can\'t yet lead a listener from one to the next, or warn them what kind of ending is coming.',
  lessons: [
    {
      slug: 'sono-ue',
      title: 'そのうえ',
      pattern: 'Sentence。 その上、 + sentence',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"On top of that": それに with more weight.',
      explanation: `You are writing a short review of a new flat for a friend who is moving. The flat is close to the station, and that is good. And it is cheap too, and you want that second point to land with some weight. それに would do, but in writing it sounds a little light.

You have **それに** from N4: "and what is more". この店は安い。それに、おいしい. It adds one more point on the same side. **その上** does the same job. この店は安い。その上、おいしい. The sentence before it is a good point, the sentence after it is another, and その上 stands between them, saying "and over and above that".

The words are その (that) and 上 (the top), and you will also see it written そのうえ. The second point is piled on top of the first. That is why it feels heavier than それに. It suits writing, reviews and speeches, where each point is meant to count.

You can now stack good points, or bad ones, one on top of the other. Use it when each one adds weight.`,
      nuance: 'その上 piles points on the same side: good with good, bad with bad. When the second point turns against the first, the word you need is でも.',
      buildsOn: 'n4:sore-ni',
      bridge: 'それに adds one more point. その上 does the same with more weight, and suits writing.',
      before: { t: 'この店は安い。それに、おいしい。', r: 'この みせ わ やすい。 それに、 おいしい。', e: 'This shop is cheap. And it is tasty, too.' },
      after: { t: 'この店は安い。その上、おいしい。', r: 'この みせ わ やすい。 そのうえ、 おいしい。', e: 'This shop is cheap. On top of that, it is tasty.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 その上、 + a second point on the same side', example: '安い。その上、おいしい。' }
      ],
      examples: [
        { t: '新しい部屋は駅に近い。その上、家賃も安い。', r: 'あたらしい へや わ えき に ちかい。 そのうえ、 やちん も やすい。', e: 'The new room is close to the station. On top of that, the rent is cheap.' },
        { t: 'マリアは仕事が早い。その上、ミスも少ない。', r: 'まりあ わ しごと が はやい。 そのうえ、 みす も すくない。', e: 'Maria works fast. On top of that, she makes few mistakes.' },
        { t: '今日は風が強い。その上、雨も降ってきた。', r: 'きょう わ かぜ が つよい。 そのうえ、 あめ も ふって きた。', e: 'The wind is strong today. On top of that, it has started to rain.' },
        { t: 'すずきさんは親切だ。その上、とても頭がいい。', r: 'すずき さん わ しんせつ だ。 そのうえ、 とても あたま が いい。', e: 'Mr Suzuki is kind. On top of that, he is very clever.' }
      ],
      mistakes: [
        { wrong: 'この店は高い。その上、おいしい。(the food is worth the price)', right: 'この店は高い。でも、おいしい。', why: 'その上 piles a second point on the same side. When the second point works against the first, use でも.' }
      ],
      patterns: ['その上']
    },
    {
      slug: 'suruto',
      title: 'すると',
      pattern: 'Sentence (past)。 すると、 + what happened next',
      category: 'conjunction',
      meaningShort: '"And then": the と of "when I did, I found", turned into a word that opens the next sentence.',
      explanation: `You are telling a friend about the morning. You opened the door, and there was a cat on the step. You can say ドアを開けると、猫がいた, in one sentence. But a story often needs room. You want to stop after the door, take a breath, and let the cat arrive in a sentence of its own.

You have the **と** conditional from N4: ドアを開けると、猫がいた. "When I opened the door, there was a cat." The と joins two halves, and what comes after is something you found, not something you chose. Pull the と out into a word that starts the next sentence, and you have **すると**: ドアを開けた。すると、猫がいた.

The word is する (do) and と. It is "when that was done". The sentence before it says what happened, usually in the past. The sentence after it says what came next, something the speaker saw or learnt without planning it.

You can now tell a story in short beats: one thing happens, すると, another thing appears. Use it for what you find, never for what you decide.`,
      nuance: 'すると reports what followed, not what the speaker means to do. The second sentence is a discovery or a change. It cannot be a request, a plan or a wish.',
      buildsOn: 'n4:to-conditional',
      bridge: 'The と of "when I did, I found", pulled out into a word that starts the next sentence.',
      before: { t: 'ドアを開けると、猫がいた。', r: 'どあ お あける と、 ねこ が いた。', e: 'When I opened the door, there was a cat.' },
      after: { t: 'ドアを開けた。すると、猫がいた。', r: 'どあ お あけた。 すると、 ねこ が いた。', e: 'I opened the door. Then there was a cat.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence (past)。 すると、 + a finding or a change', example: '開けた。すると、猫がいた。' }
      ],
      examples: [
        { t: '窓を開けた。すると、冷たい風が入ってきた。', r: 'まど お あけた。 すると、 つめたい かぜ が はいって きた。', e: 'I opened the window. Then a cold wind came in.' },
        { t: '駅で道を聞いた。すると、親切な人が案内してくれた。', r: 'えき で みち お きいた。 すると、 しんせつな ひと が あんない して くれた。', e: 'I asked the way at the station. Then a kind person showed me.' },
        { t: 'ケンは大きな声で呼んだ。すると、中から返事があった。', r: 'けん わ おおきな こえ で よんだ。 すると、 なか から へんじ が あった。', e: 'Ken called out loudly. Then an answer came from inside.' },
        { t: '朝、カーテンを開けた。すると、外は雪だった。', r: 'あさ、 かーてん お あけた。 すると、 そと わ ゆき だった。', e: 'In the morning I opened the curtains. Then I saw it was snowing outside.' }
      ],
      mistakes: [
        { wrong: 'ドアを開けた。すると、私は猫を飼おうと思った。(a plan of your own)', right: 'ドアを開けた。すると、猫がいた。', why: 'すると reports what you found or what happened next. It does not carry your own decision.' }
      ],
      patterns: ['。すると']
    },
    {
      slug: 'tokoro-ga',
      title: 'ところが',
      pattern: 'Sentence。 ところが、 + the opposite of what you expected',
      category: 'conjunction',
      meaningShort: '"But, to my surprise": が as the start of a new sentence.',
      explanation: `You went to a shop you like, hoping to buy bread. You walked ten minutes, and the door was shut. You can say 店に行ったが、休みだった, in one breath. But in a story you want a pause before the bad news, and a word that says it was not what you expected.

You have **が** from N5: "but", at the end of a clause. 店に行ったが、休みだった. The が joins the two halves. Now give the "but" its own place at the start of the next sentence, with a bit more surprise: 店に行った。**ところが**、休みだった. "I went to the shop. But, to my surprise, it was closed."

The word is ところ (a point in a story) and が. You walk to a point, and there the story turns. What comes after is not what you expected. Often that is bad news, but not always: 試験は難しいと思っていた。ところが、簡単だった.

You can now set up an expectation, and then turn it. The turn comes with a little gasp.`,
      nuance: 'ところが always points at a result that is against what you expected. If the second half is only a different point, でも is the word.',
      buildsOn: 'n5:ga-but',
      bridge: 'が is "but". ところが starts a new sentence with "but, to my surprise".',
      before: { t: '店に行ったが、休みだった。', r: 'みせ に いった が、 やすみ だった。', e: 'I went to the shop, but it was closed.' },
      after: { t: '店に行った。ところが、休みだった。', r: 'みせ に いった。 ところが、 やすみ だった。', e: 'I went to the shop. But, to my surprise, it was closed.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 ところが、 + the unexpected result', example: '行った。ところが、休みだった。' }
      ],
      examples: [
        { t: '天気予報は晴れだった。ところが、午後から雨が降り出した。', r: 'てんき よほう わ はれ だった。 ところが、 ごご から あめ が ふりだした。', e: 'The forecast said fine. But in the afternoon it started to rain.' },
        { t: '駅まで走った。ところが、電車はもう出てしまっていた。', r: 'えき まで はしった。 ところが、 でんしゃ わ もう でて しまって いた。', e: 'I ran to the station. But the train had already gone.' },
        { t: 'アンナは来ると言った。ところが、いつまで待っても来なかった。', r: 'あんな わ くる と いった。 ところが、 いつ まで まって も こなかった。', e: 'Anna said she would come. But however long I waited, she did not.' },
        { t: 'ケンは簡単だと言った。ところが、やってみるととても難しかった。', r: 'けん わ かんたん だ と いった。 ところが、 やって みる と とても むずかしかった。', e: 'Ken said it was easy. But when I tried, it was very hard.' },
        { t: '試験は難しいと思っていた。ところが、簡単だった。', r: 'しけん わ むずかしい と おもって いた。 ところが、 かんたん だった。', e: 'I thought the exam would be hard. But it turned out easy.' }
      ],
      mistakes: [
        { wrong: '店に行った。ところが、おいしいパンを買えた。(you hoped for bread and got it)', right: '店に行った。そして、おいしいパンを買えた。', why: 'ところが needs a result against what you expected. When things go as hoped, use そして.' }
      ],
      patterns: ['。ところが']
    },
    {
      slug: 'tokoro-de',
      title: 'ところで',
      pattern: 'Sentence。 ところで、 + a new topic',
      category: 'conjunction',
      meaningShort: '"By the way": a turn away from what was just said.',
      explanation: `You have been chatting with a coworker about the project, and it is over. You both feel it. Now you want to ask something quite different: how is their father? If you say it straight out, it sounds abrupt. You need a small signal that says "I am changing the subject now".

You have **ところが** from the last lesson: a turn against what was said, with a gasp of surprise. 店に行った。ところが、休みだった. The story takes a sharp turn, but it is still the same story. Change one kana and the turn goes somewhere else: **ところで**. It does not turn against the story. It turns away from it. 仕事の話はここまでにしましょう。ところで、お父さんは元気ですか.

The で is the same で of "in" or "at": "at this point", the conversation moves on. It signals that what comes next has no link to what came before, and that this is on purpose.

You can now change the subject politely. It is the word people use to move from business to the weather, or from the film to lunch.`,
      nuance: 'ところで does not answer or argue with the sentence before it. If you need the second sentence to push back against the first, use ところが. ところで is friendly and works in speech and in writing.',
      buildsOn: 'tokoro-ga',
      bridge: 'ところが turns against what was said. ところで turns away from it: "by the way".',
      before: { t: '店に行った。ところが、休みだった。', r: 'みせ に いった。 ところが、 やすみ だった。', e: 'I went to the shop. But it was closed.' },
      after: { t: '店に行った。ところで、明日はひま？', r: 'みせ に いった。 ところで、 あした わ ひま ？', e: 'I went to the shop. By the way, are you free tomorrow?' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 ところで、 + a new topic', example: '話は終わりです。ところで、昼ご飯はどうしますか。' }
      ],
      examples: [
        { t: '今日の会議は終わりです。ところで、来週の予定はどうなっていますか。', r: 'きょう の かいぎ わ おわり です。 ところで、 らいしゅう の よてい わ どう なって います か。', e: 'Today\'s meeting is over. By the way, what is next week\'s schedule?' },
        { t: '試験が終わってよかったですね。ところで、お父さんは元気ですか。', r: 'しけん が おわって よかった です ね。 ところで、 おとうさん わ げんき です か。', e: 'I am glad the exam is over. By the way, how is your father?' },
        { t: '先週の旅行は楽しかったね。ところで、来週の土曜日はひま？', r: 'せんしゅう の りょこう わ たのしかった ね。 ところで、 らいしゅう の どようび わ ひま ？', e: 'Last week\'s trip was fun. By the way, are you free next Saturday?' },
        { t: '仕事の話はここまでにします。ところで、昼ご飯はどうしますか。', r: 'しごと の はなし わ ここ まで に します。 ところで、 ひるごはん わ どう します か。', e: 'I will stop the work talk here. By the way, what shall we do for lunch?' }
      ],
      mistakes: [
        { wrong: '店に行った。ところで、休みだった。(the shop was closed, to your surprise)', right: '店に行った。ところが、休みだった。', why: 'ところで changes the subject. A surprising turn in the same story needs ところが.' }
      ],
      patterns: ['ところで']
    },
    {
      slug: 'soredemo',
      title: 'それでも',
      pattern: 'Sentence。 それでも、 + a result that holds anyway',
      category: 'conjunction',
      meaningShort: '"Even so": ても at the start of the next sentence.',
      explanation: `It is pouring, and you have to go out anyway. You say so to a friend. You could say 雨が降っても、行く, in one sentence. But sometimes you want to state the rain on its own first, and let the decision come after it, as a second, firmer sentence.

You have **ても** from N4: "even if". 雨が降っても、行く. The reason that might stop you sits inside the sentence. Take it out and make it a sentence of its own: 雨が降っている。Then open the next one with **それでも**: それでも、行く. "It is raining. Even so, I will go."

The word is それ (that) plus でも. What was said is granted, and then it is set aside. The second sentence says what stays the same in spite of it.

You can now state a difficulty and answer it in the next breath. It is the way a person speaks who has weighed the problem and decided anyway.`,
      nuance: 'それでも is for a result that holds in spite of the first sentence: a decision, a hope, a fact that does not change. If the second sentence follows naturally from the first, you want だから.',
      buildsOn: 'n4:temo',
      bridge: 'ても is "even if", inside a sentence. それでも is "even so", at the start of the next.',
      before: { t: '雨が降っても、行く。', r: 'あめ が ふって も、 いく。', e: 'Even if it rains, I will go.' },
      after: { t: '雨が降っている。それでも、行く。', r: 'あめ が ふって いる。 それでも、 いく。', e: 'It is raining. Even so, I will go.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 それでも、 + what holds anyway', example: '雨が降っている。それでも、行く。' }
      ],
      examples: [
        { t: '熱がある。それでも、仕事に行く。', r: 'ねつ が ある。 それでも、 しごと に いく。', e: 'I have a fever. Even so, I am going to work.' },
        { t: '何度も練習した。それでも、うまく歌えなかった。', r: 'なんど も れんしゅう した。 それでも、 うまく うたえ なかった。', e: 'I practised many times. Even so, I could not sing it well.' },
        { t: '先生にだめだと言われた。それでも、マリアはあきらめなかった。', r: 'せんせい に だめ だ と いわれた。 それでも、 まりあ わ あきらめなかった。', e: 'The teacher told her it was no good. Even so, Maria did not give up.' },
        { t: '高い店だ。それでも、人がたくさん来る。', r: 'たかい みせ だ。 それでも、 ひと が たくさん くる。', e: 'It is an expensive shop. Even so, many people come.' }
      ],
      mistakes: [
        { wrong: '雨が降っている。それでも、家にいる。(you stay home because of the rain)', right: '雨が降っている。だから、家にいる。', why: 'それでも says the second sentence holds in spite of the first. A result that follows from it takes だから.' }
      ],
      patterns: ['それでも']
    },
    {
      slug: 'tsumari',
      title: 'つまり',
      pattern: 'Sentence。 つまり、 + the same thing in other words',
      category: 'conjunction',
      meaningShort: '"In other words": announces a summing up.',
      explanation: `A friend says 「行けたら行く」, "I will come if I can". You have heard this before. It means they will not come. You want to say so, and say it as a plain restatement, so that nobody is left guessing.

You know ということだ from Chapter 2: it comes at the end of a sentence and sums up. 「行けたら行く」は、行かないということだ. "'I will go if I can' means 'I will not go'." The summing up sits at the end.

つまり does the announcing, and it stands at the start. 「行けたら行く」と言った。つまり、行かないということだ. The word means "that is to say". What follows is the same fact, said more plainly, or drawn out to its conclusion. The ending ということだ often goes with it, but it is not required.

You can now unpack a vague statement, give a name to what a list adds up to, and tell a listener what to take away. It is a favourite word of teachers and news readers alike.`,
      nuance: 'つまり restates. It does not add a new point and it does not turn against the first. If the second sentence contrasts with the first, use でも.',
      buildsOn: 'to-iu-koto',
      bridge: 'ということだ sums up at the end. つまり announces the summing up at the start.',
      before: { t: '「行けたら行く」は、行かないということだ。', r: '「 いけたら いく 」 わ、 いかない と いう こと だ。', e: '"I will go if I can" means I will not go.' },
      after: { t: '「行けたら行く」と言った。つまり、行かないということだ。', r: '「 いけたら いく 」 と いった。 つまり、 いかない と いう こと だ。', e: 'He said "I will go if I can". In other words, he will not go.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 つまり、 + the same thing restated', example: '「行けたら行く」と言った。つまり、行かないということだ。' }
      ],
      examples: [
        { t: '彼は毎日、朝から夜まで働いている。つまり、休みがほとんどないということだ。', r: 'かれ わ まいにち、 あさ から よる まで はたらいて いる。 つまり、 やすみ が ほとんど ない と いう こと だ。', e: 'He works from morning to night every day. In other words, he has almost no time off.' },
        { t: 'マリアは毎日、自分で弁当を作る。つまり、お金があまりかからないということだ。', r: 'まりあ わ まいにち、 じぶん で べんとう お つくる。 つまり、 おかね が あまり かからない と いう こと だ。', e: 'Maria makes her own lunch every day. In other words, it costs her very little.' },
        { t: '来月、会社が引っ越す。つまり、通勤の道が変わるということだ。', r: 'らいげつ、 かいしゃ が ひっこす。 つまり、 つうきん の みち が かわる と いう こと だ。', e: 'The company moves next month. In other words, the way to work will change.' },
        { t: 'マリアは料理も掃除も洗濯も自分でする。つまり、何でも一人でできるということだ。', r: 'まりあ わ りょうり も そうじ も せんたく も じぶん で する。 つまり、 なんでも ひとり で できる と いう こと だ。', e: 'Maria does the cooking, cleaning and washing herself. In other words, she can do everything on her own.' }
      ],
      mistakes: [
        { wrong: '行きたい。つまり、お金がない。(you cannot afford it)', right: '行きたい。でも、お金がない。', why: 'つまり restates the first sentence. A sentence that works against it takes でも.' }
      ],
      patterns: ['つまり']
    },
    {
      slug: 'shitagatte',
      title: 'したがって',
      pattern: 'Sentence。 したがって、 + the result',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Therefore": a result that follows from what was just said. Formal writing.',
      explanation: `You are writing a short report for work. The river is rising, and so the road is closed. You need to connect those two facts the way a report does: not with だから, which sounds like speech, but with a word that says the second follows from the first as a matter of logic.

You have **にしたがって** from the lessons on change: 人が増えるにしたがって、家が足りなくなった. Two things move together. The したがう underneath is "to follow". Take it out of the sentence and let it stand alone at the start of the next one: 人が増えた。**したがって**、家が足りなくなった. "The population rose. Therefore, there were not enough houses."

The word means "following from that". The first sentence is the cause and the second is the result. It is a written word, plain and a little stiff, for reports, notices and exam answers. It does not carry any feeling.

You can now join a cause to its result in the style of a formal text. In speech people say だから, and keep したがって for when they are reading aloud.`,
      nuance: 'したがって is for logic, not for feelings. The second sentence states a fact or a conclusion. A request or an invitation takes だから or ですから.',
      buildsOn: 'ni-shitagatte',
      bridge: 'The same したがう, standing alone: "following from that". Formal writing.',
      before: { t: '人が増えるにしたがって、家が足りなくなった。', r: 'ひと が ふえる に したがって、 いえ が たりなく なった。', e: 'As the population grew, there were not enough houses.' },
      after: { t: '人が増えた。したがって、家が足りなくなった。', r: 'ひと が ふえた。 したがって、 いえ が たりなく なった。', e: 'The population grew. Therefore, there were not enough houses.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 したがって、 + the result in plain form', example: '増えた。したがって、足りなくなった。' }
      ],
      examples: [
        { t: '川の水が増えた。したがって、この道は通れない。', r: 'かわ の みず が ふえた。 したがって、 この みち わ とおれない。', e: 'The river rose. Therefore, this road is closed.' },
        { t: '大雨が降り続いた。したがって、試合は中止になった。', r: 'おおあめ が ふりつづいた。 したがって、 しあい わ ちゅうし に なった。', e: 'The heavy rain went on. Therefore, the match was cancelled.' },
        { t: 'この町は人口が減っている。したがって、学校の数も減っている。', r: 'この まち わ じんこう が へって いる。 したがって、 がっこう の かず も へって いる。', e: 'The population of this town is falling. Therefore, the number of schools is falling too.' },
        { t: 'この道は工事中だ。したがって、車は通れない。', r: 'この みち わ こうじ ちゅう だ。 したがって、 くるま わ とおれない。', e: 'This road is under construction. Therefore, cars cannot get through.' }
      ],
      mistakes: [
        { wrong: 'おなかがすいた。したがって、ご飯を食べよう。(a chat with a friend)', right: 'おなかがすいた。だから、ご飯を食べよう。', why: 'したがって is for reports and logic. In friendly talk, and with a suggestion, だから is the word.' }
      ],
      patterns: ['。したがって']
    },
    {
      slug: 'datte',
      title: 'だって',
      pattern: 'Sentence。 だって、 + excuse + もん',
      category: 'conjunction',
      register: 'casual',
      meaningShort: '"But, you see": the start of an excuse.',
      explanation: `A friend asks why you did not come to the party. You did not go, and you have a reason. You want to push back a little, the way a child does when told off.

You have **もん** from the first chapter: the pout at the end of an excuse. 行かない。眠いもん. It closes the excuse. It does not yet start it. **だって** is what starts it. 行かない。だって、眠いもん. "I am not going. But I am sleepy, you see."

だって comes first and もん comes last, and the excuse sits between them. They like to travel as a pair, like an opening and a closing bracket. だって on its own can carry the whole mood: it says "I have a reason, and you will not like it".

You can now start an excuse as well as end one. Both are spoken, and both belong to friends and family only.`,
      nuance: 'だって has other jobs: "even" (子どもだって分かる) and, at the end of a sentence, hearsay (来るんだって). At the start of a reply, after a pause, it is the excuse. Never use it to a boss or a teacher.',
      buildsOn: 'mon',
      bridge: 'もん ends an excuse. だって begins one. They often come as a pair.',
      before: { t: '行かない。眠いもん。', r: 'いかない。 ねむい もん。', e: 'I am not going. I am sleepy, so there.' },
      after: { t: '行かない。だって、眠いもん。', r: 'いかない。 だって、 ねむい もん。', e: 'I am not going. But I am sleepy, you see.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 だって、 + excuse + もん', example: 'だって、眠いもん。' }
      ],
      examples: [
        { t: '「どうして食べないの？」「だって、おいしくないもん。」', r: '「 どうして たべない の ？ 」 「 だって、 おいしく ない もん。 」', e: '"Why are you not eating?" "But it is not tasty, you see."' },
        { t: '「どうして来なかったの？」「だって、知らなかったもん。」', r: '「 どうして こなかった の ？ 」 「 だって、 しらなかった もん。 」', e: '"Why did you not come?" "But I did not know, you see."' },
        { t: '「まだ寝ているの？」「だって、昨日は遅かったもん。」', r: '「 まだ ねて いる の ？ 」 「 だって、 きのう わ おそかった もん。 」', e: '"Are you still asleep?" "But I was up late last night, you see."' },
        { t: 'だって、ケンが先に言ったもん。', r: 'だって、 けん が さき に いった もん。', e: 'But Ken said it first, you see.' }
      ],
      mistakes: [
        { wrong: 'だって行かない。眠いもん。', right: '行かない。だって、眠いもん。', why: 'だって starts the excuse, not the refusal. The refusal comes first, then だって, then the reason.' },
        { wrong: '先生、遅れました。だって、道が混んでいたもん。(to a teacher)', right: '先生、遅れました。道が混んでいましたから。', why: 'だって and もん are a pout for friends and family. To a teacher, give the reason politely with から.' }
      ],
      patterns: ['。だって', '「だって']
    },
    {
      slug: 'sekkaku',
      title: 'せっかく',
      pattern: 'せっかく + Vた + のに',
      category: 'adverb',
      meaningShort: '"After all that effort": warns early that something good is about to be wasted.',
      explanation: `You spent the afternoon cooking dinner for friends. Nobody is hungry. You want to say how much that hurts, and you want to say so from the very start, so that the listener feels the work before they hear the bad news.

You have **のに** from N4: 料理を作ったのに、だれも食べない. "I made dinner, yet nobody eats." The disappointment comes at the end, when the bad news arrives. **せっかく** moves some of it to the front: せっかく料理を作ったのに、だれも食べない. The word says that you went to real trouble, or that you had a rare chance, and it warns the listener that the effort is about to be wasted.

せっかく is an adverb. It sits at the front of its clause and has no ending to change. It nearly always pairs with のに, and what follows is a result that spoils the effort: nobody ate, it rained, it broke. In a noun phrase it takes の: せっかくの休み, "a precious day off".

You can now put the weight of the effort at the front of the sentence, before the disappointment lands.`,
      nuance: 'せっかくの is a noun phrase: せっかくの休みなのに. せっかく also has a happier use: since the effort or the chance is there, make the most of it: せっかく京都に来たから、お寺を見よう. This lesson is the のに half, where it goes to waste.',
      buildsOn: 'n4:noni-although',
      bridge: 'のに is put out. せっかく says early on how much effort or luck is about to be wasted.',
      before: { t: '料理を作ったのに、だれも食べない。', r: 'りょうり お つくった のに、 だれ も たべない。', e: 'I made dinner, yet nobody eats.' },
      after: { t: 'せっかく料理を作ったのに、だれも食べない。', r: 'せっかく りょうり お つくった のに、 だれ も たべない。', e: 'After all the trouble I took to make dinner, nobody eats.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'せっかく + plain verb + のに', example: 'せっかく買ったのに' },
        { attachesTo: 'noun', rule: 'せっかくの + noun', example: 'せっかくの休み' }
      ],
      examples: [
        { t: 'せっかくの休みなのに、雨が降っている。', r: 'せっかく の やすみ な のに、 あめ が ふって いる。', e: 'It is a precious day off, and yet it is raining.' },
        { t: 'せっかく京都に来たのに、熱が出てどこにも行けなかった。', r: 'せっかく きょうと に きた のに、 ねつ が でて どこ にも いけ なかった。', e: 'I came all the way to Kyoto, but I had a fever and could go nowhere.' },
        { t: 'せっかく買ったのに、一度も使っていない。', r: 'せっかく かった のに、 いちど も つかって いない。', e: 'I took the trouble to buy it, but I have not used it once.' },
        { t: 'せっかく早起きしたのに、電車が止まっていた。', r: 'せっかく はやおき した のに、 でんしゃ が とまって いた。', e: 'I made the effort to get up early, but the trains were stopped.' }
      ],
      mistakes: [
        { wrong: 'せっかく料理を作ったのに、みんなが全部食べた。(it went well)', right: '料理を作ったら、みんなが全部食べてくれた。', why: 'のに announces a let-down, so it cannot lead to a happy ending. When it went well, drop のに, and せっかく with it.' }
      ],
      patterns: ['せっかく']
    },
    {
      slug: 'kesshite',
      title: '決して〜ない',
      pattern: '決して + negative',
      category: 'adverb',
      meaningShort: '"Never, ever": a firm promise or belief. Needs a negative.',
      explanation: `You are making a promise to your family: you will never lie to them. Saying 私はうそを言わない is fine, but it sounds like a habit, not a vow. You want a word that puts weight on the "never".

You have **ぜんぜん** from N5, as in 私はぜんぜんうそを言わない. "I do not lie at all." It is a firm "not at all", and it needs a negative at the end. **決して** also needs a negative, and it also stands in front of the verb. The difference is the feeling. 私は決してうそを言わない. "I will never lie." It is a promise, or a belief held with the whole of one's weight.

決して is an adverb, so it has no ending and takes no particle. The verb behind it is in the negative: 言わない, 忘れません, あきらめない. Without the negative, it makes no sense.

You can now give a firm "never" in a sentence. It is the word of promises, of principles, and of people describing someone they respect.`,
      nuance: '決して is strong. It is for a promise or a belief about a person or a thing, not for a plain fact like "I do not drink coffee". It is written and spoken, and it is rarely used for small things.',
      buildsOn: 'n5:zenzen',
      bridge: 'ぜんぜん: not at all. 決して: never, said as a promise or a firm belief. Both need a negative.',
      before: { t: '私はぜんぜんうそを言わない。', r: 'わたし わ ぜんぜん うそ お いわない。', e: 'I do not lie at all.' },
      after: { t: '私は決してうそを言わない。', r: 'わたし わ けっして うそ お いわない。', e: 'I will never tell a lie.' },
      formations: [
        { attachesTo: 'verb-negative', rule: '決して + negative', example: '決して言わない' }
      ],
      examples: [
        { t: 'この仕事は決して簡単ではない。', r: 'この しごと わ けっして かんたん で わ ない。', e: 'This job is by no means easy.' },
        { t: '私は決してあきらめない。', r: 'わたし わ けっして あきらめない。', e: 'I will never give up.' },
        { t: 'ケンは決して人の悪口を言わない。', r: 'けん わ けっして ひと の わるぐち お いわない。', e: 'Ken never speaks ill of anyone.' },
        { t: 'あの日のことは、決して忘れません。', r: 'あの ひ の こと わ、 けっして わすれません。', e: 'I will never forget that day.' }
      ],
      mistakes: [
        { wrong: '決して分からない。(you cannot follow the lesson at all)', right: 'ぜんぜん分からない。', why: '決して is a firm "never", a promise or belief. For a plain "not at all", ぜんぜん is the word.' },
        { wrong: '私は決してうそを言う。', right: '私は決してうそを言わない。', why: '決して always needs a negative at the end of the sentence.' }
      ],
      patterns: ['決して']
    },
    {
      slug: 'mettani',
      title: 'めったに〜ない',
      pattern: 'めったに + negative',
      category: 'adverb',
      meaningShort: '"Hardly ever": a negative that stands for "very rarely".',
      explanation: `Someone asks whether your father cooks. He does, but only on special days, so rarely that the family remarks on it. You can say 父はたまに料理をする, "now and then". That sounds too frequent for what you mean. You want to say he almost never does.

You know **たまに** from the frequency words of N5: "now and then", with a positive verb. 父はたまに料理をする. The next step down the scale is **めったに**: 父はめったに料理をしない. "My father hardly ever cooks." The word takes a negative verb, just as 決して and ぜんぜん do, and the negative is what gives it its meaning.

The pair is worth keeping in your head. たまに + positive: once in a while it happens. めったに + negative: it almost never happens. The facts are close, but the sentences are built in opposite ways.

You can now describe the quiet end of the scale. It is the word for habits that are rare, and for events that are rare too: 雪はめったに降らない.`,
      nuance: 'めったに always goes with a negative. 〜ことはめったにない is also common: そんなことはめったにない, "that hardly ever happens". It is written and spoken.',
      buildsOn: 'n5:frequency-adverbs',
      bridge: 'たまに is "now and then" with a positive verb. めったに is "hardly ever" and needs a negative one.',
      before: { t: '父はたまに料理をする。', r: 'ちち わ たまに りょうり お する。', e: 'My father cooks now and then.' },
      after: { t: '父はめったに料理をしない。', r: 'ちち わ めったに りょうり お しない。', e: 'My father hardly ever cooks.' },
      formations: [
        { attachesTo: 'verb-negative', rule: 'めったに + negative', example: 'めったにしない' }
      ],
      examples: [
        { t: '私はめったに映画を見ない。', r: 'わたし わ めったに えいが お みない。', e: 'I hardly ever watch films.' },
        { t: '姉はめったに怒らない。', r: 'あね わ めったに おこらない。', e: 'My older sister hardly ever gets angry.' },
        { t: 'この町ではめったに雪が降らない。', r: 'この まち で わ めったに ゆき が ふらない。', e: 'It hardly ever snows in this town.' },
        { t: 'マリアはめったに遅れない。', r: 'まりあ わ めったに おくれない。', e: 'Maria is hardly ever late.' }
      ],
      mistakes: [
        { wrong: '父はめったに料理をする。(he cooks now and then)', right: '父はたまに料理をする。', why: 'めったに needs a negative verb. For "now and then" with a positive verb, たまに is the word.' }
      ],
      patterns: ['めったに']
    }
  ]
}

export default chapter
