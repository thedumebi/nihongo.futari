import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 5,
  title: 'The whole range, whoever and whatever',
  arc: 'You can say "from A to B", but not "throughout", "regardless of" or "without a care for".',
  lessons: [
    {
      slug: 'ni-wataru',
      title: '〜にわたって',
      pattern: 'Noun (a span of time, place or number) + にわたって',
      category: 'expression',
      register: 'written',
      meaningShort: '"Over the whole of": one thing that stretches across a whole span.',
      explanation: `A news report has to say that the rain did not fall for an afternoon. It fell for three whole days, from beginning to end. You can say から〜にかけて, but that only sketches a rough stretch.

You know **から〜にかけて** from N3: 月曜から水曜にかけて雨が降った. It names two points and leaves the middle vague. **にわたって** drops the two points and takes the whole span as one block: 三日間にわたって雨が降った. "It rained over three whole days." 渡る is "to cross", and にわたって says the thing crossed the entire span without a gap.

It follows a noun that names a length of time, a distance or a range: 長期間, 数年, 全国, 広い範囲. Before a noun it becomes にわたる: 三日間にわたる大雨. In a more written style you also see にわたり.

This is the language of news and reports. You can now say that something covered the whole of a period, a region or a list.`,
      nuance: 'にわたって goes with a span that is large or long, so it sounds odd with a short moment: 五分にわたって sounds heavy. It describes extent, not a single point in time. It lives in writing, news and formal speech, not in casual chat.',
      buildsOn: 'n3:kara-nikakete',
      bridge: 'から〜にかけて sketches a rough stretch between two points. にわたって takes one big span and says the thing covered all of it.',
      before: { t: '月曜から水曜にかけて雨が降った。', r: 'げつよう から すいよう に かけて あめ が ふった。', e: 'It rained from Monday to Wednesday.' },
      after: { t: '三日間にわたって雨が降った。', r: 'みっかかん に わたって あめ が ふった。', e: 'It rained over three whole days.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (span) + にわたって', example: '三日間にわたって' },
        { attachesTo: 'noun', rule: 'Noun + にわたる + noun', example: '三日間にわたる大雨' },
        { attachesTo: 'noun', rule: 'Noun + にわたり (written)', example: '数年にわたり' }
      ],
      examples: [
        { t: '会議は五時間にわたって行われた。', r: 'かいぎ わ ごじかん に わたって おこなわれた。', e: 'The meeting went on for five whole hours.' },
        { t: '台風の影響で、全国にわたって大雨となった。', r: 'たいふう の えいきょう で、 ぜんこく に わたって おおあめ と なった。', e: 'Because of the typhoon, there was heavy rain across the whole country.' },
        { t: 'この会社は、十年にわたる研究の結果を発表した。', r: 'この かいしゃ わ、 じゅうねん に わたる けんきゅう の けっか お はっぴょう した。', e: 'This company announced the results of ten years of research.' },
        { t: '町の広い範囲にわたって、停電が起きた。', r: 'まち の ひろい はんい に わたって、 ていでん が おきた。', e: 'There was a power cut over a wide area of the town.' }
      ],
      mistakes: [
        { wrong: '三日間にかけて雨が降った。(it rained for three whole days)', right: '三日間にわたって雨が降った。', why: 'にかけて needs a start and an end point, as in 月曜から水曜にかけて. One whole span takes にわたって.' },
        { wrong: '昨日、五分にわたって電話した。(a short call)', right: '昨日、五分ほど電話した。', why: 'にわたって is for a long or wide span. For a short stretch, use a plain length of time.' }
      ],
      patterns: ['にわたって', 'にわたり', 'にわたる']
    },
    {
      slug: 'wo-tsuujite-span',
      title: '〜を通じて (throughout)',
      pattern: 'Noun (a period) + を通じて',
      category: 'expression',
      register: 'written',
      meaningShort: '"All through": from the start of a period to its end, without a break.',
      explanation: `You want to describe an island. It is not warm in summer only, or in the spring. It is warm in every season, all the way round the year. A word for "over a span" will not say that nothing is missing.

You met **を通じて** earlier in this level as "via": 友人を通じて彼を知った, "I got to know him through a friend". 通じる is "to pass through". Pass through a person and you arrive at someone. Pass through a whole period and you come out the other end having stayed in it all the way: この島は一年を通じて暖かい. "This island is warm all year round."

So the same word takes on a second job. Before, it named the route. Now it names a stretch of time and says the thing held from the start to the finish. The two sentences in the pair are not a swap of form but a shift of job: one を通じて is a go-between, the other is a whole year.

It follows words for a period: 一年, 季節, 生涯, 日々. You can now say what stays true through a whole period. In speech you may also hear を通して, and the two are used for this meaning in the same way.`,
      nuance: 'The span meaning goes with a whole cycle: 一年, 四季, 生涯, 学生時代. It reads as written or formal.',
      buildsOn: 'wo-tsuujite',
      bridge: 'You met を通じて as "via". Pass through a whole period instead of a person and you get "all the way through, without a break".',
      before: { t: '友人を通じて彼を知った。', r: 'ゆうじん お つうじて かれ お しった。', e: 'I got to know him through a friend.' },
      after: { t: 'この島は一年を通じて暖かい。', r: 'この しま わ いちねん お つうじて あたたかい。', e: 'This island is warm all year round.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (period) + を通じて', example: '一年を通じて' },
        { attachesTo: 'noun', rule: 'Noun (period) + を通じての + noun', example: '一年を通じての行事' }
      ],
      examples: [
        { t: 'この地方は、四季を通じて観光客が多い。', r: 'この ちほう わ、 しき お つうじて かんこうきゃく が おおい。', e: 'This region has many visitors in every season.' },
        { t: '彼は生涯を通じて、貧しい人のために働いた。', r: 'かれ わ しょうがい お つうじて、 まずしい ひと の ため に はたらいた。', e: 'Throughout his life, he worked for the poor.' },
        { t: 'この仕事は、一年を通じて忙しい。', r: 'この しごと わ、 いちねん お つうじて いそがしい。', e: 'This job is busy all year round.' },
        { t: '彼女は、学生時代を通じてテニスを続けた。', r: 'かのじょ わ、 がくせい じだい お つうじて てにす お つづけた。', e: 'She kept up tennis all through her student days.' }
      ],
      mistakes: [
        { wrong: '三日間を通じて雨が降った。(it rained for three whole days)', right: '三日間にわたって雨が降った。', why: 'This を通じて goes with a whole cycle such as a year, the seasons or a life. A measured stretch takes にわたって.' },
        { wrong: '昨日を通じて雨だった。(it rained all day yesterday)', right: '昨日は一日じゅう雨だった。', why: 'を通じて suits a long span such as a year or a life, not a single short day.' }
      ],
      // を通じて and を通して were first taught in 3.8 (wo-tsuujite)
      patterns: []
    },
    {
      slug: 'wo-towazu',
      title: '〜を問わず',
      pattern: 'Noun + を問わず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Regardless of": the thing named does not matter.',
      explanation: `You are writing the notice for a sports club. Everyone can join. You do not want to say "if you are young" or "if you are old". You want to say that age does not come into it.

You could write 年齢は聞かない。だれでも参加できる。 Two short sentences, and the first one sounds blunt. Fold them together. 問う is "to ask" or "to care about", and you know the ず form from N3: 問わず is "not asking about". 年齢を問わず、だれでも参加できる. "Regardless of age, anyone can take part."

The word before を is the thing that does not matter: 年齢, 経験, 国籍, 昼夜, 男女. It is usually a noun that names a range, or a pair of opposites. Whatever the answer would be, the sentence after it still holds.

You can now write open invitations, rules and job notices in the way they are really written. The language is formal and written.`,
      nuance: 'を問わず goes with a noun that has a range: 年齢, 国籍, 昼夜, 男女. 昼夜を問わず is a common set phrase. を問わず is happiest after a noun. For a choice built from verbs, such as "whether you go or not", the next lesson\'s にかかわらず is the natural fit.',
      buildsOn: 'n3:zu',
      bridge: '問う is "to ask", and 問わず is the ず form you met at N3: "not asking about". So X does not matter.',
      before: { t: '年齢は聞かない。だれでも参加できる。', r: 'ねんれい わ きかない。 だれ でも さんか できる。', e: 'We do not ask age. Anyone can take part.' },
      after: { t: '年齢を問わず、だれでも参加できる。', r: 'ねんれい お とわず、 だれ でも さんか できる。', e: 'Regardless of age, anyone can take part.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a range) + を問わず', example: '年齢を問わず' },
        { attachesTo: 'noun', rule: 'Noun A + B + を問わず (a pair)', example: '昼夜を問わず' }
      ],
      examples: [
        { t: 'この店では、経験を問わず、やる気のある人を募集している。', r: 'この みせ で わ、 けいけん お とわず、 やるき の ある ひと お ぼしゅう して いる。', e: 'This shop is looking for motivated people, regardless of experience.' },
        { t: 'この大学は、男女を問わず入学できる。', r: 'この だいがく わ、 だんじょ お とわず にゅうがく できる。', e: 'This university accepts students regardless of sex.' },
        { t: '国籍を問わず、留学生を受け入れている。', r: 'こくせき お とわず、 りゅうがくせい お うけいれて いる。', e: 'We take in students from abroad, regardless of nationality.' },
        { t: '経験を問わず、だれでも申し込める。', r: 'けいけん お とわず、 だれ でも もうしこめる。', e: 'Regardless of experience, anyone can apply.' },
        { t: '彼は昼夜を問わず電話をかけてくる。', r: 'かれ わ ちゅうや お とわず でんわ お かけて くる。', e: 'He phones day and night.' }
      ],
      mistakes: [
        { wrong: '年齢を聞かない、だれでも参加できる。(a formal notice)', right: '年齢を問わず、だれでも参加できる。', why: 'Two short clauses are blunt for a notice. を問わず joins them and says age is no obstacle.' },
        { wrong: '年齢が問わず、だれでも参加できる。', right: '年齢を問わず、だれでも参加できる。', why: 'The thing set aside is the object of 問う, so it takes を, not が.' }
      ],
      patterns: ['を問わず']
    },
    {
      slug: 'ni-kakawarazu',
      title: '〜にかかわらず',
      pattern: 'Noun / yes-no pair + にかかわらず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Regardless of": the same, and it likes pairs and choices.',
      explanation: `The club notice goes on. Everyone may apply, and it does not matter whether you have done it before or not. You want to name both sides of the choice, the "yes" and the "no", and say that neither changes the answer.

You know **を問わず** from the last lesson: 経験を問わず、だれでも申し込める. It sets a range aside. **にかかわらず** does the same job, and it adds a talent: it takes a clause. A verb pair, an adjective pair or a かどうか clause can stand in front: 経験のあるなしにかかわらず、だれでも申し込める. "Whether or not you have experience, anyone can apply." かかわる is "to be concerned with", so にかかわらず is "not concerned with".

It likes pairs: あるなし, 晴雨, 行く行かない, 多い少ない. It also takes a clause ending in かどうか: 雨が降るかどうかにかかわらず、行く. The form にかかわりなく says exactly the same thing.

You can now close off a condition in either direction, in notices and in news.`,
      nuance: 'を問わず and にかかわらず both take a noun or a noun pair: 男女を問わず, 天気にかかわらず. When the choice is made of verbs or adjectives, use にかかわらず. にかかわりなく is the same idea in another form. All three are written or formal.',
      buildsOn: 'wo-towazu',
      bridge: 'Both mean "regardless". にかかわらず also takes verb pairs and かどうか: 行く行かない, あるなし. にかかわりなく is the same thing.',
      before: { t: '経験を問わず、だれでも申し込める。', r: 'けいけん お とわず、 だれ でも もうしこめる。', e: 'Regardless of experience, anyone can apply.' },
      after: { t: '経験のあるなしにかかわらず、だれでも申し込める。', r: 'けいけん の ある なし に かかわらず、 だれ でも もうしこめる。', e: 'Whether or not you have experience, anyone can apply.' },
      formations: [
        { attachesTo: 'noun', rule: 'Pair (あるなし, 晴雨) + にかかわらず', example: '晴雨にかかわらず' },
        { attachesTo: 'verb-plain', rule: 'Verb か + ないか / かどうか + にかかわらず', example: '行くか行かないかにかかわらず' },
        { attachesTo: 'noun', rule: 'Noun + にかかわりなく (the same meaning)', example: '天気にかかわりなく' }
      ],
      examples: [
        { t: '試合は、天気にかかわらず行われる。', r: 'しあい わ、 てんき に かかわらず おこなわれる。', e: 'The match will be held regardless of the weather.' },
        { t: '参加するかしないかにかかわらず、連絡してください。', r: 'さんか する か しない か に かかわらず、 れんらく して ください。', e: 'Whether you will take part or not, please let us know.' },
        { t: '結果の良し悪しにかかわらず、彼の努力は認められた。', r: 'けっか の よしあし に かかわらず、 かれ の どりょく わ みとめられた。', e: 'Whether the result was good or bad, his effort was recognised.' },
        { t: '年齢にかかわらず、同じ給料が払われる。', r: 'ねんれい に かかわらず、 おなじ きゅうりょう が はらわれる。', e: 'The same pay is given regardless of age.' }
      ],
      mistakes: [
        { wrong: '経験があるを問わず、だれでも申し込める。', right: '経験があるかないかにかかわらず、だれでも申し込める。', why: 'を問わず needs a noun in front. When the choice is a clause, use にかかわらず.' },
        { wrong: '天気にかかわって、試合は行われる。', right: '天気にかかわらず、試合は行われる。', why: 'The negative is part of the pattern. にかかわって means "being involved in", which is a different meaning.' }
      ],
      patterns: ['にかかわらず', 'にかかわりなく']
    },
    {
      slug: 'mo-kamawazu',
      title: '〜もかまわず',
      pattern: 'Noun + もかまわず',
      category: 'expression',
      meaningShort: '"Paying no attention to": ignoring what one ought to mind.',
      explanation: `A man phones you at midnight. He does not think about whether you are asleep, and he does not care what the neighbours say. You want to describe him: a person who sets aside the very thing he should have taken into account.

You know **を問わず** from earlier in this chapter: 彼は昼夜を問わず電話をかけてくる. It sets a condition aside, as a matter of fact. **もかまわず** is a person ignoring something he ought to mind. かまう is "to mind" or "to care about", and the ず form says he did not. 彼は人の迷惑も構わず電話をかけてくる. "He phones without a thought for the trouble to other people."

The thing ignored is something that normally holds a person back: 迷惑, 周りの目, 時間, 雨. The writer is judging the person, and the tone is mildly critical. You will see it in kana as well: かまわず.

You can now describe a person who barges on, regardless of the cost to others.`,
      nuance: 'もかまわず is not neutral. を問わず says a condition does not matter. もかまわず says a person chose to ignore something that did matter. It is a judgement on that person, and often a critical one. It is at home in telling a story, spoken or written.',
      buildsOn: 'wo-towazu',
      bridge: '問わず sets a condition aside. もかまわず is a person ignoring something they ought to mind.',
      before: { t: '彼は昼夜を問わず電話をかけてくる。', r: 'かれ わ ちゅうや お とわず でんわ お かけて くる。', e: 'He phones day and night.' },
      after: { t: '彼は人の迷惑も構わず電話をかけてくる。', r: 'かれ わ ひと の めいわく も かまわず でんわ お かけて くる。', e: 'He phones without a thought for the trouble to others.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + もかまわず', example: '迷惑も構わず' }
      ],
      examples: [
        { t: '彼女は、周りの目も構わず大声で泣いた。', r: 'かのじょ わ、 まわり の め も かまわず おおごえ で ないた。', e: 'She cried loudly, paying no attention to the people around her.' },
        { t: '子どもたちは、雨も構わず外で遊んでいる。', r: 'こどもたち わ、 あめ も かまわず そと で あそんで いる。', e: 'The children are playing outside, paying no mind to the rain.' },
        { t: '部長は、時間も構わず部下に仕事を頼む。', r: 'ぶちょう わ、 じかん も かまわず ぶか に しごと お たのむ。', e: 'The manager asks his staff to work without thinking about the hour.' },
        { t: 'ケンは、人の目も構わず道で寝てしまった。', r: 'けん わ、 ひと の め も かまわず みち で ねて しまった。', e: 'Ken fell asleep in the street, not caring who saw him.' }
      ],
      mistakes: [
        { wrong: '彼は人の迷惑を問わず電話をかけてくる。(he ignores the trouble to others)', right: '彼は人の迷惑も構わず電話をかけてくる。', why: 'を問わず sets a condition aside, as in 昼夜を問わず. Ignoring what one should mind is もかまわず.' },
        { wrong: '年齢もかまわず、だれでも参加できる。(a club notice)', right: '年齢を問わず、だれでも参加できる。', why: 'もかまわず describes a person ignoring something. A notice that sets age aside uses を問わず.' }
      ],
      patterns: ['もかまわず', 'も構わず']
    }
  ]
}

export default chapter
