import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 22,
  title: 'Looking up and stepping back (keigo)',
  arc: 'です and ます are polite to your listener. You can\'t yet raise the person you are talking about, or lower yourself.',
  lessons: [
    {
      slug: 'passive-respect',
      title: '〜れる / 〜られる (respectful)',
      pattern: 'Verb (passive shape) for someone you respect',
      category: 'auxiliary',
      register: 'honorific',
      meaningShort: 'The passive shape, used as light respect for what someone does.',
      explanation: `You are talking to a colleague about your teacher, and you want to say that she has gone home. 先生は五時に帰りました is polite to your colleague, because of ました. It says nothing about your teacher. You would like to show her some respect as well.

You know the passive: 帰る becomes 帰られる. It is built with れる or られる on the same base. The same shape has a second job. When the subject is someone you look up to, it says that you respect what they do. 先生は五時に帰られました. "The teacher went home at five." Nothing has been done to the teacher. The meaning stays active, so the particles do not change: 先生は stays 先生は, and nothing takes に as it does in the passive.

This is the third meaning of the same ending. With 来られる, you can tell "can come", "came, and it was a nuisance" and "comes", said with respect, apart only by who is acting and how the sentence is built.

You can now raise someone a little. It is a light respect, and it is easy to build: any verb you know already has the form.`,
      nuance: 'Nothing changes but the verb: no に, and nothing happens to anyone. This is the lightest respect. You hear it among colleagues, in offices and on the news. It is never used about yourself.',
      buildsOn: 'passive',
      bridge: 'The passive shape is also used as light respect for what someone else does. The meaning stays active, so the particles do not change.',
      before: { t: '先生は五時に帰りました。', r: 'せんせい わ ご じ に かえりました。', e: 'The teacher went home at five.' },
      after: { t: '先生は五時に帰られました。', r: 'せんせい わ ご じ に かえられました。', e: 'The teacher went home at five.' },
      formations: [
        { attachesTo: 'verb', rule: 'Verb in the passive shape, said about someone you respect', example: '帰る → 帰られる' }
      ],
      examples: [
        { t: 'やまだ先生は毎朝この道を通られます。', r: 'やまだ せんせい わ まいあさ この みち お とおられます。', e: 'Professor Yamada walks along this road every morning.' },
        { t: 'きむら先生は本を書かれました。', r: 'きむら せんせい わ ほん お かかれました。', e: 'Ms Kimura, the teacher, wrote a book.' },
        { t: '先生は何時に来られますか。', r: 'せんせい わ なん じ に こられます か。', e: 'What time will the teacher come?' },
        { t: 'やまだ先生は、もう帰られました。', r: 'やまだ せんせい わ、 もう かえられました。', e: 'Professor Yamada has already gone home.' }
      ],
      mistakes: [
        { wrong: '先生は五時に帰りました。(you want to raise the teacher)', right: '先生は五時に帰られました。', why: 'ました is polite to the listener only. The passive shape adds respect for the teacher, who is the one acting.' },
        { wrong: '私は五時に帰られました。(you went home)', right: '私は五時に帰りました。', why: 'The respectful shape is never used for your own actions.' }
      ],
      patterns: ['帰られ', '通られ', '書かれ', 'こられ']
    },
    {
      slug: 'o-ni-naru',
      title: 'お〜になる (respectful)',
      pattern: 'お + Verb stem + になる',
      category: 'construction',
      register: 'honorific',
      meaningShort: 'A stronger way to raise someone else\'s action.',
      explanation: `Your teacher is leaving, and you want to be properly respectful. 先生は五時に帰られました is polite, but it is also the passive shape, and it can be mistaken for something else. You would like a form that only means respect.

You know 先生は五時に帰られました. To raise the teacher more, wrap the verb. Take the ます-stem, 帰り, put お in front and になる behind it: お帰りになる. 先生は五時にお帰りになりました. "The teacher went home at five." Both have the same meaning. The new one is the stronger and more formal choice, and it cannot be mistaken for anything else.

The お is the same polite お you know from お茶 and お金. になる is the なる you know, "become", and に is the usual に before it. A few verbs with a one-syllable stem, such as 見る and 寝る, do not take this form. They have their own words, which come next.

You can now raise someone's action firmly, in the way that shops and offices do.`,
      nuance: 'This form is only used for someone else. Using it of yourself is a mistake. Verbs whose stem is one syllable (見る, いる, 寝る, 着る) cannot use it, so they borrow special verbs.',
      buildsOn: 'passive-respect',
      bridge: 'A stronger way to raise someone\'s action: お, the ます-stem, になる. It is not used for verbs with a one-syllable stem such as 見る and 寝る.',
      before: { t: '先生は五時に帰られました。', r: 'せんせい わ ご じ に かえられました。', e: 'The teacher went home at five.' },
      after: { t: '先生は五時にお帰りになりました。', r: 'せんせい わ ご じ に おかえり に なりました。', e: 'The teacher went home at five.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + になる', example: '帰る → お帰りになる' }
      ],
      examples: [
        { t: 'やまだ先生は新聞をもうお読みになりました。', r: 'やまだ せんせい わ しんぶん お もう およみ に なりました。', e: 'Professor Yamada has already read the paper.' },
        { t: 'お客さんはもうお帰りになりました。', r: 'おきゃくさん わ もう おかえり に なりました。', e: 'The customer has already gone home.' },
        { t: 'お客さんは、お着きになりました。', r: 'おきゃくさん わ、 おつき に なりました。', e: 'The customer has arrived.' },
        { t: 'すずき先生はここでお待ちになっています。', r: 'すずき せんせい わ ここ で おまち に なって います。', e: 'Mr Suzuki, the teacher, is waiting here.' }
      ],
      mistakes: [
        { wrong: '先生はお帰りになられました。', right: '先生はお帰りになりました。', why: 'お〜になる already raises the teacher. Adding られる on top is double respect, a common slip that sounds overdone.' },
        { wrong: 'わたしは五時にお帰りになりました。(you went home)', right: 'わたしは五時に帰りました。', why: 'お〜になる raises the other person. It is never used about your own actions.' }
      ],
      patterns: ['お帰りに', 'お読みに', 'お着きに', 'お待ちに']
    },
    {
      slug: 'special-sonkeigo',
      title: 'Special respectful verbs',
      pattern: 'いらっしゃる / めしあがる / おっしゃる / ごらんになる / なさる',
      category: 'expression',
      register: 'honorific',
      meaningShort: 'A few common verbs have a whole respectful verb of their own.',
      explanation: `You want to ask the teacher whether she has eaten. 食べる has a stem, 食べ, but お食べになる is not what people usually say. Some of the verbs you use every day are too short, or too common, to take お〜になる.

You know 先生は五時にお帰りになります. For most verbs that rule works. For a handful of very common ones, Japanese uses a different word altogether. いらっしゃる covers いる, 行く and 来る. めしあがる covers 食べる and 飲む. おっしゃる is 言う, ごらんになる is 見る and なさる is する. So 帰る follows the rule, 先生は五時にお帰りになります, and 来る does not: 先生は五時にいらっしゃいます, "the teacher comes at five". Nothing is added. The verb itself has been swapped.

These verbs bend in an irregular way: いらっしゃる, おっしゃる and なさる turn the る into い before ます: いらっしゃいます, おっしゃいます, なさいます. Learn them as words, not as a rule.

You can now ask a teacher whether she has eaten, what she saw and where she is going.`,
      nuance: 'いらっしゃる can stand for いる, 行く or 来る, and context tells which: 先生は教室にいらっしゃいます is "the teacher is in the classroom".',
      buildsOn: 'o-ni-naru',
      bridge: 'A few very common verbs don\'t take お〜になる. They swap for a whole respectful verb.',
      before: { t: '先生は五時にお帰りになります。', r: 'せんせい わ ご じ に おかえり に なります。', e: 'The teacher goes home at five.' },
      after: { t: '先生は五時にいらっしゃいます。', r: 'せんせい わ ご じ に いらっしゃいます。', e: 'The teacher comes at five.' },
      formations: [
        { attachesTo: 'verb', rule: 'いる / 行く / 来る → いらっしゃる', example: 'いらっしゃいます' },
        { attachesTo: 'verb', rule: '食べる / 飲む → めしあがる, 言う → おっしゃる, 見る → ごらんになる, する → なさる', example: 'めしあがります' }
      ],
      examples: [
        { t: '先生は明日、学校にいらっしゃいます。', r: 'せんせい わ あした、 がっこう に いらっしゃいます。', e: 'The teacher will come to school tomorrow.' },
        { t: '先生はもうごはんを召し上がりましたか。', r: 'せんせい わ もう ごはん お めしあがりました か。', e: 'Has the teacher already eaten?' },
        { t: '先生は日曜日に何をなさいますか。', r: 'せんせい わ にちようび に なに お なさいます か。', e: 'What does the teacher do on Sundays?' },
        { t: '先生は何とおっしゃいましたか。', r: 'せんせい わ なん と おっしゃいました か。', e: 'What did the teacher say?' },
        { t: '先生はその映画をごらんになりましたか。', r: 'せんせい わ その えいが お ごらん に なりました か。', e: 'Has the teacher seen that film?' }
      ],
      mistakes: [
        { wrong: '先生は何時にお行きになりますか。', right: '先生は何時にいらっしゃいますか。', why: '行く does not take お〜になる. It borrows いらっしゃる.' },
        { wrong: '先生はいらっしゃります。', right: '先生はいらっしゃいます。', why: 'The ます-form of いらっしゃる ends in いま. Learn it as a word.' }
      ],
      patterns: ['いらっしゃ', 'めしあがり', 'なさい', 'おっしゃ', 'ごらんに']
    },
    {
      slug: 'o-kudasai',
      title: 'お〜ください',
      pattern: 'お + Verb stem + ください',
      category: 'expression',
      register: 'honorific',
      meaningShort: 'The respectful request: you hear it in shops and announcements.',
      explanation: `You work in a shop, and a customer wants to see the manager. You need to ask them to wait. ここで待ってください is correct, but to a customer it sounds like an order, not a service.

You know ここで待ってください. The ください asks someone to do something, and the verb comes in the て-form. The respectful version swaps the て-form for the お and ます-stem you learnt in お〜になる: こちらでお待ちください. "Please wait here." The て is gone. The お and the ます-stem take the place of the て-form, and ください follows straight on.

You will hear this in shops, stations and on announcements: お入りください, "please come in", and お使いください, "please use". It is the most common keigo of everyday life.

You can now ask a customer, or a guest, for something in the polite way.`,
      nuance: 'The ください here is the one you have known since N5, in 見てください. It is a request, and こちら is the polite word for "here". The form needs a verb with a stem of two syllables or more, so 見る and 寝る do not use it.',
      buildsOn: 'n5:kudasai',
      bridge: 'The respectful request. お and the ます-stem replace the て-form. You hear it in shops and announcements.',
      before: { t: 'ここで待ってください。', r: 'ここ で まって ください。', e: 'Please wait here.' },
      after: { t: 'こちらでお待ちください。', r: 'こちら で おまち ください。', e: 'Please wait here.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + ください', example: 'お待ちください' }
      ],
      examples: [
        { t: 'どうぞ、お入りください。', r: 'どうぞ、 おはいり ください。', e: 'Please come in.' },
        { t: 'どうぞ、お使いください。', r: 'どうぞ、 おつかい ください。', e: 'Please use it.' },
        { t: 'お名前は、こちらにお書きください。', r: 'おなまえ わ、 こちら に おかき ください。', e: 'Please write your name here.' },
        { t: 'もう少しお待ちください。', r: 'もう すこし おまち ください。', e: 'Please wait a little longer.' }
      ],
      mistakes: [
        { wrong: 'ここで待ってください。(to a customer)', right: 'こちらでお待ちください。', why: '待ってください is correct, but to a customer it is an instruction. お〜ください turns it into service.' },
        { wrong: 'こちらでお待ってください。', right: 'こちらでお待ちください。', why: 'Use the ます-stem (待ち), not the て-form. The お form replaces the て-form.' }
      ],
      patterns: ['お待ちください', 'お入りください', 'お使いください', 'お書きください']
    },
    {
      slug: 'o-suru',
      title: 'お〜する (humble)',
      pattern: 'お + Verb stem + する',
      category: 'construction',
      register: 'humble',
      meaningShort: 'The mirror image: you lower your own action, for their sake.',
      explanation: `A guest is struggling with a heavy bag. You want to carry it, and to say so in a way that shows respect. 私がかばんを持ちます is clear, but it is plain, and for a guest you would like to be a little humbler.

You know 先生がかばんをお持ちになります. That raised the teacher's action: お, the ます-stem, になる. Now turn it round. Keep お and the stem, but change になる to **する**. 私がかばんをお持ちします. "I will carry your bag." になる lifts their action up. する lowers your own, because you are doing it for them. The two together are the same gesture seen from each end.

For する-nouns the お becomes ご: ご案内します, "I will show you the way". A few such nouns still take お, such as お電話します. Use this for things you do for the person, like carrying, sending, calling or showing.

You can now offer to do something for someone, and say it in the humblest ordinary way.`,
      nuance: 'It is only for your own actions, done towards the person. Lowering yourself lifts the listener by the same distance. A few nouns keep お even though they are する-nouns: お電話します.',
      buildsOn: 'o-ni-naru',
      bridge: 'The mirror image. になる raises their action. する lowers your own, when you do it for them. する-nouns take ご instead.',
      before: { t: '先生がかばんをお持ちになります。', r: 'せんせい が かばん お おもち に なります。', e: 'The teacher will carry the bag.' },
      after: { t: '私がかばんをお持ちします。', r: 'わたし が かばん お おもち します。', e: 'I will carry your bag.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + する', example: 'お持ちする' },
        { attachesTo: 'suru-noun', rule: 'ご + する-noun + する', example: 'ご案内する' }
      ],
      examples: [
        { t: 'わたしが駅までお送りします。', r: 'わたし が えき まで おおくり します。', e: 'I will see you to the station.' },
        { t: 'こちらからご案内します。', r: 'こちら から ごあんない します。', e: 'I will show you the way from here.' },
        { t: '後でお電話します。', r: 'あと で おでんわ します。', e: 'I will phone you later.' },
        { t: 'わたしはここでお待ちします。', r: 'わたし わ ここ で おまち します。', e: 'I will wait for you here.' }
      ],
      mistakes: [
        { wrong: '先生がかばんをお持ちします。(the teacher carries it)', right: '先生がかばんをお持ちになります。', why: 'お〜する lowers the speaker. For someone else\'s action, use お〜になる.' },
        { wrong: 'こちらからお案内します。', right: 'こちらからご案内します。', why: 'Most する-nouns take ご, not お. A few, such as お電話, are the exception.' }
      ],
      patterns: ['お持ちします', 'お送りします', 'ご案内', 'お電話します', 'お待ちします']
    },
    {
      slug: 'special-kenjougo',
      title: 'Special humble verbs',
      pattern: 'もうす / まいる / いたす / おる / はいけんする / うかがう',
      category: 'expression',
      register: 'humble',
      meaningShort: 'The humble side has its own swapped verbs.',
      explanation: `You are introducing yourself to a customer on the phone. きむらと言います is polite, and it is the right thing to say to a friend's parents. To a customer, you want something humbler.

You know お持ちします, the humble pattern for most verbs. Like the respectful side, the humble side has its own swaps for common verbs. きむらと言います becomes きむらと申します (もうします), "my name is Kimura". まいる is 行く and 来る: あした、わたしがまいります. 伺う (うかがう) is 聞く and 訪ねる: きのう、先生のうちに伺いました. おる is いる, いたす is する, and 拝見する (はいけんする) is 見る, so さっき先生の本を拝見しました. Nothing changes except the verb.

いただく is another one: it is 食べる and 飲む, humbly. You have been saying いただきます before meals since N5. It means "I humbly receive". That is the verb here, and the next lesson gives it its full job.

You can now describe your own actions to a customer or a guest, and still sound modest.`,
      nuance: 'These verbs are only used about yourself and your own group. For someone else, use the respectful ones. 申す and 参る are formal enough for letters and announcements, so they sound stiff among friends.',
      buildsOn: 'o-suru',
      bridge: 'The humble side has its own swaps: 参る, 申す, いたす, おる, 拝見する, 伺う, いただく.',
      before: { t: 'きむらと言います。', r: 'きむら と いいます。', e: 'My name is Kimura.' },
      after: { t: 'きむらと申します。', r: 'きむら と もうします。', e: 'My name is Kimura.' },
      formations: [
        { attachesTo: 'verb', rule: '言う → 申す, 行く / 来る → 参る, する → いたす, いる → おる', example: '申します' },
        { attachesTo: 'verb', rule: '見る → 拝見する, 聞く / 訪ねる → 伺う, 食べる / 飲む → いただく', example: '伺います' }
      ],
      examples: [
        { t: 'わたしがいたします。', r: 'わたし が いたします。', e: 'I will do it.' },
        { t: 'きのう、先生のうちに伺いました。', r: 'きのう、 せんせい の うち に うかがいました。', e: 'Yesterday I called at the teacher\'s house.' },
        { t: 'さっき、先生の本を拝見しました。', r: 'さっき、 せんせい の ほん お はいけん しました。', e: 'Earlier I looked at the teacher\'s book.' },
        { t: 'いま、うちにおります。', r: 'いま、 うち に おります。', e: 'I am at home now.' }
      ],
      mistakes: [
        { wrong: '私がお行きします。', right: '私がまいります。', why: '行く does not take お〜する. It swaps for まいる.' },
        { wrong: '先生は明日まいります。(the teacher is coming)', right: '先生は明日いらっしゃいます。', why: 'まいる is humble and is only for yourself. For the teacher, use the respectful いらっしゃる.' }
      ],
      patterns: ['もうします', 'まいります', 'いたします', '伺い', '拝見', 'におります']
    },
    {
      slug: 'kudasaru',
      title: 'さしあげる / くださる / いただく',
      pattern: 'あげる → さしあげる / くれる → くださる / もらう → いただく',
      category: 'expression',
      meaningShort: 'Giving and receiving with respect: three swapped verbs.',
      explanation: `Your teacher has given you a book. You want to thank her, and to tell a friend about it. 先生が本をくれました is correct, but くれる is a friend's verb, and it sounds a little casual for a teacher. The same goes for the gift you bring her at the end of term.

You know the three giving verbs from N5: 友だちが本をくれました, 友だちに本をあげました and 友だちに本をもらいました. The direction of each was the hard part, and you have it. When the other person is someone you look up to, each verb has a twin, and the direction does not change.

**あげる** becomes **さしあげる**: you give, and you lower yourself. 先生に本をさしあげました. "I gave the teacher a book." **くれる** becomes **くださる**: they give to you, and you raise them. 先生が本をくださいました. "The teacher gave me a book." Like いらっしゃる, it turns る into い before ます: くださいます. **もらう** becomes **いただく**: you receive, and you lower yourself. 先生に本をいただきました. "I received a book from the teacher." With a て-form it means "kindly did for me": 先生に日本語を教えていただきました.

くださる and いただく describe the same event from two sides. くださる raises the giver, and いただく lowers you. You have been saying both since N5: the ください you use to ask for something is くださる, and the いただきます before every meal is いただく.

You can now thank a teacher, a customer or a host for what they gave you, and say what you gave to them.`,
      nuance: 'さしあげる is only ever about your own giving. Talking about a gift to a teacher, it keeps the teacher above you. Said to the person\'s face, さしあげます announces that you are doing them a favour, so people avoid it and offer with お〜する instead: お持ちします, not 持ってさしあげます. くださる and いただく are for what comes to you, and the giver is someone above you.',
      buildsOn: 'n5:kureru',
      bridge: 'くれる has a respectful twin, くださる. あげる has さしあげる and もらう has いただく. The direction stays the same.',
      before: { t: '友だちが本をくれました。', r: 'ともだち が ほん お くれました。', e: 'My friend gave me a book.' },
      after: { t: '先生が本をくださいました。', r: 'せんせい が ほん お くださいました。', e: 'The teacher gave me a book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Someone-above が + thing を + くださる (they give to you)', example: '先生が本をくださる。' },
        { attachesTo: 'noun', rule: 'Someone-above に + thing を + いただく (you receive)', example: '先生に本をいただく。' },
        { attachesTo: 'noun', rule: 'Someone-above に + thing を + さしあげる (you give)', example: '先生に本をさしあげる。' }
      ],
      examples: [
        { t: 'すずき先生が、お花をくださいました。', r: 'すずき せんせい が、 おはな お くださいました。', e: 'Mr Suzuki, the teacher, gave me some flowers.' },
        { t: '先生に日本語を教えていただきました。', r: 'せんせい に にほんご お おしえて いただきました。', e: 'The teacher kindly taught me Japanese.' },
        { t: 'やまだ先生に本をいただきました。', r: 'やまだ せんせい に ほん お いただきました。', e: 'I received a book from Professor Yamada.' },
        { t: 'わたしはお客さんにお茶をさしあげました。', r: 'わたし わ おきゃくさん に おちゃ お さしあげました。', e: 'I gave the customer some tea.' },
        { t: '先生が日本語の本を貸してくださいました。', r: 'せんせい が にほんご の ほん お かして くださいました。', e: 'The teacher kindly lent me a book on Japanese.' }
      ],
      mistakes: [
        { wrong: '先生が本をいただきました。(the teacher gave it to you)', right: '先生が本をくださいました。', why: 'いただく is you receiving, so the giver takes に. When the teacher is the subject, くださる.' },
        { wrong: 'わたしは先生に本をくださいました。', right: 'わたしは先生に本をさしあげました。', why: 'くださる raises the giver. It cannot describe your own giving, which is さしあげる.' }
      ],
      patterns: ['さしあげ', 'くださいました', 'してくださ', 'いただきました', 'いただいて']
    },
    {
      slug: 'te-itadakemasen-ka',
      title: '〜ていただけませんか',
      pattern: 'Verb て-form + いただけませんか',
      category: 'expression',
      register: 'humble',
      meaningShort: 'The politest request: "could I receive your kindness of ...?"',
      explanation: `You need a stranger to help you, and you want to ask in the politest ordinary way. 手伝ってもらえませんか is already a soft request, but between strangers and in an office, you want to go one step further.

You know 手伝ってもらえませんか: a request built on もらう, "could I receive your help?". もらう has a humble form, いただく, and it goes in the same place: 手伝っていただけませんか. "Would you be kind enough to help?" It is the same request, one step more polite. てくださいませんか does the same for くれる: it is the respectful side of てくれませんか.

Both are questions, and they end in か. Without か they become statements. They are more polite than てください, and more cautious: you are asking whether the person could, not telling them to.

You can now ask a stranger, a teacher or a customer for help with care.`,
      nuance: 'Both are equally polite. いただけませんか is the one you will hear most. Both can have すみません before them: すみません、手伝っていただけませんか。',
      buildsOn: 'te-kuremasen-ka',
      bridge: 'The same request, one step more polite: もらう becomes いただく. てくださいませんか does the same for くれる.',
      before: { t: '手伝ってもらえませんか。', r: 'てつだって もらえません か。', e: 'Could you help me?' },
      after: { t: '手伝っていただけませんか。', r: 'てつだって いただけません か。', e: 'Would you be kind enough to help me?' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + いただけませんか', example: '手伝っていただけませんか。' },
        { attachesTo: 'verb-te', rule: 'て-form + くださいませんか', example: '手伝ってくださいませんか。' }
      ],
      examples: [
        { t: 'すみません、ちょっと手伝っていただけませんか。', r: 'すみません、 ちょっと てつだって いただけません か。', e: 'Excuse me, could you help me for a moment?' },
        { t: 'もう一度言っていただけませんか。', r: 'もう いち ど いって いただけません か。', e: 'Could you say that once more?' },
        { t: 'この紙に名前を書いていただけませんか。', r: 'この かみ に なまえ お かいて いただけません か。', e: 'Could you write your name on this paper?' },
        { t: 'もう少しゆっくり話してくださいませんか。', r: 'もう すこし ゆっくり はなして くださいません か。', e: 'Could you speak a little more slowly?' }
      ],
      mistakes: [
        { wrong: 'ケン、手伝っていただけませんか。(to a friend)', right: 'ケン、手伝ってくれませんか。', why: 'いただけませんか is very polite. To a friend, てくれませんか is enough.' },
        { wrong: 'もう一度言っていただけません。', right: 'もう一度言っていただけませんか。', why: 'Without か it is a statement: "I cannot receive". Keep the question.' }
      ],
      patterns: ['ていただけません', 'てくださいません']
    },
    {
      slug: 'sasete-itadaku',
      title: '〜させていただく',
      pattern: 'Verb (causative) て-form + いただく',
      category: 'expression',
      register: 'humble',
      meaningShort: '"May I receive the favour of being allowed to ...": asking permission at its most polite.',
      explanation: `You need a day off, and you are going to ask your manager. 明日、休ませてください is what you can say now, but it is a plain request. To a manager, you want it softer.

You know 明日、休ませてください: "please let me rest tomorrow". Put the request in the most polite form you have. The causative stays: 休ませて. The ください turns into いただけませんか. 明日、休ませていただけませんか. "Might I be allowed to take tomorrow off?" It asks for the favour of being allowed, and it leaves your manager free to say no.

The same pattern works as a statement of what you intend to do: ご案内させていただきます, "allow me to show you the way". This is common in shops and in business. It means "I will do this, if you will permit it".

You can now ask permission very politely, and offer to do something humbly.`,
      nuance: 'In shops and business, させていただきます is very common: ご案内させていただきます. Some people think it is overused, so use it when the other person really is giving you permission or leave to act.',
      buildsOn: 'sasete-kudasai',
      bridge: 'Asking permission at its most polite: "may I receive the favour of being allowed to".',
      before: { t: '明日、休ませてください。', r: 'あした、 やすませて ください。', e: 'Please let me rest tomorrow.' },
      after: { t: '明日、休ませていただけませんか。', r: 'あした、 やすませて いただけません か。', e: 'Might I be allowed to take tomorrow off?' },
      formations: [
        { attachesTo: 'verb-causative', rule: 'Causative て-form + いただけませんか', example: '休ませていただけませんか。' },
        { attachesTo: 'verb-causative', rule: 'Causative て-form + いただきます', example: 'ご案内させていただきます。' }
      ],
      examples: [
        { t: '明日、休ませていただけませんか。', r: 'あした、 やすませて いただけません か。', e: 'Might I take tomorrow off?' },
        { t: 'この本を読ませていただけませんか。', r: 'この ほん お よませて いただけません か。', e: 'Might I read this book?' },
        { t: 'こちらからご案内させていただきます。', r: 'こちら から ごあんない させて いただきます。', e: 'Allow me to show you the way from here.' },
        { t: '今日は早く帰らせていただけませんか。', r: 'きょう わ はやく かえらせて いただけません か。', e: 'Might I go home early today?' }
      ],
      mistakes: [
        { wrong: 'あした、休んでいただけませんか。(you want to take a day off)', right: 'あした、休ませていただけませんか。', why: '休んでいただく asks your manager to rest. 休ませていただく asks to be the one who rests.' },
        { wrong: 'このペンを使わせていただけませんか。(to a classmate)', right: 'このペンを使わせてくれませんか。', why: 'This is very polite. To a classmate, てくれる is enough.' }
      ],
      patterns: ['せていただけませんか', 'せていただきます']
    },
    {
      slug: 'gozaimasu',
      title: 'ございます / でございます',
      pattern: 'Noun + でございます / Noun に + ございます',
      category: 'expression',
      register: 'polite',
      meaningShort: 'A very polite あります, and a very polite です.',
      explanation: `You work at a hotel, and a guest asks where the toilet is. お手洗いは二階にあります is polite, and it is what you would say to a friend's mother. The hotel wants something one step above it.

You know あります, and you have been saying ございます since N5, in ありがとうございます and おはようございます. This is that word. **ございます** is a very polite あります: お手洗いは二階にございます. "The toilet is on the second floor." ありがとう, "thanks", and おはよう, "good morning", are the plain forms of those greetings. ございます lifts them to the polite level.

There is a partner for です: **でございます**, a very polite だ or です. こちらがメニューでございます, "this is the menu". The で is the で of です, and ございます comes after.

You can now speak in the voice of a shop, a hotel or a phone call at work.`,
      nuance: 'ございます and でございます are for service and formal talk. They are not something you say to a friend, because they sound distant. In the greetings, ございます comes straight after the word: ありがとうございます, with no で.',
      buildsOn: 'n5:greetings',
      bridge: 'The ございます in ありがとうございます and おはようございます is a very polite あります. でございます is a very polite です.',
      before: { t: 'お手洗いは二階にあります。', r: 'おてあらい わ に かい に あります。', e: 'The toilet is on the second floor.' },
      after: { t: 'お手洗いは二階にございます。', r: 'おてあらい わ に かい に ございます。', e: 'The toilet is on the second floor.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place に + ございます (very polite あります)', example: '二階にございます。' },
        { attachesTo: 'noun', rule: 'Noun + でございます (very polite です)', example: 'メニューでございます。' }
      ],
      examples: [
        { t: 'お手洗いは二階にございます。', r: 'おてあらい わ に かい に ございます。', e: 'The toilet is on the second floor.' },
        { t: 'こちらがメニューでございます。', r: 'こちら が めにゅー で ございます。', e: 'This is the menu.' },
        { t: 'はい、すずきでございます。', r: 'はい、 すずき で ございます。', e: 'Hello, this is Suzuki speaking.' },
        { t: 'このかばんは一万円でございます。', r: 'この かばん わ いちまん えん で ございます。', e: 'This bag is ten thousand yen.' }
      ],
      mistakes: [
        { wrong: 'ありがとうでございます。', right: 'ありがとうございます。', why: 'In the greetings, ございます follows the word directly. で is only for でございます in place of です.' },
        { wrong: 'あしたは休みでございます。(to a friend)', right: 'あしたは休みだよ。', why: 'ございます is for service and formal speech. Among friends it sounds distant.' }
      ],
      patterns: ['にございます', 'でございます']
    }
  ]
}

export default chapter
