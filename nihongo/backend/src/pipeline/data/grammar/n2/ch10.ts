import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 10,
  title: 'Scenes and triggers',
  arc: 'You can say someone walked in on what you were doing. You can\'t yet say you were caught at it, or that one event set off another.',
  lessons: [
    {
      slug: 'tokoro-wo-scene',
      title: '〜ところを (caught in the act)',
      pattern: 'Verb ている / た + ところを',
      category: 'expression',
      meaningShort: '"Caught in the middle of": the scene itself is what is seen, caught or helped.',
      explanation: `You were copying a classmate's homework before class, and the teacher walked in. You want to say you were caught, and that is a different thing from saying someone happened to arrive. The scene itself is what got seen.

You know **ところに** from N3: it marks the moment when something else arrives. 寝ているところに、友だちが来た. "Just as I was sleeping, a friend came." The scene is the place where the second event lands, and the second event is the main news.

Swap に for **を** and the scene becomes the thing that was acted on. 寝ているところを、友だちに見られた. "I was seen sleeping." を is the mark of an object, and here the object is the whole scene: the moment of being in the middle of something. The verb that follows is one that can act on a scene: 見る, 見つける, 助ける, 邪魔する, 捕まえる. Most often it is a passive, because the person in the scene is the one it happens to.

This is how you tell it when you were caught red-handed, and how you thank someone who rescued you at a bad moment.`,
      nuance: 'The scene part is usually ている, a stage in progress, or sometimes た, a stage just reached. The verbs that follow are about seeing, catching or helping. The polite 「お忙しいところを」 greeting is a set phrase and belongs to a later level.',
      buildsOn: 'n3:tokoro-ni',
      bridge: 'With を the scene itself is the object: seen, caught or helped at that stage.',
      before: { t: '寝ているところに、友だちが来た。', r: 'ねて いる ところ に、 ともだち が きた。', e: 'A friend came just as I was sleeping.' },
      after: { t: '寝ているところを、友だちに見られた。', r: 'ねて いる ところ お、 ともだち に みられた。', e: 'I was seen sleeping by a friend.' },
      formations: [
        { attachesTo: 'verb-te-iru', rule: 'Verb ている + ところを', example: '食べているところを' },
        { attachesTo: 'verb-ta', rule: 'Verb た + ところを', example: '出かけたところを' }
      ],
      examples: [
        { t: 'こっそり食べているところを、母に見つかった。', r: 'こっそり たべて いる ところ お、 はは に みつかった。', e: 'My mother caught me eating in secret.' },
        { t: '道に迷っているところを、親切な人が助けてくれた。', r: 'みち に まよって いる ところ お、 しんせつな ひと が たすけて くれた。', e: 'A kind person helped me when I was lost.' },
        { t: '授業中に居眠りをしているところを、先生に見られた。', r: 'じゅぎょうちゅう に いねむり お して いる ところ お、 せんせい に みられた。', e: 'The teacher saw me dozing in class.' },
        { t: '困っているところを、すずきさんに助けてもらった。', r: 'こまって いる ところ お、 すずき さん に たすけて もらった。', e: 'Suzuki helped me when I was in trouble.' }
      ],
      mistakes: [
        { wrong: 'こっそり食べているところに、母に見つかった。', right: 'こっそり食べているところを、母に見つかった。', why: 'When the scene is what gets seen or caught, it is the object, so を. ところに marks where another event arrives.' },
        { wrong: '寝ているところを、友だちが来た。', right: '寝ているところに、友だちが来た。', why: 'を needs a verb that acts on the scene. 来た does not act on it, so に.' }
      ],
      patterns: ['ところを']
    },
    {
      slug: 'wo-kikkake-ni',
      title: '〜をきっかけに / 〜を契機に',
      pattern: 'Noun / Verb た + の + をきっかけに',
      category: 'expression',
      meaningShort: '"Triggered by": one event starts a change.',
      explanation: `A friend used to hate exercise, and now he runs every morning. You want to say what changed him. It was not a plan. It was one event that set the rest going.

You know **をもとに** from earlier in N2: it takes a source as the base of something made. この映画は実際の事件をもとに作られた. "This film was made on the basis of a real event." The frame is を, then a noun, then a word that says what to do with it.

**をきっかけに** uses the same frame with a different job. 彼はその事件をきっかけに警官になった. "That event was the trigger, and he became a police officer." The pair is a shift of job, not a swap of form: をもとに gives you material to build from, をきっかけに gives you a spark that starts a change. After it comes a change in someone's life, habit or attitude.

You can write **を契機に** in the same place. It is the written, more serious version, common in news and company announcements: その事件を契機に、会社は安全対策を見直した.

Now you can say what turned things around.`,
      nuance: 'The trigger is a single event: an illness, a meeting, a remark. The result is a change that goes on afterwards, so it is not used for an action that is over in a moment. In speech you also hear きっかけで and がきっかけで. を契機に is stiff and belongs to reports.',
      buildsOn: 'wo-moto-ni',
      bridge: 'Another を…に frame: take X as the trigger. One event starts a change. を契機に is the written version.',
      before: { t: 'この映画は実際の事件をもとに作られた。', r: 'この えいが わ じっさい の じけん お もとに つくられた。', e: 'This film was made on the basis of a real event.' },
      after: { t: '彼はその事件をきっかけに警官になった。', r: 'かれ わ その じけん お きっかけ に けいかん に なった。', e: 'That event started him on the way to becoming a police officer.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をきっかけに', example: '病気をきっかけに' },
        { attachesTo: 'verb-ta', rule: 'Verb た + のをきっかけに', example: '引っ越したのをきっかけに' },
        { attachesTo: 'noun', rule: 'Noun + を契機に (written)', example: '事件を契機に' }
      ],
      examples: [
        { t: '病気をきっかけに、食事を見直した。', r: 'びょうき お きっかけ に、 しょくじ お みなおした。', e: 'Falling ill was my cue to rethink what I eat.' },
        { t: '留学をきっかけに、アンナは日本語が好きになった。', r: 'りゅうがく お きっかけ に、 あんな わ にほんご が すき に なった。', e: 'Studying abroad was what made Anna fall for Japanese.' },
        { t: 'その事故を契機に、会社は安全対策を見直した。', r: 'その じこ お けいき に、 かいしゃ わ あんぜん たいさく お みなおした。', e: 'That accident prompted the company to review its safety measures.' },
        { t: '友だちの一言をきっかけに、ケンは毎日走るようになった。', r: 'ともだち の ひとこと お きっかけ に、 けん わ まいにち はしる よう に なった。', e: 'One remark from a friend got Ken running every day.' }
      ],
      mistakes: [
        { wrong: '彼はその事件をもとに警官になった。(the event started his change)', right: '彼はその事件をきっかけに警官になった。', why: 'をもとに is the material something is made from. For an event that sets a change going, use をきっかけに.' },
        { wrong: '引っ越しのをきっかけに、散歩を始めた。', right: '引っ越しをきっかけに、散歩を始めた。', why: 'A noun goes straight in front of をきっかけに. The の is only for a verb: 引っ越したのをきっかけに.' }
      ],
      patterns: ['をきっかけに', 'を契機に']
    },
    {
      slug: 'tsuide-ni',
      title: '〜ついでに',
      pattern: 'Verb plain / Noun の + ついでに',
      category: 'expression',
      meaningShort: '"While I am at it": a small second job done on the way.',
      explanation: `You are going to the station to buy a ticket, and your neighbour has a letter that needs posting. The post box is on the way. You will say yes, and you want it to be clear that the letter is a small extra, not the reason for your trip.

You know **とき** from N5: it gives a time. 買い物に行くとき、手紙を出した. "When I went shopping, I posted a letter." That tells you the two things happened together, and nothing more. It does not say which was the main job.

**ついでに** does say. 買い物に行くついでに、手紙を出した. "While I was out shopping, I took the chance to post a letter." The first action is the main errand. The second is a small job you fitted in because you were already going. The first part takes the plain form of the verb. With a noun, add の: 買い物のついでに.

It is a friendly phrase: it asks for no extra effort. Use it to offer a favour lightly or to explain why a small thing got done.

Now you can offer a favour without making it sound like trouble.`,
      nuance: 'The second action cannot be the reason for the trip. 「手紙を出すついでに、買い物に行った」 sounds as if posting the letter was the main aim, which is odd if it was a big shopping trip. ついでに often comes with a request: 行くついでに、これを出してくれない？',
      buildsOn: 'n5:toki',
      bridge: 'とき just gives the time. ついでに says you used the main errand as a chance to do a smaller one.',
      before: { t: '買い物に行くとき、手紙を出した。', r: 'かいもの に いく とき、 てがみ お だした。', e: 'When I went shopping, I posted a letter.' },
      after: { t: '買い物に行くついでに、手紙を出した。', r: 'かいもの に いく ついでに、 てがみ お だした。', e: 'While I was out shopping, I took the chance to post a letter.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ついでに', example: '行くついでに' },
        { attachesTo: 'noun', rule: 'Noun + の + ついでに', example: '出張のついでに' }
      ],
      examples: [
        { t: '駅へ行くついでに、この手紙を出してくれませんか。', r: 'えき え いく ついでに、 この てがみ お だして くれません か。', e: 'Could you post this letter while you are going to the station?' },
        { t: '出張のついでに、京都に寄った。', r: 'しゅっちょう の ついでに、 きょうと に よった。', e: 'I dropped by Kyoto while I was away on business.' },
        { t: '散歩のついでに、パンを買って帰った。', r: 'さんぽ の ついでに、 ぱん お かって かえった。', e: 'While I was out for a walk, I bought some bread and took it home.' },
        { t: '近くまで来たついでに、アンナの家に寄ってみた。', r: 'ちかく まで きた ついでに、 あんな の いえ に よって みた。', e: 'Since I was nearby, I tried dropping in at Anna\'s house.' }
      ],
      mistakes: [
        { wrong: '駅に着いたついでに、雨が降り出した。', right: '駅に着いたとき、雨が降り出した。', why: 'ついでに needs a second job you chose to fit in. Rain is not something you do on the way, so とき.' },
        { wrong: '手紙を出すついでに、わざわざ駅まで行った。(you went to the station only to post it)', right: '手紙を出すために、わざわざ駅まで行った。', why: 'ついでに is for a job done while on another errand. A trip made only for the letter is for the sake of it: ために.' }
      ],
      patterns: ['ついでに']
    },
    {
      slug: 'ni-tsuke',
      title: '〜につけ(て)',
      pattern: 'Verb (dictionary form) + につけ',
      category: 'expression',
      register: 'written',
      meaningShort: '"Every time I see, hear or think of it": a feeling that comes back.',
      explanation: `An old photo falls out of a book, and you feel the same warmth you always feel. You want to say that it happens every time, and that it is a feeling, not a habit you can decide.

You know **たびに** from N3: each time something happens, something else follows. この写真を見るたびに、学生時代を思い出す. It counts occasions and works for anything: 旅行するたびに、お土産を買う.

**につけ** is narrower and warmer. この写真を見るにつけ、学生時代を思い出す. "Whenever I look at this photo, I am reminded of my school days." What follows is a thought or a feeling that rises by itself: 思う, 感じる, 思い出す, なつかしくなる. The verb in front is usually one of perception or thinking, in the dictionary form: 見る, 聞く, 思う, 考える. It also appears as **につけて**.

It is a written, reflective phrase. Do not use it for a practical action: you cannot say 雨が降るにつけ、傘を持っていく.

Now you can say what stays with you, in the voice of an essay.`,
      nuance: 'につけ is used with only a few verbs of seeing, hearing or thinking, and the result is a feeling or a thought, not a deed. It is stiff and a little old-fashioned, so it is best read and recognised. につけ〜につけ, with two opposites, is a set phrase: いいにつけ悪いにつけ, "good or bad alike".',
      buildsOn: 'n3:tabi-ni',
      bridge: 'たびに counts occasions. につけ is for what you feel each time you see, hear or think of something.',
      before: { t: 'この写真を見るたびに、学生時代を思い出す。', r: 'この しゃしん お みる たび に、 がくせい じだい お おもいだす。', e: 'Every time I look at this photo, I remember my school days.' },
      after: { t: 'この写真を見るにつけ、学生時代を思い出す。', r: 'この しゃしん お みる に つけ、 がくせい じだい お おもいだす。', e: 'Whenever I see this photo, my school days come back to me.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + につけ(て)', example: '見るにつけ' }
      ],
      examples: [
        { t: '母の手紙を読むにつけ、家族の大切さを感じる。', r: 'はは の てがみ お よむ に つけ、 かぞく の たいせつさ お かんじる。', e: 'Whenever I read my mother\'s letters, I feel how much family matters.' },
        { t: 'ニュースを聞くにつけ、平和の大切さを思う。', r: 'にゅーす お きく に つけ、 へいわ の たいせつさ お おもう。', e: 'Whenever I hear the news, I think of how precious peace is.' },
        { t: '子どもの成長を見るにつけ、時間の早さに驚く。', r: 'こども の せいちょう お みる に つけ、 じかん の はやさ に おどろく。', e: 'Whenever I see my child growing, I am startled by how fast time goes.' },
        { t: '彼の話を聞くにつけ、自分の努力が足りないと思う。', r: 'かれ の はなし お きく に つけ、 じぶん の どりょく が たりない と おもう。', e: 'Whenever I hear him talk, I think I have not tried hard enough.' }
      ],
      mistakes: [
        { wrong: '雨が降るにつけ、傘を持っていく。(you take an umbrella each time it rains)', right: '雨が降るたびに、傘を持っていく。', why: 'につけ is for a feeling or thought that comes by itself. For an action each time, たびに.' },
        { wrong: '写真を見たにつけ、思い出す。', right: '写真を見るにつけ、思い出す。', why: 'につけ follows the dictionary form, not the た-form.' }
      ],
      patterns: ['につけ']
    }
  ]
}

export default chapter
