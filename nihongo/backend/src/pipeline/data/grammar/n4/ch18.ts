import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 18,
  title: 'Duty and orders',
  arc: 'You know the polite "must" and "must not". You can\'t yet say "must" the way friends do, or read a flat command.',
  lessons: [
    {
      slug: 'nakute-wa-ikenai',
      title: '〜なくてはいけない',
      pattern: 'Verb (ない form, ない → なくて) + はいけない',
      category: 'construction',
      meaningShort: '"Must": forbidding the not-doing.',
      explanation: `Your teacher says you must be at the station by seven. You already have a way to say "I must go": 行かなければなりません, and you have been saying it since N5. It is correct, but it is long, and there is another way that sounds a little more personal.

You know 行ってはいけません, "you must not go". The pattern is て, then は, then いけません, and together they forbid an action. Now you want to forbid the opposite of going. Take the ない form of the verb, 行かない, and put it where 行って stood, with ない turned into なくて: 行かなくてはいけません. "I must go." You have forbidden the not-going, and that comes to the same as "must".

So a doubled negative becomes a duty. It is a good habit to read it that way: the verb stays, ない turns the action round, and いけません stops it.

Now you have a second way to say "must", and the way it is built will help with the shortened forms to come.`,
      nuance: 'なくてはいけません and なければなりません mean the same. The first sounds a little more personal, as if the duty is yours. なくてはならない also exists and is somewhat more formal.',
      buildsOn: 'n5:te-wa-ikemasen',
      bridge: '〜てはいけません forbids doing. Put なくて in and it forbids not doing, which comes to "must". It sounds a little more personal than ならない.',
      before: { t: '行ってはいけません。', r: 'いって わ いけません。', e: 'You must not go.' },
      after: { t: '行かなくてはいけません。', r: 'いかなくて わ いけません。', e: 'I must go.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) ない → なくて + は + いけません', example: '行かなくてはいけません' }
      ],
      examples: [
        { t: 'あした、六時に起きなくてはいけません。', r: 'あした、 ろくじ に おきなくて わ いけません。', e: 'I must get up at six tomorrow.' },
        { t: '薬を飲まなくてはいけません。', r: 'くすり お のまなくて わ いけません。', e: 'I must take my medicine.' },
        { t: '宿題をしなくてはいけません。', r: 'しゅくだい お しなくて わ いけません。', e: 'I must do my homework.' },
        { t: 'パスポートを持って行かなくてはいけません。', r: 'ぱすぽーと お もって いかなくて わ いけません。', e: 'I must take my passport.' }
      ],
      mistakes: [
        { wrong: '行ってはいけません。(you mean you must go)', right: '行かなくてはいけません。', why: 'てはいけません forbids going. To say you must go, forbid the not-going: ない becomes なくて.' },
        { wrong: '行かなくていけません。', right: '行かなくてはいけません。', why: 'は stays. Without it, なくて means "since I do not go" and the duty is lost.' }
      ],
      patterns: ['なくては']
    },
    {
      slug: 'nai-to-ikenai',
      title: '〜ないといけない',
      pattern: 'Verb (ない form) + といけない',
      category: 'construction',
      meaningShort: '"Must": if I do not, it is no good.',
      explanation: `The time is getting on, and you want to say that you must go. 行かなくてはいけません is correct, but it is a mouthful. There is a shorter way, and it is the one you will hear most.

You know 今行かないと、間に合いません. と in 〜ないと is the と of results that follow automatically: "if I do not go now, I will not be on time". It states a condition and a result. Now keep the condition and let the result be the plain いけません, "it is no good": 今行かないといけません. "I must go now."

The meaning comes from the two halves together. "If I do not go, it is no good" is the same as "I have to go". Nothing is left to learn but the shape: the ない form, と, and いけない or いけません.

This is the form you will hear most in everyday talk, and it is shorter than the two you know. It is easy to build, because all it needs is the ない form.`,
      nuance: 'In speech the いけない often drops off: 行かないと。 and the other person understands. Do not write the shortened version in an essay or an email to someone you do not know.',
      buildsOn: 'to-conditional',
      bridge: 'The と of automatic results: "if I don\'t, it\'s no good". This is the most conversational of the three.',
      before: { t: '今行かないと、間に合いません。', r: 'いま いかない と、 まにあいません。', e: 'If I do not go now, I will not be on time.' },
      after: { t: '今行かないといけません。', r: 'いま いかない と いけません。', e: 'I must go now.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) + と + いけない / いけません', example: '行かないといけません' }
      ],
      examples: [
        { t: 'もう、帰らないといけません。', r: 'もう、 かえらない と いけません。', e: 'I must go home now.' },
        { t: '早く、宿題をしないといけません。', r: 'はやく、 しゅくだい お しない と いけません。', e: 'I must do my homework quickly.' },
        { t: '今日は、母に電話しないといけません。', r: 'きょう わ、 はは に でんわ しない と いけません。', e: 'I must phone my mother today.' },
        { t: '友だちに会うから、もう出かけないといけません。', r: 'ともだち に あう から、 もう でかけない と いけません。', e: 'I am meeting a friend, so I must go out now.' }
      ],
      mistakes: [
        { wrong: '今行くといけません。(you mean you must go now)', right: '今行かないといけません。', why: '行くといけません says "if I go, it is no good". The duty sits on not doing: ない comes before と.' }
      ],
      patterns: ['ないといけない', 'ないといけません']
    },
    {
      slug: 'nakucha',
      title: '〜なくちゃ / 〜なきゃ',
      pattern: 'Verb (ない form, ない → なくちゃ / なきゃ)',
      category: 'construction',
      register: 'casual',
      meaningShort: '"Gotta": なくては and なければ squeezed for friends.',
      explanation: `It is late, and you are leaving a friend's flat. You do not want to say 行かなくてはいけません, which sounds like you are reading from a letter. You want the quick version.

You know もう行かなくてはいけない. Speech wears words down. なくては is said so often that the は and the て run together into ちゃ: なくちゃ. And the rest, いけない, often drops out, because everyone knows what you mean: もう行かなくちゃ. "I gotta go now."

なければ squeezes the same way. You opened it up in chapter 12: 行かなければ, "if I do not go". In speech it shrinks to **なきゃ**, and the なりません drops off: もう行かなきゃ. The two mean the same. なきゃ is a little more common, and you will hear both every day.

Now you can say "I must" the way friends say it, in a breath.`,
      nuance: 'なくちゃ and なきゃ are spoken and casual. They suit friends and family. To a teacher or a customer, keep なくてはいけません or なければなりません.',
      buildsOn: 'nakute-wa-ikenai',
      bridge: 'In speech なくては is squeezed to なくちゃ and なければ to なきゃ, and the rest is often left unsaid.',
      before: { t: 'もう行かなくてはいけない。', r: 'もう いかなくて わ いけない。', e: 'I must go now.' },
      after: { t: 'もう行かなくちゃ。', r: 'もう いかなくちゃ。', e: 'I have got to go now.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) ない → なくちゃ', example: '行かなくちゃ' },
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) ない → なきゃ', example: '行かなきゃ' }
      ],
      examples: [
        { t: 'もう、寝なくちゃ。', r: 'もう、 ねなくちゃ。', e: 'I have got to go to bed now.' },
        { t: '友だちが待っているから、早く行かなくちゃ。', r: 'ともだち が まって いる から、 はやく いかなくちゃ。', e: 'A friend is waiting, so I have got to hurry.' },
        { t: 'あ、薬を飲まなきゃ。', r: 'あ、 くすり お のまなきゃ。', e: 'Oh, I have got to take my medicine.' },
        { t: '友だちに電話しなきゃ。', r: 'ともだち に でんわ し なきゃ。', e: 'I have got to phone a friend.' }
      ],
      mistakes: [
        { wrong: '先生、もう行かなくちゃ。(to a teacher)', right: '先生、もう行かなくてはいけません。', why: 'なくちゃ and なきゃ are for friends. To a teacher, keep the full form.' }
      ],
      patterns: ['なくちゃ', 'なきゃ']
    },
    {
      slug: 'cha-dame',
      title: '〜ちゃだめ / 〜ちゃいけない',
      pattern: 'Verb (て form, て → ちゃ / で → じゃ) + だめ',
      category: 'construction',
      register: 'casual',
      meaningShort: '"Must not": てはいけない squeezed for friends.',
      explanation: `A small cousin of yours is about to eat the last biscuit before dinner. You want to say, in the way a family says it, that she must not.

You know もう食べなくちゃ, "I must eat now". The ちゃ in it came from squeezing なくては. The same squeeze works on the "must not" side, where you have known ては since 行ってはいけません. The て and the は run together into ちゃ: 食べてはいけない becomes 食べちゃいけない. And だめ, "no good", is the casual way to say いけない. So もう食べちゃだめ. "You must not eat any more."

After a verb that ends in で, such as 飲んで, the squeeze gives じゃ: 飲んでは becomes 飲んじゃ, as in 飲んじゃだめ. The ちゃ is only the shrunk form of ては, and じゃ is the shrunk form of では.

Notice what you have: ない plus ちゃ is "must", and the verb plus ちゃ alone is "must not". The ない makes all the difference.`,
      nuance: 'ちゃだめ is casual, and it is what a parent or a friend says. It is a flat "do not". To a stranger, a gentle ないでください is better. Do not mix up the two: 食べなくちゃ is "I must eat", and 食べちゃだめ is "do not eat".',
      buildsOn: 'nakucha',
      bridge: 'The same squeeze on the "must not" side: ては becomes ちゃ and では becomes じゃ. だめ is the casual いけない.',
      before: { t: 'もう食べなくちゃ。', r: 'もう たべなくちゃ。', e: 'I have got to eat now.' },
      after: { t: 'もう食べちゃだめ。', r: 'もう たべちゃ だめ。', e: 'You must not eat any more.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb (て form) て → ちゃ + だめ / いけない', example: '食べちゃだめ' },
        { attachesTo: 'verb-te', rule: 'Verb (で form) で → じゃ + だめ / いけない', example: '飲んじゃだめ' }
      ],
      examples: [
        { t: '夜は、コーヒーを飲んじゃだめ。', r: 'よる わ、 こーひー お のんじゃ だめ。', e: 'You must not drink coffee at night.' },
        { t: '見ちゃだめ。', r: 'みちゃ だめ。', e: 'You must not look.' },
        { t: '家の中で、走っちゃだめ。', r: 'いえ の なか で、 はしっちゃ だめ。', e: 'You must not run inside the house.' },
        { t: 'それは、食べちゃいけないよ。', r: 'それ わ、 たべちゃ いけない よ。', e: 'You must not eat that, you know.' }
      ],
      mistakes: [
        { wrong: 'ここで食べなくちゃだめ。(you mean "do not eat here")', right: 'ここで食べちゃだめ。', why: 'なくちゃ with ない is "must". To forbid, use the verb alone with ちゃ.' }
      ],
      patterns: ['ちゃだめ', 'じゃだめ', 'ちゃいけない']
    },
    {
      slug: 'hitsuyou',
      title: '〜必要がある / 〜必要はない',
      pattern: 'Verb (dictionary form) / Noun の + 必要がある',
      category: 'expression',
      meaningShort: '"There is a need to": a requirement, stated without pressing.',
      explanation: `You are explaining a rule to a visitor: you have to book a table. You do not want to press them with a "must". You want to state what the situation needs, as a fact, the way a sign would.

You know 予約しなければなりません. It tells the person that they are bound to do it. When you only want to say what is needed, without leaning on anyone, there is a noun for that: **必要**, "need". 予約する必要があります. "There is a need to book." The plain verb goes in front, and ある says that the need exists.

The negative is 必要はない: 予約する必要はありません. "There is no need to book." That is a neat way to tell someone they can relax, and it is a little more formal than なくてもいい. Before a noun, 必要 takes の in the way that all nouns do: 予約の必要があります, "booking is necessary".

Now you can state requirements calmly. This is the voice of guides and notices, and it is worth using when you do not want to sound bossy.`,
      nuance: 'The は in 必要はない points at the "need" and makes it a contrast, as in "it is not that there is a need". 必要がない is also said and means the same. For "there is no need", keep the verb as it is and make 必要 negative: する必要はない. しない必要がある means "there is a need not to".',
      buildsOn: 'n5:nakereba-narimasen',
      bridge: 'The neutral way to say it, with the noun 必要, "need". It states a requirement without pressing. 必要はない is "there is no need".',
      before: { t: '予約しなければなりません。', r: 'よやく し なければ なりません。', e: 'You have to book.' },
      after: { t: '予約する必要があります。', r: 'よやく する ひつよう が あります。', e: 'There is a need to book.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + 必要がある / 必要はない', example: '予約する必要がある' },
        { attachesTo: 'noun', rule: 'Noun + の + 必要がある', example: '予約の必要がある' }
      ],
      examples: [
        { t: '切符を買う必要がありますか。', r: 'きっぷ お かう ひつよう が あります か。', e: 'Is there a need to buy a ticket?' },
        { t: '傘を持って行く必要はありません。', r: 'かさ お もって いく ひつよう わ ありません。', e: 'There is no need to take an umbrella.' },
        { t: '薬を毎日飲む必要があります。', r: 'くすり お まいにち のむ ひつよう が あります。', e: 'You need to take the medicine every day.' },
        { t: '早く行く必要はない。', r: 'はやく いく ひつよう わ ない。', e: 'There is no need to go early.' }
      ],
      mistakes: [
        { wrong: '予約しない必要があります。(you mean there is no need)', right: '予約する必要はありません。', why: '予約しない必要がある says there is a need not to book. For "no need", keep the verb and make 必要 negative.' }
      ],
      patterns: ['必要']
    },
    {
      slug: 'meirei',
      title: '命令形 (imperative)',
      pattern: 'Verb (え row / ろ) as a command',
      category: 'construction',
      register: 'casual',
      meaningShort: 'The bare command: firm, short and rough.',
      explanation: `You are watching a football match with your friends. The coach shouts at the players, and the shout is a single word. You hear 走れ, and you have never been taught it.

You know 早く食べなさい. なさい is firm, but it is proper. A parent says it, and so does a teacher. Now take the same idea and remove everything polite. What is left is the bare **imperative**. For う-verbs, the last sound slides to the え row: 行く becomes 行け, 止まる becomes 止まれ. For る-verbs, る is swapped for ろ: 食べる becomes 食べろ, 起きる becomes 起きろ. The irregulars are しろ and 来い (こい).

It is blunt. You hear it on signs (止まれ), from coaches, in rough speech, and inside quotations, such as 先生は「静かにしろ」と言いました. You will not use it to people you want to stay friends with. But you need to recognise it, because it appears in manga, in songs and at the stadium.

Now you can read a flat command, and you will not be taken by surprise when you hear one.`,
      nuance: 'The imperative is rare in ordinary conversation. がんばれ is the exception: it is a shout of support, not an order. Between close friends, a short 来い or 見ろ can be playful, but the tone does the work.',
      buildsOn: 'n5:nasai',
      bridge: '〜なさい is firm but proper. The imperative is bare: え row for う-verbs, ろ for る-verbs, しろ and 来い (こい). You will meet it on signs, in sport, in rough speech and inside quotations.',
      before: { t: '早く食べなさい。', r: 'はやく たべなさい。', e: 'Eat quickly.' },
      after: { t: '早く食べろ。', r: 'はやく たべろ。', e: 'Eat quickly.' },
      formations: [
        { attachesTo: 'verb-u', rule: 'う-verb: last sound → え row', example: '行け' },
        { attachesTo: 'verb-ru', rule: 'る-verb: る → ろ', example: '食べろ' },
        { attachesTo: 'verb-irregular', rule: 'する → しろ, 来る → 来い (こい)', example: 'しろ' }
      ],
      examples: [
        { t: '止まれ。', r: 'とまれ。', e: 'Stop.' },
        { t: '早く起きろ。', r: 'はやく おきろ。', e: 'Get up quickly.' },
        { t: 'ここに来い。', r: 'ここ に こい。', e: 'Come here.' },
        { t: '先生は「静かにしろ」と言いました。', r: 'せんせい わ 「 しずか に しろ 」 と いいました。', e: 'The teacher said, "Be quiet."' }
      ],
      mistakes: [
        { wrong: '早く食べろ。(to your child, firm but proper)', right: '早く食べなさい。', why: 'なさい is firm but proper, and parents and teachers use it. The bare imperative is rough.' },
        { wrong: '早く食べれ。', right: '早く食べろ。', why: 'る-verbs swap る for ろ. The え row is for う-verbs.' }
      ],
      patterns: ['食べろ', '起きろ', '止まれ', '来い', 'にしろ']
    },
    {
      slug: 'kinshi-na',
      title: '〜な (prohibition)',
      pattern: 'Verb (dictionary form) + な',
      category: 'construction',
      register: 'casual',
      meaningShort: 'The bare "do not": the dictionary form plus な.',
      explanation: `Outside a building site, a sign says 入るな. It is not a polite request, and it is not trying to be one. It is a flat "do not enter".

You know the bare command 入れ, "go in". For the negative command, you do not shuffle sounds about. The shape is simpler than the positive one: take the dictionary form and add **な**. 入る becomes 入るな. 走る becomes 走るな. 行く becomes 行くな. Every verb follows the same rule, and the irregulars are no exception: するな and 来るな.

You will find it on warning signs, in sport and in rough or very close talk, as with the imperative. In a quotation it is common: 母は「行くな」と言いました, "my mother said not to go".

Now you can read the sign that tells you what not to do, and you know that it is, like the imperative, to be recognised more than used.`,
      nuance: 'Do not mix it with the softening な in 食べな, which is a clipped 食べなさい and urges, not forbids. The verb form tells them apart: dictionary form plus な forbids, and ます-stem plus な urges. For a polite "do not", use ないでください.',
      buildsOn: 'meirei',
      bridge: 'The negative command is simpler: the dictionary form plus な.',
      before: { t: '入れ。', r: 'はいれ。', e: 'Go in.' },
      after: { t: '入るな。', r: 'はいる な。', e: 'Do not go in.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + な', example: '入るな' }
      ],
      examples: [
        { t: '中に入るな。', r: 'なか に はいる な。', e: 'Do not go in.' },
        { t: 'ここで走るな。', r: 'ここ で はしる な。', e: 'Do not run here.' },
        { t: '母は「行くな」と言いました。', r: 'はは わ 「 いく な 」 と いいました。', e: 'My mother said, "Do not go."' },
        { t: '約束を忘れるな。', r: 'やくそく お わすれる な。', e: 'Do not forget the promise.' }
      ],
      mistakes: [
        { wrong: '入れ。(you want to say do not enter)', right: '入るな。', why: 'The imperative 入れ means "go in". The negative command is the dictionary form plus な.' },
        { wrong: '食べないな。', right: '食べるな。', why: 'な goes on the dictionary form, not on the ない form.' }
      ],
      patterns: ['入るな', '走るな', '行くな', '忘れるな']
    }
  ]
}

export default chapter
