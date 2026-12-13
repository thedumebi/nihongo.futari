import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 16,
  title: 'Changing in step',
  arc: 'You can say something changed. You can\'t yet say two things change together, or that one keeps going the same way.',
  lessons: [
    {
      slug: 'ni-tsurete',
      title: '〜につれて',
      pattern: 'Verb (plain, present) / Noun + につれて',
      category: 'expression',
      register: 'written',
      meaningShort: '"As A changes, B changes": two slow changes moving together.',
      explanation: `You are writing a short report on your grandfather. Year by year he walks less, eats less and sleeps more, and you want to say that these things follow his age. You can say 年を取れば取るほど、体が弱くなる, the everyday "the more, the more". For a report that sounds a little chatty, and it repeats the verb.

You already know ば〜ほど. Both halves are changes, and the second grows as the first grows. **につれて** says the same thing in a plainer, quieter way. Put it after the plain present form of a verb, or after a noun that names a change: 年を取る + につれて. Then say what changes along with it: 年を取るにつれて、体が弱くなる. The verb is not repeated, and no ば is needed.

Both sides must be changes that move slowly, a little at a time. The second change is a result of the first and is not something anyone chooses, so it never ends in a request or a decision. It lives mostly in writing and in careful speech: news, reports, essays.

Now you can describe how one slow change drags another along behind it, which is most of what an essay about society or a life says.`,
      nuance: 'Both halves need a change. 日本語が上手になるにつれて、友だちが増えた is fine. A plain state, such as お金がある, cannot stand before につれて. The second half is a fact or a tendency and never a request, an invitation or a decision.',
      buildsOn: 'ba-hodo',
      bridge: 'ば〜ほど is the everyday "the more, the more". につれて is for slow change on both sides, mostly in writing.',
      before: { t: '年を取れば取るほど、体が弱くなる。', r: 'とし お とれば とる ほど、 からだ が よわく なる。', e: 'The older you get, the weaker the body becomes.' },
      after: { t: '年を取るにつれて、体が弱くなる。', r: 'とし お とる に つれて、 からだ が よわく なる。', e: 'As you grow older, the body grows weaker.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present + につれて', example: '年を取るにつれて' },
        { attachesTo: 'noun', rule: 'Noun of change + につれて', example: '時間の経過につれて' }
      ],
      examples: [
        { t: '日本の生活に慣れるにつれて、友だちが増えました。', r: 'にほん の せいかつ に なれる に つれて、 ともだち が ふえました。', e: 'As I got used to life in Japan, I made more friends.' },
        { t: '山を登るにつれて、空気がうすくなりました。', r: 'やま お のぼる に つれて、 くうき が うすく なりました。', e: 'As we climbed the mountain, the air grew thin.' },
        { t: '夜が深まるにつれて、町が静かになった。', r: 'よる が ふかまる に つれて、 まち が しずか に なった。', e: 'As the night deepened, the town grew quiet.' },
        { t: '子どもが大きくなるにつれて、食べる量も増えた。', r: 'こども が おおきく なる に つれて、 たべる りょう も ふえた。', e: 'As the child grew bigger, the amount he ate also grew.' }
      ],
      mistakes: [
        { wrong: 'お金があるにつれて、使いたくなる。(you mean: the more money you have, the more you spend)', right: 'お金があればあるほど、使いたくなる。', why: 'につれて needs a change moving along. "Having money" is a state, and only ば〜ほど can stretch a state.' },
        { wrong: '年を取るにつれて、体を大切にしてください。', right: '年を取るにつれて、体を大切にするようになった。', why: 'につれて reports a change that happens by itself, so it cannot end in a request. A change of habit is fine.' }
      ],
      patterns: ['につれて']
    },
    {
      slug: 'ni-shitagatte',
      title: '〜にしたがって',
      pattern: 'Verb (plain, present) / Noun + にしたがって',
      category: 'expression',
      register: 'written',
      meaningShort: '"As A changes, B changes", or "in line with" a rule or an order.',
      explanation: `You are reading a town report that says the population grew as the town grew. You know that this is につれて. Then the next page says that visitors must keep to the rules of the hall, and the same kind of phrase appears there, with a different meaning.

You already know につれて: one slow change drags another after it. **にしたがって** does the same job in the same way. 町が大きくなるにつれて、人が増えた becomes 町が大きくなるにしたがって、人が増えた, and almost nothing is lost.

The difference is in the word. したがう means "to follow", and that is exactly what the phrase says: the second change follows the first. So the same phrase can also follow a person or a thing: 先生の指示にしたがって, "following the teacher's instructions", or 規則にしたがって, "in line with the rules". につれて cannot do that.

Now you can write about change in two ways, and you can say that you act in line with an order, a plan or a rule.`,
      nuance: 'For change, につれて and にしたがって swap freely. With a rule, an order or a plan, only にしたがって works. After a noun like 指示 or 規則 there is no change at all, and the meaning is "as instructed".',
      buildsOn: 'ni-tsurete',
      bridge: 'Nearly the same. したがう means "follow", so this one can also follow a rule or an instruction.',
      before: { t: '町が大きくなるにつれて、人が増えた。', r: 'まち が おおきく なる に つれて、 ひと が ふえた。', e: 'As the town grew bigger, the people grew in number.' },
      after: { t: '町が大きくなるにしたがって、人が増えた。', r: 'まち が おおきく なる に したがって、 ひと が ふえた。', e: 'As the town grew bigger, the people grew in number.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present + にしたがって', example: '町が大きくなるにしたがって' },
        { attachesTo: 'noun', rule: 'Rule, order or plan + にしたがって', example: '規則にしたがって' }
      ],
      examples: [
        { t: '先生の指示にしたがって、作業を進めてください。', r: 'せんせい の しじ に したがって、 さぎょう お すすめて ください。', e: 'Please carry on with the work following the teacher\'s instructions.' },
        { t: '規則にしたがって、くつをぬいでください。', r: 'きそく に したがって、 くつ お ぬいで ください。', e: 'Please take your shoes off in line with the rules.' },
        { t: '時間がたつにしたがって、痛みが弱くなった。', r: 'じかん が たつ に したがって、 いたみ が よわく なった。', e: 'As time passed, the pain grew fainter.' },
        { t: '町が発展するにしたがって、車が増えた。', r: 'まち が はってん する に したがって、 くるま が ふえた。', e: 'As the town developed, there were more cars.' }
      ],
      mistakes: [
        { wrong: '先生の指示につれて、作業を進めてください。(you mean: do as instructed)', right: '先生の指示にしたがって、作業を進めてください。', why: 'につれて needs a change on both sides. Only にしたがって can mean "following an order".' },
        { wrong: '時間がたつにしたがって、勉強しましょう。', right: '予定にしたがって、勉強しましょう。', why: 'In the change sense, the second half reports a change, so it cannot invite. Following a plan or a rule, it can.' }
      ],
      patterns: ['にしたがって']
    },
    {
      slug: 'to-tomo-ni-with',
      title: '〜とともに (together with)',
      pattern: 'Noun + とともに',
      category: 'expression',
      register: 'written',
      meaningShort: '"Together with": と一緒に as it is written.',
      explanation: `You are writing a short biography. You want to say that a man left his town together with his family. In speech you would say 家族と一緒に, but in a report or an essay that 一緒に feels a little too soft.

You already know と: it joins a person to the action, as in 友だちと行きます. And you know 一緒に, "together". **とともに** is と plus ともに, an old word for "together". Put it after the person: 家族とともに. The sentence is built the same way as before: 家族と一緒に日本へ来た becomes 家族とともに日本へ来た.

Nothing else in the sentence changes, and the meaning is the same. The only thing that moves is the register. とともに is how this idea is written in essays, news and speeches, and 一緒に is how it is said at a table.

Now you can say "together with" in two registers. The next lesson uses the same words for something that is not a person at all.`,
      nuance: 'In a casual sentence とともに sounds like a speech. Between friends, use と一緒に. A person who gets the とともに treatment is usually a group, such as 家族, 仲間 or 国民.',
      buildsOn: 'n5:to-together',
      bridge: 'と一緒に, as you would write it in an essay.',
      before: { t: '家族と一緒に日本へ来た。', r: 'かぞく と いっしょ に にほん え きた。', e: 'I came to Japan together with my family.' },
      after: { t: '家族とともに日本へ来た。', r: 'かぞく と ともに にほん え きた。', e: 'I came to Japan together with my family.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (person or group) + とともに', example: '家族とともに' }
      ],
      examples: [
        { t: '社長は社員とともに、新しい店を開いた。', r: 'しゃちょう わ しゃいん と ともに、 あたらしい みせ お ひらいた。', e: 'The president opened a new shop together with his staff.' },
        { t: 'やまださんは仲間とともに、山に登った。', r: 'やまだ さん わ なかま と ともに、 やま に のぼった。', e: 'Mr Yamada climbed the mountain with his companions.' },
        { t: '私は友人とともに、この町を出た。', r: 'わたし わ ゆうじん と ともに、 この まち お でた。', e: 'I left this town together with a friend.' },
        { t: '先生は学生とともに、研究を続けている。', r: 'せんせい わ がくせい と ともに、 けんきゅう お つづけて いる。', e: 'The teacher continues his research together with his students.' }
      ],
      mistakes: [
        { wrong: 'ねえ、ケンとともに行こうよ。(you are talking to a friend)', right: 'ねえ、ケンと一緒に行こうよ。', why: 'とともに is written Japanese. Said to a friend, 一緒に is the natural choice.' }
      ],
      patterns: ['とともに']
    },
    {
      slug: 'to-tomo-ni',
      title: '〜とともに (as one changes)',
      pattern: 'Verb (plain, present) / Noun + とともに',
      category: 'expression',
      register: 'written',
      meaningShort: '"As A changes, B changes": two changes that move as one.',
      explanation: `You are writing about a grandfather again, and this time about the way his health follows his age. A moment ago とともに meant "together with a person". Can the same word work when there is no person at all?

You know 家族とともに町を出た. Two people are doing one thing at the same time. Put a verb of change before とともに instead of a person, and you get two changes happening at the same time: 年を取るとともに、体が弱くなる. Together in space has become together in time. The verb is in the plain present form, or a noun of change goes before it: 時代の変化とともに.

Compare it with につれて. につれて says one change pulls the other. とともに says the two changes go along side by side, and it is often used when both are big and obvious: 技術の進歩とともに、生活が便利になった.

Now you can say that two changes belong together, a skill you will use constantly in essays and reports.`,
      nuance: 'とともに can also mark two things at one moment, which につれて cannot: ベルが鳴るとともに、みんなが立った, "the moment the bell rang, everyone stood". For two slow changes the two are often interchangeable.',
      buildsOn: 'to-tomo-ni-with',
      bridge: 'Together in space becomes together in time. After a verb, two changes move as one.',
      before: { t: '家族とともに町を出た。', r: 'かぞく と ともに まち お でた。', e: 'I left the town together with my family.' },
      after: { t: '年を取るとともに、体が弱くなる。', r: 'とし お とる と ともに、 からだ が よわく なる。', e: 'As one gets older, the body grows weaker.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present + とともに', example: '年を取るとともに' },
        { attachesTo: 'noun', rule: 'Noun of change + とともに', example: '技術の進歩とともに' }
      ],
      examples: [
        { t: '町が発展するとともに、仕事も増えた。', r: 'まち が はってん する と ともに、 しごと も ふえた。', e: 'As the town developed, work also increased.' },
        { t: '技術の進歩とともに、生活が便利になった。', r: 'ぎじゅつ の しんぽ と ともに、 せいかつ が べんり に なった。', e: 'As technology advanced, life became more convenient.' },
        { t: '秋が深まるとともに、山の色が変わってきた。', r: 'あき が ふかまる と ともに、 やま の いろ が かわって きた。', e: 'As autumn deepened, the colour of the mountains changed.' },
        { t: '人口が減るとともに、学校も少なくなった。', r: 'じんこう が へる と ともに、 がっこう も すくなく なった。', e: 'As the population fell, schools also became fewer.' }
      ],
      mistakes: [
        { wrong: '年を取るとともに、日本へ来た。(you came with your ageing parents)', right: '両親とともに日本へ来た。', why: 'After a person, とともに is "with". After a change, it means the two changes go together. Check which one you are saying.' },
        { wrong: '年を取るとともに、体を大切にしてください。', right: '年を取るとともに、体を大切にするようになった。', why: 'The second half reports a change that follows. It cannot be a request.' }
      ],
      patterns: ['るとともに']
    },
    {
      slug: 'ippou-da',
      title: '〜一方だ',
      pattern: 'Verb (plain, present) + 一方だ',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only getting more and more so": a change going one way only.',
      explanation: `You are reading the news. Prices are rising, and they have been rising for years, with no sign of a pause. You can say 物の値段が上がっていく, "prices keep going up". That is true, but it does not say how one sided it is.

You already know ていく, a change heading onward from now. 値段が上がっていく. To say that the change goes in one direction only, with no sign of stopping, take the verb in its plain present form and add **一方だ**: 物の値段が上がる一方だ. The word 一方 is "one side", and the sentence says there is only that one side.

It is almost always used for a bad or worrying change, and it is a written form: 増える一方だ, 減る一方だ, 悪くなる一方だ.

Now you can describe trends that only go one way: rents, work, rubbish, worries.`,
      nuance: 'Most often used for worrying changes: 仕事は忙しくなる一方だ. With a good change it is rarer, and it can sound ironic. 一方 on its own also means "on the other hand", which is a different pattern.',
      buildsOn: 'n4:te-kuru-change',
      bridge: 'ていく is a change heading onward. 一方だ is a change going one way only, with no sign of stopping.',
      before: { t: '物の値段が上がっていく。', r: 'もの の ねだん が あがって いく。', e: 'The prices of things keep going up.' },
      after: { t: '物の値段が上がる一方だ。', r: 'もの の ねだん が あがる いっぽう だ。', e: 'The prices of things only go up and up.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present + 一方だ', example: '上がる一方だ' }
      ],
      examples: [
        { t: 'この町の人口は減る一方だ。', r: 'この まち の じんこう わ へる いっぽう だ。', e: 'This town\'s population only falls and falls.' },
        { t: '仕事は忙しくなる一方だ。', r: 'しごと わ いそがしく なる いっぽう だ。', e: 'Work only gets busier and busier.' },
        { t: '地球の温度は上がる一方だ。', r: 'ちきゅう の おんど わ あがる いっぽう だ。', e: 'The temperature of the earth only rises.' },
        { t: '父の病気は悪くなる一方だった。', r: 'ちち の びょうき わ わるく なる いっぽう だった。', e: 'My father\'s illness only got worse.' }
      ],
      mistakes: [
        { wrong: '物の値段が上がっていく。(prices have risen for years with no sign of stopping, and it worries you)', right: '物の値段が上がる一方だ。', why: 'ていく says the change carries on. 一方だ says it goes one way only, with no sign of turning.' },
        { wrong: '物の値段は上がった一方だ。', right: '物の値段は上がる一方だった。', why: '一方だ takes the plain present. Put the past on だ.' }
      ],
      patterns: ['一方だ']
    }
  ]
}

export default chapter
