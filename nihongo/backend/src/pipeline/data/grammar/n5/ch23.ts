import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 23,
  title: 'Sentences inside sentences',
  arc: 'Each sentence says one thing. You can\'t yet describe a noun with a whole sentence, report someone\'s words, or explain yourself.',
  lessons: [
    {
      slug: 'modifying-clause',
      title: 'Plain sentence + noun',
      pattern: 'Plain-form sentence + Noun',
      category: 'construction',
      register: 'casual',
      meaningShort: 'A whole sentence describes a noun, like "the book I bought".',
      explanation: `You want to point at a book and say that you bought it yesterday. You can say これは本です, and you can say きのう買いました. You cannot yet put the two together as one description.

You know 高い本. An adjective in front of a noun describes it. That is the place where a describing word goes, and a whole sentence can go in the same place. Take the plain form きのう買った, "bought yesterday", and put it straight before the noun: きのう買った本. "The book I bought yesterday." Nothing joins them. There is no word for "that" or "which". The describing part comes first, and the noun comes last.

The describing part can be any plain-form sentence. A verb in the dictionary form, the た-form or the ない-form works, and so does an adjective. A な-adjective keeps its な: しずかな店. 毎日読む本, "the book I read every day". あそこにいる人, "the person over there".

Now you can say which one you mean by saying what is true of it, and that is how Japanese builds long, exact descriptions.`,
      nuance: 'The describing part is always plain, even when the whole sentence is polite. Politeness belongs to the end of the main sentence only.',
      buildsOn: 'i-adj-modifying',
      bridge: '高い本 put one adjective in front of a noun. A whole plain-form sentence goes in the same place, with no word for "that" or "which".',
      before: { t: 'これは高い本です。', r: 'これ わ たかい ほん です。', e: 'This is an expensive book.' },
      after: { t: 'これはきのう買った本です。', r: 'これ わ きのう かった ほん です。', e: 'This is the book I bought yesterday.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain-form verb + Noun', example: '買った本、読む本' },
        { attachesTo: 'i-adj', rule: 'Plain-form adjective + Noun', example: '高い本' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + Noun', example: 'しずかな店' }
      ],
      examples: [
        { t: 'これはきのう買った本です。', r: 'これ わ きのう かった ほん です。', e: 'This is the book I bought yesterday.' },
        { t: 'これは日本で買ったかばんです。', r: 'これ わ にほん で かった かばん です。', e: 'This is a bag I bought in Japan.' },
        { t: 'あそこにいる人はマリアさんです。', r: 'あそこ に いる ひと わ まりあ さん です。', e: 'The person over there is Maria.' },
        { t: 'ケンさんは毎日コーヒーを飲む人です。', r: 'けん さん わ まいにち こーひー お のむ ひと です。', e: 'Ken is a person who drinks coffee every day.' }
      ],
      mistakes: [
        { wrong: 'これはきのう買いました本です。', right: 'これはきのう買った本です。', why: 'The describing part is plain. ました stays at the end of the main sentence only.' },
        { wrong: 'これはきのう買ったの本です。', right: 'これはきのう買った本です。', why: 'の joins nouns. A verb goes straight in front of the noun it describes.' },
        { wrong: 'ここはしずかだ店です。', right: 'ここはしずかな店です。', why: 'Before a noun, だ becomes な.' }
      ],
      patterns: []
    },
    {
      slug: 'ga-in-clause',
      title: 'が inside a describing clause',
      pattern: 'Subject + が + Plain verb + Noun',
      category: 'particle',
      register: 'casual',
      meaningShort: 'Inside a describing clause, the doer takes が.',
      explanation: `You want to say that this is the book Mr Suzuki bought. You have the pattern for describing a noun with a sentence, and now there is a person inside it.

You know すずきさんは本を買いました. The は marks the topic of the whole sentence, and it makes sense there. Now put that sentence in front of 本 to describe it, and a problem comes up. A describing clause is only part of a sentence, and the topic belongs to the whole. So **は cannot go in the clause**. The doer takes が instead: すずきさんが買った本. "The book Mr Suzuki bought."

The full sentence is これはすずきさんが買った本です. Here は is still doing its job, on これ, outside the clause. The clause has its own subject, with が.

Sometimes you will see の in place of が: すずきさんの買った本. It means the same, and が is the more common.

Now you can say who did the action inside a description, and you can keep は for the sentence as a whole.`,
      nuance: 'の in place of が is a little more formal, and it works only inside a clause: すずきさんの買った本.',
      buildsOn: 'modifying-clause',
      bridge: 'は belongs to the whole sentence and cannot go inside a describing clause. The doer inside the clause takes が, or sometimes の.',
      before: { t: 'すずきさんは本を買いました。', r: 'すずき さん わ ほん お かいました。', e: 'Mr Suzuki bought a book.' },
      after: { t: 'これはすずきさんが買った本です。', r: 'これ わ すずき さん が かった ほん です。', e: 'This is the book Mr Suzuki bought.' },
      formations: [
        { attachesTo: 'noun', rule: 'Subject + が + plain verb + Noun', example: 'すずきさんが買った本' }
      ],
      examples: [
        { t: 'これはすずきさんが買った本です。', r: 'これ わ すずき さん が かった ほん です。', e: 'This is the book Mr Suzuki bought.' },
        { t: 'これはマリアさんが作ったケーキです。', r: 'これ わ まりあ さん が つくった けーき です。', e: 'This is the cake Maria made.' },
        { t: 'これはケンさんが毎日読む本です。', r: 'これ わ けん さん が まいにち よむ ほん です。', e: 'This is the book Ken reads every day.' },
        { t: 'あれはやまださんがよく行く店です。', r: 'あれ わ やまだ さん が よく いく みせ です。', e: 'That is the shop Ms Yamada often goes to.' }
      ],
      mistakes: [
        { wrong: 'これはすずきさんは買った本です。', right: 'これはすずきさんが買った本です。', why: 'は marks the topic of the whole sentence. Inside a describing clause, the doer takes が.' }
      ],
      patterns: []
    },
    {
      slug: 'toki',
      title: '〜とき',
      pattern: 'Plain sentence / Noun + の / な-adjective + な + とき',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'When: the time at which something is true.',
      explanation: `You bought a bag in Japan, and you want to say so as a story: "when I went to Japan, I bought this bag". You can describe a bag with a clause. You want to describe a moment in the same way.

You know これは日本で買ったかばんです. The clause 日本で買った describes the noun かばん. **とき** is a noun too. It means "time", and so you describe it exactly like any other noun: put a plain sentence in front. 日本に行ったとき. "The time I went to Japan", which is to say "when I went to Japan". Then add the rest: 日本に行ったとき、このかばんを買いました.

A noun in front of とき needs の, as always: 子どものとき, "when I was a child". A な-adjective needs な: ひまなとき, "when I am free". An い-adjective goes straight on: さびしいとき.

The tense in front of とき tells you whether the action was finished at that moment. 日本に行くとき is on the way out. 日本に行ったとき is after arriving. Now you can anchor one event to another.`,
      nuance: 'The tense before とき is about the order of the two events, not about when the whole sentence takes place. 行くとき is "when I am about to go", and 行ったとき is "when I have gone". The final verb decides whether the whole sentence is in the past or not.',
      buildsOn: 'modifying-clause',
      bridge: 'とき is a noun meaning "time", so it is described like any noun: a plain sentence, an adjective, or a noun with の in front of it.',
      before: { t: 'これは日本で買ったかばんです。', r: 'これ わ にほん で かった かばん です。', e: 'This is a bag I bought in Japan.' },
      after: { t: '日本に行ったとき、このかばんを買いました。', r: 'にほん に いった とき、 この かばん お かいました。', e: 'When I went to Japan, I bought this bag.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + とき', example: '行くとき、行ったとき' },
        { attachesTo: 'i-adj', rule: 'い-adjective + とき', example: '高いとき' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + とき', example: 'ひまなとき' },
        { attachesTo: 'noun', rule: 'Noun + の + とき', example: '子どものとき' }
      ],
      examples: [
        { t: '日本に行ったとき、このかばんを買いました。', r: 'にほん に いった とき、 この かばん お かいました。', e: 'When I went to Japan, I bought this bag.' },
        { t: 'うちを出るとき、でんきをけします。', r: 'うち お でる とき、 でんき お けします。', e: 'When I leave the house, I turn off the light.' },
        { t: 'ひまなとき、本を読みます。', r: 'ひま な とき、 ほん お よみます。', e: 'When I am free, I read books.' },
        { t: '雨のとき、バスで行きます。', r: 'あめ の とき、 ばす で いきます。', e: 'When it rains, I go by bus.' }
      ],
      mistakes: [
        { wrong: '日本に行くとき、このかばんを買いました。(meaning "after I arrived")', right: '日本に行ったとき、このかばんを買いました。', why: '行くとき is before or on the way. For something done after arriving, the clause takes the た-form.' },
        { wrong: 'ひまとき、本を読みます。', right: 'ひまなとき、本を読みます。', why: 'A な-adjective takes な before a noun, and とき is a noun.' }
      ],
      patterns: ['とき']
    },
    {
      slug: 'to-quotation',
      title: '〜と言いました',
      pattern: 'Plain sentence + と + 言いました',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Reports what someone said: "said that".',
      explanation: `Mr Suzuki said something to you at the office. You want to pass it on. You can quote his exact words, but you want to report them in your own sentence.

You know 「ありがとう」と言いました. と marked the exact words that were said. The same と marks any words, and the words need no quotation marks. Report them as a plain-form sentence in front of と: すずきさんはあした来ると言いました. "Mr Suzuki said that he will come tomorrow."

The words in front of と stay plain, even in a polite sentence. 来ます would sound as if you were quoting. The politeness belongs to the outer verb, 言いました, and not to what he said.

A noun or a な-adjective takes だ before と: あしたは休みだと言いました. Now you can report what other people said, in your own sentence.`,
      nuance: 'The tense inside the quotation is the tense of the original speaker. If Mr Suzuki said "I will come tomorrow", it is 来ると, even if the telling is in the past. A quote is a whole sentence, so it keeps its own は: この店は安いと言いました. The other verbs you can put after と, such as thinking, come later.',
      buildsOn: 'to-iimasu',
      bridge: 'と marked a name, or one word you quoted. It can mark a whole reported sentence, in the plain form, with no quotation marks.',
      before: { t: '「ありがとう」と言いました。', r: 'ありがとう と いいました。', e: 'I said "thank you".' },
      after: { t: 'すずきさんはあした来ると言いました。', r: 'すずき さん わ あした くる と いいました。', e: 'Mr Suzuki said that he will come tomorrow.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + と + 言いました', example: '来ると言いました。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + と + 言いました', example: 'おいしいと言いました。' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + と + 言いました', example: '休みだと言いました。' }
      ],
      examples: [
        { t: 'すずきさんはあした来ると言いました。', r: 'すずき さん わ あした くる と いいました。', e: 'Mr Suzuki said that he will come tomorrow.' },
        { t: 'マリアさんはこの店は安いと言いました。', r: 'まりあ さん わ この みせ わ やすい と いいました。', e: 'Maria said that this shop is cheap.' },
        { t: 'ケンさんはあしたは休みだと言いました。', r: 'けん さん わ あした わ やすみ だ と いいました。', e: 'Ken said that tomorrow is a day off.' },
        { t: 'やまださんは何も食べなかったと言いました。', r: 'やまだ さん わ なにも たべ なかった と いいました。', e: 'Ms Yamada said that she ate nothing.' }
      ],
      mistakes: [
        { wrong: 'すずきさんはあした来ますと言いました。(reporting it in your own words)', right: 'すずきさんはあした来ると言いました。', why: 'Reported words are plain. 来ます would be his exact words, in quotation marks.' },
        { wrong: 'ケンさんはあしたは休みと言いました。', right: 'ケンさんはあしたは休みだと言いました。', why: 'A noun in front of と needs だ, so that it is a plain sentence.' }
      ],
      patterns: []
    },
    {
      slug: 'no-explanatory',
      title: '〜んです / 〜のです',
      pattern: 'Plain sentence + んです',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Marks a sentence as an explanation, or asks for one.',
      explanation: `A colleague will not be coming to dinner tonight, and you ask why. They want to explain that they have a headache. A plain statement would sound flat. A person who explains needs a way of saying "here is the reason".

You know どうして行きませんか. どうして asks for a reason, and the answer ends in から. Another way to answer, and to ask, is **んです**. Put it on a plain-form sentence: どうして行かないんですか。あたまがいたいんです. "Why aren't you going? I have a headache."

んです does not add new facts. It tells the listener that this sentence is the explanation, or the background, for something. In a question, it asks for one: どうしたんですか, "what is the matter?"

A noun or a な-adjective takes な before んです: 休みなんです, "it is that I have a day off". Written more fully it is のです, and you may see it in books.

Now you can explain yourself and ask others to explain.`,
      nuance: 'Compare 行きません and 行かないんです. The first states the plan. The second gives the reason behind it, and invites the listener in. Used where no explanation is called for, it can sound pushy.',
      buildsOn: 'doushite',
      bridge: 'どうして asks for a reason. んです on a plain form marks the sentence as an explanation, or as a request for one. Nouns and な-adjectives take な first.',
      before: { t: 'どうして行きませんか。', r: 'どうして いきません か。', e: 'Why aren\'t you going?' },
      after: { t: 'どうして行かないんですか。あたまがいたいんです。', r: 'どうして いか ない ん です か。 あたま が いたい ん です。', e: 'Why aren\'t you going? I have a headache.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + んです', example: '行かないんです。' },
        { attachesTo: 'i-adj', rule: 'い-adjective + んです', example: 'あたまがいたいんです。' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + なんです', example: '休みなんです。' }
      ],
      examples: [
        { t: 'どうして行かないんですか。あたまがいたいんです。', r: 'どうして いか ない ん です か。 あたま が いたい ん です。', e: 'Why aren\'t you going? I have a headache.' },
        { t: 'どうしたんですか。きのう、ねなかったんです。', r: 'どう した ん です か。 きのう、 ね なかった ん です。', e: 'What is the matter? I did not sleep last night.' },
        { t: 'あしたは学校に行きません。休みなんです。', r: 'あした わ がっこう に いきません。 やすみ な ん です。', e: 'I am not going to school tomorrow. It is a day off.' },
        { t: 'どうして食べないんですか。きらいなんです。', r: 'どうして たべ ない ん です か。 きらい な ん です。', e: 'Why aren\'t you eating it? I do not like it.' }
      ],
      mistakes: [
        { wrong: 'いそがしいなんです。', right: 'いそがしいんです。', why: 'な is only for nouns and な-adjectives. An い-adjective goes straight on.' },
        { wrong: '休みだんです。', right: '休みなんです。', why: 'Before んです, だ becomes な.' }
      ],
      patterns: ['いんです', 'なんです', 'たんです', 'だんです', 'るんです']
    },
    {
      slug: 'node',
      title: '〜ので',
      pattern: 'Plain sentence + ので',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'Because: a softer reason than から.',
      explanation: `You have a headache, and you want to tell your teacher that you are going home. A bare あたまがいたいんです is an explanation, but it stops there. You want the explanation and what follows, in one sentence.

You know あたまがいたいんです. んです ends a sentence that explains. Change its です into で and the explanation can join on to its result: あたまがいたいので、帰ります. "I have a headache, so I will go home." That is **ので**. It is の, the same の that was in んです, with で after it.

The rules for what comes before are the ones you already know. The plain form comes first. A noun or a な-adjective takes な: ひまなので, 休みなので.

You know から as well, which also gives a reason. ので is softer. から says "this is my reason". ので says "this is how things are". That is why it is the one to use with a teacher.`,
      nuance: 'から states your own reasoning and can sound like a defence or an argument. ので presents a circumstance and leaves the listener to see the point. Excuses, apologies and polite requests reach for ので. After ので, the main part is rarely a command.',
      buildsOn: 'no-explanatory',
      bridge: 'んです ends a sentence that explains. Turn its です into で and the explanation joins onto its result: ので, a softer "because" than から.',
      before: { t: 'あたまがいたいんです。', r: 'あたま が いたい ん です。', e: 'I have a headache.' },
      after: { t: 'あたまがいたいので、帰ります。', r: 'あたま が いたい ので、 かえります。', e: 'I have a headache, so I will go home.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ので', example: '行かないので' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ので', example: 'あたまがいたいので' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + なので', example: '休みなので' }
      ],
      examples: [
        { t: 'あたまがいたいので、帰ります。', r: 'あたま が いたい ので、 かえります。', e: 'I have a headache, so I will go home.' },
        { t: 'あしたは休みなので、ゆっくりねます。', r: 'あした わ やすみ な ので、 ゆっくり ねます。', e: 'Tomorrow is a day off, so I will sleep in.' },
        { t: 'お金がないので、買いません。', r: 'おかね が ない ので、 かいません。', e: 'I have no money, so I will not buy it.' },
        { t: 'ひまなので、友だちに会います。', r: 'ひま な ので、 ともだち に あいます。', e: 'I am free, so I will meet a friend.' }
      ],
      mistakes: [
        { wrong: 'あたまがいたいんです、帰ります。', right: 'あたまがいたいので、帰ります。', why: 'んです ends a sentence. To join the reason to its result, change です to で: ので.' },
        { wrong: 'ひまだので、友だちに会います。', right: 'ひまなので、友だちに会います。', why: 'A noun or a な-adjective takes な before ので, and not だ.' }
      ],
      patterns: ['ので']
    }
  ]
}

export default chapter
