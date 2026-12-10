import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 9,
  title: 'Doing things',
  arc: 'Everything so far has been "is". You can\'t yet say that anyone does anything.',
  lessons: [
    {
      slug: 'masu',
      title: '〜ます',
      pattern: 'Verb stem + ます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite ending of a verb: "do", "will do".',
      explanation: `Everything you have said so far is a sentence about what something is. Now you want to say what someone does: that you eat, drink, read, watch. です cannot help, because nothing here is a noun.

You have been saying this ending since the first chapter. いただきます before a meal, お願いします when you order. Both end in **ます**. That is the polite ending of every verb, and it does the job です did for nouns: it finishes the sentence and keeps it polite.

The part before ます is the verb itself. 食べ is "eat", and 食べます is "(I) eat". 飲みます is "(I) drink". 見ます is "(I) watch". You do not add です after it. The verb carries its own politeness.

One form covers two times. 食べます means you eat regularly and also that you will eat. English splits those apart, but Japanese does not. You can now say what you do, and the next lessons add the thing you do it to.`,
      nuance: 'ます says nothing about who does the action. 食べます can be "I eat", "you eat" or "she eats", whichever the situation supplies, and the subject is usually left out, as you saw in chapter 2.',
      buildsOn: 'itadakimasu',
      bridge: 'You have said いただきます and お願いします since chapter 1. That ます is the polite ending of every verb. It covers what you do regularly and what you will do.',
      before: { t: 'いただきます。', r: 'いただきます。', e: 'Thank you for the food.' },
      after: { t: '食べます。', r: 'たべます。', e: 'I eat.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ます', example: '食べます。' }
      ],
      examples: [
        { t: '食べます。', r: 'たべます。', e: 'I eat.' },
        { t: '飲みます。', r: 'のみます。', e: 'I drink.' },
        { t: '見ます。', r: 'みます。', e: 'I watch.' },
        { t: 'ケンさんは読みます。', r: 'けん さん わ よみます。', e: 'Ken reads.' }
      ],
      mistakes: [
        { wrong: 'いただきます。(meaning "I eat bread every day")', right: '食べます。', why: 'いただきます is the set phrase for the start of a meal. To say that you eat, use 食べます.' },
        { wrong: '食べです。', right: '食べます。', why: 'です follows nouns. A verb finishes itself with ます.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-object',
      title: 'を (object)',
      pattern: 'Noun + を + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the thing the action lands on.',
      explanation: `You can say 食べます, but nobody knows what you eat. Bread? Rice? A sentence that is only a verb leaves the listener waiting.

You already know 食べます. The thing eaten goes in front of it, and **を** goes straight after that thing: パンを食べます. "(I) eat bread." を marks what the action lands on, the thing that is eaten, drunk, watched or read.

Think of は and を as small labels. は labelled the topic, the thing you talk about. を labels the object, the thing the verb works on. The word order stays steady: the thing, then を, then the verb last.

You can now say what you eat and drink, watch and read: お茶を飲みます, 本を読みます. Most of the verbs you will meet take を in exactly this way.`,
      nuance: 'を is written を and said "o", the same sound as お. It is used only as a particle, so you will not see it in an ordinary word. In the readings here it appears as お.',
      buildsOn: 'masu',
      bridge: '食べます says that eating happens. を marks the thing the action lands on. It is written を and said "o".',
      before: { t: '食べます。', r: 'たべます。', e: 'I eat.' },
      after: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を + Verb', example: 'パンを食べます。' }
      ],
      examples: [
        { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
        { t: 'お茶を飲みます。', r: 'おちゃ お のみます。', e: 'I drink tea.' },
        { t: '本を読みます。', r: 'ほん お よみます。', e: 'I read a book.' },
        { t: 'テレビを見ます。', r: 'てれび お みます。', e: 'I watch television.' }
      ],
      mistakes: [
        { wrong: 'パンが食べます。', right: 'パンを食べます。', why: 'が marks what is picked out or described. The thing the action lands on takes を.' },
        { wrong: 'パンお食べます。', right: 'パンを食べます。', why: 'The particle is written を even though you say "o".' }
      ],
      patterns: ['を']
    },
    {
      slug: 'wo-kudasai',
      title: '〜をください',
      pattern: 'Noun + をください',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Please give me": asks for a thing.',
      explanation: `You are at a counter, and the cup you want is behind the glass. In chapter 1 you learned to say コーヒー、お願いします. It works, but it is a set phrase, and you cannot take it apart.

Here is the same request with real grammar. **ください** means "please give me". The thing you want goes in front of it, with を: コーヒーをください. "Coffee, please." This is the を you learned a moment ago, marking what the action lands on. Here the action is giving, and the thing given is the coffee.

You can point at anything and ask for it. これをください. "This one, please." Say the name, add を, and finish with ください.

Now you can ask for anything that is in sight. お願いします still works, and in a shop you will hear both.`,
      nuance: 'ください asks for a thing here. It is polite enough for shops, restaurants and friends. Later you will find that the same word can ask for an action too, but that is a different lesson.',
      buildsOn: 'onegaishimasu',
      bridge: 'お願いします after a noun got you served. ください does the same job with real grammar: the thing you want takes を.',
      before: { t: 'コーヒー、お願いします。', r: 'こーひー、 おねがいします。', e: 'Coffee, please.' },
      after: { t: 'コーヒーをください。', r: 'こーひー お ください。', e: 'Coffee, please.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を + ください', example: 'コーヒーをください。' }
      ],
      examples: [
        { t: 'コーヒーをください。', r: 'こーひー お ください。', e: 'Coffee, please.' },
        { t: 'お茶をください。', r: 'おちゃ お ください。', e: 'Tea, please.' },
        { t: '水をください。', r: 'みず お ください。', e: 'Water, please.' },
        { t: 'これをください。', r: 'これ お ください。', e: 'This one, please.' }
      ],
      mistakes: [
        { wrong: 'コーヒーがください。', right: 'コーヒーをください。', why: 'The thing you ask for is what the giving lands on, so it takes を.' }
      ],
      patterns: ['ください']
    },
    {
      slug: 'suru-verbs',
      title: '〜します',
      pattern: 'Noun + をします',
      category: 'construction',
      register: 'polite',
      meaningShort: 'します is "do": turns an activity noun into a verb.',
      explanation: `You want to say that you play tennis, or that you study. There is a noun for the activity, テニス, but there is no verb like 食べます to go with it.

Japanese borrows one all-purpose verb. **します** means "do". Put the activity in front, with を, as you did for bread: テニスをします. "(I) play tennis." Literally it is "do tennis". Many activities work this way, including ゲームをします and ダンスをします.

With some of these nouns the を may drop, and the noun and します sit together as one verb: 勉強します, "(I) study". When 勉強 has an object of its own, the object takes を and 勉強 loses its: 日本語を勉強します. "(I) study Japanese." Never two を in one sentence for the one verb.

With します you can turn any activity noun into something you do.`,
      nuance: 'します is the polite form of the verb する, "do". お願いします ends in this same します: お願い is "a request", so the phrase is "I make a request". Later chapters pick the verb apart. For now, treat 〜します as a chunk that follows an activity noun.',
      buildsOn: 'wo-object',
      bridge: 'します means "do". Activity nouns become verbs with it. The を between them can drop, and it must drop when the verb has an object of its own.',
      before: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      after: { t: 'テニスをします。', r: 'てにす お します。', e: 'I play tennis.' },
      formations: [
        { attachesTo: 'noun', rule: 'Activity noun + をします', example: 'テニスをします。' },
        { attachesTo: 'noun', rule: 'Activity noun + します (を dropped)', example: '勉強します。' },
        { attachesTo: 'noun', rule: 'Object + を + Activity noun + します', example: '日本語を勉強します。' }
      ],
      examples: [
        { t: 'テニスをします。', r: 'てにす お します。', e: 'I play tennis.' },
        { t: 'ゲームをします。', r: 'げーむ お します。', e: 'I play games.' },
        { t: '勉強します。', r: 'べんきょう します。', e: 'I study.' },
        { t: '日本語を勉強します。', r: 'にほんご お べんきょう します。', e: 'I study Japanese.' }
      ],
      mistakes: [
        { wrong: '日本語を勉強をします。', right: '日本語を勉強します。', why: 'Once 日本語 has the を, the activity noun drops its own and sits straight against します.' }
      ],
      patterns: ['します']
    },
    {
      slug: 'masen',
      title: '〜ません',
      pattern: 'Verb stem + ません',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite "do not".',
      explanation: `A new friend asks about your habits, and there is something you never do. You know パンを食べます, which says you eat bread. You need the opposite.

Where ます says you do, **ません** says you do not. Swap one ending for the other and leave everything else where it was: パンを食べません. "(I) do not eat bread." The thing, を, and the verb are all still in place. Only the tail changes.

You have heard this ending already. すみません ends in it, and so does じゃありません, which you met in chapter 2. For nouns, "not" meant changing です. For verbs, it means changing ます. The sound is the same one that you have been hearing since the first week.

Now you can say what you do and what you never do: お茶を飲みません, "I do not drink tea."`,
      nuance: 'ません covers habits and the future, as ます did. 食べません can mean "I do not eat" or "I will not eat". Context decides.',
      buildsOn: 'masu',
      bridge: 'ます says you do. Swap it for ません and you don\'t. You have heard this ending already in すみません and じゃありません.',
      before: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      after: { t: 'パンを食べません。', r: 'ぱん お たべません。', e: 'I do not eat bread.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ません', example: '食べません。' }
      ],
      examples: [
        { t: 'パンを食べません。', r: 'ぱん お たべません。', e: 'I do not eat bread.' },
        { t: 'お茶を飲みません。', r: 'おちゃ お のみません。', e: 'I do not drink tea.' },
        { t: 'テレビを見ません。', r: 'てれび お みません。', e: 'I do not watch television.' },
        { t: '本を読みません。', r: 'ほん お よみません。', e: 'I do not read books.' }
      ],
      mistakes: [
        { wrong: 'パンを食べますじゃありません。', right: 'パンを食べません。', why: 'じゃありません belongs to nouns and です. A verb says "not" by changing its own ます to ません.' }
      ],
      patterns: ['食べません']
    },
    {
      slug: 'mashita',
      title: '〜ました',
      pattern: 'Verb stem + ました',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite past: "did".',
      explanation: `You are asked what you did today. 食べます does not fit, because it describes what you do or will do. You need a past.

You know how the past worked for nouns. です became でした, and nothing else in the sentence moved. Verbs work in the same way. ます becomes **ました**, and the rest of the sentence stays: パンを食べました. "(I) ate bread."

You can now talk about what already happened. 今日、本を読みました. "Today I read a book." Together with the others, you can say what you do, what you will do and what you did.`,
      nuance: 'ました covers both "I ate" and "I have eaten". Japanese has no separate perfect, which is why the next lesson can add もう without touching the verb.',
      buildsOn: 'masu',
      bridge: 'です became でした. In the same way ます becomes ました.',
      before: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      after: { t: 'パンを食べました。', r: 'ぱん お たべました。', e: 'I ate bread.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ました', example: '食べました。' }
      ],
      examples: [
        { t: 'パンを食べました。', r: 'ぱん お たべました。', e: 'I ate bread.' },
        { t: '今日、本を読みました。', r: 'きょう、 ほん お よみました。', e: 'Today I read a book.' },
        { t: 'テレビを見ました。', r: 'てれび お みました。', e: 'I watched television.' },
        { t: 'お茶を飲みました。', r: 'おちゃ お のみました。', e: 'I drank tea.' }
      ],
      mistakes: [
        { wrong: 'パンを食べでした。', right: 'パンを食べました。', why: 'でした is the past of です and follows nouns. A verb makes its own past by changing ます to ました.' }
      ],
      patterns: ['ました']
    },
    {
      slug: 'masen-deshita',
      title: '〜ませんでした',
      pattern: 'Verb stem + ませんでした',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite past negative: "did not".',
      explanation: `Someone asks whether you watched the match. You did not, and you want to say so.

You have ません for "do not" and ました for "did". You need both at once: "did not". When you needed the same for nouns, you stacked the two changes: じゃありません plus でした gave じゃありませんでした. Verbs do the same. Keep ません and add **でした** after it: パンを食べませんでした. "(I) did not eat bread."

That でした is the one you already know from nouns. It is not ました again. ません takes the negative and でした takes the past, so each ending does only one job.

With this, the polite verb has four shapes: ます, ません, ました, ませんでした. You can say what you do, do not do, did, and did not do.`,
      nuance: 'There is no shorter way to say this in polite speech. The ending is long, but it is made of two pieces you already own.',
      buildsOn: 'masen',
      bridge: 'The negative and the past stack, as じゃありません and でした did.',
      before: { t: 'パンを食べません。', r: 'ぱん お たべません。', e: 'I do not eat bread.' },
      after: { t: 'パンを食べませんでした。', r: 'ぱん お たべませんでした。', e: 'I did not eat bread.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ませんでした', example: '食べませんでした。' }
      ],
      examples: [
        { t: 'パンを食べませんでした。', r: 'ぱん お たべませんでした。', e: 'I did not eat bread.' },
        { t: 'テレビを見ませんでした。', r: 'てれび お みませんでした。', e: 'I did not watch television.' },
        { t: '今日、本を読みませんでした。', r: 'きょう、 ほん お よみませんでした。', e: 'Today I did not read a book.' },
        { t: 'お茶を飲みませんでした。', r: 'おちゃ お のみませんでした。', e: 'I did not drink tea.' }
      ],
      mistakes: [
        { wrong: 'パンを食べましたじゃありません。', right: 'パンを食べませんでした。', why: 'The negative past of a verb is ませんでした. じゃありません is for nouns.' },
        { wrong: 'パンを食べませんました。', right: 'パンを食べませんでした。', why: 'After ません the past is でした, not ました.' }
      ],
      patterns: ['食べませんでした']
    },
    {
      slug: 'mou',
      title: 'もう (already)',
      pattern: 'もう + Verb past',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"Already": it has happened by now.',
      explanation: `It is two in the afternoon, and your friend is worried that you are hungry. You ate a while ago, and you want to say so: not only that you ate, but that it is done.

You know 昼ごはんを食べました. ました says that it happened. **もう** goes in front and adds "by now": もう昼ごはんを食べました. "(I) have already eaten lunch." Nothing else changes, because もう is one small word set in front of the verb.

It works in a question too. もう食べましたか. "Have you eaten yet?" The word order is the same, with か at the end as always.

Now you can talk about what is already finished. Saying that it is not finished yet is a different word, and it comes later.`,
      nuance: 'もう has other jobs with other tenses. For now, keep it with ました, where it means "already" and, in a question, "yet". To a もう question, いいえ、食べませんでした sounds as if the meal is over and you missed it. The "not yet" answer comes with まだ in chapter 16.',
      buildsOn: 'mashita',
      bridge: 'ました says it happened. もう in front says it has happened by now: already.',
      before: { t: '昼ごはんを食べました。', r: 'ひるごはん お たべました。', e: 'I ate lunch.' },
      after: { t: 'もう昼ごはんを食べました。', r: 'もう ひるごはん お たべました。', e: 'I have already eaten lunch.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'もう + Verb stem + ました', example: 'もう食べました。' }
      ],
      examples: [
        { t: 'もう昼ごはんを食べました。', r: 'もう ひるごはん お たべました。', e: 'I have already eaten lunch.' },
        { t: 'もう本を読みました。', r: 'もう ほん お よみました。', e: 'I have already read the book.' },
        { t: 'もう新聞を読みました。', r: 'もう しんぶん お よみました。', e: 'I have already read the newspaper.' },
        { t: 'もうお茶を飲みましたか。', r: 'もう おちゃ お のみました か。', e: 'Have you drunk your tea yet?' }
      ],
      mistakes: [
        { wrong: 'もう昼ごはんを食べます。(meaning "I have already eaten lunch")', right: 'もう昼ごはんを食べました。', why: 'To say that it has already happened, the verb needs ました.' }
      ],
      patterns: ['もう']
    },
    {
      slug: 'frequency-adverbs',
      title: 'いつも / よく / ときどき / たまに',
      pattern: 'Adverb + Verb',
      category: 'adverb',
      register: 'polite',
      meaningShort: 'How often: always, often, sometimes, occasionally.',
      explanation: `Your new friend asks about your week. 本を読みます is true, but it does not tell her how often. Every day? Once a year?

You already have two words on the weak end of the scale. In chapter 5 あまり and ぜんぜん went in front of an adjective, and both asked for a negative. They come back, now in front of a verb, and they still ask for the negative: テレビをあまり見ません. "I do not watch television much." テレビをぜんぜん見ません. "I never watch television."

The strong end is new. **いつも** is "always", **よく** is "often", **ときどき** is "sometimes", and **たまに** is "occasionally". They go in front of the verb and take the ordinary ます: テレビをよく見ます. "I often watch television."

Together they make a scale: いつも, よく, ときどき, たまに, あまり〜ない, ぜんぜん〜ない. With it you can say how much of your life each thing takes.`,
      nuance: 'ときどき and たまに are close, and たまに is the rarer. All four can move to the front of the sentence. よく is the adverb of いい, the よ of よくない: "well". From "well" it came to mean "often".',
      buildsOn: 'amari',
      bridge: 'あまり and ぜんぜん come back, now with verbs, and they still demand a negative. The positive end of the scale is new: いつも, よく, ときどき, たまに.',
      before: { t: 'この本はあまり高くないです。', r: 'この ほん わ あまり たかくない です。', e: 'This book is not very expensive.' },
      after: { t: 'テレビをあまり見ません。', r: 'てれび お あまり みません。', e: 'I do not watch television much.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'いつも / よく / ときどき / たまに + Verb + ます', example: 'テレビをよく見ます。' },
        { attachesTo: 'verb-masu-stem', rule: 'あまり / ぜんぜん + Verb + ません', example: 'テレビをあまり見ません。' }
      ],
      examples: [
        { t: 'テレビをぜんぜん見ません。', r: 'てれび お ぜんぜん みません。', e: 'I never watch television.' },
        { t: 'いつもお茶を飲みます。', r: 'いつも おちゃ お のみます。', e: 'I always drink tea.' },
        { t: 'テレビをよく見ます。', r: 'てれび お よく みます。', e: 'I often watch television.' },
        { t: 'ときどき本を読みます。', r: 'ときどき ほん お よみます。', e: 'I sometimes read books.' },
        { t: 'たまにパンを食べます。', r: 'たまに ぱん お たべます。', e: 'I occasionally eat bread.' }
      ],
      mistakes: [
        { wrong: 'テレビをあまり見ます。', right: 'テレビをあまり見ません。', why: 'あまり still needs a negative, as it did with adjectives. For the positive, use よく.' }
      ],
      patterns: ['いつも', 'ときどき', 'たまに']
    },
    {
      slug: 'sorekara',
      title: 'それから',
      pattern: 'Sentence。それから、Sentence',
      category: 'conjunction',
      register: 'polite',
      meaningShort: '"After that": the next thing, in time order.',
      explanation: `You are telling a friend about your morning. You ate, and then you drank something, and then you read. Each sentence is correct, but they do not seem to follow one another.

You know そして, which adds one sentence to another. It says "and", and the second sentence can be anything that goes with the first. **それから** is stricter. It adds the next thing in time order: "after that".

Finish the first sentence and start the next with それから: パンを食べました。それから、コーヒーを飲みました。 "I ate bread. After that, I drank coffee." The order of the sentences is the order of events.

Now you can tell a day in sequence, one event after another. Each sentence stays whole, and それから links them like beads on a string.`,
      nuance: 'それから is built from それ, "that", and から, the same から that marked where a time starts. Its meaning is much the same: from that point on. In an order it also adds the next item: コーヒーをください。それから、パンをください。 A comma after it is usual in writing.',
      buildsOn: 'soshite',
      bridge: 'そして adds a sentence. それから adds one in time order: "after that".',
      before: { t: 'パンを食べました。そして、コーヒーを飲みました。', r: 'ぱん お たべました。 そして、 こーひー お のみました。', e: 'I ate bread. And I drank coffee.' },
      after: { t: 'パンを食べました。それから、コーヒーを飲みました。', r: 'ぱん お たべました。 それから、 こーひー お のみました。', e: 'I ate bread. After that, I drank coffee.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。それから、Sentence', example: 'パンを食べました。それから、コーヒーを飲みました。' }
      ],
      examples: [
        { t: 'パンを食べました。それから、コーヒーを飲みました。', r: 'ぱん お たべました。 それから、 こーひー お のみました。', e: 'I ate bread. After that, I drank coffee.' },
        { t: 'テレビを見ました。それから、本を読みました。', r: 'てれび お みました。 それから、 ほん お よみました。', e: 'I watched television. After that, I read a book.' },
        { t: '勉強します。それから、テレビを見ます。', r: 'べんきょう します。 それから、 てれび お みます。', e: 'I study. After that, I watch television.' }
      ],
      mistakes: [
        { wrong: 'この店は安いです。それから、おいしいです。', right: 'この店は安いです。そして、おいしいです。', why: 'Two descriptions of the shop are not steps one after another. そして sets them side by side.' }
      ],
      patterns: ['それから']
    }
  ]
}

export default chapter
