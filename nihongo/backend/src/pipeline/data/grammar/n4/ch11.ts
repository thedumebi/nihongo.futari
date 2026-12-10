import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 11,
  title: 'Happening and doing',
  arc: 'You can say you open a door, but not that it opens, that it is open, or that it has been left open.',
  lessons: [
    {
      slug: 'jidoushi-tadoushi',
      title: '自動詞 / 他動詞 (verb pairs)',
      pattern: 'Thing + を + 他動詞 / Thing + が + 自動詞',
      category: 'construction',
      meaningShort: 'Verb pairs: one is done to a thing, its partner happens by itself.',
      explanation: `You are standing outside a shop and the door slides apart as you walk up. You want to say "the door opened", and you have only one way to say "open": you open it yourself.

You know ドアを開けます. The を marks the thing a person acts on. That is a verb that needs someone doing it. Japanese keeps a second verb for the same event seen from the door's side, when nobody is named and the thing happens by itself: ドアが開きます. The thing is now the subject, so it takes **が**, and the verb changes its ending: 開けます becomes 開きます.

Many verbs come in pairs like this. The "doing" verb takes を (他動詞). Its partner takes が and describes what happens (自動詞). 閉める and 閉まる, つける and つく, 止める and 止まる, 始める and 始まる all work this way. Notice that the pairs have no single rule. Learn them two at a time, like 開ける and 開く.

Now you can tell the two stories apart: "Ken stopped the car" and "the car stopped". Next you will see how the "doing" verb can describe a state that someone left behind.`,
      nuance: 'There are habits, not rules. When the pair is える and ある, the える verb does and the ある verb happens: 閉める and 閉まる, 始める and 始まる, 止める and 止まる. 開ける and 開く follow a different habit. Treat it as a hint only.',
      buildsOn: 'n5:wo-object',
      bridge: 'You know ドアを開けます: a person acts on a thing with を. Its partner is something that happens by itself, with が.',
      before: { t: 'わたしはドアを開けます。', r: 'わたし わ どあ お あけます。', e: 'I open the door.' },
      after: { t: 'ドアが開きます。', r: 'どあ が あきます。', e: 'The door opens.' },
      formations: [
        { attachesTo: 'transitive-verb', rule: 'Thing + を + 他動詞 (someone does it)', example: '窓を閉めます。' },
        { attachesTo: 'intransitive-verb', rule: 'Thing + が + 自動詞 (it happens)', example: '窓が閉まります。' }
      ],
      examples: [
        { t: 'ドアが開きました。', r: 'どあ が あきました。', e: 'The door opened.' },
        { t: 'マリアさんは窓を閉めました。', r: 'まりあ さん わ まど お しめました。', e: 'Maria closed the window.' },
        { t: '電車が止まりました。', r: 'でんしゃ が とまりました。', e: 'The train stopped.' },
        { t: 'ケンさんは車を止めました。', r: 'けん さん わ くるま お とめました。', e: 'Ken stopped the car.' }
      ],
      mistakes: [
        { wrong: '電車を止まりました。(the train stopped by itself)', right: '電車が止まりました。', why: '止まる is the "happening" verb, so the thing takes が. To use を you need 止める: 電車を止めました.' },
        { wrong: 'ケンさんは電気がつけました。', right: 'ケンさんは電気をつけました。', why: 'つける is the "doing" verb. Someone does it to the light, so を. The partner is つく: 電気がつきました.' }
      ],
      patterns: []
    },
    {
      slug: 'te-aru',
      title: '〜てある',
      pattern: 'Verb-て (doing verb) + ある',
      category: 'construction',
      meaningShort: 'Someone did it on purpose, and it stays that way.',
      explanation: `You walk into a hotel room and the window is open. It was not open by accident: the staff opened it to let the air in. You want to say so, and not only that it is open.

You know 窓が開いています. The "happening" verb with ている reports a state: the window is open, and nothing is said about who did it. To say that someone opened it on purpose and left it that way, go back to the "doing" verb from the last lesson. 開ける, with the て-form and **ある**, gives 窓が開けてあります. A person acted, and the result is still there to see.

Look at the particle. The thing that stays behind is now the subject of ある, so it takes が, as in 窓が開けてあります. You will also hear を, as in 窓を開けてあります. Both are fine. The verb before てある is always the "doing" verb. 開いてある is wrong, because the person has to be somewhere in the picture.

Now you can describe the signs that someone has been there: a name written on the board, a table set for dinner, a hotel booked.`,
      nuance: 'ておく looks ahead to the preparation, and てある looks at what it left behind. 切符を買っておきました: you did it so you would be ready. 切符が買ってあります: the ticket is bought, and there it is. The sentence is about the present state, so it is usually about something you can see or check.',
      buildsOn: 'n5:teiru-state',
      bridge: '開いている says only that the window is open. 開けてある uses the "doing" verb: someone opened it on purpose, and it stayed that way.',
      before: { t: '窓が開いています。', r: 'まど が あいて います。', e: 'The window is open.' },
      after: { t: '窓が開けてあります。', r: 'まど が あけて あります。', e: 'The window has been opened (and left open).' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Thing + が + 他動詞のて-form + ある', example: '窓が開けてあります。' }
      ],
      examples: [
        { t: 'テーブルに花が置いてあります。', r: 'てーぶる に はな が おいて あります。', e: 'A flower has been put on the table.' },
        { t: 'ここに名前が書いてあります。', r: 'ここ に なまえ が かいて あります。', e: 'There is a name written here.' },
        { t: 'ホテルは予約してあります。', r: 'ほてる わ よやく して あります。', e: 'The hotel has been booked.' },
        { t: 'ドアが閉めてあります。', r: 'どあ が しめて あります。', e: 'The door has been shut.' }
      ],
      mistakes: [
        { wrong: '窓が開いてあります。(someone opened it on purpose)', right: '窓が開けてあります。', why: 'てある needs the "doing" verb, because a person did it. 開いて is the "happening" verb, which belongs with ている: 窓が開いています.' }
      ],
      patterns: ['てあります', 'てある']
    }
  ]
}

export default chapter
