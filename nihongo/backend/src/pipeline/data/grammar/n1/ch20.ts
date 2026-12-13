import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 20,
  title: 'How it looks, how it ended',
  arc: 'You can say らしい, がち and だらけ, but you can\'t yet say "it has a touch of spring", "he puts on airs", "smeared with mud", "it came to this" or "roughly that much, I\'d say".',
  lessons: [
    {
      slug: 'meku',
      title: '〜めく',
      pattern: 'Noun + めく',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Taking on the look of": a hint of a quality begins to show.',
      explanation: `It is early March. The wind is still cold, but the light has changed and the buds are out. It is not quite spring, and it is no longer winter. You want a word for the first hint of spring showing through.

You have **らしい** from N3: it says a thing is typical of its kind, as in 春らしい日が続いている. That is a fair report, but it says the season is fully itself. **めく** is gentler. It makes a verb from a noun and says that a touch of that quality has begun to show: 春めいた日が続いている. "Days with a hint of spring continue." めく conjugates like 書く: 春めく, 春めいた, 春めいて.

Only a few nouns take it, so this is a set to learn, not a rule to extend. The set: 春めく, 秋めく, 謎めく, 皮肉めく, 冗談めく, 言い訳めく. It is a written and slightly poetic word.

You can now describe a quality that is only just beginning, and describe it the way a writer would.`,
      nuance: 'めく is a fixed set. Do not invent new ones. 先生めく or 学生めく does not exist. For ordinary nouns, らしい is the safe word. The set is also nearly always used in the て or た form, as 春めいて or 謎めいた.',
      buildsOn: 'n3:rashii-typical',
      bridge: 'らしい says something is typical of its kind. めく says a hint of the quality has begun to show. Only a few nouns take it.',
      before: { t: '春らしい日が続いている。', r: 'はる らしい ひ が つづいて いる。', e: 'The spring-like days continue.' },
      after: { t: '春めいた日が続いている。', r: 'はる めいた ひ が つづいて いる。', e: 'Days with a hint of spring continue.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a small set) + めく', example: '春めく' },
        { attachesTo: 'noun', rule: 'Noun + めいた + Noun', example: '謎めいた表情' }
      ],
      examples: [
        { t: '三月に入り、風も日ざしも春めいてきた。', r: 'さんがつ に はいり、 かぜ も ひざし も はる めいて きた。', e: 'March began, and both the wind and the sunlight have taken on a hint of spring.' },
        { t: '朝晩は冷え込み、街はすっかり秋めいてきた。', r: 'あさばん わ ひえこみ、 まち わ すっかり あき めいて きた。', e: 'Mornings and evenings have turned cold, and the town now has quite the air of autumn.' },
        { t: 'マリアは謎めいた表情をしていた。', r: 'まりあ わ なぞ めいた ひょうじょう お して いた。', e: 'Maria wore a mysterious expression.' },
        { t: '部長は皮肉めいた言い方で、私たちの計画を批判した。', r: 'ぶちょう わ ひにく めいた いいかた で、 わたしたち の けいかく お ひはん した。', e: 'The department head criticised our plan in a sarcastic way.' }
      ],
      mistakes: [
        { wrong: 'ケンは先生めいている。(he is typical of a teacher)', right: 'ケンは先生らしい人だ。', why: 'めく is only for a small set of nouns. For "typical of its kind", らしい is the word that works with any noun.' }
      ],
      patterns: ['めいて', 'めいた']
    },
    {
      slug: 'buru',
      title: '〜ぶる',
      pattern: 'Noun + ぶる',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Putting on airs": acting the part, and the speaker is not impressed.',
      explanation: `A man at the next table speaks to the waiter in a grand voice about wine. He is not an expert. He is playing at being one. You want a word that says he is putting it on, and that you are not taken in.

You have **めく** from the last lesson: a hint of a quality that shows by itself, as in 春めいた日が続いている. The first sentence of the pair is a stepping stone. 大人めいている is grammatical, but you would not say it, so do not treat it as a model. **ぶる** is for a person. It makes a verb from a noun and says someone acts the part, on purpose: 学者ぶる, 大人ぶる, いい人ぶる. The quality is put on, and not owned.

The speaker is never impressed, so the sentence is critical. Common ones are 学者, 大人, 通 and いい人, and the adjective stem 偉 (偉ぶる). It is used in speech and writing.

You can now point at a person who is putting on a show.`,
      nuance: 'ぶる is always about acting. It is not used for a quality that really belongs to someone. About oneself, it is a joke or a confession. If you want a plain "acts like an adult", use 大人のように.',
      buildsOn: 'meku',
      bridge: 'めく happens by itself. ぶる is put on: someone acts the part, and the speaker is not impressed.',
      before: { t: 'ケンの話し方は大人めいている。', r: 'けん の はなしかた わ おとな めいて いる。', e: 'Ken\'s way of speaking has something adult about it.' },
      after: { t: 'ケンは大人ぶっている。', r: 'けん わ おとな ぶって いる。', e: 'Ken is acting all grown-up.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a person type) + ぶる', example: '大人ぶる' },
        { attachesTo: 'noun', rule: 'Noun + ぶった + Noun', example: '学者ぶった話し方' }
      ],
      examples: [
        { t: 'あの人は、いつも学者ぶった話し方をする。', r: 'あの ひと わ、 いつも がくしゃ ぶった はなしかた お する。', e: 'That man always speaks as though he were a scholar.' },
        { t: '通ぶって、ワインの名前をたくさん並べる人がいる。', r: 'つう ぶって、 わいん の なまえ お たくさん ならべる ひと が いる。', e: 'There are people who pose as connoisseurs and reel off lots of wine names.' },
        { t: 'いい人ぶるのはやめて、本当のことを言ってください。', r: 'いい ひと ぶる の わ やめて、 ほんとう の こと お いって ください。', e: 'Stop pretending to be a nice person and tell me the truth.' },
        { t: 'ケンは、偉ぶったところがなくて、誰とでも話す。', r: 'けん わ、 えらぶった ところ が なくて、 だれ と でも はなす。', e: 'Ken has nothing of the grand air about him and talks to anyone.' }
      ],
      mistakes: [
        { wrong: '春ぶった日が続いている。(the weather turned springlike)', right: '春めいた日が続いている。', why: 'ぶる means someone acts the part on purpose. Weather cannot put on airs, so a season takes めく.' }
      ],
      patterns: ['ぶって', 'ぶった']
    },
    {
      slug: 'mamire',
      title: '〜まみれ',
      pattern: 'Noun + まみれ',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Smeared with": the whole surface coated in something dirty.',
      explanation: `The footballers come off the pitch. Their boots, their faces and their shirts are all coated in mud. You have a word for "full of it", but it feels too light. You want the whole surface to be smeared.

You have **だらけ** from N3: full of something, dotted all over, as in くつが泥だらけだ. It paints a picture of lots of it everywhere. **まみれ** is more specific. The thing sticks, and it covers the whole surface: くつが泥まみれだ. The noun is nearly always something that clings and that you would not choose to wear: 泥, 汗, 血, 砂, ほこり, 借金.

It fits things that really smear. A mistake is not smeared on, so 間違いまみれ is wrong. 間違いだらけ is the right one. It lives in news and in vivid writing.

You can now tell the difference between "full of" and "coated in".`,
      nuance: 'まみれ needs a noun that sticks to a surface: 泥, 汗, 血, 砂, ほこり. 借金まみれ is a figure of speech, as debt "coats" a life. For things that are many and no more, だらけ is the word.',
      buildsOn: 'n3:darake',
      bridge: 'だらけ: full of it, dotted all over. まみれ: the whole surface is smeared with something dirty, like mud, sweat or blood.',
      before: { t: 'くつが泥だらけだ。', r: 'くつ が どろ だらけ だ。', e: 'My shoes are covered with mud.' },
      after: { t: 'くつが泥まみれだ。', r: 'くつ が どろ まみれ だ。', e: 'My shoes are smeared all over with mud.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (something that clings) + まみれ', example: '泥まみれ' }
      ],
      examples: [
        { t: '汗まみれになって、最後まで走った。', r: 'あせ まみれ に なって、 さいご まで はしった。', e: 'Drenched in sweat, I ran to the end.' },
        { t: '血まみれの手で、ケンはドアを叩いた。', r: 'ち まみれ の て で、 けん わ どあ お たたいた。', e: 'With bloodied hands, Ken banged on the door.' },
        { t: '子どもたちは、砂まみれで遊んでいた。', r: 'こども たち わ、 すな まみれ で あそんで いた。', e: 'The children were playing, covered in sand.' },
        { t: '借金まみれの生活から抜け出したい。', r: 'しゃっきん まみれ の せいかつ から ぬけだしたい。', e: 'I want to escape from a life buried in debt.' }
      ],
      mistakes: [
        { wrong: '答案が間違いまみれだ。(the answer is full of mistakes)', right: '答案が間違いだらけだ。', why: 'まみれ needs something that smears. Many separate mistakes are not a coat, so だらけ is the word.' }
      ],
      patterns: ['まみれ']
    },
    {
      slug: 'zukume',
      title: '〜ずくめ',
      pattern: 'Noun + ずくめ',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Nothing but": all one kind, from start to finish.',
      explanation: `A man stands at the door in a black coat, black trousers, black hat. Or your year has been a run of good things, one after another, with no bad one at all. You want a word for "all one kind, nothing else".

You have **だらけ** from N3, which is full of something and is usually unwelcome, as in 今年は悪いことだらけだった. **ずくめ** says that everything is of one kind, from the start to the end. The kind can be good: 今年はいいことずくめだった. It describes colour of dress, a run of events or a menu. It does not paint dirt on a surface. It says "nothing but".

The noun is a colour or a kind of thing: 黒, いいこと, 規則, 肉料理. It lives in writing, and the two best-known phrases are 黒ずくめ and いいことずくめ.

You can now describe a whole run of one kind, in a word.`,
      nuance: 'Unlike だらけ, ずくめ is not negative. It says only that everything was of one kind, and it is often good. The noun is usually a colour or a kind of event. It is not used for dirt.',
      buildsOn: 'n3:darake',
      bridge: 'だらけ is usually unwelcome. ずくめ is "nothing but, from start to finish": colours of clothing, or a run of events, often good ones.',
      before: { t: '今年は悪いことだらけだった。', r: 'ことし わ わるい こと だらけ だった。', e: 'This year was full of bad things.' },
      after: { t: '今年はいいことずくめだった。', r: 'ことし わ いい こと ずくめ だった。', e: 'This year was nothing but good things.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a kind or a colour) + ずくめ', example: '黒ずくめ' }
      ],
      examples: [
        { t: '黒ずくめの男が、店の前に立っていた。', r: 'くろ ずくめ の おとこ が、 みせ の まえ に たって いた。', e: 'A man dressed all in black was standing in front of the shop.' },
        { t: '今日の夕食は、肉料理ずくめだった。', r: 'きょう の ゆうしょく わ、 にく りょうり ずくめ だった。', e: 'Today\'s dinner was nothing but meat dishes.' },
        { t: '結婚してから、いいことずくめで、毎日が楽しい。', r: 'けっこん して から、 いい こと ずくめ で、 まいにち が たのしい。', e: 'Since I married, it has been nothing but good things, and every day is fun.' },
        { t: '規則ずくめの寮の生活に、マリアはうんざりした。', r: 'きそく ずくめ の りょう の せいかつ に、 まりあ わ うんざり した。', e: 'Maria got fed up with life in a dormitory that was nothing but rules.' }
      ],
      mistakes: [
        { wrong: '黒だらけの服装で来た。(someone dressed all in black)', right: '黒ずくめの服装で来た。', why: 'だらけ means full of, dotted all over, and usually unwelcome. For all one kind from start to finish, ずくめ is the word.' },
        { wrong: 'くつが泥ずくめだ。(dirt on the surface)', right: 'くつが泥まみれだ。', why: 'ずくめ is not for something smeared on a surface. For mud on a shoe, まみれ is the word.' }
      ],
      patterns: ['ずくめ']
    },
    {
      slug: 'to-mieru',
      title: '〜とみえる',
      pattern: 'Plain form + とみえる',
      category: 'expression',
      register: 'written',
      meaningShort: '"So it would seem": a conclusion drawn from what you can see.',
      explanation: `You step into the classroom. The lights are off and the chairs are tidy. The teacher has clearly gone home, and you did not need anyone to tell you. You want to say that the evidence shows it, and that this is a conclusion you draw.

You have **ように見える** from N3: it reports how something looks, as in ケンは疲れているように見える. It describes what is in front of you. **とみえる** goes one step further. 見える is "can be seen", and とみえる is "it can be seen to be so". It draws a conclusion from the evidence: ケンは疲れているとみえる. "He seems to be tired, to judge from what I can see."

It often takes て and then names the evidence: よほど疲れているとみえて、ずっと眠っていた. "He must be very tired, because he slept the whole time." Plain form goes in front. It is a written voice and sounds slightly old.

You can now say what must be so, because of what you can see.`,
      nuance: 'とみえる is a conclusion about someone else. About yourself it makes no sense, because you do not infer your own state. For how something looks and no more, ように見える or そうに見える is the word.',
      buildsOn: 'n3:you-ni-mieru',
      bridge: 'ように見える reports how it looks. とみえる draws a conclusion from the evidence: "so it would seem".',
      before: { t: 'ケンは疲れているように見える。', r: 'けん わ つかれて いる よう に みえる。', e: 'Ken looks tired.' },
      after: { t: 'ケンは疲れているとみえる。', r: 'けん わ つかれて いる と みえる。', e: 'Ken must be tired, by the look of it.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + とみえる', example: '疲れているとみえる' },
        { attachesTo: 'verb-plain', rule: 'Plain form + とみえて + evidence', example: '降ったとみえて' }
      ],
      examples: [
        { t: 'ケンはよほど疲れているとみえて、電車でずっと眠っていた。', r: 'けん わ よほど つかれて いる と みえて、 でんしゃ で ずっと ねむって いた。', e: 'Ken must have been very tired, for he slept all the way on the train.' },
        { t: '雨が降ったとみえて、道がぬれている。', r: 'あめ が ふった と みえて、 みち が ぬれて いる。', e: 'It seems it has rained, for the road is wet.' },
        { t: '子どもたちは、昨日の遠足がよほど楽しかったとみえる。', r: 'こども たち わ、 きのう の えんそく が よほど たのしかった と みえる。', e: 'The children seem to have enjoyed yesterday\'s outing very much.' },
        { t: '先生はお帰りになったとみえて、教室の電気が消えている。', r: 'せんせい わ おかえり に なった と みえて、 きょうしつ の でんき が きえて いる。', e: 'The teacher seems to have gone home, for the lights in the classroom are off.' }
      ],
      mistakes: [
        { wrong: 'あの人は、まるで学生とみえる。(he only looks like one, and he is not)', right: 'あの人は、まるで学生のように見える。', why: 'とみえる concludes that something really is so. まるで〜ように見える says it only looks that way.' },
        { wrong: '私は眠いとみえる。', right: '私は眠い。', why: 'You know your own state directly, so there is nothing to infer. とみえる is for what you conclude about someone or something else.' }
      ],
      patterns: ['とみえる', 'とみえて']
    },
    {
      slug: 'kirai-ga-aru',
      title: '〜きらいがある',
      pattern: 'Plain present / Noun の + きらいがある',
      category: 'expression',
      register: 'written',
      meaningShort: '"Has a tendency to": a leaning in one\'s character, criticised.',
      explanation: `Your colleague never listens to other views. It is not one afternoon. It is how he is. You want to say that this is a tendency in his character, and you want the sentence to carry a criticism.

You have **がち** from N3: something that often happens, as in 彼は約束を忘れがちだ. It is a plain report of how often. **きらいがある** is a judgement. きらい here is not 嫌い, "dislike". It is an old word for a leaning, a tendency. ある says that the person has it: ケンは人の話を聞かないきらいがある. "Ken has a tendency not to listen to others." The speaker watches from outside and does not approve.

A plain present verb goes in front: 聞かないきらいがある. A noun takes の: 誇張のきらいがある, "has a tendency to exaggerate". It is written, and used in comments, reviews and reports.

You can now point to a flaw of character, in a tone a critic would use.`,
      nuance: 'The きらい has nothing to do with 嫌い, so write it in kana. It is always a criticism, so use it for a flaw. For a neutral tendency, use 傾向がある. がち leans negative too. Do not use it about yourself unless you are confessing.',
      buildsOn: 'n3:gachi',
      bridge: 'がち is something that often happens. きらいがある is a tendency in someone\'s character, seen from outside and criticised.',
      before: { t: 'ケンは約束を忘れがちだ。', r: 'けん わ やくそく お わすれがち だ。', e: 'Ken tends to forget promises.' },
      after: { t: 'ケンは人の話を聞かないきらいがある。', r: 'けん わ ひと の はなし お きかない きらい が ある。', e: 'Ken has a tendency not to listen to what others say.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present + きらいがある', example: '聞かないきらいがある' },
        { attachesTo: 'noun', rule: 'Noun + の + きらいがある', example: '誇張のきらいがある' }
      ],
      examples: [
        { t: 'この会社には、新しい意見を受け入れないきらいがある。', r: 'この かいしゃ に わ、 あたらしい いけん お うけいれない きらい が ある。', e: 'This company has a tendency not to accept new ideas.' },
        { t: '最近の若者は、すぐ結果を求めるきらいがある。', r: 'さいきん の わかもの わ、 すぐ けっか お もとめる きらい が ある。', e: 'Young people these days have a tendency to demand results at once.' },
        { t: 'すずき先生は、生徒を甘やかすきらいがある。', r: 'すずき せんせい わ、 せいと お あまやかす きらい が ある。', e: 'Mr Suzuki has a tendency to spoil his pupils.' },
        { t: 'ケンは、何でも悪く考えるきらいがある。', r: 'けん わ、 なんでも わるく かんがえる きらい が ある。', e: 'Ken has a tendency to think the worst of everything.' }
      ],
      mistakes: [
        { wrong: '雨の日は、電車が遅れるきらいがある。(about the weather and the trains)', right: '雨の日は、電車が遅れがちだ。', why: 'きらいがある is a tendency in a person\'s character, criticised. For something that often happens, use がち.' },
        { wrong: 'ケンは人に親切にするきらいがある。(praise)', right: 'ケンは人に親切にする。', why: 'きらいがある is always a criticism. It cannot carry praise.' }
      ],
      patterns: ['きらいがある']
    },
    {
      slug: 'shimatsu-da',
      title: '〜始末だ',
      pattern: 'Plain present verb + 始末だ',
      category: 'expression',
      register: 'written',
      meaningShort: '"It ended up like this": the sorry result, as the last word.',
      explanation: `A man gambled for years. He sold his car, then his house, and at last he is borrowing from his own children. You want to say that this is where things have ended, and that it is a shame.

You have **あげく** from N2: after a long process, a bad result, as in 遊び続けたあげく、家を売った. It joins a long course of events to the result. **始末だ** puts the sorry result itself at the very end of the sentence: 遊び続けて、最後には家まで売る始末だ. "It has come to the point of even selling the house." The plain present verb stands in front, and 始末 closes the sentence.

The result is always poor, and often it is the last in a string of bad ones. The sentence is written in a tone that is half sorry and half exasperated. It lives in columns and in reports of decline.

You can now close a story of decline on its final embarrassing fact.`,
      nuance: 'Always a poor result. For a good outcome, use a plain past form. On its own, 始末 also means "dealing with" or "clearing up" (後始末). That sense has nothing to do with this ending. The pair is not strictly minimal, because 始末だ needs a verb in the plain present form and has no あげく.',
      buildsOn: 'n2:ageku',
      bridge: 'あげく tells you a long process ended badly. 始末だ puts the sorry result itself at the end of the sentence.',
      before: { t: '遊び続けたあげく、家を売った。', r: 'あそび つづけた あげく、 いえ お うった。', e: 'After playing around for so long, he sold his house.' },
      after: { t: '遊び続けて、最後には家まで売る始末だ。', r: 'あそび つづけて、 さいご に わ いえ まで うる しまつ だ。', e: 'He kept playing around, and in the end it has come to selling even his house.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present verb + 始末だ', example: '家まで売る始末だ' },
        { attachesTo: 'verb-plain', rule: 'Plain present verb + 始末だった (told in the past)', example: '閉店する始末だった' }
      ],
      examples: [
        { t: '夜遅くまで飲み歩き、朝は起きられず、会社に遅れる始末だ。', r: 'よる おそく まで のみあるき、 あさ わ おきられず、 かいしゃ に おくれる しまつ だ。', e: 'He drinks around until late at night, cannot get up in the morning, and has ended up late for work.' },
        { t: '注意しても聞かず、ついには先生に怒られる始末だ。', r: 'ちゅうい して も きかず、 ついに わ せんせい に おこられる しまつ だ。', e: 'Even when warned, he does not listen, and it has come to being scolded by the teacher.' },
        { t: '借金を重ね、ついに家族にまで助けを求める始末だった。', r: 'しゃっきん お かさね、 ついに かぞく に まで たすけ お もとめる しまつ だった。', e: 'He piled up debts, and in the end it came to asking his family for help.' },
        { t: '最初は順調だったが、機械が壊れ、人も辞め、閉店する始末だ。', r: 'さいしょ わ じゅんちょう だった が、 きかい が こわれ、 ひと も やめ、 へいてん する しまつ だ。', e: 'At first things went well, but the machines broke, the staff left, and it has come to closing the shop.' }
      ],
      mistakes: [
        { wrong: '遊び続けた始末で、家を売った。', right: '遊び続けたあげく、家を売った。', why: '始末だ ends the sentence. To join a long course of events to its result, あげく is the word.' },
        { wrong: '毎日練習して、優勝する始末だ。(a good result)', right: '毎日練習して、優勝した。', why: '始末だ is for a poor result. A good outcome needs a plain past form.' }
      ],
      patterns: ['始末だ']
    },
    {
      slug: 'kara-aru',
      title: '〜からある / 〜からする',
      pattern: 'Number + counter + からある / からする',
      category: 'expression',
      register: 'written',
      meaningShort: '"At least that much": a big amount, counted from its low end.',
      explanation: `You are standing at the end of a long bridge. You want to say that it is a hundred metres long, and that you mean at least a hundred. 百メートルもある says it is a lot, and nothing about the lowest it could be.

You have **も** from N5 after a number: it says that the amount is surprising, as in 百メートルもある橋を渡った. **からある** says the same, and it adds a floor. から is "from", so 百メートルからある橋 is "a bridge whose length starts at a hundred metres and may be more". The speaker is impressed by the size. For a price, the verb is **する**, as in 一着十万円からするコート.

A number and a counter come first. Then ある goes with size, weight, length and number, and する goes with price. The amount is always big. It is a written pattern for news and description.

You can now say how big a thing is, and mean at least this much.`,
      nuance: 'からある always shows a big amount. 軽い and 安い do not fit. It follows a number with a counter and is used for weight, length, size or price. 百人からいる is also used for people. It is not for time.',
      buildsOn: 'n5:mo-particle',
      bridge: 'も after a number says it is a lot. からある says "that much at the very least". Use からする for prices.',
      before: { t: '百メートルもある橋を渡った。', r: 'ひゃく めーとる も ある はし お わたった。', e: 'I crossed a bridge as long as a hundred metres.' },
      after: { t: '百メートルからある橋を渡った。', r: 'ひゃく めーとる から ある はし お わたった。', e: 'I crossed a bridge a hundred metres long at the very least.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + counter + からある + Noun', example: '百メートルからある橋' },
        { attachesTo: 'number', rule: 'Price + からする + Noun', example: '十万円からするコート' }
      ],
      examples: [
        { t: '身長が二メートルからある男が、ドアの前に立っていた。', r: 'しんちょう が に めーとる から ある おとこ が、 どあ の まえ に たって いた。', e: 'A man at least two metres tall was standing in front of the door.' },
        { t: 'この寺の塔は、高さが五十メートルからある。', r: 'この てら の とう わ、 たかさ が ごじゅう めーとる から ある。', e: 'The pagoda of this temple is at least fifty metres tall.' },
        { t: 'ケンは、一着十万円からするコートを買った。', r: 'けん わ、 いっちゃく じゅうまんえん から する こーと お かった。', e: 'Ken bought a coat that costs at least a hundred thousand yen.' },
        { t: '毎日、五百メートルからある坂道を、自転車で上っている。', r: 'まいにち、 ごひゃく めーとる から ある さかみち お、 じてんしゃ で のぼって いる。', e: 'Every day I cycle up a slope that is at least five hundred metres long.' }
      ],
      mistakes: [
        { wrong: '百メートルからある橋は、短くて渡りやすかった。(it was short)', right: '百メートルからある橋は、長くて渡るのが大変だった。', why: 'からある always says that the amount is large, so a word for "short" cannot follow.' }
      ],
      patterns: ['からある', 'からする']
    },
    {
      slug: 'to-itta-tokoro-da',
      title: '〜といったところだ',
      pattern: 'Noun / Plain form + といったところだ',
      category: 'expression',
      register: 'written',
      meaningShort: '"About that, I\'d say": a rough amount with a judgement.',
      explanation: `A friend asks how far it is to the station. You do not want to give a figure that is exact. You want to say about half an hour, and let it be understood that this is the most honest summary.

You have **ぐらい** from N5: a rough amount, as in 駅まで歩いて三十分ぐらいだ. **といったところだ** adds a judgement to the rough amount. と言う is "to say", and ところ is "the point we have reached", so といったところだ is "if you say it, you would put it at about this". 駅まで歩いて三十分といったところだ. The speaker sums up and says that it is about that, and no more.

A noun or a plain form goes in front. The amount is often at the low end, and it comes with 多くて, せいぜい or 良くて. It lives in reports, comments and summaries.

You can now give a rough figure that is also a verdict.`,
      nuance: 'といったところだ is a rough summary, never an exact figure. Use it with ちょうど or an exact number and it sounds wrong. It also often suggests that the amount is small or modest.',
      buildsOn: 'n5:gurai',
      bridge: 'ぐらい is a rough amount. といったところだ is a rough amount with a judgement: about that, and no more.',
      before: { t: '駅まで歩いて三十分ぐらいだ。', r: 'えき まで あるいて さんじゅっぷん ぐらい だ。', e: 'It is about thirty minutes on foot to the station.' },
      after: { t: '駅まで歩いて三十分といったところだ。', r: 'えき まで あるいて さんじゅっぷん と いった ところ だ。', e: 'It is about thirty minutes on foot to the station, I would say.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun / Number + といったところだ', example: '三十分といったところだ' },
        { attachesTo: 'verb-plain', rule: 'Plain form + といったところだ', example: '問題ないといったところだ' }
      ],
      examples: [
        { t: '今月の売り上げは、去年と同じといったところだ。', r: 'こんげつ の うりあげ わ、 きょねん と おなじ と いった ところ だ。', e: 'This month\'s sales are about the same as last year, I would say.' },
        { t: '仕事の出来は、八十点といったところでしょう。', r: 'しごと の でき わ、 はちじゅってん と いった ところ でしょう。', e: 'The work comes to about eighty points, I would say.' },
        { t: '参加者は、多くて二十人といったところだ。', r: 'さんかしゃ わ、 おおくて にじゅうにん と いった ところ だ。', e: 'The number of participants is twenty at most, I would say.' },
        { t: 'マリアの日本語は、日常会話ならほぼ問題ないといったところだ。', r: 'まりあ の にほんご わ、 にちじょう かいわ なら ほぼ もんだい ない と いった ところ だ。', e: 'Maria\'s Japanese is, I would say, nearly fine for everyday conversation.' }
      ],
      mistakes: [
        { wrong: '駅から家までは、ちょうど三十分といったところだ。(you timed it exactly)', right: '駅から家までは、ちょうど三十分だ。', why: 'といったところだ is a rough summary. An exact figure does not need it.' }
      ],
      patterns: ['といったところ']
    }
  ]
}

export default chapter
