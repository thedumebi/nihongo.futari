import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 14,
  title: 'Stacking reasons',
  arc: 'You can give one reason (から). You can\'t yet pile up reasons, or start a new sentence with "and so".',
  lessons: [
    {
      slug: 'shi',
      title: '〜し',
      pattern: 'Plain form + し',
      category: 'conjunction',
      meaningShort: 'Stacks reasons, and hints there are more.',
      explanation: `A friend asks why you like a certain restaurant. One reason does not do it justice: it is cheap, it is good, and it is close to home. You want to give them all, in one breath.

You know 安いから、この店が好きです. から gives one reason, and presents it as the whole story. To pile several up, put **し** after each plain form: 安いし、おいしいし、この店が好きです. "It is cheap, and it is good, and so I like this shop." Each し adds one more reason to the stack, and the conclusion comes at the end.

し has one more effect. The list is not finished. When you stop after two reasons, the listener feels that there are more you could have named. That is the same feeling as や in すしやケーキ, applied to reasons.

し follows the plain form: 安いし, 休みだし, しずかだし. Now you can give a whole case for something, and leave the door open at the end.`,
      nuance: 'し can end a sentence, to hint at a reason you do not spell out: もうおそいし。 The listener fills in the conclusion. After a noun or a な-adjective it takes だ: 休みだし, しずかだし.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から gives one reason. し stacks several, and hints that there are more.',
      before: { t: '安いから、この店が好きです。', r: 'やすい から、 この みせ が すき です。', e: 'It is cheap, so I like this shop.' },
      after: { t: '安いし、おいしいし、この店が好きです。', r: 'やすい し、 おいしい し、 この みせ が すき です。', e: 'It is cheap, it is good, so I like this shop.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + し', example: '行くし' },
        { attachesTo: 'i-adjective', rule: 'い-adjective + し', example: '安いし' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + し', example: '休みだし' }
      ],
      examples: [
        { t: '安いし、おいしいし、この店が好きです。', r: 'やすい し、 おいしい し、 この みせ が すき です。', e: 'It is cheap, it is good, so I like this shop.' },
        { t: 'この部屋は広いし、明るいです。', r: 'この へや わ ひろい し、 あかるい です。', e: 'This room is spacious, and it is bright.' },
        { t: 'きょうは日曜日だし、店は休みでしょう。', r: 'きょう わ にちようび だ し、 みせ わ やすみ でしょう。', e: 'It is Sunday, and so the shop is probably closed.' },
        { t: 'もう夜だし、さむいし、帰りましょう。', r: 'もう よる だ し、 さむい し、 かえりましょう。', e: 'It is already night, and it is cold, so let\'s go home.' }
      ],
      mistakes: [
        { wrong: '安いから、おいしいから、この店が好きです。(listing reasons one after another)', right: '安いし、おいしいし、この店が好きです。', why: 'から gives one reason. To stack several, say し after each.' },
        { wrong: '安いだし、おいしいし、好きです。', right: '安いし、おいしいし、好きです。', why: 'い-adjectives take し directly. だ comes only after a noun or a な-adjective.' }
      ],
      patterns: ['いし', 'るし', 'だし']
    },
    {
      slug: 'sore-ni',
      title: 'それに',
      pattern: 'Sentence。それに + sentence',
      category: 'conjunction',
      meaningShort: '"And what is more": adds one more point.',
      explanation: `You are telling a friend about a new restaurant. You said it is cheap, and then you remember something that will make her want to go: the food is good too. Your first sentence is finished, so you want to add to it in a new one.

You know 安いし、おいしいです, which stacks two points in one sentence. Now stop after the first, finish it with です and a full stop, and open the next sentence with **それに**: この店は安いです。それに、おいしいです。 "This shop is cheap. And what is more, it is good." それ points at what you just said, and に adds it to the pile. It sits at the very start of the sentence, with a small pause after it.

それに adds a point that pushes the same way. Two good things, or two bad things: 雨です。それに、さむいです。 The listener expects the new point to agree with the last one.

Now you can add as many points as you like, and each one can be a full sentence.`,
      nuance: 'それに adds weight in the same direction. If the second point goes against the first, use でも, as you did in N5: 高いです。でも、おいしいです。 それに would sound odd there.',
      buildsOn: 'shi',
      bridge: 'The same stacking, spread over two sentences: "and what\'s more".',
      before: { t: 'この店は安いし、おいしいです。', r: 'この みせ わ やすい し、 おいしい です。', e: 'This shop is cheap, and the food is good.' },
      after: { t: 'この店は安いです。それに、おいしいです。', r: 'この みせ わ やすい です。 それに、 おいしい です。', e: 'This shop is cheap. And what is more, the food is good.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。それに、+ another sentence', example: '安いです。それに、おいしいです。' }
      ],
      examples: [
        { t: 'この店は安いです。それに、おいしいです。', r: 'この みせ わ やすい です。 それに、 おいしい です。', e: 'This shop is cheap. And what is more, the food is good.' },
        { t: 'きょうはさむいです。それに、雨も降っています。', r: 'きょう わ さむい です。 それに、 あめ も ふって います。', e: 'It is cold today. And on top of that, it is raining.' },
        { t: 'この部屋は広い。それに、明るい。', r: 'この へや わ ひろい。 それに、 あかるい。', e: 'This room is spacious. And it is bright, too.' },
        { t: 'ケンさんは親切です。それに、おもしろいです。', r: 'けん さん わ しんせつ です。 それに、 おもしろい です。', e: 'Ken is kind. And what is more, he is funny.' }
      ],
      mistakes: [
        { wrong: 'この店は高いです。それに、おいしいです。(you want to say the food is worth the price)', right: 'この店は高いです。でも、おいしいです。', why: 'それに piles another point on the same side. When the second point works against the first, use でも.' }
      ],
      patterns: ['それに']
    },
    {
      slug: 'sore-de',
      title: 'それで',
      pattern: 'Sentence。それで + result',
      category: 'conjunction',
      meaningShort: '"And so": the result follows from what came before.',
      explanation: `You arrive late for a meeting and you want to explain. A train stopped, and that is why you are late. In writing or speech, you may want to put the cause and the result in two sentences, so each gets its own weight.

You know the て-form for a cause: 電車が止まって、おくれました. The て joins a cause to its result inside one sentence. Now stop at the cause, and give the result its own sentence. 電車が止まりました。それで、おくれました。 "The train stopped. And so I was late." **それで** carries the cause over the full stop. それ is "that", and で is the で of cause you know from 雨で: it is "because of that".

The result is something that came about without you choosing it: a delay, a loss, an effect. That is why you do not follow それで with a request, a suggestion or what you are about to do.

Now you can tell what happened, and why it led to the next thing.`,
      nuance: 'それで also invites someone to go on with their story: それで? "And then?" With a request, a suggestion or an invitation after it, use だから instead.',
      buildsOn: 'n5:te-reason',
      bridge: 'A て-form can carry a cause. それで carries the same cause and result across two sentences: "and so".',
      before: { t: '電車が止まって、おくれました。', r: 'でんしゃ が とまって、 おくれました。', e: 'The train stopped, so I was late.' },
      after: { t: '電車が止まりました。それで、おくれました。', r: 'でんしゃ が とまりました。 それで、 おくれました。', e: 'The train stopped. And so I was late.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Cause。それで、+ result sentence', example: '電車が止まりました。それで、おくれました。' }
      ],
      examples: [
        { t: '電車が止まりました。それで、会議におくれました。', r: 'でんしゃ が とまりました。 それで、 かいぎ に おくれました。', e: 'The train stopped. And so I was late for the meeting.' },
        { t: 'さいふをわすれました。それで、何も買えませんでした。', r: 'さいふ お わすれました。 それで、 なに も かえませんでした。', e: 'I forgot my wallet. And so I could not buy anything.' },
        { t: 'きのうは雪が降りました。それで、バスがおくれました。', r: 'きのう わ ゆき が ふりました。 それで、 ばす が おくれました。', e: 'It snowed yesterday. And so the bus was late.' },
        { t: 'きのうはたくさん歩きました。それで、足がいたいです。', r: 'きのう わ たくさん あるきました。 それで、 あし が いたい です。', e: 'I walked a lot yesterday. And so my feet hurt.' }
      ],
      mistakes: [
        { wrong: '電車が止まりました。それで、タクシーで帰りましょう。(you want to say what you suggest)', right: '電車が止まりました。だから、タクシーで帰りましょう。', why: 'それで reports a result. A suggestion or a request needs だから.' }
      ],
      patterns: ['それで']
    }
  ]
}

export default chapter
