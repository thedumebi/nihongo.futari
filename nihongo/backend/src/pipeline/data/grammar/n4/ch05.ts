import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 5,
  title: 'Plans and attempts',
  arc: 'You can invite politely (行きましょう), but not to a friend, and you can\'t yet talk about an intention that is only half formed.',
  lessons: [
    {
      slug: 'volitional',
      title: '意向形 (volitional)',
      pattern: 'Verb → 行こう / 食べよう',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "let\'s": ましょう with its coat off.',
      explanation: `You are walking out of class with a friend, and you want to say "shall we go together?" You know 一緒に行きましょう, but to a friend ましょう sounds as if you were arranging a meeting.

You already know ましょう from N5: the ます-stem plus ましょう makes a polite invitation. Take the polite coat off and what remains is the **volitional form**, the plain "let's". The two verb groups from N5 do it differently. An う-verb slides its last sound to the お row and adds う: 行く becomes 行こう, 会う becomes 会おう. A る-verb drops る and adds よう: 食べる becomes 食べよう. The irregular verbs are しよう and 来よう (こよう).

Said to a friend, 行こう is a warm, short invitation. It also works as a decision you announce to yourself: よし、勉強しよう, "right, let's study."

Now you can propose things between friends. The next lesson uses the same form inside a sentence, to say what you have half decided to do.`,
      nuance: 'Said to a person who is above you, 行こう is too casual: keep ましょう there. Also, the volitional is "let\'s" only when it ends a sentence. The next two lessons use it inside a bigger one.',
      buildsOn: 'n5:mashou',
      bridge: 'You know 行きましょう. う-verbs slide to the お row and add う, る-verbs swap る for よう, and the irregulars are しよう and 来よう (こよう).',
      before: { t: '一緒に行きましょう。', r: 'いっしょ に いき ましょう。', e: 'Let\'s go together.' },
      after: { t: '一緒に行こう。', r: 'いっしょ に いこう。', e: 'Let\'s go together.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'う-verb: last sound to the お row + う', example: '行く → 行こう' },
        { attachesTo: 'verb-ichidan', rule: 'る-verb: drop る + よう', example: '食べる → 食べよう' },
        { attachesTo: 'verb-irregular', rule: 'する → しよう, 来る → 来よう', example: 'しよう' }
      ],
      examples: [
        { t: '駅で会おう。', r: 'えき で あおう。', e: 'Let\'s meet at the station.' },
        { t: '一緒にごはんを食べよう。', r: 'いっしょ に ごはん お たべよう。', e: 'Let\'s eat together.' },
        { t: '今日は早く寝よう。', r: 'きょう わ はやく ねよう。', e: 'Let\'s go to bed early today.' },
        { t: 'よし、勉強しよう。', r: 'よし、 べんきょう しよう。', e: 'Right, I will study.' }
      ],
      mistakes: [
        { wrong: '一緒に行きましょう。(to a close friend)', right: '一緒に行こう。', why: 'ましょう is polite and a little formal. Between friends the volitional is shorter and warmer.' },
        { wrong: '一緒に食べろう。', right: '一緒に食べよう。', why: '食べる is a る-verb, so it drops る and takes よう. ろう is what an う-verb such as 帰る does: 帰ろう.' }
      ],
      patterns: ['会おう', '食べよう', '寝よう', 'しよう']
    },
    {
      slug: 'volitional-to-omou',
      title: '〜ようと思う',
      pattern: 'Volitional + と思う',
      category: 'expression',
      register: 'polite',
      meaningShort: '"I am thinking of doing": an intention that is still taking shape.',
      explanation: `Your friend asks what you are doing in the summer. You have an idea, not a plan: you want to go to Kyoto, but nothing is booked.

You already know と思います from the last chapter: the plain form before と思います gives your opinion. すずきさんは行くと思います is a guess about a fact. Now put the volitional from the last lesson in front of と思う, and the thought changes. 私は行こうと思います is not a guess about the world. It is your own intention: "I am thinking of going."

The grammar is the same と, marking what is in your head. What is new is what sits inside it: a "let's" turned inward, spoken to yourself. That is why the plain volitional fits so well. The intention is real, and it is still moving.

Now you can talk about plans that are still half formed. The next lesson shows what happens when the thinking turns into trying.`,
      nuance: 'Used about yourself, ようと思う is a plan or hope that is still open. To say that someone else has such an intention, Japanese usually adds ている (すずきさんは行こうと思っています), because you cannot see inside another mind.',
      buildsOn: 'to-omou',
      bridge: '行くと思います is a guess about a fact. 行こうと思います is your own intention, still taking shape.',
      before: { t: 'すずきさんは行くと思います。', r: 'すずき さん わ いく と おもいます。', e: 'I think Mr Suzuki will go.' },
      after: { t: '私は行こうと思います。', r: 'わたし わ いこう と おもいます。', e: 'I am thinking of going.' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional + と思う / と思います', example: '行こうと思います。' }
      ],
      examples: [
        { t: '来年、日本で働こうと思います。', r: 'らいねん、 にほん で はたらこう と おもいます。', e: 'Next year I am thinking of working in Japan.' },
        { t: '今日は早く帰ろうと思います。', r: 'きょう わ はやく かえろう と おもいます。', e: 'I am thinking of going home early today.' },
        { t: '新しいくつを買おうと思っています。', r: 'あたらしい くつ お かおう と おもって います。', e: 'I am thinking of buying new shoes.' },
        { t: 'マリアは大学で日本語を勉強しようと思っています。', r: 'まりあ わ だいがく で にほんご お べんきょう しよう と おもって います。', e: 'Maria is thinking of studying Japanese at university.' }
      ],
      mistakes: [
        { wrong: '私は明日行くと思います。(you have just made up your mind to go)', right: '私は明日行こうと思います。', why: '行くと思います is a guess about a fact. To say what you intend yourself, use the volitional.' },
        { wrong: 'ケンさんは行こうと思います。(you are describing his plan)', right: 'ケンさんは行こうと思っています。', why: 'You cannot read another person\'s mind, so say that he is in the state of thinking it: ている.' }
      ],
      patterns: ['こうと思', 'ろうと思', 'おうと思', 'そうと思', 'ようと思']
    },
    {
      slug: 'you-to-suru',
      title: '〜ようとする',
      pattern: 'Volitional + とする',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Try to do" or "be about to do".',
      explanation: `You thought about calling a friend, and then you really did try. Your phone was dead. You want to say that you tried, not only that you thought about it.

You already know 行こうと思います: the volitional and と, with 思う holding the intention in your head. Now keep the volitional and と, and swap 思う for する. 窓を開けようと思いました is "I thought of opening the window". 窓を開けようとしました is "I tried to open the window", or "I was just about to open it". The thought has been put into motion.

Often it does not come off. 電話しようとしましたが、電池がありませんでした: "I tried to call, but the battery was dead." The ようとする part only says that the effort or the moment was there. Whether it worked is told by what comes after.

Now you can tell the difference between wanting, trying, and being on the very point of something.`,
      nuance: 'With a time word, ようとしたとき means "just as I was about to". The second half then usually reports something that cut in: 出かけようとしたとき、電話が鳴りました.',
      buildsOn: 'volitional-to-omou',
      bridge: '思う keeps the intention in your head. する puts it into motion: you try, or you are on the very point of doing it. Often it does not come off.',
      before: { t: '窓を開けようと思いました。', r: 'まど お あけよう と おもいました。', e: 'I thought of opening the window.' },
      after: { t: '窓を開けようとしました。', r: 'まど お あけよう と しました。', e: 'I tried to open the window.' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional + とする', example: '開けようとする' }
      ],
      examples: [
        { t: '電話しようとしましたが、電池がありませんでした。', r: 'でんわ しよう と しました が、 でんち が ありません でした。', e: 'I tried to phone, but the battery was dead.' },
        { t: '出かけようとしたとき、電話が鳴りました。', r: 'でかけよう と した とき、 でんわ が なりました。', e: 'Just as I was about to go out, the phone rang.' },
        { t: 'ケンは魚を食べようとしませんでした。', r: 'けん わ さかな お たべよう と しません でした。', e: 'Ken would not even try to eat the fish.' },
        { t: 'マリアはかぎを開けようとしています。', r: 'まりあ わ かぎ お あけよう と して います。', e: 'Maria is trying to open the lock.' }
      ],
      mistakes: [
        { wrong: '窓を開けようと思いましたが、開きませんでした。(you pulled at the handle and it would not move)', right: '窓を開けようとしましたが、開きませんでした。', why: '思う only keeps the thought in your head. If you actually made the effort, say する.' },
        { wrong: '窓を開けるとしました。', right: '窓を開けようとしました。', why: 'It is the volitional before とする, not the dictionary form.' }
      ],
      patterns: ['ようとし', 'ようとす', 'ようとしま']
    },
    {
      slug: 'yotei',
      title: '〜予定',
      pattern: 'Verb (plain) / Noun の + 予定',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Scheduled to": a plan that is on the calendar.',
      explanation: `A colleague asks about next week. You are going to Kyoto, and the tickets are already bought. 京都に行くつもりです is true, but it sounds like something you have only decided in your head.

You already know つもり from N5: 来週、京都に行くつもりです says what you intend. The intention is yours, and it can change tomorrow. A **予定** is different. It is a plan on the calendar: fixed, with a date, and often not yours alone. 来週、京都に行く予定です means "I am scheduled to go to Kyoto next week."

予定 is a noun, so it joins the plain verb directly: 行く予定です. After another noun it takes の, as nouns do: 来週の予定, "next week's plan". And 予定がある or 予定がない says whether you have anything scheduled.

Now you can talk about arrangements, times and timetables in a way that sounds firm and neutral. This is also how you describe things that no one person decided: 会議は三時に始まる予定です.`,
      nuance: 'つもり is always the speaker\'s own wish, so it cannot describe a timetable (三時に会議が始まるつもりです is odd). 予定 is neutral, which is why it fits meetings, trains and schedules.',
      buildsOn: 'n5:tsumori',
      bridge: 'つもり is a plan in your mind. 予定 is a plan on the calendar: fixed, and often not yours alone.',
      before: { t: '来週、京都に行くつもりです。', r: 'らいしゅう、 きょうと に いく つもり です。', e: 'I intend to go to Kyoto next week.' },
      after: { t: '来週、京都に行く予定です。', r: 'らいしゅう、 きょうと に いく よてい です。', e: 'I am scheduled to go to Kyoto next week.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + 予定です', example: '行く予定です。' },
        { attachesTo: 'noun', rule: 'Noun + の + 予定です', example: '土曜日の予定です。' }
      ],
      examples: [
        { t: '会議は三時に始まる予定です。', r: 'かいぎ わ さんじ に はじまる よてい です。', e: 'The meeting is scheduled to start at three.' },
        { t: 'パーティーは土曜日の予定です。', r: 'ぱーてぃー わ どようび の よてい です。', e: 'The party is planned for Saturday.' },
        { t: '来月、アンナさんが日本に来る予定です。', r: 'らいげつ、 あんな さん が にほん に くる よてい です。', e: 'Anna is scheduled to come to Japan next month.' },
        { t: '明日は予定がありません。', r: 'あした わ よてい が ありません。', e: 'I have nothing planned tomorrow.' }
      ],
      mistakes: [
        { wrong: '三時に会議が始まるつもりです。(the timetable says so)', right: '三時に会議が始まる予定です。', why: 'つもり is your own intention. A start time that nobody in the sentence decides is a 予定.' },
        { wrong: '土曜日な予定です。', right: '土曜日の予定です。', why: '予定 is a noun, so another noun joins it with の.' }
      ],
      patterns: ['予定']
    }
  ]
}

export default chapter
