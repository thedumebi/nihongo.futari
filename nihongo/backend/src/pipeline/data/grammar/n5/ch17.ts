import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 17,
  title: 'The て-form',
  arc: 'Every verb you say ends its sentence. You can\'t yet ask someone to do something, or chain one action to the next.',
  lessons: [
    {
      slug: 'verb-classes',
      title: 'Verb groups: る-verbs, う-verbs, irregular',
      pattern: 'Verb stem sound decides the group',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The three kinds of verb, and why the group matters.',
      explanation: `You know a good many verbs now, and every one of them ends in ます. Soon a new ending comes along, and it does not treat all verbs alike. Before it arrives you need to see how verbs fall into groups.

Look at the stems you know. Take ます away from 食べます and you have 食べ, which ends in an e sound. Take it from 書きます and you have 書き, which ends in an i sound. That difference splits the verbs. Verbs like 食べます are **る-verbs**: the stem is the whole story. Verbs like 書きます and 飲みます are **う-verbs**: the last sound of the stem is the part that will change.

Two verbs go their own way. します and 来ます are **irregular**. There are only these two, and you already use them every day.

From here on the group decides how a verb changes. Learn it with each new verb, and the next lessons will be easy.`,
      nuance: 'A stem that ends in an e sound is always a る-verb. A stem that ends in an i sound is usually an う-verb, but a few are る-verbs: います, 見ます, 起きます, 着ます, できます, かります, おります and あびます. います matters most, because the next chapters build on it. The names come from the dictionary form, which you will meet later.',
      buildsOn: 'ni-purpose',
      bridge: 'Look at the stems you know. Some end in an e sound (食べ, ね) and some in an i sound (書き, 飲み). That splits verbs into groups, and from here on the group decides how a verb changes. Two verbs, します and 来ます, go their own way.',
      before: { t: '食べます。', r: 'たべます。', e: 'I eat.' },
      after: { t: '書きます。', r: 'かきます。', e: 'I write.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Stem ends in an e sound: る-verb', example: '食べます, ねます' },
        { attachesTo: 'verb-masu-stem', rule: 'Stem ends in an i sound: usually an う-verb', example: '書きます, 飲みます' },
        { attachesTo: 'verb-masu-stem', rule: 'Irregular', example: 'します, 来ます' }
      ],
      examples: [
        { t: '朝ごはんを食べます。', r: 'あさごはん お たべます。', e: 'I eat breakfast.' },
        { t: '手紙を書きます。', r: 'てがみ お かきます。', e: 'I write a letter.' },
        { t: '水を飲みます。', r: 'みず お のみます。', e: 'I drink water.' },
        { t: '友だちが来ます。', r: 'ともだち が きます。', e: 'A friend is coming.' }
      ],
      mistakes: [
        { wrong: '見ます(う-verb)', right: '見ます(る-verb)', why: 'The stem ends in an i sound, but that is only a hint. います, 見ます and 起きます are る-verbs even though they look like う-verbs.' }
      ],
      patterns: []
    },
    {
      slug: 'kudasai',
      title: '〜てください',
      pattern: 'Vて + ください',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Please do: the て-form, and asking someone to act.',
      explanation: `You are at a friend's house, and they are showing you photographs. You want them to look at something with you. So far you can ask for a thing, but not for an action.

You know これをください, "please give me this". Put a verb in front of ください, in a new shape called the **て-form**, and you ask for an action instead of a thing: これを見てください。 "Please look at this." The verb's job is the same as before, and ください asks for it.

The rule for a る-verb takes one line: take ます off and put て where it was. 食べます becomes 食べて, 見ます becomes 見て, and ねます becomes ねて. します and 来ます behave like る-verbs here: the stem し or き plus て gives して and 来て. Their irregularity shows up later.

So 食べてください is "please eat", 来てください is "please come", and 教えてください is "please tell me", one of the most useful phrases you will ever say. The て-form is not a sentence by itself. It is a building block, and the next lessons show what else hangs on it.

Now you can ask people to do things, politely, with a verb you already know.`,
      nuance: 'てください is a polite request, but still an instruction: you are asking someone to do something for you. It is fine to a friend, a teacher or a shopkeeper. To someone far above you there are more polite forms, which come later. The て-form has no politeness and no tense of its own. Both come from whatever follows it.',
      buildsOn: 'wo-kudasai',
      bridge: '〜をください asks for a thing. Put a verb in the て-form before ください and you ask for an action. For a る-verb, put て where ます was.',
      before: { t: 'これをください。', r: 'これ お ください。', e: 'Please give me this.' },
      after: { t: 'これを見てください。', r: 'これ お みて ください。', e: 'Please look at this.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'る-verb: stem + て', example: '食べます → 食べて' },
        { attachesTo: 'verb-masu-stem', rule: 'します → して, 来ます → 来て', example: 'べんきょうします → べんきょうして' },
        { attachesTo: 'verb-te', rule: 'Vて + ください', example: '見てください。' }
      ],
      examples: [
        { t: 'これを見てください。', r: 'これ お みて ください。', e: 'Please look at this.' },
        { t: 'もう少し食べてください。', r: 'もう すこし たべて ください。', e: 'Please eat a little more.' },
        { t: 'ケンさんに教えてください。', r: 'けん さん に おしえて ください。', e: 'Please tell Ken.' },
        { t: '来てください。', r: 'きて ください。', e: 'Please come.' },
        { t: 'ここでべんきょうしてください。', r: 'ここ で べんきょう して ください。', e: 'Please study here.' }
      ],
      mistakes: [
        { wrong: 'これをください。(meaning "please look at this")', right: 'これを見てください。', why: 'これをください asks for the thing itself. To ask for an action, put the verb in the て-form before ください.' },
        { wrong: 'これを見ますください。', right: 'これを見てください。', why: 'て takes the place of ます. It does not follow it.' }
      ],
      patterns: ['てください']
    },
    {
      slug: 'te-form-godan',
      title: '〜て (う-verbs)',
      pattern: 'う-verb stem changes, then て / で',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The て-form of an う-verb depends on its last sound.',
      explanation: `You can now ask a friend to look, to eat, to come. You want to ask them to write something down, or to wait. Those are う-verbs, and 書きて would not be Japanese.

る-verbs add て and are done. う-verbs change according to the last sound of the stem. Learn five sounds, and you have the whole group. A stem ending in き becomes いて: 書きます, 書いて. A stem ending in ぎ becomes いで: 泳ぎます, 泳いで. A stem ending in み, び or に becomes んで: 読みます, 読んで. A stem ending in い, ち or り becomes って: 待ちます, 待って. A stem ending in し becomes して: 話します, 話して.

The sounds that gave way are the same ones that make a quick, easy mouthful. 書きて is awkward to say, and 書いて is smooth. The rules are the short list of those smoothings.

One verb breaks the き rule. 行きます has a stem ending in き, so the rule says 行いて. It is not. 行きます gives **行って**, as 待ちます gives 待って. It is the one real exception in the list, and the rule for the others still holds.

Now you can ask for the whole range of everyday actions: write, wait, read, talk, go.`,
      nuance: 'て becomes で when the stem ended in ぎ, み, び or に: 泳いで, 読んで, but 書いて. 行って is the one exception to the き rule, so a learner who writes 行いて is applying the rule faithfully.',
      buildsOn: 'kudasai',
      bridge: 'る-verbs add て and are done. う-verbs change according to the last sound of the stem: って, んで, いて, いで, して. 行きます is the one exception: 行って.',
      before: { t: '見てください。', r: 'みて ください。', e: 'Please look.' },
      after: { t: '書いてください。', r: 'かいて ください。', e: 'Please write.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'き → いて, ぎ → いで', example: '書きます → 書いて' },
        { attachesTo: 'verb-masu-stem', rule: 'み / び / に → んで', example: '読みます → 読んで' },
        { attachesTo: 'verb-masu-stem', rule: 'い / ち / り → って', example: '待ちます → 待って' },
        { attachesTo: 'verb-masu-stem', rule: 'し → して', example: '話します → 話して' },
        { attachesTo: 'verb-masu-stem', rule: 'The exception: 行きます → 行って', example: '行きます → 行って' }
      ],
      examples: [
        { t: '書いてください。', r: 'かいて ください。', e: 'Please write.' },
        { t: '待ってください。', r: 'まって ください。', e: 'Please wait.' },
        { t: 'この本を読んでください。', r: 'この ほん お よんで ください。', e: 'Please read this book.' },
        { t: 'ゆっくり話してください。', r: 'ゆっくり はなして ください。', e: 'Please speak slowly.' },
        { t: 'そこへ行ってください。', r: 'そこ え いって ください。', e: 'Please go there.' }
      ],
      mistakes: [
        { wrong: '書きてください。', right: '書いてください。', why: 'The る-verb rule (stem + て) does not work for う-verbs. The last sound of the stem changes.' },
        { wrong: '読みでください。', right: '読んでください。', why: 'み becomes ん, and て becomes で after it.' },
        { wrong: '行いてください。', right: '行ってください。', why: '行きます is the one verb that breaks the き rule. It uses って.' }
      ],
      patterns: []
    },
    {
      slug: 'te-form-sequence',
      title: '〜て、〜て',
      pattern: 'Vて、Vて、V',
      category: 'construction',
      register: 'polite',
      meaningShort: 'And then: joins actions in order.',
      explanation: `You want to tell a friend about your morning. You ate, and then you went to school. So far you would say it in two sentences, joined by a word: 朝ごはんを食べました。 それから、学校に行きました。

それから joins two finished sentences in time order. The て-form does it inside one sentence. Put the first verb in the て-form and go straight on to the second: 朝ごはんを食べて、学校に行きました。 "I ate breakfast and went to school." It is the same job that くて did for adjectives, and it works for as many actions as you like.

Only the last verb shows the tense. The ones before it are て-forms, and they take their time from the end: 食べて, 行きました. A long chain is one sentence with one tense.

Now you can tell a day as a story in one breath, instead of one sentence at a time.`,
      nuance: 'The comma after て is a small pause in speech and often written. The て-form says "and then", but the order is always the order of the events. Do not put a ます-form before it: 食べますて is not a word.',
      buildsOn: 'sorekara',
      bridge: 'それから joins two finished sentences in time order. て does it inside one sentence, as くて did for adjectives. Only the last verb shows the tense.',
      before: { t: '朝ごはんを食べました。それから、学校に行きました。', r: 'あさごはん お たべました。 それから、 がっこう に いきました。', e: 'I ate breakfast. Then I went to school.' },
      after: { t: '朝ごはんを食べて、学校に行きました。', r: 'あさごはん お たべて、 がっこう に いきました。', e: 'I ate breakfast and went to school.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて、Vて、V + ます / ました', example: '起きて、食べて、行きました。' }
      ],
      examples: [
        { t: '朝ごはんを食べて、学校に行きました。', r: 'あさごはん お たべて、 がっこう に いきました。', e: 'I ate breakfast and went to school.' },
        { t: '起きて、コーヒーを飲みます。', r: 'おきて、 こーひー お のみます。', e: 'I get up and drink coffee.' },
        { t: 'うちに帰って、ねました。', r: 'うち に かえって、 ねました。', e: 'I went home and slept.' },
        { t: '友だちに会って、ごはんを食べました。', r: 'ともだち に あって、 ごはん お たべました。', e: 'I met a friend and ate a meal.' }
      ],
      mistakes: [
        { wrong: '朝ごはんを食べて、学校に行きます。(meaning it happened yesterday)', right: '朝ごはんを食べて、学校に行きました。', why: 'Only the last verb shows the tense. Put ました at the end, and the whole chain is in the past.' },
        { wrong: '朝ごはんを食べました、学校に行きました。', right: '朝ごはんを食べて、学校に行きました。', why: 'The first verb is joined to the next in the て-form. A comma after ました leaves two separate sentences.' }
      ],
      patterns: []
    },
    {
      slug: 'te-kara',
      title: '〜てから',
      pattern: 'Vて + から',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'After doing: the order matters.',
      explanation: `Your mother says that you must wash your hands before you eat. The order is the whole point, and the て-form alone does not insist on it.

て lines actions up: 手をあらって、食べます。 "I wash my hands and eat." Add **から** after the て-form and the order is fixed: 手をあらってから、食べます。 "I eat after washing my hands." It is the から you know, "from": the second action begins from the point where the first is done.

So てから is "after". The first action must be finished before the second one starts. うちに帰ってから、しゅくだいをします。 "I do my homework after I get home."

Now you can say exactly what comes first, when the order is part of what you mean.`,
      nuance: 'The て-form of the first verb is followed straight away by から. Both parts take the same tense as the last verb. てから is a little more insistent than a bare て, so use it when the order matters and plain て when you are telling a story.',
      buildsOn: 'te-form-sequence',
      bridge: 'て lines actions up. てから insists on the order: the second begins from the point where the first is done. It is the から you know.',
      before: { t: '手をあらって、食べます。', r: 'て お あらって、 たべます。', e: 'I wash my hands and eat.' },
      after: { t: '手をあらってから、食べます。', r: 'て お あらって から、 たべます。', e: 'I eat after washing my hands.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて + から + verb', example: '食べてから、行きます。' }
      ],
      examples: [
        { t: '手をあらってから、食べます。', r: 'て お あらって から、 たべます。', e: 'I eat after washing my hands.' },
        { t: 'うちに帰ってから、しゅくだいをします。', r: 'うち に かえって から、 しゅくだい お します。', e: 'I do my homework after I get home.' },
        { t: 'ごはんを食べてから、ねます。', r: 'ごはん お たべて から、 ねます。', e: 'I go to bed after I eat.' },
        { t: '起きてから、コーヒーを飲みます。', r: 'おきて から、 こーひー お のみます。', e: 'I drink coffee after I get up.' }
      ],
      mistakes: [
        { wrong: 'ごはんを食べますから、ねます。', right: 'ごはんを食べてから、ねます。', why: 'ますから is the reason "because". For "after", the verb takes the て-form before から.' }
      ],
      patterns: ['てから']
    },
    {
      slug: 'te-reason',
      title: '〜て / 〜くて (cause)',
      pattern: 'Vて / い-adjective くて + result',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Because: the first part leads to the second.',
      explanation: `A friend came to visit, and you want to say how glad you were. You could give a reason with から, but there is a lighter way, and it is the one you will hear most often.

て links two actions. When the first part naturally leads to the second, above all to a feeling or an apology, the link reads as a reason. 友だちが来て、よかったです。 "I was glad that a friend came." The gladness comes from the visit, and the て joins them.

The くて of い-adjectives, which you know from describing things, does the same: このケーキはおいしくて、たくさん食べました。 "This cake was so good that I ate a lot." Nobody says "because", and nobody needs to.

Now you can give a reason in a short, soft way, without から.`,
      nuance: 'This て hints at a reason, but it does not say so loudly. It works when the result is a natural reaction: a feeling, an apology, a thing that happens. For a request, or for something you chose to do, use から.',
      buildsOn: 'te-form-sequence',
      bridge: 'て only links. When the first part naturally leads to the second, above all to a feeling or an apology, the link reads as a reason. The くて of い-adjectives does the same.',
      before: { t: '朝ごはんを食べて、学校に行きました。', r: 'あさごはん お たべて、 がっこう に いきました。', e: 'I ate breakfast and went to school.' },
      after: { t: 'びょうきになって、学校を休みました。', r: 'びょうき に なって、 がっこう お やすみました。', e: 'I fell ill and missed school.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて + result', example: '友だちが来て、よかったです。' },
        { attachesTo: 'i-adj-stem', rule: 'い-adjective くて + result', example: 'おいしくて、食べました。' }
      ],
      examples: [
        { t: '友だちが来て、よかったです。', r: 'ともだち が きて、 よかった です。', e: 'I was glad that a friend came.' },
        { t: 'このケーキはおいしくて、たくさん食べました。', r: 'この けーき わ おいしくて、 たくさん たべました。', e: 'This cake was so good that I ate a lot.' },
        { t: 'しごとがいそがしくて、休みがありません。', r: 'しごと が いそがしくて、 やすみ が ありません。', e: 'Work is busy, so I have no days off.' },
        { t: '雨がふって、さむくなりました。', r: 'あめ が ふって、 さむく なりました。', e: 'It rained, and it got cold.' }
      ],
      mistakes: [
        { wrong: 'このケーキはおいしいて、たくさん食べました。', right: 'このケーキはおいしくて、たくさん食べました。', why: 'い-adjectives take くて, not いて. Drop the い and add くて.' },
        { wrong: 'あつくて、まどをあけてください。', right: 'あついですから、まどをあけてください。', why: 'A て-reason cannot lead into a request. Use から.' }
      ],
      patterns: []
    },
    {
      slug: 'te-mo-ii',
      title: '〜てもいいです',
      pattern: 'Vて + も + いいです',
      category: 'expression',
      register: 'polite',
      meaningShort: 'May I: asks or gives permission.',
      explanation: `You are at a friend's house, and you want to pick up a book from the shelf. You do not want to ask them to do anything. You want to know whether you may.

You know この本を読んでください, which asks the other person to act. **てもいいですか** asks whether you may: この本を読んでもいいですか。 "May I read this book?" The words say "even if I do it, is it good?". も is the "even", and いい is "good".

To answer, say yes with いいです, or add よ to make it warmer: はい、いいですよ。 To give permission without being asked, say the same words as a statement: ここで食べてもいいです。 "You may eat here."

Now you can ask whether you may do something, and say that someone else may.`,
      nuance: 'Answering an offer, いいです on its own can mean "no, thank you". To refuse permission gently, say すみません、ちょっと.',
      buildsOn: 'kudasai',
      bridge: 'てください asks the other person to act. てもいいですか asks whether you may. The words say "even if I do it, is it good?".',
      before: { t: 'この本を読んでください。', r: 'この ほん お よんで ください。', e: 'Please read this book.' },
      after: { t: 'この本を読んでもいいですか。', r: 'この ほん お よんで も いい です か。', e: 'May I read this book?' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて + も + いいですか', example: '食べてもいいですか。' }
      ],
      examples: [
        { t: 'この本を読んでもいいですか。', r: 'この ほん お よんで も いい です か。', e: 'May I read this book?' },
        { t: '入ってもいいですか。', r: 'はいって も いい です か。', e: 'May I come in?' },
        { t: 'ここで食べてもいいです。', r: 'ここ で たべて も いい です。', e: 'You may eat here.' },
        { t: 'この水を飲んでもいいですか。', r: 'この みず お のんで も いい です か。', e: 'May I drink this water?' }
      ],
      mistakes: [
        { wrong: 'この本を読んでもください。', right: 'この本を読んでもいいですか。', why: 'ください asks the other person to act. To ask whether you may, use いいですか.' },
        { wrong: '本を読みますもいいですか。', right: '本を読んでもいいですか。', why: 'も follows the て-form, not the ます form.' }
      ],
      patterns: ['てもいい']
    },
    {
      slug: 'te-wa-ikemasen',
      title: '〜てはいけません',
      pattern: 'Vて + は + いけません',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Must not: forbids an action.',
      explanation: `You are in a museum. A sign says that you may not eat. You want to say it, and tell the visitor next to you.

You know てもいいです. It opens the door: ここで食べてもいいです。 "You may eat here." **てはいけません** shuts it: ここで食べてはいけません。 "You must not eat here." The も of "even if" becomes は, and いい becomes いけません, "does not go".

It is the language of rules, signs and teachers. ここに入ってはいけません。 "You must not enter here." The same pattern also answers a question: 入ってもいいですか。 いいえ、いけません。

Now you can say what is forbidden, and understand the signs around you.`,
      nuance: 'てはいけません is firm. It states a rule, not a wish, so it is best kept for signs, rules and a teacher speaking to a class.',
      buildsOn: 'te-mo-ii',
      bridge: 'てもいいです opens the door. てはいけません shuts it: "you must not". It is the language of rules and signs.',
      before: { t: 'ここで食べてもいいです。', r: 'ここ で たべて も いい です。', e: 'You may eat here.' },
      after: { t: 'ここで食べてはいけません。', r: 'ここ で たべて わ いけ ません。', e: 'You must not eat here.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて + は + いけません', example: '入ってはいけません。' }
      ],
      examples: [
        { t: 'ここで食べてはいけません。', r: 'ここ で たべて わ いけ ません。', e: 'You must not eat here.' },
        { t: 'ここに入ってはいけません。', r: 'ここ に はいって わ いけ ません。', e: 'You must not enter here.' },
        { t: 'ここでねてはいけません。', r: 'ここ で ねて わ いけ ません。', e: 'You must not sleep here.' },
        { t: 'ここで話してはいけません。', r: 'ここ で はなして わ いけ ません。', e: 'You must not talk here.' }
      ],
      mistakes: [
        { wrong: 'ここで食べてもいけません。', right: 'ここで食べてはいけません。', why: 'は goes with いけません, and も goes with いいです. Mix them and the meaning breaks.' },
        { wrong: 'ここで食べてはいいです。', right: 'ここで食べてもいいです。', why: 'も opens the door and は shuts it. They are not interchangeable.' }
      ],
      patterns: ['てはいけません']
    }
  ]
}

export default chapter
