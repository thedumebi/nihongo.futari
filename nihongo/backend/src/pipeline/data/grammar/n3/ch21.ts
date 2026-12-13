import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 21,
  title: 'Even so',
  arc: 'You have "but" and "even if". You can\'t yet say "though he of all people", "however much" or "even supposing".',
  lessons: [
    {
      slug: 'kuseni',
      title: '〜くせに',
      pattern: 'Plain form / Noun の + くせに',
      category: 'expression',
      register: 'casual',
      meaningShort: '"Even though": のに with scorn, aimed at a person.',
      explanation: `A colleague knows the answer to your problem. You can see it on their face. They have the whole picture, and still they say nothing. You are annoyed, and 知っているのに、教えてくれない is a fair complaint, but it only says that the two things do not fit together. It does not say what you think of the person.

You have **のに** from N4: "although", with a feeling that things did not go as they should. **くせに** is のに with a sharp edge. 彼は知っているくせに、教えてくれない. "He knows, and yet he will not tell me." The speaker blames the person for the gap, and there is scorn in it.

The grammar is the same as のに. A verb or an い-adjective goes in its plain form: 知っているくせに. A な-adjective keeps な: 下手なくせに. A noun takes の: 子どものくせに. It is spoken Japanese, and it always points at a person. You will hear it in a quarrel, or from a friend teasing you.

You can now say "even though you of all people" in one word. Use it with care, because it is rude if the person is not a close friend.`,
      nuance: 'くせに is for blaming a person, never for a plain "but" about the weather or a thing. It is not polite. For a gentler "even though", のに is the word. Both halves are about the same person: ケンは知っているくせに、教えてくれない. You cannot use it to join two different people.',
      buildsOn: 'n4:noni-although',
      bridge: 'のに is put out. くせに is scornful, and blames the person.',
      before: { t: '彼は知っているのに、教えてくれない。', r: 'かれ わ しって いる のに、 おしえて くれない。', e: 'He knows, yet he will not tell me.' },
      after: { t: '彼は知っているくせに、教えてくれない。', r: 'かれ わ しって いる くせ に、 おしえて くれない。', e: 'He knows, and still he will not tell me.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + くせに', example: '知っているくせに' },
        { attachesTo: 'i-adj', rule: 'い-adjective + くせに', example: '高いくせに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + くせに', example: '下手なくせに' },
        { attachesTo: 'noun', rule: 'Noun + の + くせに', example: '子どものくせに' }
      ],
      examples: [
        { t: 'ケンは本当は行きたいくせに、行かないと言った。', r: 'けん わ ほんとう わ いきたい くせ に、 いかない と いった。', e: 'Ken said he would not go, though he really wants to.' },
        { t: 'アンナは料理が下手なくせに、人に教えたがる。', r: 'あんな わ りょうり が へた な くせ に、 ひと に おしえたがる。', e: 'Anna is bad at cooking, yet she wants to teach others.' },
        { t: '子どものくせに、大人のような話し方をする。', r: 'こども の くせ に、 おとな の よう な はなしかた お する。', e: 'He is only a child, and yet he talks like an adult.' },
        { t: 'すずきさんはお金があるくせに、いつも「ない」と言う。', r: 'すずき さん わ おかね が ある くせ に、 いつも 「 ない 」 と いう。', e: 'Mr Suzuki has money, yet he always says he has none.' }
      ],
      mistakes: [
        { wrong: 'ケンは忙しいくせに、手伝いに来てくれた。(you are grateful)', right: 'ケンは忙しいのに、手伝いに来てくれた。', why: 'くせに blames the person. When you are grateful or only surprised, のに is the word.' },
        { wrong: '子どもくせに、大人のような話し方をする。', right: '子どものくせに、大人のような話し方をする。', why: 'A noun needs の before くせに.' }
      ],
      patterns: ['くせに']
    },
    {
      slug: 'ikura-temo',
      title: 'いくら〜ても / どんなに〜ても',
      pattern: 'いくら / どんなに + Vて・Aくて + も',
      category: 'construction',
      meaningShort: '"No matter how much": ても stretched to any amount.',
      explanation: `You have a cold that will not go. You have taken one kind of medicine, then another, and it is still there. 薬を飲んでも、治らない is true, but it sounds as if you took a single dose. You want to say that no amount of medicine makes a difference.

You have **ても** from N4: "even if", as in 薬を飲んでも、治らない. You also put question words in front of it there: 何を飲んでも, "whatever I take". **いくら** is the question word for an amount. Put it in front and the amount stretches: いくら薬を飲んでも、治らない. "No matter how much medicine I take, it does not get better." **どんなに** does the same job, and it often goes with a feeling or a state: どんなに忙しくても. Both words mean "however much" and both need ても behind them.

You have heard いくら as "how much" in a shop: これはいくらですか. Here it does not ask a price. It stands in for any amount at all. The end of the sentence usually says that nothing changes: 治らない, 間に合わない, 分からない.

You can now say that no effort, no amount, no degree changes the result. Next you will meet a way to say "even if" about a case you only imagine.`,
      nuance: 'The second half is normally something that does not follow or does not happen: a negative, or a fact that stays true. いくら and どんなに are interchangeable here. どんなに is a little more emotional.',
      buildsOn: 'n4:temo',
      bridge: 'ても is "even if". いくら in front stretches it: "no matter how much".',
      before: { t: '薬を飲んでも、治らない。', r: 'くすり お のんで も、 なおらない。', e: 'Even if I take medicine, it does not get better.' },
      after: { t: 'いくら薬を飲んでも、治らない。', r: 'いくら くすり お のんで も、 なおらない。', e: 'No matter how much medicine I take, it does not get better.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'いくら / どんなに + Vて + も', example: 'いくら飲んでも' },
        { attachesTo: 'i-adj', rule: 'いくら / どんなに + いA くて + も', example: 'どんなに高くても' },
        { attachesTo: 'noun', rule: 'いくら / どんなに + Noun + でも', example: 'いくら子どもでも' }
      ],
      examples: [
        { t: 'どんなに急いでも、間に合わない。', r: 'どんなに いそいで も、 まにあわない。', e: 'However much I hurry, I will not make it.' },
        { t: 'いくら考えても、答えが分からない。', r: 'いくら かんがえて も、 こたえ が わからない。', e: 'However much I think, I cannot find the answer.' },
        { t: 'マリアはどんなに忙しくても、毎日日本語を勉強している。', r: 'まりあ わ どんなに いそがしくて も、 まいにち にほんご お べんきょうして いる。', e: 'However busy she is, Maria studies Japanese every day.' },
        { t: 'いくら高くても、この本が欲しい。', r: 'いくら たかくて も、 この ほん が ほしい。', e: 'However expensive it is, I want this book.' }
      ],
      mistakes: [
        { wrong: 'いくら考えて、答えが分からない。', right: 'いくら考えても、答えが分からない。', why: 'いくら only works with the ても you already know. Without も, it is not "however much".' },
        { wrong: 'いくら考えたら、答えが分からない。', right: 'いくら考えても、答えが分からない。', why: 'いくら needs ても behind it. The たら form does not fit with "however much".' }
      ],
      patterns: ['どんなに']
    },
    {
      slug: 'tatoe-temo',
      title: 'たとえ〜ても',
      pattern: 'たとえ + Vて・Aくて + も',
      category: 'construction',
      meaningShort: '"Even if": the case is only imagined, and the speaker\'s mind is made up.',
      explanation: `You are about to tell your family that you will study abroad. You know they may be against it. You have not heard their answer yet, but you have made your decision already. You want to say that even if they object, you will go.

You have **いくら〜ても** from the last lesson: いくら母が反対しても、行く, "however much she objects, I will go". いくら is about how much: strong objection or mild, nothing changes. **たとえ** is about whether. It flags a case that may never happen, a "what if". たとえ母が反対しても、行く. "Even if my mother objects, I will go." Nobody has objected yet.

たとえ takes the same ても behind it, and the same kinds of word before it. It does not mean anything on its own. It stands at the front of the sentence and says: this is a supposition, and my mind is made up.

You can now state a firm decision against a case you only picture. It is how people speak about their plans, their promises and their principles.`,
      nuance: 'たとえ often pairs with a firm result: 行く, やめない, 変わらない. いくら measures how much, and works for things that have happened as well as things that may. たとえ only supposes, so it cannot describe what you have already done again and again.',
      buildsOn: 'ikura-temo',
      bridge: 'いくら stretches the amount. たとえ flags that the case is only imagined.',
      before: { t: 'いくら母が反対しても、行く。', r: 'いくら はは が はんたい して も、 いく。', e: 'However much my mother objects, I will go.' },
      after: { t: 'たとえ母が反対しても、行く。', r: 'たとえ はは が はんたい して も、 いく。', e: 'Even if my mother objects, I will go.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'たとえ + Vて + も', example: 'たとえ母が反対しても' },
        { attachesTo: 'i-adj', rule: 'たとえ + いA くて + も', example: 'たとえ高くても' },
        { attachesTo: 'noun', rule: 'たとえ + Noun + でも', example: 'たとえ一人でも' }
      ],
      examples: [
        { t: 'たとえ失敗しても、もう一度やってみる。', r: 'たとえ しっぱいして も、 もう いちど やって みる。', e: 'Even if I fail, I will try again.' },
        { t: 'たとえ雨が降っても、試合はある。', r: 'たとえ あめ が ふって も、 しあい わ ある。', e: 'Even if it rains, the match will go ahead.' },
        { t: 'たとえ高くても、この本が欲しい。', r: 'たとえ たかくて も、 この ほん が ほしい。', e: 'Even if it is expensive, I want this book.' },
        { t: 'たとえ一人でも、私は行きます。', r: 'たとえ ひとり でも、 わたし わ いきます。', e: 'Even if I am alone, I will go.' }
      ],
      mistakes: [
        { wrong: 'たとえ薬を飲んでも、治らない。(you have already taken three kinds of medicine)', right: 'いくら薬を飲んでも、治らない。', why: 'たとえ is for a case you only imagine. For an amount that is already real, いくら is the word.' },
        { wrong: 'たとえ雨が降っても、昨日は行った。(it really rained yesterday)', right: '雨が降っていたが、昨日は行った。', why: 'たとえ is for a supposition. For something that already happened, say it as a fact.' }
      ],
      patterns: ['たとえ']
    },
    {
      slug: 'to-shitemo',
      title: '〜としても',
      pattern: 'Plain form + としても',
      category: 'expression',
      meaningShort: '"Even supposing": a plain form of any kind, past included.',
      explanation: `Someone tells you a strange story. You doubt it, but you want to say that even if it is true, nothing changes for you. 本当でも works. But ても has only one shape, and you cannot say with it "even supposing he really did say that", about something that may already have happened.

You have **たとえ〜ても** from the last lesson: "even if", with a supposed case. たとえ雨が降っても、行く. Now go one step further. The verb **する** means "do", and **と** quotes. 雨が降るとする is "suppose it rains". Put ても behind it: **としても**, "even supposing". たとえ雨が降るとしても、行く.

The difference you gain is the form in front. としても follows any plain form: 降る, 降った, 本当だ, 高い. That means you can suppose something that may already have happened: ケンが本当にそう言ったとしても、私は気にしない, "even supposing Ken really did say that, I do not mind".

You can now suppose almost anything, and then say it makes no difference. Together with たとえ and いくら you have a full set of ways to say "even if".`,
      nuance: 'としても keeps its distance. The speaker does not say the case is true or false, only that it can be granted for the argument. たとえ in front is common but optional.',
      buildsOn: 'tatoe-temo',
      bridge: 'とする means "suppose". としても is "even supposing", and it can follow any plain form, past included.',
      before: { t: 'たとえ雨が降っても、行く。', r: 'たとえ あめ が ふって も、 いく。', e: 'Even if it rains, I will go.' },
      after: { t: 'たとえ雨が降るとしても、行く。', r: 'たとえ あめ が ふる と して も、 いく。', e: 'Even supposing it rains, I will go.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form (present or past) + としても', example: '降るとしても、急いだとしても' },
        { attachesTo: 'i-adj', rule: 'い-adjective (plain) + としても', example: '高いとしても' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + としても', example: '本当だとしても' }
      ],
      examples: [
        { t: 'ケンが本当にそう言ったとしても、私は気にしない。', r: 'けん が ほんとう に そう いった と して も、 わたし わ き に しない。', e: 'Even supposing Ken really did say that, I do not mind.' },
        { t: 'その話が本当だとしても、私の考えは変わらない。', r: 'その はなし が ほんとう だ と して も、 わたし の かんがえ わ かわらない。', e: 'Even supposing that story is true, my mind will not change.' },
        { t: '今から急いだとしても、間に合わない。', r: 'いま から いそいだ と して も、 まにあわない。', e: 'Even if I hurried now, I would not make it.' },
        { t: 'ケンが来ないとしても、私は待つ。', r: 'けん が こない と して も、 わたし わ まつ。', e: 'Even supposing Ken does not come, I will wait.' },
        { t: '安いとしても、使わないものは買わない。', r: 'やすい と して も、 つかわない もの わ かわない。', e: 'Even if it is cheap, I do not buy what I will not use.' }
      ],
      mistakes: [
        { wrong: 'たとえ雨が降ってとしても、行く。', right: 'たとえ雨が降るとしても、行く。', why: 'としても takes a plain form. The て form belongs to ても.' },
        { wrong: '昨日は雨だったとしても、行った。(it really rained yesterday and you went)', right: '昨日は雨だったが、行った。', why: 'としても supposes something. For a fact you already know, say it as a fact.' }
      ],
      patterns: ['としても']
    }
  ]
}

export default chapter
