import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 6,
  title: 'How sure are you?',
  arc: 'You can state a fact or say でしょう, but you can\'t yet grade how sure you are.',
  lessons: [
    {
      slug: 'darou',
      title: '〜だろう',
      pattern: 'Plain form + だろう',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "probably": でしょう with its coat off.',
      explanation: `A friend asks if it will rain tomorrow. You have looked at the sky and you think it will, but you are not certain. To a friend, 雨でしょう sounds a little like a weather announcer.

You already know でしょう from N5: it is the polite "probably", added to the end of a sentence. Take the polite coat off, exactly as です became だ, and でしょう becomes **だろう**. 明日は雨でしょう becomes 明日は雨だろう: "It will probably rain tomorrow."

It follows the plain forms you learnt in the plain-forms chapter. After a verb or an い-adjective it joins directly: ケンはもう家にいるだろう, この店は高いだろう. After a noun or a な-adjective it takes the place of だ: 雨だろう, 元気だろう.

You will often hear it with と思う after it: 雨だろうと思います. That softens it further, to "I think it will probably rain". Now you can give a guess in plain speech, and the next lessons set it against other degrees of certainty.`,
      nuance: 'だろう is a little stiff or masculine when spoken to someone, and it is common in writing and in talk to yourself. Friends often prefer かな (next lesson) or でしょ with a rising voice.',
      buildsOn: 'n5:deshou',
      bridge: 'でしょう with its coat off. You will often hear it with と思う after it.',
      before: { t: '明日は雨でしょう。', r: 'あした わ あめ でしょう。', e: 'It will probably rain tomorrow.' },
      after: { t: '明日は雨だろう。', r: 'あした わ あめ だろう。', e: 'It will probably rain tomorrow.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + だろう', example: '来るだろう。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + だろう', example: '高いだろう。' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + だろう', example: '雨だろう。' }
      ],
      examples: [
        { t: 'ケンはもう家にいるだろう。', r: 'けん わ もう いえ に いる だろう。', e: 'Ken is probably home by now.' },
        { t: 'この店は高いだろう。', r: 'この みせ わ たかい だろう。', e: 'This shop is probably expensive.' },
        { t: 'すずきさんは来ないだろう。', r: 'すずき さん わ こない だろう。', e: 'Mr Suzuki probably won\'t come.' },
        { t: '明日は雨だろうと思います。', r: 'あした わ あめ だろう と おもいます。', e: 'I think it will probably rain tomorrow.' }
      ],
      mistakes: [
        { wrong: '明日は雨だろう。(to your teacher)', right: '明日は雨でしょう。', why: 'だろう is plain. To a teacher or a stranger, keep でしょう.' },
        { wrong: 'マリアは元気なだろう。', right: 'マリアは元気だろう。', why: 'だろう takes the place of だ. A な-adjective joins it with no な, as it does before だ.' }
      ],
      patterns: ['だろう']
    },
    {
      slug: 'kana',
      title: '〜かな',
      pattern: 'Plain form + かな',
      category: 'expression',
      register: 'casual',
      meaningShort: '"I wonder": a guess turned into wondering aloud.',
      explanation: `You are standing at the window and the sky is grey. Nobody has asked you anything. You want to say, half to yourself, "I wonder if it will rain."

You already know 明日は雨だろう from the last lesson: a guess, offered as your best judgement. だろう states your best guess. Put **かな** in its place and the guess stays a question: you are wondering, not judging. The sentence turns inward: 明日は雨かな. "I wonder if it will rain tomorrow." The か is the question you know from N5, and な is a soft sound of musing. Together they are a question that you are asking yourself.

It joins the plain form. After a noun or a な-adjective, だ drops away: 雨かな, 元気かな. After a verb or an い-adjective it follows directly: 来るかな, おいしいかな.

Now you can wonder aloud as people do. Said to a friend, it also makes a gentle question, because they can answer your wondering if they know.`,
      nuance: 'かな is casual, and men and women both use it. To a teacher, the polite way to wonder aloud is でしょうか, built from the でしょう and か you know: 明日は雨でしょうか.',
      buildsOn: 'darou',
      bridge: 'だろう makes a guess. かな turns the guess into wondering aloud, mostly to yourself.',
      before: { t: '明日は雨だろう。', r: 'あした わ あめ だろう。', e: 'It will probably rain tomorrow.' },
      after: { t: '明日は雨かな。', r: 'あした わ あめ かな。', e: 'I wonder if it will rain tomorrow.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かな', example: '来るかな。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + かな', example: 'おいしいかな。' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + かな (no だ)', example: '元気かな。' }
      ],
      examples: [
        { t: 'ケンはもう来たかな。', r: 'けん わ もう きた かな。', e: 'I wonder if Ken has come yet.' },
        { t: 'このケーキはおいしいかな。', r: 'この けーき わ おいしい かな。', e: 'I wonder if this cake is good.' },
        { t: 'マリアは元気かな。', r: 'まりあ わ げんき かな。', e: 'I wonder how Maria is.' },
        { t: 'あの店は安いかな。', r: 'あの みせ わ やすい かな。', e: 'I wonder if that shop is cheap.' }
      ],
      mistakes: [
        { wrong: '明日は雨かな。(you are telling a friend the forecast, firmly)', right: '明日は雨だろう。', why: 'かな wonders. It does not assert. To state your best guess, use だろう.' },
        { wrong: '明日は雨だかな。', right: '明日は雨かな。', why: 'After a noun or a な-adjective, だ drops before かな.' }
      ],
      patterns: ['かな。']
    },
    {
      slug: 'kamoshirenai',
      title: '〜かもしれない',
      pattern: 'Plain form + かもしれない',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Might": it could go either way.',
      explanation: `You are not sure about tomorrow. The sky is grey, but the forecast said sun. If you say 雨だろう, you are leaning towards rain. What you want to say is "it might, it might not."

You already know だろう: "probably", with your weight on one side. **かもしれない** is weaker. It says only that rain is possible: 明日は雨かもしれない. "It might rain tomorrow." Literally, it is "one cannot know whether it is rain". The か is the question marker you know, and しれない is "cannot know". Together they leave the question open.

It joins the plain form, as だろう did. The one thing to remember is that after a noun or a な-adjective, there is no だ: 雨かもしれない, 元気かもしれない. In polite speech the end changes to かもしれません.

Now you can say that something is possible without promising that it is true. The next lesson goes to the other end of the scale.`,
      nuance: 'In casual talk かもしれない is often cut down to かも: 雨かも. It sounds light and friendly.',
      buildsOn: 'darou',
      bridge: 'だろう is "probably". かもしれない is only "maybe": it could go either way. Nouns and な-adjectives join it directly, with no だ.',
      before: { t: '明日は雨だろう。', r: 'あした わ あめ だろう。', e: 'It will probably rain tomorrow.' },
      after: { t: '明日は雨かもしれない。', r: 'あした わ あめ かもしれない。', e: 'It might rain tomorrow.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かもしれない', example: '来るかもしれない。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + かもしれない', example: '高いかもしれない。' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + かもしれない (no だ)', example: '雨かもしれない。' }
      ],
      examples: [
        { t: 'すずきさんは来るかもしれません。', r: 'すずき さん わ くる かもしれません。', e: 'Mr Suzuki might come.' },
        { t: 'この店は高いかもしれない。', r: 'この みせ わ たかい かもしれない。', e: 'This shop might be expensive.' },
        { t: 'マリアは病気かもしれない。', r: 'まりあ わ びょうき かもしれない。', e: 'Maria might be ill.' },
        { t: 'ケンはもう帰ったかもしれない。', r: 'けん わ もう かえった かもしれない。', e: 'Ken might have gone home already.' },
        { t: 'あしたは雨がふるかもしれません。', r: 'あした わ あめ が ふる かもしれません。', e: 'It might rain tomorrow.' }
      ],
      mistakes: [
        { wrong: '明日は雨かもしれない。(the forecast says rain, and you are nearly sure)', right: '明日は雨だろう。', why: 'かもしれない only says it is possible. When you lean strongly one way, だろう is the better fit.' },
        { wrong: '明日は雨だかもしれない。', right: '明日は雨かもしれない。', why: 'After a noun or a な-adjective there is no だ before かもしれない.' }
      ],
      patterns: ['かもしれ', 'かも。']
    },
    {
      slug: 'hazu',
      title: '〜はず',
      pattern: 'Plain form / Noun の / な-adjective な + はず',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Should be": you have a reason to expect it.',
      explanation: `Your friend says that Mr Suzuki might come to the party. You know something your friend does not: Mr Suzuki said yesterday that he was free, and he never misses one. You are more than "maybe". You expect him.

You already know かもしれない: it only says a thing is possible. At the other end of the scale there is **はず**, which says you have a reason to expect it: すずきさんは来るはずです. "Mr Suzuki should come." The reason can be a schedule, a habit or what someone told you.

はず is a noun, meaning something like "expectation", and it behaves like one. After a verb or an い-adjective it joins directly: 来るはず, 高いはず. After a noun it takes の, and after a な-adjective it takes な: 学生のはず, しずかなはず. Then です or だ follows.

Now you can separate "maybe", "probably" and "I expect so". Next you can deny the expectation itself.`,
      nuance: 'はず is reasoning, not hope. Because the reason sits behind it, it is a good way to show surprise when things go differently: 来るはずでしたが, "he was supposed to come, but".',
      buildsOn: 'kamoshirenai',
      bridge: 'The other end of the scale. はず says you have a reason to expect it. はず is a noun, so it takes の after a noun and な after a な-adjective.',
      before: { t: 'すずきさんは来るかもしれません。', r: 'すずき さん わ くる かもしれません。', e: 'Mr Suzuki might come.' },
      after: { t: 'すずきさんは来るはずです。', r: 'すずき さん わ くる はず です。', e: 'Mr Suzuki should come.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + はず', example: '来るはずです。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + はず', example: '高いはずです。' },
        { attachesTo: 'noun', rule: 'Noun + の + はず', example: '学生のはずです。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + はず', example: 'しずかなはずです。' }
      ],
      examples: [
        { t: 'ケンは今、うちにいるはずです。', r: 'けん わ いま、 うち に いる はず です。', e: 'Ken should be at home now.' },
        { t: '会議は三時からのはずです。', r: 'かいぎ わ さんじ から の はず です。', e: 'The meeting should be from three.' },
        { t: 'この店はしずかなはずです。', r: 'この みせ わ しずか な はず です。', e: 'This shop should be quiet.' },
        { t: 'あの本は安いはずです。', r: 'あの ほん わ やすい はず です。', e: 'That book should be cheap.' }
      ],
      mistakes: [
        { wrong: 'すずきさんは来るはずです。(you have no idea, it could go either way)', right: 'すずきさんは来るかもしれません。', why: 'はず needs a reason behind it. With no reason, say only that it is possible.' },
        { wrong: 'マリアさんはかぜなはずです。', right: 'マリアさんはかぜのはずです。', why: 'はず is a noun. A noun joins it with の; only a な-adjective takes な.' }
      ],
      patterns: ['はず']
    },
    {
      slug: 'hazu-ga-nai',
      title: '〜はずがない',
      pattern: 'Plain form + はずがない',
      category: 'expression',
      register: 'polite',
      meaningShort: '"There is no way that": the expectation itself is denied.',
      explanation: `Someone tells you that Mr Suzuki is coming to the party. You know that he is abroad this week. You do not only expect him to be absent; you cannot believe that he is coming at all.

You already know はず: すずきさんは来るはずです is "Mr Suzuki should come". Now take the noun はず and treat it like the noun it is. Say that the expectation does not exist, with が and ない: **はずがない**. すずきさんは来るはずがありません is "There is no way Mr Suzuki is coming."

Compare it with 来ないはずです. That only expects that he will not come, and it denies the verb. はずがない denies the expectation itself, and so it is much stronger: you are rejecting the very idea.

Now you can say "that can't be true" with a reason behind it. Say it with care to others, because it can sound sharp.`,
      nuance: 'はずがない is strong. To someone you are not close to, it can sound as if you are saying they are wrong. はずはない is a common variant with a slightly more contrastive tone.',
      buildsOn: 'hazu',
      bridge: 'Deny the expectation itself and you get "there is no way". Compare 来ないはずです, which only expects that he won\'t come.',
      before: { t: 'すずきさんは来るはずです。', r: 'すずき さん わ くる はず です。', e: 'Mr Suzuki should come.' },
      after: { t: 'すずきさんは来るはずがありません。', r: 'すずき さん わ くる はず が ありません。', e: 'There is no way Mr Suzuki will come.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + はずがない', example: '来るはずがない。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + はずがない', example: '高いはずがない。' },
        { attachesTo: 'noun-na-adj', rule: 'Noun の / な-adjective な + はずがない', example: '学生のはずがない。' }
      ],
      examples: [
        { t: 'ケンが知っているはずがない。', r: 'けん が しって いる はず が ない。', e: 'There is no way Ken knows.' },
        { t: 'そんなことがあるはずがありません。', r: 'そんな こと が ある はず が ありません。', e: 'That can\'t happen.' },
        { t: 'こんなに安いはずがない。', r: 'こんな に やすい はず が ない。', e: 'It cannot be this cheap.' },
        { t: 'あの人が先生のはずがありません。', r: 'あの ひと が せんせい の はず が ありません。', e: 'That person can\'t possibly be a teacher.' }
      ],
      mistakes: [
        { wrong: 'すずきさんは来るはずがありません。(you have a reason to expect he will not come, but you are not sure)', right: 'すずきさんは来ないはずです。', why: 'はずがない says "no way". To expect that he will not come, put ない inside: 来ないはず.' },
        { wrong: 'すずきさんは来るのはずがありません。', right: 'すずきさんは来るはずがありません。', why: 'A verb joins はず directly. の is only for a noun: 学生のはず.' }
      ],
      patterns: ['はずが']
    }
  ]
}

export default chapter
