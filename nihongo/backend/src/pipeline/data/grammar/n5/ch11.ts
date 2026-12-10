import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 11,
  title: 'Inviting and wanting',
  arc: 'You can report what you do, but you can\'t yet suggest, invite, offer or want.',
  lessons: [
    {
      slug: 'mashou',
      title: '〜ましょう',
      pattern: 'Verb stem + ましょう',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Let\'s": proposes an action together.',
      explanation: `You are standing outside the school with a friend. It is time to go in, and you want to say so. 行きます says that you go, but it does not suggest anything. It sounds like a report.

You know ます, the polite ending of a verb. Change it to **ましょう** and the verb becomes a proposal: 行きましょう. "Let's go." The part before the ending, 行き, stays as it is, and only the ending is swapped.

ます states what happens. ましょう puts the action on the table and invites the other person to agree. It always includes the speaker, which is why "let's" is the right English.

Now you can make a suggestion to anyone you are with: 食べましょう, 見ましょう, いっしょに行きましょう. It is short, friendly and polite, and it is how most plans begin.`,
      nuance: 'ましょう is a proposal, not a command. The usual reply to it is はい、そうしましょう, built from そう and します, or はい alone. It is polite enough for a colleague and warm enough for a friend.',
      buildsOn: 'masu',
      bridge: 'ます says what will happen. ましょう proposes it: "let\'s".',
      before: { t: '行きます。', r: 'いきます。', e: 'I go.' },
      after: { t: '行きましょう。', r: 'いきましょう。', e: 'Let\'s go.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ましょう', example: '行きましょう。' }
      ],
      examples: [
        { t: '行きましょう。', r: 'いきましょう。', e: 'Let\'s go.' },
        { t: 'パンを食べましょう。', r: 'ぱん お たべましょう。', e: 'Let\'s eat bread.' },
        { t: 'テレビを見ましょう。', r: 'てれび お みましょう。', e: 'Let\'s watch television.' },
        { t: 'いっしょに学校へ行きましょう。', r: 'いっしょ に がっこう え いきましょう。', e: 'Let\'s go to school together.' }
      ],
      mistakes: [
        { wrong: '行きます。(meaning "let\'s go")', right: '行きましょう。', why: 'ます only states that you go. To propose it to the people with you, use ましょう.' }
      ],
      patterns: ['ましょう']
    },
    {
      slug: 'mashou-ka',
      title: '〜ましょうか',
      pattern: 'Verb stem + ましょうか',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Shall we?" or "Shall I?": a suggestion or an offer.',
      explanation: `You and a friend are at home, and you want to suggest something without deciding for both of you. ましょう proposes, but it expects a yes.

You know 行きましょう, "let's go". It proposes, and it expects agreement. Add **か** and it becomes a question: 行きましょうか. "Shall we go?" The same か that turned です into a question turns this proposal into a gentle ask.

The question has two uses. With "we", it asks whether the other person wants to do the thing with you. With "I", it is an offer to do something for them: 水を買いましょうか. "Shall I buy some water?" The words are the same and the situation tells them apart.

Now you can offer help, which is the polite thing to do. Your offer waits for an answer, and the other person decides.`,
      nuance: 'When the verb is something only you can do, ましょうか is an offer. When it is something you both can do, it is a suggestion. Offers are common in shops and at work, and usually welcome.',
      buildsOn: 'mashou',
      bridge: 'ましょう proposes and expects a yes. Add か and it becomes a question: "shall we?", or an offer, "shall I?".',
      before: { t: '行きましょう。', r: 'いきましょう。', e: 'Let\'s go.' },
      after: { t: '行きましょうか。', r: 'いきましょう か。', e: 'Shall we go?' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ましょうか', example: '行きましょうか。' }
      ],
      examples: [
        { t: '行きましょうか。', r: 'いきましょう か。', e: 'Shall we go?' },
        { t: 'お茶を飲みましょうか。', r: 'おちゃ お のみましょう か。', e: 'Shall we have some tea?' },
        { t: 'いっしょに食べましょうか。', r: 'いっしょ に たべましょう か。', e: 'Shall we eat together?' },
        { t: '水を買いましょうか。', r: 'みず お かいましょう か。', e: 'Shall I buy some water?' }
      ],
      mistakes: [
        { wrong: '行きましょう。(meaning "shall we go?")', right: '行きましょうか。', why: 'ましょう proposes and does not ask. Add か to leave the other person room to answer.' }
      ],
      patterns: ['ましょうか']
    },
    {
      slug: 'masen-ka',
      title: '〜ませんか',
      pattern: 'Verb stem + ませんか',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Would you like to ...?": the polite invitation.',
      explanation: `You would like to ask a classmate to have coffee with you. ましょうか suggests it. But you hardly know her, and you want a way that makes it easy for her to say no.

You know ません, "do not". Put か after it and you have a question that looks negative: コーヒーを飲みませんか. Literally it asks, "do you not drink coffee?" But it is not a real negative question. It is the polite way to invite someone. "Would you like to have coffee?"

The invitation is soft on purpose. A plain コーヒーを飲みますか only asks for information: do you drink coffee? The negative leaves the door open, and the other person can step away without refusing you outright.

Now you can invite people politely. A natural answer is はい、飲みましょう, using ましょう to accept. The two lessons fit together as a question and its reply.`,
      nuance: 'ませんか invites and ましょうか suggests. ませんか is the more gentle of the two, and it is the safer choice with someone you do not know well. It does not ask whether the person does or does not do the thing.',
      buildsOn: 'masen',
      bridge: 'ません says you don\'t. As a question it is not negative at all: it is the polite way to invite, and it leaves the other person room to say no.',
      before: { t: 'コーヒーを飲みません。', r: 'こーひー お のみません。', e: 'I do not drink coffee.' },
      after: { t: 'コーヒーを飲みませんか。', r: 'こーひー お のみません か。', e: 'Would you like some coffee?' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ませんか', example: 'お茶を飲みませんか。' }
      ],
      examples: [
        { t: 'コーヒーを飲みませんか。', r: 'こーひー お のみません か。', e: 'Would you like some coffee?' },
        { t: 'いっしょに食べませんか。', r: 'いっしょ に たべません か。', e: 'Would you like to eat with me?' },
        { t: 'あした、図書館に行きませんか。', r: 'あした、 としょかん に いきません か。', e: 'Would you like to go to the library tomorrow?' },
        { t: '日曜日にテニスをしませんか。', r: 'にちようび に てにす お しません か。', e: 'Would you like to play tennis on Sunday?' }
      ],
      mistakes: [
        { wrong: '日曜日にテニスをしますか。(as an invitation)', right: '日曜日にテニスをしませんか。', why: 'しますか asks about your plans. しませんか invites.' }
      ],
      patterns: ['飲みませんか']
    },
    {
      slug: 'ja-dewa',
      title: 'じゃ / では',
      pattern: 'では、Sentence',
      category: 'conjunction',
      register: 'polite',
      meaningShort: '"Well then": moves on from what was said.',
      explanation: `Your friend tells you that the cafe is shut. You say そうですか, to show that you heard her. But now what? You want to suggest something else, and you need a way to turn the corner.

You know そうですか. It takes in what the other person said. **では** moves on from it. "Well then." Put it at the start of your next sentence, with a comma: そうですか。では、行きましょう。 "Is that so. Well then, let's go."

You have been saying this word already. It hides inside じゃありません, where じゃ is the spoken form of では. Here it stands alone and means "that being so". In speech it is often shortened to **じゃ**: そうですか。じゃ、行きましょう。 The meaning is the same. では is the fuller version, for writing, speeches and careful talk, and じゃ is what friends say.

Now you can respond to news and carry the talk forward. A plain 行きましょう can feel sudden, while では、行きましょう shows that you took in what was just said.`,
      nuance: 'じゃ is the everyday spoken form of では, and では is for formal speech and writing. In both, the word follows what the other person said and leads into your own decision.',
      buildsOn: 'sou-desu-ka',
      bridge: 'そうですか takes in what was said. では moves on from it: "well then". It is the same では you have been saying inside じゃありません.',
      before: { t: 'そうですか。', r: 'そう です か。', e: 'Oh, I see.' },
      after: { t: 'そうですか。では、行きましょう。', r: 'そう です か。 では、 いきましょう。', e: 'Oh, I see. Well then, let\'s go.' },
      formations: [
        { attachesTo: 'sentence', rule: 'では、 + Sentence', example: 'では、行きましょう。' }
      ],
      examples: [
        { t: 'そうですか。では、行きましょう。', r: 'そう です か。 では、 いきましょう。', e: 'Oh, I see. Well then, let\'s go.' },
        { t: 'では、これをください。', r: 'では、 これ お ください。', e: 'Well then, this one, please.' },
        { t: 'そうですか。じゃ、行きましょう。', r: 'そう です か。 じゃ、 いきましょう。', e: 'Oh, I see. Well then, let\'s go.' },
        { t: 'じゃ、これをください。', r: 'じゃ、 これ お ください。', e: 'Well then, this one, please.' }
      ],
      mistakes: [
        { wrong: 'そうですか。そして、行きましょう。', right: 'そうですか。じゃ、行きましょう。', why: 'そして adds the next sentence. じゃ draws a conclusion from what you have just heard.' }
      ],
      patterns: ['では、']
    },
    {
      slug: 'ni-purpose',
      title: 'stem + に行きます',
      pattern: 'Verb stem + に + 行きます',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Go in order to do something.',
      explanation: `You are heading for a restaurant, and you want to say why. You know レストランに行きます. It tells where you go, and nothing about the reason.

Look at what stays when ます comes off a verb. 食べ is the same in 食べます, 食べません, 食べました and 食べましょう. That fixed part is the **stem**. Think of it as a socket: ます, ません, ました and ましょう are plugs, and each gives it a different job.

You know that に marks where a movement ends. It can also mark what the movement is for. Put に on the stem, in front of 行きます: レストランに食べに行きます. "(I) go to the restaurant to eat." に is a new plug for the socket. The first に marks the place and the second marks the purpose.

You can also use the stem alone as the reason, and leave the place out: すしを食べに行きます. "(I) go to eat sushi." The object keeps its を, since 食べ is still the verb that works on it.

Now you can give a reason for any trip: パンを買いに行きます, 映画を見に行きます. 行きます can also be 来ます, and the sentence works in the same way. The stem is a piece you can use again, and the next lessons plug more endings into it.`,
      nuance: 'An activity noun can stand where the stem stands: 勉強に行きます, "(I) go to study", and かいものに行きます, "(I) go shopping". Both mean "go in order to do", and the one before に always names what you go to do.',
      buildsOn: 'ni-destination',
      bridge: 'に marks where you are going. After a verb stem, the part left when ます comes off, it marks what you are going there to do.',
      before: { t: 'レストランに行きます。', r: 'れすとらん に いきます。', e: 'I go to the restaurant.' },
      after: { t: 'レストランに食べに行きます。', r: 'れすとらん に たべに いきます。', e: 'I go to the restaurant to eat.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + に + 行きます / 来ます', example: '食べに行きます。' },
        { attachesTo: 'verb-masu-stem', rule: 'The stem is the verb without ます: 食べ, 飲み', example: '食べ + ます' }
      ],
      examples: [
        { t: 'レストランに食べに行きます。', r: 'れすとらん に たべに いきます。', e: 'I go to the restaurant to eat.' },
        { t: 'すしを食べに行きます。', r: 'すし お たべに いきます。', e: 'I go to eat sushi.' },
        { t: 'パンを買いに行きます。', r: 'ぱん お かいに いきます。', e: 'I go to buy bread.' },
        { t: '映画を見に行きます。', r: 'えいが お みに いきます。', e: 'I am going to see a film.' }
      ],
      mistakes: [
        { wrong: 'すしに行きます。(meaning "I go to eat sushi")', right: 'すしを食べに行きます。', why: 'に after a noun marks a place. To say what you go to do, name the verb and put に after its stem.' },
        { wrong: '食べますに行きます。', right: '食べに行きます。', why: 'に plugs into the stem, so ます has to come off first.' }
      ],
      patterns: []
    },
    {
      slug: 'tai',
      title: '〜たいです',
      pattern: 'Verb stem + たいです',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Want to do something.',
      explanation: `It is a hot day, and you want to tell a friend that you want a drink. In chapter 7 you learned ほしい, which wants a thing: 水がほしいです. But you do not want the water so much as to drink it, and ほしい cannot say that.

Here is a new plug for the stem. **たい** wants an action. Put it straight after the stem: 飲み plus たい is 飲みたい, and with です it is 水が飲みたいです. "(I) want to drink water."

たい behaves like ほしい: it is an い-adjective. So you already know its negative and its past. 飲みたくないです, "(I) do not want to drink", and 飲みたかったです, "(I) wanted to drink". Where ほしい used が, the object with たい can keep を or take が: パンを食べたいです and パンが食べたいです are both fine.

Now you can say what you want to do. It is for your own wants. With someone else, ask them: 食べたいですか.`,
      nuance: 'たいです says what you want, and said about another person it sounds as if you can read their mind. Use it for yourself, and use a question to ask about the listener. Asking a teacher or a senior 〜たいですか is too direct. ませんか invites without asking about their wants.',
      buildsOn: 'hoshii',
      bridge: 'ほしい wants a thing. たい on a verb stem wants to do something. Both are い-adjectives, so the negative and past are ones you know, and both are for your own wants. を may become が.',
      before: { t: '水がほしいです。', r: 'みず が ほしい です。', e: 'I want water.' },
      after: { t: '水が飲みたいです。', r: 'みず が のみたい です。', e: 'I want to drink water.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + たいです', example: '飲みたいです。' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + たくないです / たかったです', example: '飲みたくないです。' }
      ],
      examples: [
        { t: '水が飲みたいです。', r: 'みず が のみたい です。', e: 'I want to drink water.' },
        { t: 'パンを食べたいです。', r: 'ぱん お たべたい です。', e: 'I want to eat bread.' },
        { t: '日本へ行きたいです。', r: 'にほん え いきたい です。', e: 'I want to go to Japan.' },
        { t: 'テレビを見たくないです。', r: 'てれび お みたく ない です。', e: 'I do not want to watch television.' }
      ],
      mistakes: [
        { wrong: '水が飲みほしいです。', right: '水が飲みたいです。', why: 'ほしい wants a thing. To want to do something, put たい on the verb stem.' }
      ],
      patterns: ['たい']
    },
    {
      slug: 'nagara',
      title: '〜ながら',
      pattern: 'Verb stem + ながら',
      category: 'conjunction',
      register: 'polite',
      meaningShort: 'While doing: two actions at the same time.',
      explanation: `You are studying with music on. You want to say it in one sentence. You know 音楽を聞きます, and you know 勉強します. As two sentences, they sound as though one follows the other.

The stem has another plug. **ながら** goes after the stem of the first action, and it says that a second action happens alongside it: 音楽を聞きながら、勉強します. "(I) study while listening to music."

The main action comes last, and it is the one that carries the ます. The ながら part is the background. So it is the sentence's ending that sets the politeness and the tense, and ながら changes nothing. Here 聞き is the stem, and ます has been taken off.

Now you can say that you do two things at once: テレビを見ながら食べます, お茶を飲みながら本を読みます. It works only when one person does both at the same time.`,
      nuance: 'ながら needs the same person doing both actions. The one you stress goes last, so 食べながらテレビを見ます and テレビを見ながら食べます say a little different things, depending on which is the main one.',
      buildsOn: 'ni-purpose',
      bridge: 'Another plug for the socket you met in 食べに行きます. Stem plus ながら puts a second action alongside the main one. The main action comes last.',
      before: { t: '音楽を聞きます。勉強します。', r: 'おんがく お ききます。 べんきょう します。', e: 'I listen to music. I study.' },
      after: { t: '音楽を聞きながら、勉強します。', r: 'おんがく お ききながら、 べんきょう します。', e: 'I study while listening to music.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ながら + Verb', example: '聞きながら、勉強します。' }
      ],
      examples: [
        { t: '音楽を聞きながら、勉強します。', r: 'おんがく お ききながら、 べんきょう します。', e: 'I study while listening to music.' },
        { t: 'テレビを見ながら、食べます。', r: 'てれび お みながら、 たべます。', e: 'I eat while watching television.' },
        { t: 'お茶を飲みながら、本を読みます。', r: 'おちゃ お のみながら、 ほん お よみます。', e: 'I read a book while drinking tea.' },
        { t: '歩きながら、話します。', r: 'あるきながら、 はなします。', e: 'I talk while walking.' }
      ],
      mistakes: [
        { wrong: '音楽を聞きますながら、勉強します。', right: '音楽を聞きながら、勉強します。', why: 'ながら plugs into the stem, so ます comes off first.' }
      ],
      patterns: ['ながら']
    },
    {
      slug: 'sugiru',
      title: '〜すぎます (verbs)',
      pattern: 'Verb stem + すぎます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Do too much.',
      explanation: `You had a big dinner last night, and today you feel it. You want to say that you ate too much. 食べました says only that you ate.

Here is one more plug for the stem. **すぎます** says that an action went past the right amount. Put it after the stem: 食べすぎます, "(I) eat too much". And the whole thing is a regular ます verb, so the past is the one you know: きのう、食べすぎました. "I ate too much yesterday."

Nothing about the end of the sentence changes. すぎます is a verb in its own right, with the stem sitting in front of it, and it takes ません, ました and the rest as any ます verb does.

Now you can complain, kindly, about excess: 飲みすぎました, 見すぎました, 読みすぎました. It is a handy way to explain a headache.`,
      nuance: 'すぎます usually complains: there was more than was good for you.',
      buildsOn: 'ni-purpose',
      bridge: 'Another plug for the stem. Stem plus すぎます says the action went past the right amount. The result is an ordinary ます verb.',
      before: { t: 'きのう、食べました。', r: 'きのう、 たべました。', e: 'I ate yesterday.' },
      after: { t: 'きのう、食べすぎました。', r: 'きのう、 たべすぎました。', e: 'I ate too much yesterday.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + すぎます', example: '食べすぎます。' }
      ],
      examples: [
        { t: 'きのう、食べすぎました。', r: 'きのう、 たべすぎました。', e: 'I ate too much yesterday.' },
        { t: 'お茶を飲みすぎました。', r: 'おちゃ お のみすぎました。', e: 'I drank too much tea.' },
        { t: 'テレビを見すぎました。', r: 'てれび お みすぎました。', e: 'I watched too much television.' },
        { t: 'おさけを飲みすぎました。', r: 'おさけ お のみすぎました。', e: 'I had too much to drink.' }
      ],
      mistakes: [
        { wrong: '食べますすぎました。', right: '食べすぎました。', why: 'すぎます plugs into the stem, so ます comes off first.' }
      ],
      patterns: ['すぎました']
    },
    {
      slug: 'sugiru-adjective',
      title: '〜すぎます (adjectives)',
      pattern: 'Adjective stem + すぎます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Too much of a quality: too big, too expensive.',
      explanation: `You are in a shop, and the thing you want is lovely but costs too much. You know 食べすぎました, "ate too much". You want the same "too much", but for a price.

Adjectives have a stem too, and すぎます plugs into it. For an い-adjective, take the い off. 高い becomes 高, and the result is 高すぎます: "(it) is too expensive". So これは高すぎます is "This is too expensive." The result is an ordinary ます verb, as before.

A な-adjective is easier. It goes in bare, with no な. 元気 becomes 元気すぎます, "too energetic". The な that you use in front of a noun is dropped.

Now you can say that a thing has too much of a quality: 高すぎます, 安すぎます, 元気すぎます. You have one tool for verbs and adjectives alike.`,
      nuance: 'The い-adjective いい changes to よ before すぎます, giving よすぎます, "too good". Most uses are for the things we complain about: too big, too far, too noisy.',
      buildsOn: 'sugiru',
      bridge: 'Adjectives have a stem too. Drop the い, or use a な-adjective bare, and すぎます plugs in the same way.',
      before: { t: '食べすぎました。', r: 'たべすぎました。', e: 'I ate too much.' },
      after: { t: 'このかばんは高すぎます。', r: 'この かばん わ たかすぎます。', e: 'This bag is too expensive.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective without い + すぎます', example: '高すぎます。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + すぎます', example: '元気すぎます。' }
      ],
      examples: [
        { t: 'このかばんは高すぎます。', r: 'この かばん わ たかすぎます。', e: 'This bag is too expensive.' },
        { t: 'この町は人が多すぎます。', r: 'この まち わ ひと が おおすぎます。', e: 'This town has too many people.' },
        { t: 'この部屋は小さすぎます。', r: 'この へや わ ちいさすぎます。', e: 'This room is too small.' },
        { t: 'この町はしずかすぎます。', r: 'この まち わ しずか すぎます。', e: 'This town is too quiet.' }
      ],
      mistakes: [
        { wrong: '高いすぎます。', right: '高すぎます。', why: 'Drop the い first, as you did for くない and かった. すぎます plugs into the stem.' },
        { wrong: '元気なすぎます。', right: '元気すぎます。', why: 'A な-adjective goes in bare. The な is only for when a noun follows.' }
      ],
      patterns: []
    },
    {
      slug: 'nasai',
      title: '〜なさい',
      pattern: 'Verb stem + なさい',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'An order from above: "do it".',
      explanation: `On a test paper you read: 名前を書きなさい. A parent calls from the next room: パンを食べなさい. These sentences are orders, and neither person is asking.

You know the stem, and it takes one more plug. **なさい** gives an order. 食べ plus なさい is 食べなさい, "eat". The result is firm but not rude. It is the voice of someone with the right to tell you what to do: a parent, a teacher, an exam paper.

That is a different job from ませんか. 食べませんか invites. 食べなさい commands. Which one you use depends on who you are speaking to. Never aim なさい up at a teacher or sideways at a friend.

Most of the time you will hear and read なさい, far more than you say it. Parents say it to children and test papers say it to you. It is good to know the shape so you can follow what you are told.`,
      nuance: 'なさい is softer than a bare command, but it is still an order from above. Teachers, parents and exam papers use it. Between friends it sounds odd, and to a superior it is rude.',
      buildsOn: 'ni-purpose',
      bridge: 'Another plug for the socket. Stem plus なさい is an order from above: a parent, a teacher, an exam paper. You will hear and read it far more than you say it.',
      before: { t: '食べます。', r: 'たべます。', e: 'I eat.' },
      after: { t: '食べなさい。', r: 'たべなさい。', e: 'Eat.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + なさい', example: '食べなさい。' }
      ],
      examples: [
        { t: '食べなさい。', r: 'たべなさい。', e: 'Eat.' },
        { t: 'パンを食べなさい。', r: 'ぱん お たべなさい。', e: 'Eat your bread.' },
        { t: '本を読みなさい。', r: 'ほん お よみなさい。', e: 'Read the book.' },
        { t: '名前を書きなさい。', r: 'なまえ お かきなさい。', e: 'Write your name.' }
      ],
      mistakes: [
        { wrong: '先生、お茶を飲みなさい。', right: '先生、お茶を飲みませんか。', why: 'なさい is an order from above. To invite someone, and above all a teacher, use ませんか.' }
      ],
      patterns: ['なさい']
    }
  ]
}

export default chapter
