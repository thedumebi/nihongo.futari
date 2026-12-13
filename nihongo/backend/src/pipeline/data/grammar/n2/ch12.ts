import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 12,
  title: 'Still changing',
  arc: 'ている shows a state. You can\'t yet say a change is under way, or that it only goes one direction.',
  lessons: [
    {
      slug: 'tsutsu-aru',
      title: '〜つつある',
      pattern: 'Verb ます-stem + つつある',
      category: 'expression',
      register: 'written',
      meaningShort: '"Is in the process of": a change that is happening now.',
      explanation: `You are writing a report about your town. The old shopping street is changing: shops close, new flats go up, young families move in. It is not finished, and it is not a fixed state. You want to say it is on the move.

You know **ている** from N5. It describes a state or an action in progress. 町の様子が変化している. That is true, but it is ambiguous with verbs of change. It can mean "the town is in the middle of changing", or "the town has changed, and it is now different". The change may be already over.

**つつある** removes the doubt. 町の様子が変化しつつある. "The look of the town is changing." Take the ます-stem of the verb, 変化し, and add つつある. It insists that the change is under way and is not yet complete. Because it is formal and a little bookish, it suits reports, news and speeches. It goes with verbs of change: 変化する, 増える, 進む, 広がる.

Now you can describe a trend as a trend, in the voice of a newspaper.`,
      nuance: 'つつある is for gradual change in something that is moving towards a new state. It is not for ordinary actions: 「今、ご飯を食べつつある」 is wrong, and 食べている is what you want. It is written, so it sounds odd in casual speech.',
      buildsOn: 'n5:teiru',
      bridge: '変化している can mean "is different now", the change already over. つつある insists the change is in progress. Written.',
      before: { t: '町の様子が変化している。', r: 'まち の ようす が へんか して いる。', e: 'The look of the town is changing, or has changed.' },
      after: { t: '町の様子が変化しつつある。', r: 'まち の ようす が へんか し つつ ある。', e: 'The look of the town is in the middle of changing.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + つつある', example: '変化しつつある' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + つつあった (past)', example: '広がりつつあった' }
      ],
      examples: [
        { t: '世界の人口は、今も増えつつある。', r: 'せかい の じんこう わ、 いま も ふえ つつ ある。', e: 'The world\'s population is still increasing.' },
        { t: '経済は、ゆっくり回復しつつある。', r: 'けいざい わ、 ゆっくり かいふく し つつ ある。', e: 'The economy is slowly recovering.' },
        { t: '若い人の考え方が、変化しつつある。', r: 'わかい ひと の かんがえかた が、 へんか し つつ ある。', e: 'The way young people think is changing.' },
        { t: '地球の気温は、少しずつ上がりつつある。', r: 'ちきゅう の きおん わ、 すこしずつ あがり つつ ある。', e: 'The earth\'s temperature is gradually rising.' }
      ],
      mistakes: [
        { wrong: '友だちは、今、ご飯を食べつつある。(an ordinary meal)', right: '友だちは、今、ご飯を食べている。', why: 'つつある is for a change that is gradually happening. An ordinary action in progress is ている.' },
        { wrong: '町の様子が変化するつつある。', right: '町の様子が変化しつつある。', why: 'つつある takes the ます-stem: 変化し, not 変化する.' }
      ],
      patterns: ['つつ', 'つつある', 'つつあった', 'つつあります']
    },
    {
      slug: 'bakari-da',
      title: '〜ばかりだ (keeps getting worse)',
      pattern: 'Verb (dictionary form) + ばかりだ',
      category: 'expression',
      meaningShort: '"Only keeps getting": a change that goes one way, for the worse.',
      explanation: `Your friend's illness is not improving. Each month the doctor says the same thing, and she grows weaker. You want to say that the change goes only one way, and it is the wrong way.

You know **一方だ** from N3: a change that goes in one direction. 町の人口は減る一方だ. "The population keeps shrinking." 一方 is the "one side", and it says there is no turning back. It suits both good news and bad: 増える一方だ is fine for a growing business.

**ばかりだ** says the same thing with a different colour. 町の人口は減るばかりだ. ばかり is the "only" you know: nothing but this. So 減るばかり is "nothing but shrinking". Take the dictionary form of the verb, and add ばかりだ. The sense is almost always a change for the worse: 悪くなる, 増える (troubles), 減る, 忙しくなる.

The sentence often ends with a sigh. It is how you say "it only gets worse" to a friend, or to a reader.

Now you can say that things keep sliding and show how you feel about it.`,
      nuance: 'ばかりだ is nearly always about bad change. For good news, use 一方だ. The verb that comes before is in the dictionary form, never た: 減ったばかりだ is the N4 "has just fallen", and not a trend.',
      buildsOn: 'n3:ippou-da',
      bridge: 'The same one-way slide. ばかりだ is used almost only for changes for the worse.',
      before: { t: '町の人口は減る一方だ。', r: 'まち の じんこう わ へる いっぽう だ。', e: 'The town\'s population keeps shrinking.' },
      after: { t: '町の人口は減るばかりだ。', r: 'まち の じんこう わ へる ばかり だ。', e: 'The town\'s population does nothing but shrink.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + ばかりだ', example: '減るばかりだ' }
      ],
      examples: [
        { t: '物価は上がるばかりだ。', r: 'ぶっか わ あがる ばかり だ。', e: 'Prices do nothing but rise.' },
        { t: '最近、父の病気は悪くなるばかりだ。', r: 'さいきん、 ちち の びょうき わ わるく なる ばかり だ。', e: 'Lately my father\'s illness only gets worse.' },
        { t: '仕事は忙しくなるばかりだ。', r: 'しごと わ いそがしく なる ばかり だ。', e: 'Work only gets busier.' },
        { t: '彼の借金は、増えるばかりだ。', r: 'かれ の しゃっきん わ、 ふえる ばかり だ。', e: 'His debts do nothing but grow.' }
      ],
      mistakes: [
        { wrong: '町の人口は増えるばかりだ。(good news)', right: '町の人口は増える一方だ。', why: 'ばかりだ is felt as a change for the worse. For a change in one direction that is not bad, use 一方だ.' },
        { wrong: '人口は減ったばかりだ。(you mean it keeps falling)', right: '人口は減るばかりだ。', why: 'たばかり means "has just done". For a trend, the verb is in the dictionary form.' }
      ],
      patterns: ['るばかりだ', 'るばかりです']
    },
    {
      slug: 'ni-tomonatte',
      title: '〜にともなって',
      pattern: 'Noun / Plain verb + にともなって',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Along with": one thing changes, and something else changes with it.',
      explanation: `A notice at city hall says that when the new station opens, the bus timetable will change. It is not about a slow trend. It is about one event, and what it brings with it. You want to write that in the voice of a notice.

You know **につれて** from N3: as one thing changes little by little, another changes with it. 人口が増えるにつれて、ごみも増えた. "As the population grew, so did the rubbish." It follows a gradual change and fits a spoken sentence well.

**にともなって** says the same kind of thing, in a more formal voice, and it can also take a single event. 人口の増加にともなって、ごみも増えた. "With the rise in population, rubbish rose too." A noun goes straight in front of にともなって, and so does a verb in the dictionary form: 人口が増えるにともなって. The pattern also comes as **にともない**, which is shorter and even more written.

A change in one thing is paired with a change in another. The second part is something that happens as a result, or alongside.

Now you can write notices and reports that tell people what follows from what.`,
      nuance: 'にともなって is formal. It fits reports, announcements and news, and with a noun, as in 工事にともなって, it sounds natural in notices. につれて can only follow a change that goes on gradually, but にともなって can take a single event, such as 工事 or 移転.',
      buildsOn: 'n3:ni-tsurete',
      bridge: 'につれて: as one thing changes, another changes with it. にともなって is the formal version, and it also takes a single event.',
      before: { t: '人口が増えるにつれて、ごみも増えた。', r: 'じんこう が ふえる に つれて、 ごみ も ふえた。', e: 'As the population grew, so did the rubbish.' },
      after: { t: '人口の増加にともなって、ごみも増えた。', r: 'じんこう の ぞうか に ともなって、 ごみ も ふえた。', e: 'With the rise in population, the rubbish also increased.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にともなって', example: '工事にともなって' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + にともなって', example: '増えるにともなって' },
        { attachesTo: 'noun', rule: 'Noun + にともない (written)', example: '移転にともない' }
      ],
      examples: [
        { t: '工事にともなって、道が通れなくなります。', r: 'こうじ に ともなって、 みち が とおれなく なります。', e: 'The road will become impassable because of the works.' },
        { t: '会社の移転にともない、住所が変わります。', r: 'かいしゃ の いてん に ともない、 じゅうしょ が かわります。', e: 'With the company\'s move, the address will change.' },
        { t: '景気の回復にともなって、求人が増えている。', r: 'けいき の かいふく に ともなって、 きゅうじん が ふえて いる。', e: 'Job offers are growing along with the economic recovery.' },
        { t: '台風の接近にともなって、風が強くなってきた。', r: 'たいふう の せっきん に ともなって、 かぜ が つよく なって きた。', e: 'With the typhoon approaching, the wind has grown stronger.' }
      ],
      mistakes: [
        { wrong: '工事につれて、道が通れなくなります。(one event, not a gradual change)', right: '工事にともなって、道が通れなくなります。', why: 'につれて follows a change that goes on gradually. A single event such as 工事 needs にともなって.' },
        { wrong: '工事にともなう、道が通れなくなります。', right: '工事にともなって、道が通れなくなります。', why: 'にともなう comes before a noun: 工事にともなう通行止め. To link two clauses, use にともなって or にともない.' }
      ],
      patterns: ['にともなって', 'にともない']
    }
  ]
}

export default chapter
