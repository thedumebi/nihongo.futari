import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 4,
  title: 'Just as it was',
  arc: 'You can say something was left as it was (まま). You can\'t yet complain about it, or say you followed something exactly.',
  lessons: [
    {
      slug: 'ppanashi',
      title: '〜っぱなし',
      pattern: 'Verb ます-stem + っぱなし',
      category: 'construction',
      register: 'casual',
      meaningShort: '"Left that way": something stays on or open, and it should not.',
      explanation: `You come home and find the lights on in every room. Nobody was in the house all day. You know what to say about the state of things: 電気を付けたまま出かけました. That is a fact, and it sounds calm. What you want to say is that someone forgot, and you are annoyed.

You have been saying まま since N4: a verb in the た form, then まま, and nothing changes while the next thing happens. **っぱなし** does the same job with a different attitude. Take the ます-stem, 付け, and add っぱなし: 付けっぱなし. It is often written with a kanji, 付けっ放し, and that is the spelling this lesson uses. Something was left running or open, and it should not have been. The complaint is built into the word.

っぱなし is a noun, so it takes で or に when the sentence goes on: 電気を付けっ放しで寝ました. It lives in speech and in casual writing, because it carries a grumble. It also works for a state that never stops, such as 立ちっぱなし, "on your feet the whole time", or 言われっぱなし, "told off and never answering back".

Now you can say what was left behind and let your tone say what you think of it.`,
      nuance: 'まま can be neutral or even pleasant: 窓を開けたまま、いい風を楽しんだ. っぱなし is almost always a complaint. Use it for things you wish had been put away, switched off or finished.',
      buildsOn: 'n4:mama',
      bridge: 'まま just reports that nothing changed. っぱなし complains: it was left that way and should not have been.',
      before: { t: '電気を付けたまま寝た。', r: 'でんき お つけた まま ねた。', e: 'I went to sleep with the light on.' },
      after: { t: '電気を付けっ放しで寝た。', r: 'でんき お つけっぱなし で ねた。', e: 'I went to sleep and left the light on, which I shouldn\'t have.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + っぱなし', example: '付けっ放し' },
        { attachesTo: 'noun', rule: 'っぱなし is a noun: っぱなしで、っぱなしの', example: '開けっ放しのドア' }
      ],
      examples: [
        { t: 'ケンさんはいつもドアを開けっ放しにする。', r: 'ケン さん わ いつも ドア お あけっぱなし に する。', e: 'Ken always leaves the door open.' },
        { t: 'きのうは一日中、立ちっ放しだった。', r: 'きのう わ いちにちじゅう、 たちっぱなし だった。', e: 'Yesterday I was on my feet all day.' },
        { t: 'マリアさんは荷物を置きっ放しにして、出かけた。', r: 'マリア さん わ にもつ お おきっぱなし に して、 でかけた。', e: 'Maria left her bags lying about and went off.' },
        { t: 'テレビを付けっ放しにしないでください。', r: 'テレビ お つけっぱなし に しないで ください。', e: 'Please do not leave the television on.' }
      ],
      mistakes: [
        { wrong: 'ケンさんはまた、ドアを開けたままにした。(you are annoyed that he never closes it)', right: 'ケンさんはまた、ドアを開けっ放しにした。', why: 'まま only reports the state. When you want to complain that it was left that way, use っぱなし.' },
        { wrong: '電気を付けるっ放しで寝た。', right: '電気を付けっ放しで寝た。', why: 'っぱなし joins onto the ます-stem, not the dictionary form.' }
      ],
      patterns: ['っぱなし', 'っ放し']
    },
    {
      slug: 'toori',
      title: '〜とおり',
      pattern: 'Plain verb (た or present) / Noun の + とおり',
      category: 'construction',
      meaningShort: '"Just as": exactly the way something was said or shown.',
      explanation: `Your teacher told you how to fill in a form, and you want to say you did it exactly as she said. 先生に言われたまま書きました is possible, but it sounds as if you copied without thinking. And for a plan or a forecast, まま does not work at all.

You know まま from N4: 聞いたまま書いた is "I wrote it just as I heard it". It describes a thing kept as it was. **とおり** looks at a different pair: a model on one side, what happened on the other, and the two match. Put a plain verb before it: 先生に言われたとおりに書きました. "I wrote it the way the teacher told me."

After a noun, use の: 説明書のとおりに作りました. If the noun comes straight before, とおり often voices to **どおり**: 予定どおり, 時間どおり, 思いどおり. That sound change is the sign that the two words have become one. You will often see it written 通り: 予定通り. に after it is optional: 言われたとおり書きました works too.

Now you can say that something went to plan, matched a forecast or followed instructions to the letter.`,
      nuance: 'The thing to copy comes first: 見たとおり, 聞いたとおり, 言ったとおり. With a verb, either the present or the past works, but the past (た) is the usual choice when you are describing what already happened.',
      buildsOn: 'n4:mama',
      bridge: 'まま keeps a thing as it was. とおり says what happened matches a model.',
      before: { t: '聞いたまま書いた。', r: 'きいた まま かいた。', e: 'I wrote it just as I heard it.' },
      after: { t: '聞いたとおりに書いた。', r: 'きいた とおり に かいた。', e: 'I wrote it exactly as I heard it.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + とおり(に)', example: '言われたとおりに' },
        { attachesTo: 'noun', rule: 'Noun の + とおり, or Noun + どおり', example: '説明書のとおり、予定どおり' }
      ],
      examples: [
        { t: 'マリアさんは先生に言われたとおりに書きました。', r: 'マリア さん わ せんせい に いわれた とおり に かきました。', e: 'Maria wrote it just as the teacher told her.' },
        { t: '旅行は予定どおりに終わりました。', r: 'りょこう わ よてい どおり に おわりました。', e: 'The trip finished as planned.' },
        { t: '天気予報のとおり、午後から雨が降った。', r: 'てんき よほう の とおり、 ごご から あめ が ふった。', e: 'Just as the forecast said, it rained from the afternoon.' },
        { t: '見たとおりに話してください。', r: 'みた とおり に はなして ください。', e: 'Please tell it just as you saw it.' }
      ],
      mistakes: [
        { wrong: '天気予報のまま、午後から雨が降った。(the forecast was right)', right: '天気予報のとおり、午後から雨が降った。', why: 'まま keeps a thing as it was. For events that match a forecast or a plan, use とおり.' },
        { wrong: '予定のどおりに終わりました。', right: '予定どおりに終わりました。', why: 'After a noun, どおり joins directly. の goes before とおり, but not before どおり.' }
      ],
      patterns: ['とおり', 'どおり']
    }
  ]
}

export default chapter
