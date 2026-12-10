import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 7,
  title: 'は and が',
  arc: 'は sets a topic, but you can\'t yet pick one thing out, or say what you like, are good at, or want.',
  lessons: [
    {
      slug: 'ga-particle',
      title: 'が (picking out)',
      pattern: 'Noun + が',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Points at one thing as the answer: "it is X".',
      explanation: `Someone asks you, だれが先生ですか。 "Who is the teacher?" You know the answer, and you want to point at him. すずきさんは先生です is correct, but it sounds as if you were already talking about Mr Suzuki.

You know は. It sets a topic and then says something about it: すずきさんは先生です, "speaking of Mr Suzuki, he is a teacher". The news comes after は. **が** works the other way round. It points at the noun itself as the news: すずきさんが先生です。 "Mr Suzuki is the one who is the teacher." The question was "who", and the answer lands on が.

That also tells you what a question word does when it comes first, as the one that is or does something. It is what the speaker does not know, so it is news, never a topic. It takes が, never は: だれが先生ですか。 どれがおいしいですか。 After は, as in これは何ですか, it stays where it was.

Now you can answer "who" and "which one" with a pointing finger. は for the frame everyone knows, が for the one thing that matters.`,
      nuance: 'The difference is felt, not translated. すずきさんは先生です is a fact about him. すずきさんが先生です is an answer, and it stresses him. When the new word is the answer to a question, it takes が.',
      buildsOn: 'wa-particle',
      bridge: 'は says "speaking of X" and the news comes after it. が points at X itself as the news: X is the one. When a question word comes first, as the one that is or does something, it takes が, never は: だれが先生ですか。 After は, as in これは何ですか, it stays where it was.',
      before: { t: 'すずきさんは先生です。', r: 'すずき さん わ せんせい です。', e: 'Mr Suzuki is a teacher.' },
      after: { t: 'すずきさんが先生です。', r: 'すずき さん が せんせい です。', e: 'Mr Suzuki is the teacher.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + Noun + です', example: 'すずきさんが先生です。' },
        { attachesTo: 'question-word', rule: 'だれ / どれ / 何 + が', example: 'だれが先生ですか。' }
      ],
      examples: [
        { t: 'だれが先生ですか。', r: 'だれ が せんせい です か。', e: 'Who is the teacher?' },
        { t: 'すずきさんが先生です。', r: 'すずき さん が せんせい です。', e: 'Mr Suzuki is the teacher.' },
        { t: 'どれがおいしいですか。', r: 'どれ が おいしい です か。', e: 'Which one is tasty?' },
        { t: 'これがおいしいです。', r: 'これ が おいしい です。', e: 'This one is tasty.' }
      ],
      mistakes: [
        { wrong: 'だれは先生ですか。', right: 'だれが先生ですか。', why: 'は sets a known topic. A question word is the thing you do not know, so it takes が.' }
      ],
      patterns: []
    },
    {
      slug: 'wa-ga',
      title: '〜は〜が',
      pattern: 'Topic は + Noun が + Adjective',
      category: 'construction',
      register: 'polite',
      meaningShort: 'A topic first, then the part of it that the adjective is about.',
      explanation: `You want to say something about a town. Not that it is big, but that it has a lot of parks. The adjective is not about the town as a whole. It is about one part of it.

You know この町は大きいです。 The topic is the town, and 大きい describes the town. Now put a second noun inside the sentence: この町は公園が多いです。 "As for this town, parks are many." は still sets the frame. **が** picks out the part of that frame which 多い is about.

So one sentence now holds two jobs. は says what we are talking about, and が says which part of it carries the adjective. Neither takes the place of the other. Inside the frame, が loses the stress it had in the last lesson. It marks what the adjective describes, and nothing more. The order is always the same: topic first, then the picked-out part, then the adjective.

Now you can describe a person or place by one of its features. "This school has kind teachers" and "Ken has big eyes" both fit this frame.`,
      nuance: 'English tends to say "this town has many parks", with "has" doing the work. Japanese has no "has" here. The town is the frame, the parks are the news, and the adjective ties them together.',
      buildsOn: 'ga-particle',
      bridge: 'A sentence can hold both. は sets the wide frame, and が picks out the part of it that the adjective is about.',
      before: { t: 'この町は大きいです。', r: 'この まち わ おおきい です。', e: 'This town is big.' },
      after: { t: 'この町は公園が大きいです。', r: 'この まち わ こうえん が おおきい です。', e: 'This town\'s parks are big.' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic は + Noun が + い-adjective + です', example: 'この町は公園が多いです。' },
        { attachesTo: 'noun', rule: 'Topic は + Noun が + な-adjective + です', example: 'この町は公園がきれいです。' }
      ],
      examples: [
        { t: 'この町は公園が多いです。', r: 'この まち わ こうえん が おおい です。', e: 'This town has many parks.' },
        { t: 'この店は料理がおいしいです。', r: 'この みせ わ りょうり が おいしい です。', e: 'This shop has tasty food.' },
        { t: 'この学校は先生がやさしいです。', r: 'この がっこう わ せんせい が やさしい です。', e: 'This school has kind teachers.' },
        { t: 'ケンさんは目が大きいです。', r: 'けん さん わ め が おおきい です。', e: 'Ken has big eyes.' }
      ],
      mistakes: [
        { wrong: 'この町が公園が多いです。', right: 'この町は公園が多いです。', why: 'The frame is a topic everyone knows, so it takes は. が belongs on the part the adjective describes.' }
      ],
      patterns: []
    },
    {
      slug: 'suki',
      title: '〜が好き / きらい',
      pattern: 'Topic は + Noun が + 好き',
      category: 'construction',
      register: 'polite',
      meaningShort: '"Like" in the は〜が frame: the thing liked takes が.',
      explanation: `You are being asked about yourself. 犬が好きですか。 "Do you like dogs?" You want to say you do. In English "like" is a verb with an object. You have no verbs yet, and you do not need one.

You know the frame from the last lesson: この町は公園が多いです。 It has a topic, a picked-out part, and an adjective. **好き** is an adjective. It is a な-adjective, so it leans on です as きれい does. Liking uses the same frame: わたしは犬が好きです。 The person is the topic, and the thing liked takes が. Word for word it is "as for me, dogs are likeable".

きらい is the opposite, and it is a な-adjective as well. わたしはさかながきらいです。 And the negative is the one you already have: 好きじゃありません。

Now you can say what you like and what you do not. And the same frame is going to carry more than liking.`,
      nuance: 'The thing liked takes が, as 公園が did with 多い. 好き is an adjective, and what it describes is the thing you like, so the frame fits naturally. With とても in front, 好き becomes "like a lot".',
      buildsOn: 'wa-ga',
      bridge: 'Liking uses the は〜が frame. 好き is a な-adjective, not a verb: the person is the frame, and the thing liked takes が.',
      before: { t: 'この町は公園が多いです。', r: 'この まち わ こうえん が おおい です。', e: 'This town has many parks.' },
      after: { t: 'わたしは犬が好きです。', r: 'わたし わ いぬ が すき です。', e: 'I like dogs.' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic は + Noun が + 好き + です', example: 'わたしは犬が好きです。' },
        { attachesTo: 'noun', rule: 'Topic は + Noun が + きらい + です', example: 'わたしはさかながきらいです。' }
      ],
      examples: [
        { t: 'わたしは犬が好きです。', r: 'わたし わ いぬ が すき です。', e: 'I like dogs.' },
        { t: 'マリアさんは料理が好きです。', r: 'まりあ さん わ りょうり が すき です。', e: 'Maria likes cooking.' },
        { t: 'あなたは音楽が好きですか。', r: 'あなた わ おんがく が すき です か。', e: 'Do you like music?' },
        { t: 'わたしはさかながきらいです。', r: 'わたし わ さかな が きらい です。', e: 'I dislike fish.' }
      ],
      mistakes: [
        { wrong: 'わたしが犬が好きです。', right: 'わたしは犬が好きです。', why: 'The person is the frame, so it takes は. が goes on the thing liked.' }
      ],
      patterns: ['好き']
    },
    {
      slug: 'jouzu-heta',
      title: '〜が上手 / 下手',
      pattern: 'Topic は + Noun が + 上手 / 下手',
      category: 'construction',
      register: 'polite',
      meaningShort: '"Good at" and "bad at": the skill takes が.',
      explanation: `Your friend Maria cooks beautifully, and you want to say so. 好き is not the right word: it says that she enjoys cooking, not that she is good at it.

You know the は〜が frame from 好き. It works for any adjective that describes a feature of the topic. **上手** means "good at" and **下手** means "poor at". Both are な-adjectives, so they lean on です. The person is the topic, and the skill takes が: マリアさんは料理が上手です。 "As for Maria, cooking is good."

Only the adjective is new. Everything else is as it was with 好き. Put 日本語 or 料理 or 歌 in the が slot and the frame says how good someone is at it.

Now you can pay a compliment. This is the word to use for another person's skill.`,
      nuance: 'Use 上手 to praise other people. About your own skills, 上手です sounds like boasting. To stay modest, say 好き or 上手じゃありません. Someone who has praised your Japanese usually expects you to wave it away.',
      buildsOn: 'suki',
      bridge: 'The same frame with a different adjective. 上手 praises other people. About your own skills it sounds like boasting.',
      before: { t: 'マリアさんは料理が好きです。', r: 'まりあ さん わ りょうり が すき です。', e: 'Maria likes cooking.' },
      after: { t: 'マリアさんは料理が上手です。', r: 'まりあ さん わ りょうり が じょうず です。', e: 'Maria is good at cooking.' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic は + Noun が + 上手 + です', example: 'マリアさんは料理が上手です。' },
        { attachesTo: 'noun', rule: 'Topic は + Noun が + 下手 + です', example: 'ケンさんは歌が下手です。' }
      ],
      examples: [
        { t: 'すずきさんは料理が上手です。', r: 'すずき さん わ りょうり が じょうず です。', e: 'Mr Suzuki is good at cooking.' },
        { t: 'マリアさんは日本語が上手ですね。', r: 'まりあ さん わ にほんご が じょうず です ね。', e: 'Maria is good at Japanese, isn\'t she.' },
        { t: 'ケンさんは歌が下手です。', r: 'けん さん わ うた が へた です。', e: 'Ken is poor at singing.' },
        { t: 'あの先生は英語が上手です。', r: 'あの せんせい わ えい ご が じょうず です。', e: 'That teacher is good at English.' }
      ],
      mistakes: [
        { wrong: 'マリアさんは日本語が好きです。(meaning she speaks it well)', right: 'マリアさんは日本語が上手です。', why: '好き says she likes it. To say she is skilled, use 上手.' },
        { wrong: 'わたしは日本語が上手です。(about yourself)', right: 'わたしは日本語が好きです。', why: 'About your own skill, 上手 sounds like boasting. 好き is safe.' }
      ],
      patterns: ['上手', '下手']
    },
    {
      slug: 'hoshii',
      title: '〜がほしい',
      pattern: 'Topic は + Noun が + ほしい',
      category: 'construction',
      register: 'polite',
      meaningShort: '"Want" a thing: the thing wanted takes が.',
      explanation: `You are in a shop and you see something you like. You want to say you would like to have it. 好き says you like it. It does not say you want it for yourself.

You know the は〜が frame from 好き and 上手. **ほしい** is another adjective that fits it, and this time it is an い-adjective. That means it ends in い, it takes です for politeness, and it has the negative and the past that you already know. わたしは犬がほしいです。 "I want a dog." The person is the topic, and the thing wanted takes が.

Notice that 好き was a な-adjective for liking, and ほしい is an い-adjective for wanting. Same frame, same が. The difference is only in the adjective.

Now you can say what you want, and ask the listener what they want: あなたは何がほしいですか。 This is for things only. Wanting to do something takes a different shape, and that waits for a later chapter.`,
      nuance: 'ほしい is for your own wants, and for asking about the listener\'s. For a third person, a plain ほしいです is awkward. Say what you want, and ask what they want.',
      buildsOn: 'suki',
      bridge: '好き is a な-adjective for liking. ほしい is an い-adjective for wanting a thing. Same frame, same が. Use it for your own wants and for asking about the listener\'s.',
      before: { t: 'わたしは犬が好きです。', r: 'わたし わ いぬ が すき です。', e: 'I like dogs.' },
      after: { t: 'わたしは犬がほしいです。', r: 'わたし わ いぬ が ほしい です。', e: 'I want a dog.' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic は + Noun が + ほしい + です', example: 'わたしは犬がほしいです。' },
        { attachesTo: 'noun', rule: 'Topic は + Noun が + ほしくないです', example: 'わたしは犬がほしくないです。' }
      ],
      examples: [
        { t: 'わたしは犬がほしいです。', r: 'わたし わ いぬ が ほしい です。', e: 'I want a dog.' },
        { t: 'あなたは何がほしいですか。', r: 'あなた わ なに が ほしい です か。', e: 'What do you want?' },
        { t: 'わたしは新しいかばんがほしいです。', r: 'わたし わ あたらしい かばん が ほしい です。', e: 'I want a new bag.' },
        { t: 'わたしは友だちがほしいです。', r: 'わたし わ ともだち が ほしい です。', e: 'I want friends.' }
      ],
      mistakes: [
        { wrong: 'わたしは犬が好きです。(meaning "I want one")', right: 'わたしは犬がほしいです。', why: '好き is liking. To say you want to have something, use ほしい.' }
      ],
      patterns: ['ほしい']
    },
    {
      slug: 'wa-contrast',
      title: 'は (contrast)',
      pattern: 'Noun は ..., Noun は ...',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Two は in a row hold two things up against each other.',
      explanation: `You like dogs, but you do not like cats. If you say わたしは犬が好きです, nothing yet says that cats are different.

You know that は sets one topic, and that the part the adjective is about takes が. わたしは犬が好きです。 Now suppose you want to set two things against each other. Use **は** on both, and the two are held up side by side: 犬は好きですが、ねこは好きじゃありません。 "Dogs, I like, but cats, I do not." You know が for "but" from chapter 6, and it fits here to link the two halves.

Notice what has happened. In the first half 犬 used to take が, as 好き always asked for. Here it takes は instead. は has stepped into the place of が, and what it adds is contrast: this one, as opposed to that one.

Now you can say "this, but not that" in one sentence. This is the same は you have used since chapter 2, doing a bigger job.`,
      nuance: 'は never replaces が at random. A sentence with は on a thing that would normally take が carries a hint of "as for this one, maybe not the others". Listen for the pair, because the second は usually follows close behind.',
      buildsOn: 'suki',
      bridge: 'In わたしは犬が好きです, 犬 took が. Set two likes against each other and both take は instead.',
      before: { t: 'わたしは犬が好きです。', r: 'わたし わ いぬ が すき です。', e: 'I like dogs.' },
      after: { t: '犬は好きですが、ねこは好きじゃありません。', r: 'いぬ わ すき です が、 ねこ わ すき じゃ ありません。', e: 'I like dogs, but I do not like cats.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun は + predicate が、 Noun は + predicate', example: '犬は好きですが、ねこは好きじゃありません。' }
      ],
      examples: [
        { t: '犬は好きですが、ねこは好きじゃありません。', r: 'いぬ わ すき です が、 ねこ わ すき じゃ ありません。', e: 'I like dogs, but I do not like cats.' },
        { t: 'コーヒーは好きですが、お茶は好きじゃありません。', r: 'こーひー わ すき です が、 おちゃ わ すき じゃ ありません。', e: 'I like coffee, but I do not like tea.' },
        { t: '日本語は上手ですが、英語は上手じゃありません。', r: 'にほんご わ じょうず です が、 えい ご わ じょうず じゃ ありません。', e: 'She is good at Japanese, but not at English.' },
        { t: '今日は休みですが、あしたは休みじゃありません。', r: 'きょう わ やすみ です が、 あした わ やすみ じゃ ありません。', e: 'Today is a day off, but tomorrow is not.' }
      ],
      mistakes: [
        { wrong: '犬が好きですが、ねこが好きじゃありません。', right: '犬は好きですが、ねこは好きじゃありません。', why: 'When two things are set against each other, both take は. が would only name each one as the answer.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
