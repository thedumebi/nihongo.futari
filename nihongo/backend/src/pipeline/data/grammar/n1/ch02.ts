import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 2,
  title: 'Without it, nothing',
  arc: 'You can say "without X" with なしに, but you can\'t yet say "without X, it simply cannot be".',
  lessons: [
    {
      slug: 'nashi-ni-wa',
      title: '〜なしには',
      pattern: 'Noun + なしには + negative',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Without X, not": X is a condition you cannot do without.',
      explanation: `You are thanking a colleague at a farewell party. The project succeeded because of her help, and you want to say that it could not have worked without her. 彼女なしに、成功した sounds wrong, because it says the project succeeded without her.

You know **なしに** from N2: 辞書なしに、この本を読んだ. It says "without" and the sentence goes on as usual, with a plain fact. Add は and change the ending to a negative, and the whole sentence turns into a condition: 辞書なしには、この本は読めない. "Without a dictionary, I cannot read this book." は picks the thing out and sets it against everything else, so なしには means "without this, in particular".

The second half must be negative: 読めない, できない, 成り立たない, 考えられない. The same pattern also works in the past: 彼女の助けなしには、成功しなかっただろう.

When the thing you cannot do without is an action, put こと after the verb to make it a noun, as you have done since N4: 間違いを認めることなしには、成長できない. は is often dropped, and ことなしに works the same way before a negative. With a positive ending, ことなしに means "without ever doing", a stiffer twin of the N2 ことなく: 彼は一度も休むことなしに働いた.

It is a firm, rather formal phrase. It states that something is a precondition, and it is common in speeches, reports and thank-you notes.

Now you can say that something was essential, by ruling out the world without it.`,
      nuance: 'The second half of the sentence has to be negative or impossible. If it is positive, use なしに. なしでは is a close cousin, a little more spoken: 水なしでは生きられない. The before-sentence is a plain fact with なしに. The after-sentence changes the ending as well, because なしには demands a negative.',
      buildsOn: 'n2:nashi-ni',
      bridge: 'なしに means "without". Add は and end on a negative, and it becomes a condition: without this, that is impossible.',
      before: { t: '辞書なしに、この本を読んだ。', r: 'じしょ なし に、 この ほん お よんだ。', e: 'I read this book without a dictionary.' },
      after: { t: '辞書なしには、この本は読めない。', r: 'じしょ なし に わ、 この ほん わ よめない。', e: 'Without a dictionary, I cannot read this book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なしには + negative', example: '協力なしには成功しない' },
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + ことなしには + negative', example: '認めることなしには' }
      ],
      examples: [
        { t: 'みなさんの協力なしには、この計画は成功しなかっただろう。', r: 'みなさん の きょうりょく なし に わ、 この けいかく わ せいこう しなかった だろう。', e: 'Without everyone\'s cooperation, this plan would not have succeeded.' },
        { t: '努力なしには、成功はない。', r: 'どりょく なし に わ、 せいこう わ ない。', e: 'Without effort, there is no success.' },
        { t: '水なしには、農業は成り立たない。', r: 'みず なし に わ、 のうぎょう わ なりたたない。', e: 'Without water, farming cannot exist.' },
        { t: '家族の支えなしには、今の私は考えられません。', r: 'かぞく の ささえ なし に わ、 いま の わたし わ かんがえられません。', e: 'Without my family\'s support, I cannot imagine who I am now.' },
        { t: '自分の間違いを認めることなしには、人は成長できない。', r: 'じぶん の まちがい お みとめる こと なし に わ、 ひと わ せいちょう できない。', e: 'Without admitting one\'s own mistakes, a person cannot grow.' }
      ],
      mistakes: [
        { wrong: '辞書なしには、この本を読んだ。', right: '辞書なしに、この本を読んだ。', why: 'なしには needs a negative second half. For a plain fact without it, use なしに.' },
        { wrong: '電気がなしには、生活できない。', right: '電気なしには、生活できない。', why: 'なしには attaches straight to the noun, with no が.' }
      ],
      patterns: ['なしには', 'なしでは', 'ことなしに']
    },
    {
      slug: 'nakushite',
      title: '〜なくして',
      pattern: 'Noun + なくして + negative',
      category: 'expression',
      register: 'written',
      meaningShort: '"Without X, no Y": the grand form, as in speeches and mottoes.',
      explanation: `You are drafting the opening line of a club's yearly report. You want a sentence that people will remember: success needs effort, and that is that. 努力なしには、成功はない is correct, but it reads like a note on a form.

You know **なしには** from the last lesson: 努力なしには、成功はない. **なくして** makes the same claim in a grander voice: 努力なくして、成功はない. "Without effort, there is no success." なくして is なく, the joining form of ない, plus して: "not having". It is the kind of phrase that ends up on banners, in slogans and at the front of a speech. は may follow it too: 努力なくしては、成功はない.

The second half must be negative, as with なしには. Typical endings are はない, は成り立たない, は語れない. The sentence is a statement of principle, so it takes plain words and no hedging.

Beware the plain verb なくす, "to lose". 財布をなくして困った has the same shape, and it means "having lost my wallet". A noun before なくして with a negative after it is the precondition. A noun with を is the verb.

Now you can state that something is essential in the voice of a motto.`,
      nuance: 'なくして and なしには say the same thing. なくして is heavier and sits in speeches, slogans and titles, where なしには would sound plain. In daily talk, both are rare, and 〜がないと〜ない is the usual way.',
      buildsOn: 'nashi-ni-wa',
      bridge: 'The same claim in a grander voice, the kind used in speeches and mottoes. は may follow it too.',
      before: { t: '努力なしには、成功はない。', r: 'どりょく なし に わ、 せいこう わ ない。', e: 'Without effort, there is no success.' },
      after: { t: '努力なくして、成功はない。', r: 'どりょく なくして、 せいこう わ ない。', e: 'Without effort, there is no success.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なくして(は) + negative', example: '信頼なくして友情はない' }
      ],
      examples: [
        { t: '信頼なくして、本当の友情は成り立たない。', r: 'しんらい なくして、 ほんとう の ゆうじょう わ なりたたない。', e: 'Without trust, true friendship cannot exist.' },
        { t: '国民の理解なくして、改革は進まない。', r: 'こくみん の りかい なくして、 かいかく わ すすまない。', e: 'Without the public\'s understanding, reform will not advance.' },
        { t: '平和なくして、繁栄は考えられない。', r: 'へいわ なくして、 はんえい わ かんがえられない。', e: 'Without peace, prosperity is unthinkable.' },
        { t: '継続なくして、上達はない。', r: 'けいぞく なくして、 じょうたつ わ ない。', e: 'Without persistence, there is no improvement.' }
      ],
      mistakes: [
        { wrong: '傘なくして、出かけた。', right: '傘なしに、出かけた。', why: 'なくして is a principle with a negative ending. A plain fact such as "went out without an umbrella" is なしに.' },
        { wrong: '努力なくして、成功した。', right: '努力なくして、成功はない。', why: 'なくして needs a negative or impossible second half, the same as なしには.' }
      ],
      patterns: ['なくして、', 'なくしては']
    }
  ]
}

export default chapter
