import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 17,
  title: 'Spotlights',
  arc: 'も, は and だけ can mark a word. You can\'t yet say "even", "this of all things" or "not only".',
  lessons: [
    {
      slug: 'sae',
      title: '〜さえ (even)',
      pattern: 'Noun / Verb + こと + さえ',
      category: 'particle',
      meaningShort: '"Even": the extreme case, the last one you would expect.',
      explanation: `You have a terrible cold, and you want to tell a friend how bad it is. 食べられない is true, but it is only one thing. You want to say it is so bad that even the easiest thing, drinking water, is out of reach.

You already know も. It adds one more: のどが痛くて、ご飯も食べられない. Rice and then something else. **さえ** does not add one more, it picks the most extreme case and puts it in the light: のどが痛くて、水さえ飲めない. If even water is impossible, then everything harder is certainly impossible too. も can already say this: 水も飲めない is good Japanese. さえ is sharper and points at the extreme case alone.

さえ sits where the を or が would be, and it replaces them: 水を飲めない becomes 水さえ飲めない. It follows a noun. After a verb, add こと first: 食べることさえできない. The sentence that follows is usually negative, since the point is how bad things are.

Now you can say "not even", and you can show a situation at its worst by naming the smallest thing that has failed.`,
      nuance: 'Before it, name the lowest bar, the easiest case: 名前さえ書けない, "cannot even write the name". Positive sentences exist too (子どもさえ知っている), and then the point is that the thing is so well known that even a child knows it.',
      buildsOn: 'n5:mo-particle',
      bridge: 'も adds one more. さえ adds the extreme case, the last one you would expect.',
      before: { t: 'のどが痛くて、ご飯も食べられない。', r: 'のど が いたくて、 ごはん も たべられない。', e: 'My throat hurts, and I cannot eat rice either.' },
      after: { t: 'のどが痛くて、水さえ飲めない。', r: 'のど が いたくて、 みず さえ のめない。', e: 'My throat hurts so much that I cannot even drink water.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + さえ (replaces を and が)', example: '水さえ' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + こと + さえ', example: '食べることさえ' }
      ],
      examples: [
        { t: '忙しくて、休む時間さえありません。', r: 'いそがしくて、 やすむ じかん さえ ありません。', e: 'I am so busy that I do not even have time to rest.' },
        { t: 'この話は、子どもさえ知っている。', r: 'この はなし わ、 こども さえ しって いる。', e: 'Even children know this story.' },
        { t: '弟は、まだ自分の名前さえ書けない。', r: 'おとうと わ、 まだ じぶん の なまえ さえ かけない。', e: 'My little brother cannot even write his own name yet.' },
        { t: '雨が強くて、前さえ見えなかった。', r: 'あめ が つよくて、 まえ さえ みえなかった。', e: 'The rain was so heavy that I could not even see ahead.' }
      ],
      mistakes: [
        { wrong: 'ケンさえ来た。(Ken is one more friend who came, nothing surprising)', right: 'ケンも来た。', why: 'さえ marks the last case you would expect. For one more, nothing surprising, use も.' },
        { wrong: 'のどが痛くて、水さえを飲めない。', right: 'のどが痛くて、水さえ飲めない。', why: 'さえ takes the place of を and が, so nothing sits between it and the verb.' }
      ],
      patterns: ['さえ']
    },
    {
      slug: 'sae-ba',
      title: '〜さえ〜ば',
      pattern: 'Noun + さえ + Verb ば',
      category: 'particle',
      meaningShort: '"As long as there is just this": the one thing needed.',
      explanation: `Your friend is worried about a long hike. You want to say that you need almost nothing, just one thing, and everything else will be fine. You know さえ for the lowest case, and you know ば for "if". Together they should say it.

You already know 水さえ飲めない, "cannot even drink water". The same さえ points at the smallest thing. Now join it to an if-clause. 水さえあれば、大丈夫だ. "As long as there is water, it will be fine." さえ names the one thing, ば says "if", and the second half says what follows once that one thing is there.

The shape is fixed: the noun with さえ, then the ば form of a verb or adjective, then the result. 天気さえよければ, "as long as the weather is good". It also fits a verb: 薬を飲みさえすれば, "just by taking the medicine".

Now you can name the single condition that decides everything: all it takes is time, money, a ticket or a good night's sleep.`,
      nuance: 'The tone is often wistful or hopeful: お金さえあれば means "if only I had money". Use it when you want to point at one missing piece and say that it would settle the rest.',
      buildsOn: 'sae',
      bridge: 'さえ with ば names the one thing needed: "as long as there is just this".',
      before: { t: 'のどが痛くて、水さえ飲めない。', r: 'のど が いたくて、 みず さえ のめない。', e: 'My throat hurts so much that I cannot even drink water.' },
      after: { t: '水さえあれば、大丈夫だ。', r: 'みず さえ あれば、 だいじょうぶ だ。', e: 'As long as there is water, it will be fine.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + さえ + ば form', example: '水さえあれば' },
        { attachesTo: 'i-adj', rule: 'い-adjective: stem + ければ, after さえ', example: '天気さえよければ' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + さえすれば', example: '飲みさえすれば' }
      ],
      examples: [
        { t: '天気さえよければ、明日出かけます。', r: 'てんき さえ よければ、 あした でかけます。', e: 'As long as the weather is good, we will go out tomorrow.' },
        { t: 'お金さえあれば、あの車が買えるのに。', r: 'おかね さえ あれば、 あの くるま が かえる のに。', e: 'If only I had money, I could buy that car.' },
        { t: '時間さえあれば、日本語の勉強ができる。', r: 'じかん さえ あれば、 にほんご の べんきょう が できる。', e: 'As long as I have time, I can study Japanese.' },
        { t: '薬を飲みさえすれば、よくなりますよ。', r: 'くすり お のみ さえ すれば、 よく なります よ。', e: 'As long as you take the medicine, you will get better.' }
      ],
      mistakes: [
        { wrong: '水さえ、大丈夫だ。(you mean that water is all you need)', right: '水さえあれば、大丈夫だ。', why: 'さえ alone points at the lowest case. To say "this one thing is enough", it needs ば after it.' },
        { wrong: '天気がさえよければ、行ける。', right: '天気さえよければ、行ける。', why: 'さえ takes the place of が. Nothing sits between the noun and さえ.' }
      ],
      patterns: ['さえあれば', 'さえよければ', 'さえすれば']
    },
    {
      slug: 'made-even',
      title: '〜まで (even)',
      pattern: 'Noun + まで',
      category: 'particle',
      meaningShort: '"Even": the list runs as far as this unlikely one.',
      explanation: `You are telling a friend about a hard test. Everyone got the last question wrong, and in the end even the teacher did. 先生が答えを間違えた is true, but it does not carry the surprise of reaching that person at the end of the list.

You already know まで from 駅まで歩いた, "as far as the station". まで marks where something runs to. A list of people can run to a point as well: 子どもが間違えた, 学生が間違えた, and the line goes on until it reaches 先生. Put まで on that last person: 先生まで答えを間違えた. "Even the teacher got the answer wrong."

It works on the same ground as さえ, and in many sentences you can swap them. The difference is that まで has a direction, a reaching from the nearer to the further. The person marked by まで is the one you least expected to be on the list. まで is most at home in positive sentences, where things pile up. さえ leans to negative ones, where even the easiest thing fails.

Now you can say "even" when something has spread further than you thought: a rumour, a mistake, a cold.`,
      nuance: 'After a place, まで is still "as far as". After a person or a thing that you did not expect to be included, it means "even". さえ points at the smallest or easiest case, and まで points at the furthest one. まで can also follow a verb, as in 雨が降るまで, "until it rains", which is a different use.',
      buildsOn: 'n5:kara-made',
      bridge: 'まで is "as far as". Here the list of people or things runs as far as this unlikely one.',
      before: { t: '駅まで歩いた。', r: 'えき まで あるいた。', e: 'I walked as far as the station.' },
      after: { t: '先生まで答えを間違えた。', r: 'せんせい まで こたえ お まちがえた。', e: 'Even the teacher got the answer wrong.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + まで (the furthest case on the list)', example: '先生まで' }
      ],
      examples: [
        { t: '社長まで会議に来ました。', r: 'しゃちょう まで かいぎ に きました。', e: 'Even the president came to the meeting.' },
        { t: '友だちまで私のことを笑った。', r: 'ともだち まで わたし の こと お わらった。', e: 'Even my friends laughed at me.' },
        { t: '雨が降って、風まで強くなってきた。', r: 'あめ が ふって、 かぜ まで つよく なって きた。', e: 'It rained, and the wind began to get strong as well.' },
        { t: '山の上は寒くて、水まで凍っていた。', r: 'やま の うえ わ さむくて、 みず まで こおって いた。', e: 'It was so cold on the mountain that even the water was frozen.' }
      ],
      mistakes: [
        { wrong: '駅まで先生が来た。(you mean even the teacher turned up)', right: '先生まで来た。', why: 'After a place, まで is "as far as". To say "even" you put it on the surprising person.' },
        { wrong: '先生までに答えを間違えた。', right: '先生まで答えを間違えた。', why: 'This まで takes no に. It stands where the が or を would be.' }
      ],
      patterns: ['まで答え', 'まで会議', 'まで私', 'まで強く', 'まで凍']
    },
    {
      slug: 'koso',
      title: '〜こそ',
      pattern: 'Noun + こそ',
      category: 'particle',
      meaningShort: '"This one, and no other": it picks the very one.',
      explanation: `You have taken the exam three times, and each time you have failed. Now the fourth time is near, and you want to say that this time is the one, in a way that shows you mean it. 今年は合格したい is only a wish.

You already know は. It says "as for this one": 今年は合格したい. **こそ** takes the same slot and presses harder: 今年こそ合格したい. "This year, and no other, I want to pass." It picks out one thing and stands it against all the others, usually against the times that failed before.

こそ goes straight after the word it stresses, and it can follow a time, a person or a thing: 今度こそ, あなたこそ. The most famous use is the set phrase こちらこそ, "no, it is I who should thank you", where you push the thanks back to the other person.

Now you can say "this time, for sure" and "no, it is you who...", two things that polite speakers say all the time.`,
      nuance: 'こそ is a statement of will or of correction. 今年こそ is about a resolution. こちらこそ is about turning a compliment or an apology around. It is not used with a plain fact: 今日こそ雨だ does not mean anything unless you are contradicting someone.',
      buildsOn: 'n5:wa-particle',
      bridge: 'は: as for this one. こそ: this one, and no other.',
      before: { t: '今年は合格したい。', r: 'ことし わ ごうかく したい。', e: 'This year I want to pass.' },
      after: { t: '今年こそ合格したい。', r: 'ことし こそ ごうかく したい。', e: 'This year, of all years, I want to pass.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + こそ', example: '今年こそ' }
      ],
      examples: [
        { t: '今度こそ、勝ちたい。', r: 'こんど こそ、 かちたい。', e: 'This time, for sure, I want to win.' },
        { t: '今日こそ、早く寝よう。', r: 'きょう こそ、 はやく ねよう。', e: 'Tonight, for sure, I will go to bed early.' },
        { t: 'こちらこそ、よろしくお願いします。', r: 'こちら こそ、 よろしく おねがいします。', e: 'No, it is I who should say that: nice to meet you.' },
        { t: 'あなたこそ、疲れているでしょう。', r: 'あなた こそ、 つかれて いる でしょう。', e: 'You are the one who must be tired.' }
      ],
      mistakes: [
        { wrong: '今年は合格したい。(you have failed three times and this time you mean it)', right: '今年こそ合格したい。', why: 'は only says "as for this year". こそ picks this year out from all the failed ones.' },
        { wrong: '今度こそに勝ちたい。', right: '今度こそ勝ちたい。', why: 'こそ takes the place of the particle and nothing follows it.' }
      ],
      patterns: ['こそ']
    },
    {
      slug: 'kara-koso',
      title: '〜からこそ',
      pattern: 'Plain form + からこそ',
      category: 'expression',
      meaningShort: '"Precisely because": this reason, and no other.',
      explanation: `A father is telling his daughter off, and she is angry. He says that he is saying all this because he cares about her. That is a reason, and it might seem to point the other way: when you like someone, you might expect to go easy on them.

You already know こそ: it picks out one thing and stands it against the rest. And you know から, "because". Put こそ on the reason, and you get **からこそ**. 好きだから、注意する is a plain reason. 好きだからこそ、注意する says "it is for this very reason, because I like you, and no other, that I warn you".

The shape is plain: a plain form, then からこそ, then the result. 大切だからこそ, 心配だからこそ. The result is often a firm decision or a hard action, and it is common in speech and in writing.

Now you can explain a surprising kindness, or a surprising strictness, in a way that makes the reason itself the point.`,
      nuance: 'It is most at home when the reason might seem to point the other way. For a simple reason, plain から or ので is better. 好きだからこそ is stronger than 好きだから: it says that the feeling is the very reason.',
      buildsOn: 'koso',
      bridge: 'Put こそ on a reason: for this very reason, and no other.',
      before: { t: '好きだから、注意する。', r: 'すき だから、 ちゅうい する。', e: 'I like you, so I warn you.' },
      after: { t: '好きだからこそ、注意する。', r: 'すき だから こそ、 ちゅうい する。', e: 'It is precisely because I like you that I warn you.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + からこそ', example: '忙しいからこそ' },
        { attachesTo: 'na-adj', rule: 'な-adjective + だからこそ', example: '心配だからこそ' },
        { attachesTo: 'noun', rule: 'Noun + だからこそ', example: '親だからこそ' }
      ],
      examples: [
        { t: '心配だからこそ、毎日電話するんです。', r: 'しんぱい だから こそ、 まいにち でんわ する ん です。', e: 'It is because I worry that I call every day.' },
        { t: '大切だからこそ、正直に言います。', r: 'たいせつ だから こそ、 しょうじき に いいます。', e: 'It is because it matters that I tell you honestly.' },
        { t: '親だからこそ、子どもに厳しくする。', r: 'おや だから こそ、 こども に きびしく する。', e: 'It is because I am a parent that I am strict with the child.' },
        { t: '忙しいからこそ、休みが大切だ。', r: 'いそがしい から こそ、 やすみ が たいせつ だ。', e: 'It is because one is busy that rest matters.' }
      ],
      mistakes: [
        { wrong: '好きなのでこそ、注意する。', right: '好きだからこそ、注意する。', why: 'こそ goes on から, never on ので.' }
      ],
      patterns: ['からこそ']
    },
    {
      slug: 'dake-de-naku',
      title: '〜だけでなく',
      pattern: 'Plain form / Noun + だけでなく',
      category: 'expression',
      meaningShort: '"Not only": it does not stop at one.',
      explanation: `You are introducing a friend, and you want to say that he is good at more than one language. 彼は英語だけ話せる would mean that English is all he can speak. You want the opposite, that there is more.

You already know だけ, "only". 彼は英語だけ話せる says he speaks English and stops there. Keep だけ and add でなく: **だけでなく**. でなく is ではない, "is not", in its joining form: "it is not only that, and..." 彼は英語だけでなく、中国語も話せる. "He can speak not only English, but Chinese too." だけ draws a fence round English, and でなく says that the fence is not the end.

The first half can be a noun or a plain form of a verb or an adjective. After a noun, the second item takes も: 中国語も. After an adjective or a verb, も can drop: 安いだけでなく、おいしい.

Now you can add to what you have said, and say that one thing is true and then that another is true as well.`,
      nuance: 'ばかりでなく is the same pattern with ばかり, "nothing but", in place of だけ (you know ばかり from N4: この作文は間違いばかりだ). It is stiffer, and you will meet it in essays and news more than in a chat: 彼は英語ばかりでなく、中国語も話せる.',
      buildsOn: 'n5:dake',
      bridge: 'だけ stops at one. だけでなく says it does not stop there.',
      before: { t: '彼は英語だけ話せる。', r: 'かれ わ えいご だけ はなせる。', e: 'He can speak only English.' },
      after: { t: '彼は英語だけでなく、中国語も話せる。', r: 'かれ わ えいご だけ で なく、 ちゅうごくご も はなせる。', e: 'He can speak not only English but Chinese too.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だけでなく + も', example: '英語だけでなく、中国語も' },
        { attachesTo: 'plain', rule: 'Plain form + だけでなく', example: '安いだけでなく、おいしい' }
      ],
      examples: [
        { t: 'ケンは英語だけでなく、中国語も話せます。', r: 'けん わ えいご だけ で なく、 ちゅうごくご も はなせます。', e: 'Ken speaks not only English but Chinese too.' },
        { t: 'この町は夏だけでなく、冬も楽しいです。', r: 'この まち わ なつ だけ で なく、 ふゆ も たのしい です。', e: 'This town is fun not only in summer but in winter too.' },
        { t: 'きむらさんは歌だけでなく、ダンスも上手です。', r: 'きむら さん わ うた だけ で なく、 だんす も じょうず です。', e: 'Ms Kimura is good not only at singing but at dancing too.' },
        { t: 'この店は安いだけでなく、おいしいです。', r: 'この みせ わ やすい だけ で なく、 おいしい です。', e: 'This shop is not only cheap but good too.' }
      ],
      mistakes: [
        { wrong: '彼は英語だけ、中国語も話せる。', right: '彼は英語だけでなく、中国語も話せる。', why: 'だけ alone closes the door. To open it again you need でなく.' },
        { wrong: '彼は英語だけでなく、中国語話せる。', right: '彼は英語だけでなく、中国語も話せる。', why: 'The added item takes も. Without it, the second half has nothing to be added to.' }
      ],
      patterns: ['だけでなく', 'ばかりでなく']
    },
    {
      slug: 'wa-mochiron',
      title: '〜はもちろん',
      pattern: 'Noun + はもちろん',
      category: 'expression',
      meaningShort: '"Needless to say": the first item goes without saying.',
      explanation: `You are telling a visitor about a park. The children love it, and that is no surprise. What is more interesting is that adults love it too. You do not want to dwell on the children, only to mention them on the way to the adults.

You already know だけでなく, which adds a second item to a first. 子どもだけでなく、大人も楽しめる. It states the first one as a fact that will be added to. **はもちろん** does the same and makes the first one a matter of course: 子どもはもちろん、大人も楽しめる. "Children, of course, and adults too."

もちろん means "of course". After は, the first item is set down as obvious, and the real news arrives with も in the second half. The shape is the same: Noun + はもちろん, then another item with も.

Now you can mention what everybody expects with one light touch, and keep the weight for the surprising second half.`,
      nuance: 'The first item should really be obvious, or it sounds off. The second item is always the one the speaker wants to stress, and it takes も.',
      buildsOn: 'dake-de-naku',
      bridge: 'だけでなく adds a second item. はもちろん adds that the first goes without saying.',
      before: { t: '子どもだけでなく、大人も楽しめる。', r: 'こども だけ で なく、 おとな も たのしめる。', e: 'Not only children but adults can enjoy it.' },
      after: { t: '子どもはもちろん、大人も楽しめる。', r: 'こども わ もちろん、 おとな も たのしめる。', e: 'Children, of course, and adults too, can enjoy it.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + はもちろん + も', example: '子どもはもちろん、大人も' }
      ],
      examples: [
        { t: 'マリアは英語はもちろん、日本語も話せます。', r: 'まりあ わ えいご わ もちろん、 にほんご も はなせます。', e: 'Maria speaks English, of course, and Japanese too.' },
        { t: 'この町は夏はもちろん、冬も人が多い。', r: 'この まち わ なつ わ もちろん、 ふゆ も ひと が おおい。', e: 'This town is crowded in summer, of course, and in winter too.' },
        { t: 'この店は野菜はもちろん、肉も安いです。', r: 'この みせ わ やさい わ もちろん、 にく も やすい です。', e: 'This shop has cheap vegetables, of course, and cheap meat too.' },
        { t: 'ケンは勉強はもちろん、スポーツも得意だ。', r: 'けん わ べんきょう わ もちろん、 すぽーつ も とくい だ。', e: 'Ken is good at his studies, of course, and at sports too.' }
      ],
      mistakes: [
        { wrong: 'ケンは中国語はもちろん、英語も話せる。(Ken grew up in London; his Chinese is the surprise)', right: 'ケンは英語はもちろん、中国語も話せる。', why: 'はもちろん goes on the item everyone expects. The surprise comes second, with も.' }
      ],
      patterns: ['はもちろん']
    },
    {
      slug: 'mo-ba-mo',
      title: '〜も〜ば〜も',
      pattern: 'Noun も + Verb ば + Noun も',
      category: 'expression',
      meaningShort: '"Both A, and B": the ば means "and what is more".',
      explanation: `You are describing a restaurant to a friend, and you want to say that it has a great deal. It has meat, it has fish, and you want to say so in one flowing sentence. You can say この店は肉も魚もある, a plain list.

You already know も〜も, "both, and". 肉も魚もある. Now put a ば in the middle. この店は肉もあれば魚もある. It looks like "if there is meat, there is also fish", but that is not what it says. Here ば does not make a condition. It is a way of stacking: "there is meat, and what is more, there is fish too".

Each half gets its own も, and the verb or adjective in the first half takes the ば form: あれば, よければ, 歌えば. The second half is a plain verb or adjective. Because it lists two things side by side, it reads naturally with opposites or extremes: 高いビルもあれば、古い家もある.

Now you can say that a place or a person has both of two things in one sweep, with a little more rhythm than a plain も〜も.`,
      nuance: 'Both halves need も, and both halves are usually a pair of things that sit side by side, often of different kinds. It is a way of showing the width of something. It does not say that one causes the other.',
      buildsOn: 'n5:mo-mo',
      bridge: 'The ば in the middle is not "if" here. It only says "and what is more".',
      before: { t: 'この店は肉も魚もある。', r: 'この みせ わ にく も さかな も ある。', e: 'This shop has both meat and fish.' },
      after: { t: 'この店は肉もあれば魚もある。', r: 'この みせ わ にく も あれば さかな も ある。', e: 'This shop has meat, and fish too.' },
      formations: [
        { attachesTo: 'verb-ba', rule: 'Noun も + ば form, then Noun も + plain form', example: '肉もあれば魚もある' },
        { attachesTo: 'i-adj', rule: 'い-adjective stem + ければ, then the second half', example: '頭もよければ、性格もいい' }
      ],
      examples: [
        { t: '彼は頭もよければ、心もやさしい。', r: 'かれ わ あたま も よければ、 こころ も やさしい。', e: 'He is clever, and kind-hearted too.' },
        { t: '人生には、いい時もあれば、悪い時もある。', r: 'じんせい に わ、 いい とき も あれば、 わるい とき も ある。', e: 'In life there are good times, and bad times too.' },
        { t: 'この町は、高いビルもあれば、古い家もある。', r: 'この まち わ、 たかい びる も あれば、 ふるい いえ も ある。', e: 'This town has tall buildings, and old houses too.' },
        { t: 'ケンは歌も歌えば、ダンスもする。', r: 'けん わ うた も うたえば、 だんす も する。', e: 'Ken sings, and dances too.' }
      ],
      mistakes: [
        { wrong: 'この店は肉があれば魚もある。(you mean there are both)', right: 'この店は肉もあれば魚もある。', why: 'Each side needs its own も. Without it, ば goes back to meaning "if".' },
        { wrong: 'この店は肉もあれば魚もあれば。', right: 'この店は肉もあれば魚もある。', why: 'Only the first half takes ば. The second half ends in a plain form.' }
      ],
      patterns: ['もあれば', 'もよければ', 'も歌えば']
    }
  ]
}

export default chapter
