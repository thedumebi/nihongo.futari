import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 15,
  title: 'Giving reasons',
  arc: 'You can say what happened, but not why.',
  lessons: [
    {
      slug: 'kara-reason',
      title: '〜から (because)',
      pattern: 'Reason + から、Result',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'Because: ends the sentence that gives the reason.',
      explanation: `A friend holds up a jacket and asks if you will buy it. You will not, and you want to say why. So far you can only say the fact: 買いません. The reason has nowhere to go.

You already know **から** as a starting point: 九時から, "from nine o'clock". It marks where something begins. A reason is where a result begins. Say the reason as a complete sentence, put から straight after it, and then say the result: 高いですから、買いません。 "It is expensive, so I will not buy it."

Notice the order. English puts the result first and the reason after "because". Japanese says the reason first, then から, then the result. You can say the reason on its own, too, as an answer: 高いですから。

Now you can explain yourself. Next you will learn to ask for someone else's reason.`,
      nuance: 'から follows a full polite sentence, so you will often hear ですから and ますから. The reason is your own judgement, which is why から sounds a little firm. Between friends that is fine, and it is the everyday way to give a reason.',
      buildsOn: 'kara-from',
      bridge: 'から marks where something starts: a time, a place. A reason is where a result starts. Put から on the end of the reason sentence, and the result follows.',
      before: { t: 'しごとは九時からです。', r: 'しごと わ くじ から です。', e: 'Work starts at nine.' },
      after: { t: '高いですから、買いません。', r: 'たかい です から、 かいません。', e: 'It is expensive, so I will not buy it.' },
      formations: [
        { attachesTo: 'i-adjective', rule: 'い-adjective + です + から', example: '高いですから、買いません。' },
        { attachesTo: 'verb-masu', rule: 'Verb ます-form + から', example: 'あしたは休みますから、行きません。' }
      ],
      examples: [
        { t: '高いですから、買いません。', r: 'たかい です から、 かいません。', e: 'It is expensive, so I will not buy it.' },
        { t: 'あしたは休みですから、行きません。', r: 'あした わ やすみ です から、 いきません。', e: 'Tomorrow is a day off, so I will not go.' },
        { t: 'ここはしずかですから、好きです。', r: 'ここ わ しずか です から、 すき です。', e: 'It is quiet here, so I like it.' },
        { t: 'さむいですから、コーヒーを飲みます。', r: 'さむい です から、 こーひー お のみます。', e: 'It is cold, so I drink coffee.' }
      ],
      mistakes: [
        { wrong: '休みから、行きません。', right: '休みですから、行きません。', why: '休みから is "from the holiday". A reason is a whole sentence, so it needs です before から.' }
      ],
      patterns: ['ですから']
    },
    {
      slug: 'doushite',
      title: 'どうして / なぜ',
      pattern: 'どうして + Sentence + か',
      category: 'adverb',
      register: 'polite',
      meaningShort: 'Why: asks for a reason.',
      explanation: `Your friend says they will not come to the party. You want to know why, and so far you can only give reasons, not ask for them.

You know that a reason ends in から: 高いですから、買いません。 To ask for one, put **どうして** at the front of a question: どうして買いませんか。 "Why aren't you buying it?" It sits where the reason would go, and the answer is the reason itself, ending in から.

So a short exchange is built from two pieces you already own. どうして行きませんか。 いそがしいですから。 The question needs か at the end, as every question does, and the answer is a から-sentence on its own.

**なぜ** means the same thing and sits in the same place. It is a little more formal, so you will see it in writing and hear it in speeches.`,
      nuance: 'どうして is the everyday word. Both words can sound sharp if you say them flatly, so a gentle tone helps. Without どうして, 行きませんか is an invitation. どうして at the front makes it a real question.',
      buildsOn: 'kara-reason',
      bridge: 'から gives a reason. どうして asks for one, and the answer ends in から. なぜ is the more formal word.',
      before: { t: '高いですから、買いません。', r: 'たかい です から、 かいません。', e: 'It is expensive, so I will not buy it.' },
      after: { t: 'どうして買いませんか。', r: 'どうして かいません か。', e: 'Why aren\'t you buying it?' },
      formations: [
        { attachesTo: 'sentence', rule: 'どうして + polite sentence + か', example: 'どうして行きませんか。' },
        { attachesTo: 'sentence', rule: 'なぜ + polite sentence + か', example: 'なぜ来ませんでしたか。' }
      ],
      examples: [
        { t: 'どうして買いませんか。', r: 'どうして かいません か。', e: 'Why aren\'t you buying it?' },
        { t: 'どうして行きませんか。', r: 'どうして いきません か。', e: 'Why aren\'t you going?' },
        { t: 'いそがしいですから。', r: 'いそがしい です から。', e: 'Because I am busy.' },
        { t: 'なぜ来ませんでしたか。', r: 'なぜ きません でした か。', e: 'Why did you not come?' }
      ],
      mistakes: [
        { wrong: 'から、いそがしいです。', right: 'いそがしいですから。', why: 'から goes after the reason, not in front of it like "because".' }
      ],
      patterns: ['どうして', 'なぜ']
    },
    {
      slug: 'de-reason',
      title: 'で (cause)',
      pattern: 'Noun + で',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Because of: marks the cause behind a result.',
      explanation: `You were away from school all week and a classmate wants to know why. The answer is short: you were ill. You could say びょうきですから, but there is a shorter way.

You know で from バスで来ました. で marks the thing an action runs on: the bus carried you. It is stretched once more here. A cause is also something a result runs on. びょうきで休みました。 "I was off because of an illness." The illness carried you to the result.

The cause is a noun, and で comes straight after it. There is no sentence before it, which is the difference from から. 雨で行きませんでした。 "I did not go because of the rain."

Now you have two ways to give a reason: a noun with で, or a whole sentence with から.`,
      nuance: 'で is for causes that happen to you: the weather, an illness, an accident. It follows a noun only. If the reason is something you decided, or it needs a whole sentence, use から.',
      buildsOn: 'de-means',
      bridge: 'で marks what an action runs on. Stretched once more, it marks what a result comes from. It follows a noun only, and the cause is something outside your control.',
      before: { t: 'バスで来ました。', r: 'ばす で きました。', e: 'I came by bus.' },
      after: { t: 'びょうきで休みました。', r: 'びょうき で やすみました。', e: 'I was off because of an illness.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + で + result', example: 'びょうきで休みました。' }
      ],
      examples: [
        { t: 'びょうきで休みました。', r: 'びょうき で やすみました。', e: 'I was off because of an illness.' },
        { t: '雨で行きませんでした。', r: 'あめ で いきません でした。', e: 'I did not go because of the rain.' },
        { t: 'ゆきでバスが来ませんでした。', r: 'ゆき で ばす が きません でした。', e: 'The bus did not come because of the snow.' },
        { t: 'しごとで来ませんでした。', r: 'しごと で きません でした。', e: 'I did not come because of work.' }
      ],
      mistakes: [
        { wrong: '高いで、買いません。', right: '高いですから、買いません。', why: 'で follows a noun only. A sentence like 高いです needs から, not で.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
