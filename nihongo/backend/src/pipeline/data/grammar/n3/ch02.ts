import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 2,
  title: 'What people say',
  arc: 'You can quote with と, but you can\'t yet pass on news casually, report a request, or say what a word means.',
  lessons: [
    {
      slug: 'tte-hearsay',
      title: '〜って / 〜んだって (I hear)',
      pattern: 'Plain form + って / んだって',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'Passing on news: "I hear that...".',
      explanation: `You are on the train and Maria asks where Ms Yamada is. You heard from the office that she is not coming. You want to pass the news on in one quick breath, not as a full report.

You know って from N4. It replaces と in a quotation: やまださんは来ないって言っていた is "Ms Yamada said she is not coming".

Now drop the 言っていた. What is left is **来ないって**, and the sentence still works. It means "I hear she is not coming". The "someone said" is understood, so the quotation turns into hearsay. You can pass on weather, rumours and plans this way: あした、雨だって.

A very common version adds んだ first: **んだって**. You know んだ from N5, the explaining ん. アンナ、来週引っ越すんだって: "Anna is moving next week, I hear". It sounds like you are telling someone something they might care about.

This is speech. In messages and reports there are other forms for hearsay, and you will meet them soon.`,
      nuance: 'Rising voice makes it a question: 来るって？ is "he says he is coming?". The statement version falls at the end.',
      buildsOn: 'n4:tte',
      bridge: 'Drop the 言った and って alone means "I hear that".',
      before: { t: 'やまださんは来ないって言っていた。', r: 'やまだ さん わ こない って いっていた。', e: 'Ms Yamada said she is not coming.' },
      after: { t: 'やまださんは来ないって。', r: 'やまだ さん わ こない って。', e: 'I hear Ms Yamada is not coming.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + って', example: '来ないって' },
        { attachesTo: 'i-adj', rule: 'い-adjective + って', example: 'おいしいって' },
        { attachesTo: 'verb-plain', rule: 'Plain form + んだって', example: '引っ越すんだって' }
      ],
      examples: [
        { t: 'アンナ、来週引っ越すって。', r: 'アンナ、 らいしゅう ひっこす って。', e: 'I hear Anna is moving next week.' },
        { t: 'あした、雨が降るって。', r: 'あした、 あめ が ふる って。', e: 'I hear it will rain tomorrow.' },
        { t: 'ケン、もう結婚したって。', r: 'ケン、 もう けっこんした って。', e: 'I hear Ken is already married.' },
        { t: 'この店、おいしいって。', r: 'この みせ、 おいしい って。', e: 'I hear this place is good.' }
      ],
      mistakes: [
        { wrong: 'やまださんは来ないって。(you are telling your manager in a meeting)', right: 'やまださんは来ないそうです。', why: 'って alone is for friends. At work, pass the news on with そうです.' }
      ],
      patterns: ['んだって', 'って。']
    },
    {
      slug: 'meirei-to-iu',
      title: '命令形 + と言う',
      pattern: 'Imperative + と言う',
      category: 'construction',
      meaningShort: 'Reporting an order with its force kept.',
      explanation: `Your father shouted at the door that you must get home early. When you tell Ken later, you want him to feel how hard it was said. 早く帰るように言われた is accurate, but it is mild.

You know 〜ように言う from N4. It reports an order in a soft, indirect way: 父に早く帰るように言われた, "I was told to come home early".

If you want the sharp edge, put the imperative inside the quotation. You know the imperative from N4: 帰れ, 食べろ, 行け. Close it with と and add 言う: 早く帰れと言われた. It sounds like the order itself, with the force kept.

You can report with a passive, as here, or with an active verb: 先生は静かにしろと言った. Note that the real words may have been polite. By reporting with the imperative, you are saying how it landed, not what the speaker said.

Now you can pass on being told off, and also hear the difference between 〜ように and 〜と.`,
      nuance: 'Because the imperative is blunt, it feels strong when you report it. Use ように言う when you want to keep things calm. The negative order from N4 is reported the same way: 行くなと言われた, "I was told not to go".',
      buildsOn: 'n4:you-ni-iu',
      bridge: 'ように言う softens a reported order. The blunt imperative with と keeps its force, even if the real words were polite.',
      before: { t: '父に早く帰るように言われた。', r: 'ちち に はやく かえる よう に いわれた。', e: 'My father told me to come home early.' },
      after: { t: '父に早く帰れと言われた。', r: 'ちち に はやく かえれ と いわれた。', e: 'My father told me to come home early. (and it was an order)' },
      formations: [
        { attachesTo: 'verb-imperative', rule: 'Imperative + と言う', example: '帰れと言う' },
        { attachesTo: 'verb-imperative', rule: 'Imperative + と言われる', example: '帰れと言われた' }
      ],
      examples: [
        { t: '先生に「静かにしろ」と言われた。', r: 'せんせい に 「しずか に しろ」 と いわれた。', e: 'The teacher told me to be quiet.' },
        { t: '母に勉強しろと言われた。', r: 'はは に べんきょう しろ と いわれた。', e: 'My mother told me to study.' },
        { t: '部長に急げと言われた。', r: 'ぶちょう に いそげ と いわれた。', e: 'My manager told me to hurry.' },
        { t: '友だちに早く来いと言われた。', r: 'ともだち に はやく こい と いわれた。', e: 'My friend told me to come quickly.' }
      ],
      mistakes: [
        { wrong: '父は早く帰れと言った。(he gently asked you to come home early)', right: '父は早く帰るように言った。', why: 'The imperative with と keeps the order sharp. For a mild request, ように言う is closer.' }
      ],
      patterns: ['ろと言', 'れと言', 'けと言', 'げと言', 'いと言']
    },
    {
      slug: 'to-iu-no-wa',
      title: '〜というのは',
      pattern: 'Word + というのは、…だ',
      category: 'expression',
      register: 'written',
      meaningShort: 'Picking up a word in order to define it.',
      explanation: `A friend from abroad asks what 駅弁 is. You can say that there is a lunch box called 駅弁, but you cannot yet answer "what is it?". To explain a word, you first have to hold it up.

You know という from N4. It names a thing: 「駅弁」という弁当を買った, "I bought a lunch box called ekiben". The word is the name of something you point at.

Add **の** and **は**, and the sentence turns round. 駅弁というのは picks up the word, and the part after says what it is: 駅弁というのは、駅で売っている弁当だ. "As for what is called ekiben, it is a lunch box sold at stations". は marks the topic, and の makes the name into a thing you can talk about.

This is the shape of every definition, in a book, a dictionary or an explanation. Speech has a shorter version, and the next lesson shows it.`,
      nuance: 'Definitions often end in のことだ: 駅弁というのは、駅で売っている弁当のことだ. With or without のこと, it is correct.',
      buildsOn: 'n4:to-iu',
      bridge: 'という names a thing. というのは picks the name up so you can define it.',
      before: { t: '「駅弁」という弁当を買った。', r: '「えきべん」 と いう べんとう お かった。', e: 'I bought a lunch box called "ekiben".' },
      after: { t: '駅弁というのは、駅で売っている弁当だ。', r: 'えきべん と いう の わ、 えき で うっている べんとう だ。', e: 'An ekiben is a lunch box sold at stations.' },
      formations: [
        { attachesTo: 'noun', rule: 'Word + というのは、definition + だ', example: '駅弁というのは、弁当だ' }
      ],
      examples: [
        { t: '「祭り」というのは、神社などで行う行事だ。', r: '「まつり」 と いう の わ、 じんじゃ など で おこなう ぎょうじ だ。', e: 'A matsuri is an event held at shrines and elsewhere.' },
        { t: '「方言」というのは、その土地で使われることばだ。', r: '「ほうげん」 と いう の わ、 その とち で つかわれる ことば だ。', e: 'A dialect is the language used in a particular place.' },
        { t: '「ふるさと」というのは、生まれた町だ。', r: '「ふるさと」 と いう の わ、 うまれた まち だ。', e: 'Furusato is the town where you were born.' },
        { t: '「出張」というのは、仕事でほかの町へ行くことだ。', r: '「しゅっちょう」 と いう の わ、 しごと で ほか の まち え いく こと だ。', e: 'A business trip means going to another town for work.' }
      ],
      mistakes: [
        { wrong: '駅弁という、駅で売っている弁当だ。(you want to define the word)', right: '駅弁というのは、駅で売っている弁当だ。', why: 'という alone names something and then needs a noun. To hold the word up and explain it, you need のは.' }
      ],
      patterns: ['というのは']
    },
    {
      slug: 'tte-topic',
      title: '〜って (topic)',
      pattern: 'Noun + って',
      category: 'particle',
      register: 'casual',
      meaningShort: 'Casual topic: holding a word up to ask or talk about it.',
      explanation: `You are chatting with Maria and she mentions 駅弁. You have never heard it. You want to ask about it, fast, without the long 駅弁というのは.

You have just seen というのは, which holds a word up so you can define it. 駅弁というのは、何ですか. It is correct, and heavy for a chat.

In speech the whole というのは shrinks to **って**. 駅弁って、何？ means "what is an ekiben?" The word you hold up comes first, and って works like は: it makes the word the topic. You can ask about words (「残業」って、どんな意味？), about people (アンナって、どんな人？) and about things.

It is also how you talk about something you already know: すずきさんって、よく旅行するよね. "Mr Suzuki, he travels a lot, doesn't he." って marks him as the subject of the remark.

Now you can ask what a word means or what someone is like in two words. Next, the same held-up word will set off a memory.`,
      nuance: 'This って is not the quotation って and not the hearsay って. After a noun and before a comma, it is a topic marker. Do not use it in essays, where というのは is correct.',
      buildsOn: 'to-iu-no-wa',
      bridge: 'In speech というのは also shrinks to って. Now it holds a word up to ask or talk about it.',
      before: { t: '駅弁というのは、何ですか。', r: 'えきべん と いう の わ、 なん です か。', e: 'What is an ekiben?' },
      after: { t: '駅弁って、何？', r: 'えきべん って、 なに？', e: 'What is an ekiben?' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + って、question or comment', example: '駅弁って、何？' },
        { attachesTo: 'noun', rule: 'Quoted word + って、question', example: '「残業」って、どんな意味？' }
      ],
      examples: [
        { t: '「残業」って、どんな意味？', r: '「ざんぎょう」 って、 どんな いみ？', e: 'What does "zangyou" mean?' },
        { t: 'アンナって、どんな人？', r: 'アンナ って、 どんな ひと？', e: 'What kind of person is Anna?' },
        { t: '「祭り」って、何？', r: '「まつり」 って、 なに？', e: 'What is a matsuri?' },
        { t: 'すずきさんって、よく旅行するよね。', r: 'すずき さん って、 よく りょこう する よね。', e: 'Mr Suzuki travels a lot, doesn\'t he.' }
      ],
      mistakes: [
        { wrong: '駅弁って、駅で売っている弁当だ。(you are writing a report)', right: '駅弁というのは、駅で売っている弁当だ。', why: 'って is speech. A written definition keeps というのは.' }
      ],
      patterns: ['って、']
    },
    {
      slug: 'to-ieba',
      title: '〜といえば / 〜というと',
      pattern: 'Noun + といえば',
      category: 'expression',
      register: 'casual',
      meaningShort: '"Speaking of...": what a word brings to mind.',
      explanation: `Anna says she is going to Kyoto. Your mind jumps to temples, and you want to say so. 京都って、どんな町？ would ask what Kyoto is, and that is not what you mean.

You have just met って as a topic. It holds a word up to ask or talk about it. 京都って、どんな町？ asks what Kyoto is like.

Take the word and add **といえば**, from the verb 言う (to say) in its ば form, which you know from N4. 京都といえば means "if one says Kyoto" and so "speaking of Kyoto". What comes after is the first thing that comes to mind: 京都といえば、お寺だ.

The variant **というと** is almost the same: 北海道というと、雪を思い出す. It can also change the subject: マリアといえば、この前の話はどうなった？ "Speaking of Maria, what came of that business the other day?"

Now you can link to what the other person said, and keep the talk moving.`,
      nuance: 'The answer is a first impression, not a fact. 京都といえば、お寺だ means "Kyoto makes me think of temples". It does not say that Kyoto is a temple.',
      buildsOn: 'tte-topic',
      bridge: 'って holds a word up to ask about it. といえば holds it up to say what it brings to mind.',
      before: { t: '京都って、どんな町？', r: 'きょうと って、 どんな まち？', e: 'What kind of town is Kyoto?' },
      after: { t: '京都といえば、お寺だ。', r: 'きょうと と いえば、 おてら だ。', e: 'Kyoto? Temples, of course.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + といえば', example: '京都といえば' },
        { attachesTo: 'noun', rule: 'Noun + というと', example: '北海道というと' }
      ],
      examples: [
        { t: '夏といえば、花火だね。', r: 'なつ と いえば、 はなび だ ね。', e: 'Summer? It has to be fireworks.' },
        { t: '日本の食べ物といえば、すしでしょう。', r: 'にほん の たべもの と いえば、 すし でしょう。', e: 'Japanese food? Sushi, surely.' },
        { t: '北海道というと、雪を思い出す。', r: 'ほっかいどう と いう と、 ゆき お おもいだす。', e: 'Hokkaido makes me think of snow.' },
        { t: 'マリアといえば、この前の話はどうなった？', r: 'マリア と いえば、 この まえ の はなし わ どう なった？', e: 'Speaking of Maria, what came of that business the other day?' }
      ],
      mistakes: [
        { wrong: '京都といえば、どんな町？(you want to ask what Kyoto is like)', right: '京都って、どんな町？', why: 'って asks about the word. といえば says what the word reminds you of, so it needs an answer, not a question.' }
      ],
      patterns: ['といえば', 'というと']
    },
    {
      slug: 'to-iu-koto',
      title: '〜ということ',
      pattern: 'Sentence + ということ',
      category: 'construction',
      register: 'written',
      meaningShort: '"The fact that...": a whole sentence made into a thing.',
      explanation: `You hear that Ms Yamada has married. You want to say you know it, and "know" needs something to hold. やまだという人を知っている works for a person. You cannot yet hold a whole event.

You know という from N4: it names a person, a shop or a thing. やまだという人を知っている means "I know a person called Yamada". And you know こと from N4: it turns an action into a thing, as in 日本語を話すことが好きだ.

Put the two together: put a whole sentence before **ということ**. やまださんが結婚したということ means "the fact that Ms Yamada has married". Now it is a noun, and it fits anywhere a noun does: やまださんが結婚したということを知っている. "I know that Ms Yamada has married." The sentence can be in plain form, with だ for a noun: 休みだということ.

You can now say you know, forget, hear or notice something that is not a thing but a fact.`,
      nuance: 'Often a plain こと does the same job: 結婚したことを知っている. ということ stresses the content, the fact as it was stated, and after a noun it is the natural choice: 休みだということ.',
      buildsOn: 'n4:to-iu',
      bridge: 'という can name a whole sentence too. Add こと and the sentence becomes a fact you can know, hear or forget.',
      before: { t: 'やまだという人を知っている。', r: 'やまだ と いう ひと お しっている。', e: 'I know a person called Yamada.' },
      after: { t: 'やまださんが結婚したということを知っている。', r: 'やまだ さん が けっこん した と いう こと お しっている。', e: 'I know that Ms Yamada has married.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain sentence + ということ', example: '結婚したということ' },
        { attachesTo: 'noun', rule: 'Noun + だということ', example: '休みだということ' }
      ],
      examples: [
        { t: '彼が来ないということを聞いた。', r: 'かれ が こない と いう こと お きいた。', e: 'I heard that he is not coming.' },
        { t: '試験が来週だということを忘れていた。', r: 'しけん が らいしゅう だ と いう こと お わすれていた。', e: 'I had forgotten that the exam is next week.' },
        { t: '日本語が難しいということは、よく分かっています。', r: 'にほんご が むずかしい と いう こと わ、 よく わかっています。', e: 'I understand well that Japanese is hard.' },
        { t: 'マリアが先に帰ったということに、だれも気がつかなかった。', r: 'マリア が さき に かえった と いう こと に、 だれ も き が つかなかった。', e: 'Nobody noticed that Maria had gone home first.' }
      ],
      mistakes: [
        { wrong: 'やまださんが結婚したという人を知っている。(you know the fact that he married)', right: 'やまださんが結婚したということを知っている。', why: 'という人 names a person. When the thing you know is a fact, you need ということ.' }
      ],
      patterns: ['ということ']
    },
    {
      slug: 'to-iu-koto-da',
      title: '〜ということだ / 〜とのことだ',
      pattern: 'Sentence + ということだ / とのことだ',
      category: 'auxiliary',
      register: 'written',
      meaningShort: 'Reported news in messages and reports.',
      explanation: `You are writing an email to a colleague. You want to pass on that the train will be late, and the casual 遅れるって would be too light for a message.

You know そうだ from N4, for hearsay: 電車は遅れるそうだ. It works in speech and in writing, but you have no second way to say it.

Now you have ということ from the last lesson, the sentence turned into a fact. Add だ, and the fact becomes the whole message, "the word is that...": 電車は遅れるということだ. It reports what you were told, in a steady, written tone. The polite form is ということです. A variant, **とのことだ**, does the same job and is a little more formal, often found in business: 工事は来月までかかるとのことです.

Use it in messages, reports and announcements. You can name the source with によると: 部長によると、社長は明日出張に行くということだ. The news is not yours. You are only carrying it.`,
      nuance: 'It passes on what someone said or wrote. It does not say you believe it. For common knowledge, the next lesson has a different form. After つまり, which comes much later, the same ending sums up: "that means...". Here it only passes news on.',
      buildsOn: 'n4:sou-hearsay',
      bridge: 'そうだ passes on news in conversation. ということだ does the same job in messages and reports.',
      before: { t: '電車は遅れるそうだ。', r: 'でんしゃ わ おくれる そう だ。', e: 'I hear the train will be late.' },
      after: { t: '電車は遅れるということだ。', r: 'でんしゃ わ おくれる と いう こと だ。', e: 'I am told the train will be late.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + ということだ / とのことだ', example: '遅れるということだ' },
        { attachesTo: 'noun', rule: 'Noun + だということだ / とのことだ', example: '休みだということだ' }
      ],
      examples: [
        { t: '社長は明日出張に行くということだ。', r: 'しゃちょう わ あした しゅっちょう に いく と いう こと だ。', e: 'I am told the president is going on a business trip tomorrow.' },
        { t: '工事は来月までかかるとのことだ。', r: 'こうじ わ らいげつ まで かかる と の こと だ。', e: 'I am told the work will take until next month.' },
        { t: 'きむらさんは今日は休むということです。', r: 'きむら さん わ きょう わ やすむ と いう こと です。', e: 'I am told Ms Kimura is taking today off.' },
        { t: '先生は会議で遅れるとのことです。', r: 'せんせい わ かいぎ で おくれる と の こと です。', e: 'I am told the teacher will be late because of a meeting.' }
      ],
      mistakes: [
        { wrong: 'ケン、来ないということだよ。(you are chatting about a rumour with a friend)', right: 'ケン、来ないって。', why: 'ということだ is the written way to pass on news. Between friends, って is natural.' },
        { wrong: 'この試験は難しいということだ。(it is your own opinion)', right: 'この試験は難しいと思う。', why: 'ということだ only reports what someone else told you.' }
      ],
      patterns: ['ということだ', 'とのことだ', 'ということです', 'とのことです']
    },
    {
      slug: 'to-iwarete-iru',
      title: '〜と言われている',
      pattern: 'Sentence + と言われている',
      category: 'construction',
      register: 'written',
      meaningShort: '"It is said that...": what people in general say.',
      explanation: `A guidebook describes an old temple. It does not say who told it this. Everyone says it is the oldest in Japan. You want that "people say" voice, and ということだ points to a particular person who told you.

You know ということだ from the last lesson. この寺は古いということだ means "I was told this temple is old": someone told me.

For "everybody says so", use the passive you know from N4. 言う becomes 言われる, "to be said", and the ている form says it stays said: この寺は日本で一番古いと言われている. "This temple is said to be the oldest in Japan". Nobody in particular is speaking.

It is typical of writing: guidebooks, essays and news. You can use it for beliefs, customs and general facts: 日本は地震が多いと言われている. With it, you can state something widely held without having to prove it.`,
      nuance: 'It does not say who. For one named source, use 先生は〜と言っている.',
      buildsOn: 'to-iu-koto-da',
      bridge: 'ということだ: someone told me. と言われている: everybody says so.',
      before: { t: 'この寺は古いということだ。', r: 'この てら わ ふるい と いう こと だ。', e: 'I am told this temple is old.' },
      after: { t: 'この寺は古いと言われている。', r: 'この てら わ ふるい と いわれている。', e: 'This temple is said to be old.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + と言われている', example: '古いと言われている' },
        { attachesTo: 'noun', rule: 'Noun + だと言われている', example: '日本一の寺だと言われている' }
      ],
      examples: [
        { t: 'この寺は日本で一番古いと言われている。', r: 'この てら わ にほん で いちばん ふるい と いわれている。', e: 'This temple is said to be the oldest in Japan.' },
        { t: '日本は地震が多いと言われている。', r: 'にほん わ じしん が おおい と いわれている。', e: 'Japan is said to have many earthquakes.' },
        { t: '運動は体にいいと言われている。', r: 'うんどう わ からだ に いい と いわれている。', e: 'Exercise is said to be good for the body.' },
        { t: '京都は秋が美しいと言われている。', r: 'きょうと わ あき が うつくしい と いわれている。', e: 'Kyoto is said to be beautiful in autumn.' },
        { t: '朝ご飯を食べない人は太りやすいと言われている。', r: 'あさごはん お たべない ひと わ ふとりやすい と いわれている。', e: 'People who skip breakfast are said to put on weight easily.' }
      ],
      mistakes: [
        { wrong: 'この寺は日本で一番古いということだ。(it is well known, written in a guidebook)', right: 'この寺は日本で一番古いと言われている。', why: 'ということだ points to someone who told you. For what people in general say, use と言われている.' },
        { wrong: '日本は地震が多いと言っている。(what people say)', right: '日本は地震が多いと言われている。', why: '言っている needs a speaker. To say "it is said", you need the passive.' }
      ],
      patterns: ['と言われている']
    },
    {
      slug: 'to-iu-yori',
      title: '〜というより',
      pattern: 'A というより B',
      category: 'expression',
      meaningShort: '"Rather than A, B": picking a better word.',
      explanation: `It is a cold morning and you say 涼しい. Then you realise it is colder than that. You want to take the word back and put a better one in its place, in one sentence.

You know より from N5. It compares two things: 今日は昨日より寒い, "today is colder than yesterday". The thing before より is what you measure against.

With **というより** you do the same with two ways of saying it. 今日は涼しいというより寒い. "Rather than cool, it is cold." The first word is the weaker choice, and the one after is the choice you really mean.

A word, an adjective or a short sentence can come before というより. マリアは日本語が上手というより、日本人みたいだ means "Maria is not only good at Japanese, she sounds Japanese". The effect is a slight correction and it feels thoughtful.

Now you can fix your word as you speak, and add a little colour.`,
      nuance: 'Both words fit, and the second fits better. In speech it can open a correction on its own: というより、寒いね.',
      buildsOn: 'n5:yori',
      bridge: 'より compares two things. というより compares two ways of putting it, and picks the second.',
      before: { t: '今日は昨日より寒い。', r: 'きょう わ きのう より さむい。', e: 'Today is colder than yesterday.' },
      after: { t: '今日は涼しいというより寒い。', r: 'きょう わ すずしい と いう より さむい。', e: 'Today is not so much cool as cold.' },
      formations: [
        { attachesTo: 'adjective', rule: 'Adjective A + というより + adjective B', example: '涼しいというより寒い' },
        { attachesTo: 'noun', rule: 'Noun / na-adjective + というより', example: '上手というより' }
      ],
      examples: [
        { t: 'この部屋は静かというより、さびしい。', r: 'この へや わ しずか と いう より、 さびしい。', e: 'This room is not so much quiet as lonely.' },
        { t: 'マリアは日本語が上手というより、日本人みたいだ。', r: 'マリア わ にほんご が じょうず と いう より、 にほんじん みたい だ。', e: 'Maria is not so much good at Japanese as like a Japanese person.' },
        { t: 'ケンは泳ぐのが好きというより、水の中にいるのが好きだ。', r: 'ケン わ およぐ の が すき と いう より、 みず の なか に いる の が すき だ。', e: 'Ken does not so much like swimming as like being in the water.' },
        { t: 'このスープは、おいしいというより、やさしい味だ。', r: 'この スープ わ、 おいしい と いう より、 やさしい あじ だ。', e: 'This soup is not so much tasty as gentle.' }
      ],
      mistakes: [
        { wrong: '今日は昨日というより寒い。(you compare two days)', right: '今日は昨日より寒い。', why: 'より compares two things. というより weighs two ways of saying one thing.' },
        { wrong: '今日は涼しいより寒い。(you mean "rather cold than cool")', right: '今日は涼しいというより寒い。', why: 'Without という, より compares and does not correct the word.' }
      ],
      patterns: ['というより']
    }
  ]
}

export default chapter
