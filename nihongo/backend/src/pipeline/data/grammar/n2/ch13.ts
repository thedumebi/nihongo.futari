import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 13,
  title: 'Excuses and explanations',
  arc: 'から and ので give a reason. They can\'t make an excuse, explain where a name came from, or put a reason on a sign.',
  lessons: [
    {
      slug: 'mono-dakara',
      title: '〜ものだから',
      pattern: 'Plain form + ものだから',
      category: 'expression',
      register: 'casual',
      meaningShort: '"It was because, you see": a reason offered as an excuse.',
      explanation: `You arrive twenty minutes late to a meeting, and everyone is looking at you. You do not want to sound as if you are reporting the news. You want to say that it was out of your hands, and that you are sorry.

You know **ので** from N5: a reason given coolly, as a fact. 電車が遅れたので、遅刻した. "The train was late, so I was late." The sentence is true, and it sounds like a note on a timetable. It does not sound like a person who feels bad.

**ものだから** puts the same reason in a softer, more pleading voice. 電車が遅れたものだから、遅刻した. "The thing is, the train was late, so I was late." The first part takes the plain form: 遅れた, 急いでいる, 忙しい. A な-adjective and a noun take な, 静かなものだから. It is how you give an explanation that is also an excuse, a little apologetic and a little defensive. It appears most in apologies and explanations to people you owe an answer. In casual talk it becomes **もんだから**. In polite speech it is **ものですから**.

Now you can explain yourself in the way people expect to be explained to.`,
      nuance: 'ものだから is for an excuse, so the result is something you regret or that needs explaining. It is not used for a plain, happy fact, and it cannot be followed by a request or a suggestion. It is spoken language. In a report, use ため.',
      buildsOn: 'n5:node',
      bridge: 'ので gives a reason coolly. ものだから offers it as an excuse: it was out of my hands, you see.',
      before: { t: '電車が遅れたので、遅刻した。', r: 'でんしゃ が おくれた ので、 ちこく した。', e: 'The train was late, so I was late.' },
      after: { t: '電車が遅れたものだから、遅刻した。', r: 'でんしゃ が おくれた ものだから、 ちこく した。', e: 'The thing is, the train was late, so I was late.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + ものだから', example: '遅れたものだから' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ものだから', example: '忙しいものだから' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なものだから', example: '静かなものだから' }
      ],
      examples: [
        { t: 'すみません、道が混んでいたものだから、遅くなりました。', r: 'すみません、 みち が こんで いた ものだから、 おそく なりました。', e: 'I am sorry. The roads were crowded, so I am late.' },
        { t: '急いでいたものだから、傘を忘れてしまった。', r: 'いそいで いた ものだから、 かさ お わすれて しまった。', e: 'I was in a hurry, you see, so I forgot my umbrella.' },
        { t: '子どもが泣きやまないものだから、電話に出られなかった。', r: 'こども が なきやまない ものだから、 でんわ に でられなかった。', e: 'The child would not stop crying, so I could not answer the phone.' },
        { t: 'とてもおもしろかったものだから、つい笑ってしまった。', r: 'とても おもしろかった ものだから、 つい わらって しまった。', e: 'It was so amusing that I could not help laughing.' }
      ],
      mistakes: [
        { wrong: '明日は休みなものだから、遊びに行こう。(a plain reason, not an excuse)', right: '明日は休みなので、遊びに行こう。', why: 'ものだから is an excuse for something that went wrong. For a plain reason leading to a suggestion, ので.' },
        { wrong: 'すみません、電車が遅れたものだから、少し待ってください。', right: 'すみません、電車が遅れたので、少し待ってください。', why: 'ものだから explains something that has already gone wrong. It does not lead to a request: use ので.' }
      ],
      patterns: ['ものだから', 'ものですから', 'もんだから']
    },
    {
      slug: 'koto-kara',
      title: '〜ことから',
      pattern: 'Plain form + ことから',
      category: 'expression',
      register: 'written',
      meaningShort: '"From the fact that": how a name or a conclusion came about.',
      explanation: `A guidebook explains why a town is called Fujimi. It does not say the town is lovely. It says there is a reason for the name, and the reason is a fact anyone can check. You want that voice.

You know **から** from N5: because. 富士山が見えるから、この町は富士見という. It gives a reason, and it can be a casual remark.

**ことから** makes the reason a whole fact, wrapped in こと and held out as evidence. 富士山が見えることから、この町は富士見と呼ばれている. "From the fact that you can see Mount Fuji, this town is called Fujimi." The first part is a plain-form clause with こと. The second part is usually a name, a nickname, a conclusion or a guess: 呼ばれている, と言われる, とわかった, と考えた.

It is the voice of guidebooks, news and detective reports. It sets out the evidence, then the conclusion. Use it to explain where something comes from, or how you reached an idea.

Now you can tell the story behind a name and show the clue that led to a conclusion.`,
      nuance: 'ことから works best when the result is a name, a naming or a deduction. For a plain cause and effect, から or ので is more natural. It is written, so it is rare in casual speech.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から after a whole fact wrapped in こと: "from the fact that". Used for how a name or a conclusion came about.',
      before: { t: '富士山が見えるから、この町は富士見という。', r: 'ふじさん が みえる から、 この まち わ ふじみ と いう。', e: 'Because you can see Mount Fuji, this town is called Fujimi.' },
      after: { t: '富士山が見えることから、この町は富士見と呼ばれている。', r: 'ふじさん が みえる こと から、 この まち わ ふじみ と よばれて いる。', e: 'From the fact that Mount Fuji can be seen, this town is called Fujimi.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + ことから', example: '見えることから' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なことから', example: '有名なことから' }
      ],
      examples: [
        { t: '桜がたくさんあることから、この道は桜通りと呼ばれている。', r: 'さくら が たくさん ある こと から、 この みち わ さくらどおり と よばれて いる。', e: 'Because there are many cherry trees, this road is called Cherry Avenue.' },
        { t: '足あとが残っていたことから、昨夜だれかが入ったとわかった。', r: 'あしあと が のこって いた こと から、 さくや だれか が はいった と わかった。', e: 'From the footprints left behind, it was clear that someone came in last night.' },
        { t: 'かばんに名前が書いてあったことから、持ち主がすぐにわかった。', r: 'かばん に なまえ が かいて あった こと から、 もちぬし が すぐ に わかった。', e: 'Because the bag had a name written on it, the owner was found at once.' },
        { t: '名字が同じことから、二人は兄弟だと思われた。', r: 'みょうじ が おなじ こと から、 ふたり わ きょうだい だ と おもわれた。', e: 'Because they had the same family name, the two were thought to be brothers.' }
      ],
      mistakes: [
        { wrong: '富士山が見えるから、この町は富士見と呼ばれている。(explaining the origin of a name in a guidebook)', right: '富士山が見えることから、この町は富士見と呼ばれている。', why: 'から is a plain "because". To set a fact out as the evidence for a name or a conclusion, use ことから.' },
        { wrong: '雨が降ることから、傘を持って行こう。', right: '雨が降るから、傘を持って行こう。', why: 'ことから leads to a name or a conclusion. A plain reason for a suggestion is から.' }
      ],
      patterns: ['ことから']
    },
    {
      slug: 'koto-dashi',
      title: '〜ことだし',
      pattern: 'Plain form + ことだし',
      category: 'expression',
      register: 'casual',
      meaningShort: '"Seeing that": a reason that leads to a suggestion or a decision.',
      explanation: `The rain has stopped, and you are standing by the door with a friend. You do not need to prove anything. You only want to point at the reason and suggest what to do next.

You know **し** from N4: it gives one reason and hints that there are others. 雨もやんだし、出かけよう. "The rain has stopped (among other things), so let's go out." It is light and a little loose.

**ことだし** carries the same hint with more weight. 雨もやんだことだし、出かけよう. "Now that the rain has stopped, let's go out." The こと turns the first part into a fact the two of you share, and だし carries the open-ended list from し. It is a reason that sounds settled, and it leads into a suggestion or a decision: 〜しよう, 〜ましょう, 〜することにした.

Use plain forms in front: やんだ, いい, している. It sits in the middle of talk, warm and reasonable, the way people agree what to do next.

Now you can give a reason that moves the group to act.`,
      nuance: 'ことだし is for reasons that lead to a suggestion, a decision or a request. It is not for plain facts. 「雨がやんだことだし、道がぬれている」 sounds odd. It is spoken and friendly.',
      buildsOn: 'n4:shi',
      bridge: 'し gives a reason and hints at more. ことだし is the same hint with more weight, leading to a suggestion or decision.',
      before: { t: '雨もやんだし、出かけよう。', r: 'あめ も やんだ し、 でかけよう。', e: 'The rain has stopped, so let\'s go out.' },
      after: { t: '雨もやんだことだし、出かけよう。', r: 'あめ も やんだ こと だ し、 でかけよう。', e: 'Now that the rain has stopped, let\'s go out.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + ことだし', example: 'やんだことだし' }
      ],
      examples: [
        { t: '皆そろったことだし、そろそろ始めましょうか。', r: 'みな そろった こと だ し、 そろそろ はじめましょう か。', e: 'Everyone is here, so shall we start?' },
        { t: '天気もいいことだし、公園まで歩いて行かない？', r: 'てんき も いい こと だ し、 こうえん まで あるいて いかない？', e: 'The weather is nice, so shall we walk to the park?' },
        { t: '彼も反省していることだし、今回は許してあげよう。', r: 'かれ も はんせい して いる こと だ し、 こんかい わ ゆるして あげよう。', e: 'He is sorry, so let\'s forgive him this time.' },
        { t: '暗くなってきたことだし、今日はもう帰りましょう。', r: 'くらく なって きた こと だ し、 きょう わ もう かえりましょう。', e: 'It is getting dark, so let\'s go home for today.' }
      ],
      mistakes: [
        { wrong: 'この店は安いことだし、おいしい。', right: 'この店は安いし、おいしい。', why: 'し can line up facts side by side. ことだし gives one settled reason and leads to a suggestion or a decision.' },
        { wrong: '雨がやんだことだし、道がかわいてきた。(a plain result)', right: '雨がやんだので、道がかわいてきた。', why: 'ことだし leads to a suggestion or a decision. For a plain result, ので.' }
      ],
      patterns: ['ことだし']
    },
    {
      slug: 'no-koto-dakara',
      title: '〜のことだから',
      pattern: 'Noun + の + ことだから',
      category: 'expression',
      meaningShort: '"Knowing him": a reason drawn from a person\'s well-known character.',
      explanation: `Your friend Ken has not arrived yet, but nobody is worried. They all say the same thing: he is a serious man, and he will turn up. The reason is not something Ken has done. It is Ken himself.

You know **から** from N5: because. 彼は真面目だから、必ず来るだろう. "He is serious, so he will surely come." The reason is a fact about him.

**のことだから** turns the reason into who he is, as everyone knows him. 真面目な彼のことだから、必ず来るだろう. "Knowing how serious he is, he will surely come." The person, with の, comes in front of ことだから. It says that what follows is a guess drawn from the person's character, and that the speaker and the listener both know that character.

The second part is a guess or an expectation: だろう, はずだ, に違いない. It is for people whose habits you know well. Do not use it for a stranger or for a thing: the speaker must know the person.

Now you can predict what someone will do from who they are.`,
      nuance: 'のことだから needs a person (or a group) whom you both know. 「雨のことだから」 is odd, since rain has no character. What follows is an expectation, not a fact, so it is often だろう, はずだ or に違いない.',
      buildsOn: 'n5:kara-reason',
      bridge: 'A reason drawn from a person\'s well-known character: "knowing him".',
      before: { t: '彼は真面目だから、必ず来るだろう。', r: 'かれ わ まじめ だ から、 かならず くる だろう。', e: 'He is serious, so he will surely come.' },
      after: { t: '真面目な彼のことだから、必ず来るだろう。', r: 'まじめ な かれ の こと だから、 かならず くる だろう。', e: 'Knowing how serious he is, he will surely come.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person + の + ことだから', example: '彼のことだから' }
      ],
      examples: [
        { t: '時間にきびしいケンのことだから、もう駅で待っているはずだ。', r: 'じかん に きびしい けん の こと だから、 もう えき で まって いる はず だ。', e: 'Knowing how strict Ken is about time, he must already be waiting at the station.' },
        { t: 'あの先生のことだから、宿題をたくさん出すに違いない。', r: 'あの せんせい の こと だから、 しゅくだい お たくさん だす に ちがいない。', e: 'Knowing that teacher, he will certainly set a lot of homework.' },
        { t: '準備のいいマリアのことだから、忘れ物はないと思う。', r: 'じゅんび の いい まりあ の こと だから、 わすれもの わ ない と おもう。', e: 'Knowing how well prepared Maria is, I do not think she has forgotten anything.' },
        { t: '努力家のアンナのことだから、最後まであきらめないだろう。', r: 'どりょくか の あんな の こと だから、 さいご まで あきらめない だろう。', e: 'Knowing how hard Anna works, she will not give up until the end.' }
      ],
      mistakes: [
        { wrong: '雨のことだから、傘を持って行こう。', right: '雨だから、傘を持って行こう。', why: 'のことだから draws on a person\'s character. For a plain reason such as the weather, から.' },
        { wrong: '真面目な彼ことだから、必ず来るだろう。', right: '真面目な彼のことだから、必ず来るだろう。', why: 'The person is joined to ことだから by の.' }
      ],
      patterns: ['のことだから']
    },
    {
      slug: 'ni-tsuki',
      title: '〜につき',
      pattern: 'Noun + につき',
      category: 'expression',
      register: 'written',
      meaningShort: '"Because of": the reason on a notice or a sign.',
      explanation: `You see a paper taped to a shop door. It does not say sorry, and it does not explain at length. It says that the shop is shut, and it gives the reason in one short phrase. You want to write one like it.

You know **ため** from N4: a formal cause. 工事中のため、休みます. "Because of the works, we are closed." That already sounds like a notice.

**につき** is the cause as it appears on a sign. 工事中につき、休みます. "Closed due to works." Put it after a noun, and write the result after it. No の, no extra words. A notice has to be short, and につき is built for that. You will see it as 改装中につき, 満車につき, 雨天につき, 定休日につき.

It is used for the reasons that notices give: a state (満車), a time (定休日), a place being used (会議中). It is a formal written habit, so you will meet it far more than you say it.

Now you can read the signs in a shop or a car park, and write one.`,
      nuance: 'につき follows a noun, not a verb or an adjective. 「頭が痛いにつき、帰ります」 is wrong. It sits on notices, in business letters and on signs, and it is not used for a personal excuse. You will also see につき meaning "per": 一人につき千円. That is a different use; the number in front tells you which.',
      buildsOn: 'n4:tame-ni-cause',
      bridge: 'ため gives a formal cause. につき is the cause on a notice or a sign.',
      before: { t: '工事中のため、休みます。', r: 'こうじちゅう の ため、 やすみます。', e: 'We are closed because of the works.' },
      after: { t: '工事中につき、休みます。', r: 'こうじちゅう に つき、 やすみます。', e: 'Closed due to works.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + につき', example: '工事中につき' }
      ],
      examples: [
        { t: '駐車場は満車につき、しばらくお待ちください。', r: 'ちゅうしゃじょう わ まんしゃ に つき、 しばらく お まち ください。', e: 'The car park is full, so please wait a while.' },
        { t: '雨天につき、試合は中止します。', r: 'うてん に つき、 しあい わ ちゅうし します。', e: 'Due to rain, the match is cancelled.' },
        { t: '本日は定休日につき、お休みします。', r: 'ほんじつ わ ていきゅうび に つき、 おやすみ します。', e: 'Today is a regular holiday, so we are closed.' },
        { t: '会議中につき、お静かにお願いします。', r: 'かいぎちゅう に つき、 おしずか に おねがい します。', e: 'A meeting is in progress, so please be quiet.' }
      ],
      mistakes: [
        { wrong: '台風が近づいているにつき、休校します。', right: '台風が近づいているため、休校します。', why: 'ため can follow a whole clause. につき takes a noun only: 台風接近につき.' },
        { wrong: '頭が痛いにつき、先に帰ります。(telling a colleague)', right: '頭が痛いので、先に帰ります。', why: 'につき follows a noun and sits on notices. A personal reason with a verb or adjective takes ので.' }
      ],
      patterns: ['につき']
    }
  ]
}

export default chapter
