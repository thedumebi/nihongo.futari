import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 12,
  title: 'What exists',
  arc: 'You can say what things are and what they do, but not that they are there at all.',
  lessons: [
    {
      slug: 'arimasu',
      title: 'あります',
      pattern: 'Noun + が + あります',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'There is: says that a thing exists.',
      explanation: `You walk into a small shop and want to know whether they sell water. You can say what things are. You can say what you do with them. You cannot yet say that something is there.

これは本です says what a thing is. It names the thing and gives it a label. **あります** says something different: that the thing exists. 本があります. "There is a book." Nothing is being labelled. The book is news, so it takes が, the particle that points at the news.

You already know the negative. ありません is the word inside じゃありません, and now it works alone: 本がありません. "There is no book." Ask with か as always: 水がありますか。 And you can answer with はい、あります or いいえ、ありません.

You can now say that something is there, and that it is not. In the next lesson you will see what you cannot use あります for.`,
      nuance: 'あります is for everything that is not a person or an animal: books, water, time, money, plants, vehicles, events. It stays in the same form for one item or many. People and animals have their own word in the next lesson.',
      buildsOn: 'ga-particle',
      bridge: 'です says what something is. あります says that it exists. The thing is news, so it takes が. Its negative, ありません, is the word inside じゃありません.',
      before: { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
      after: { t: '本があります。', r: 'ほん が あります。', e: 'There is a book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + あります', example: '本があります。' },
        { attachesTo: 'noun', rule: 'Noun + が + ありません (negative)', example: '本がありません。' }
      ],
      examples: [
        { t: '本があります。', r: 'ほん が あります。', e: 'There is a book.' },
        { t: '水がありますか。', r: 'みず が あります か。', e: 'Is there any water?' },
        { t: 'はい、あります。', r: 'はい、 あります。', e: 'Yes, there is.' },
        { t: 'お金がありません。', r: 'おかね が ありません。', e: 'There is no money.' }
      ],
      mistakes: [
        { wrong: '本じゃありません。(meaning "there is no book")', right: '本がありません。', why: 'じゃありません says "is not": it denies what a thing is. ありません denies that it is there.' },
        { wrong: '本がです。', right: '本があります。', why: 'です labels a thing. To say that it exists, use あります.' }
      ],
      patterns: ['あります']
    },
    {
      slug: 'imasu',
      title: 'います',
      pattern: 'Noun + が + います',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'There is: says that a person or animal exists.',
      explanation: `You are telling a friend about your home. There is a table, and there is a cat. You want to say both, and あります is not quite right for the second.

You know 本があります. あります is for things. Japanese asks one question before it chooses the verb: is this a person or an animal? Those are beings that move of their own accord, and they take **います**. ねこがいます. "There is a cat." The rest of the sentence does not change. が still points at the news, and the negative still sits in the same place: ねこがいません.

Use it for people too: 学生がいます. A question word fits in the same slot: だれがいますか。 "Who is there?"

Now you can say what exists, whether it is a thing, a person or an animal. A tree is not a person or an animal, so it takes あります.`,
      nuance: 'います is for people and animals, beings that move of their own accord. Everything else takes あります: things, plants, vehicles, events.',
      buildsOn: 'arimasu',
      bridge: 'あります is for things. People and animals take います.',
      before: { t: '本があります。', r: 'ほん が あります。', e: 'There is a book.' },
      after: { t: 'ねこがいます。', r: 'ねこ が います。', e: 'There is a cat.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person or animal + が + います', example: 'ねこがいます。' },
        { attachesTo: 'noun', rule: 'Person or animal + が + いません (negative)', example: 'ねこがいません。' }
      ],
      examples: [
        { t: 'ねこがいます。', r: 'ねこ が います。', e: 'There is a cat.' },
        { t: '先生がいます。', r: 'せんせい が います。', e: 'There is a teacher.' },
        { t: 'だれがいますか。', r: 'だれ が います か。', e: 'Who is there?' },
        { t: '先生がいません。', r: 'せんせい が いません。', e: 'The teacher is not here.' }
      ],
      mistakes: [
        { wrong: 'ねこがあります。', right: 'ねこがいます。', why: 'A cat is an animal. People and animals take います, and あります is for everything else.' },
        { wrong: '木がいます。', right: '木があります。', why: 'A tree is not a person or an animal, so it takes あります.' }
      ],
      patterns: ['にいます']
    },
    {
      slug: 'ni-existence',
      title: 'に (where something is)',
      pattern: 'Place + に + Noun + が + あります / います',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the place where something exists.',
      explanation: `ねこがいます is true, but a friend will ask where. You can say that something exists. You cannot yet say where.

You know に from 部屋に行きます. It marks the point where movement ends. A place where something is works the same way. It is a point too, only nothing moves there: 部屋にねこがいます. "There is a cat in the room." The place comes first, then に, then the thing and its が.

It is the same に stretched a little. 行きます ends at the room, and the cat has ended up there already.

Now you can say what is where. With あります and います you can describe a room, a station or a street.`,
      nuance: 'Use に for being somewhere and で for doing something there. 部屋にいます is being in the room. 部屋で勉強します is working in it. Neither is wrong in its own place, but they do not swap.',
      buildsOn: 'ni-destination',
      bridge: 'に marks the point where movement ends. It also marks the point where something is. Not で: nothing is being done there.',
      before: { t: '部屋に行きます。', r: 'へや に いきます。', e: 'I go to the room.' },
      after: { t: '部屋にねこがいます。', r: 'へや に ねこ が います。', e: 'There is a cat in the room.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + に + Noun + が + あります', example: 'うちに本があります。' },
        { attachesTo: 'noun', rule: 'Place + に + Person + が + います', example: '学校に先生がいます。' }
      ],
      examples: [
        { t: '部屋にねこがいます。', r: 'へや に ねこ が います。', e: 'There is a cat in the room.' },
        { t: 'うちに本があります。', r: 'うち に ほん が あります。', e: 'There is a book at home.' },
        { t: '学校に先生がいます。', r: 'がっこう に せんせい が います。', e: 'There is a teacher at school.' },
        { t: '駅に人がいます。', r: 'えき に ひと が います。', e: 'There are people at the station.' }
      ],
      mistakes: [
        { wrong: '部屋でねこがいます。', right: '部屋にねこがいます。', why: 'で marks where you do something. Being somewhere is not an action, so it takes に.' }
      ],
      patterns: []
    },
    {
      slug: 'position-nouns',
      title: '〜の上 / 下 / 中 / 前 / 後ろ / となり',
      pattern: 'Noun + の + 上 / 下 / 中 / 前 / 後ろ / となり',
      category: 'expression',
      register: 'polite',
      meaningShort: 'On, under, in, in front of, behind, next to.',
      explanation: `The book is on the desk, not under it. So far you can only say that it is in the room.

You know how の joins two nouns: 日本語の本. The first noun narrows down the second. Japanese has no small words like "on" or "under". It has nouns, and you join them with の. **上** is the space above or on top, **下** the space below, **中** the inside, **前** the space in front, **後ろ** the space behind, and **となり** the place next to it. つくえの上 is "the space above the desk", which is "on the desk".

The whole phrase is a place, so it takes に as before: つくえの上に本があります. "There is a book on the desk." The reference point comes first, then の, then the position noun.

When you do something there, the phrase takes で, as any place of action does: 学校の前で、本を読みます. "I read a book in front of the school."

With the six words you can place anything exactly. A cat can be on the bed or under it, behind the television or beside it.`,
      nuance: 'These are nouns, which is why they need の and why they come after the thing they locate. 前 also works for time later on. Say ベッドの下 and つくえのとなり, and the English "under the bed" and "next to the desk" are the same idea.',
      buildsOn: 'no-possessive',
      bridge: 'Japanese has no words like "on" or "under". 上 and 下 are nouns, joined to the reference point with の, and the whole phrase then takes に.',
      before: { t: 'つくえに本があります。', r: 'つくえ に ほん が あります。', e: 'There is a book at the desk.' },
      after: { t: 'つくえの上に本があります。', r: 'つくえ の うえ に ほん が あります。', e: 'There is a book on the desk.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + 上 / 下 / 中 / 前 / 後ろ / となり + に', example: 'つくえの上に' }
      ],
      examples: [
        { t: 'つくえの上に本があります。', r: 'つくえ の うえ に ほん が あります。', e: 'There is a book on the desk.' },
        { t: 'テレビの後ろにねこがいます。', r: 'てれび の うしろ に ねこ が います。', e: 'There is a cat behind the television.' },
        { t: 'かばんの中にペンがあります。', r: 'かばん の なか に ぺん が あります。', e: 'There is a pen in the bag.' },
        { t: '学校のとなりに店があります。', r: 'がっこう の となり に みせ が あります。', e: 'There is a shop next to the school.' },
        { t: '学校の前で、本を読みます。', r: 'がっこう の まえ で、 ほん お よみます。', e: 'I read a book in front of the school.' }
      ],
      mistakes: [
        { wrong: 'つくえ上に本があります。', right: 'つくえの上に本があります。', why: '上 is a noun, so it joins the desk with の, as any noun does.' },
        { wrong: '上のつくえに本があります。(meaning "on the desk")', right: 'つくえの上に本があります。', why: 'The reference point comes first: the desk, then its top. The English order is reversed.' }
      ],
      patterns: ['の上', 'の下', 'の中', 'の前', 'の後ろ', 'のとなり']
    },
    {
      slug: 'wa-ni-arimasu',
      title: '〜は〜にあります',
      pattern: 'Noun + は + Place + に + あります / います',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Says where a known thing is.',
      explanation: `Someone asks, 本はどこですか。 You know the book. They know the book. The only thing nobody knows is where it is.

You know つくえの上に本があります. It brings a new thing into view: "there is a book on the desk". But in this conversation the book is not new. It is already the topic, and the place is the news. So turn the sentence round. The topic goes first with は, then the place with に, then あります: 本はつくえの上にあります. "The book is on the desk."

The question word fits where the news goes: 本はどこにありますか。 And the answer to どこ is the place. It is the same verb, and the same に. Only the order, and which part is the news, has changed.

Now you can answer "where is it?" and ask it too.`,
      nuance: 'Same facts, two sentences: 〜に〜があります introduces what is there, and 〜は〜にあります says where a known thing is. The verb still follows the same rule: 本は〜にあります and ねこは〜にいます.',
      buildsOn: 'ni-existence',
      bridge: '〜に〜があります brings a new thing into view. When the thing is already the topic and only its place is news, turn the sentence round.',
      before: { t: 'つくえの上に本があります。', r: 'つくえ の うえ に ほん が あります。', e: 'There is a book on the desk.' },
      after: { t: '本はつくえの上にあります。', r: 'ほん わ つくえ の うえ に あります。', e: 'The book is on the desk.' },
      formations: [
        { attachesTo: 'noun', rule: 'Thing + は + Place + に + あります', example: '本はつくえの上にあります。' },
        { attachesTo: 'noun', rule: 'Person or animal + は + Place + に + います', example: 'ねこはベッドの下にいます。' }
      ],
      examples: [
        { t: '本はつくえの上にあります。', r: 'ほん わ つくえ の うえ に あります。', e: 'The book is on the desk.' },
        { t: 'トイレは店の前にあります。', r: 'といれ わ みせ の まえ に あります。', e: 'The toilet is in front of the shop.' },
        { t: 'ねこはベッドの下にいます。', r: 'ねこ わ べっど の した に います。', e: 'The cat is under the bed.' },
        { t: '本はどこにありますか。', r: 'ほん わ どこ に あります か。', e: 'Where is the book?' }
      ],
      mistakes: [
        { wrong: 'つくえの上に本があります。(as the answer to 本はどこですか)', right: '本はつくえの上にあります。', why: '本 is already the topic, and the place is the news. Say the topic first with は.' },
        { wrong: 'ねこは部屋にあります。', right: 'ねこは部屋にいます。', why: 'A cat is an animal, so it takes います, even when the sentence is turned round.' }
      ],
      patterns: []
    },
    {
      slug: 'aru-iru-possession',
      title: 'Having: あります / います',
      pattern: 'Owner + は + Noun + が + あります / います',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Having is existing, and the owner is the topic.',
      explanation: `You want to say that you have a brother, or that you have time. You do not need a verb for "have" here, and you can already build the sentence.

You know 本があります, "there is a book". Put the owner in front as the topic and the sentence says what exists for that person: わたしは兄がいます. Roughly, "As for me, a brother exists." That is how Japanese has things. The owner takes は, the thing owned keeps が, and the choice between あります and います is the same as always.

Family and pets take います. Things, time and money take あります: わたしは時間があります. Ask the same way: あなたはお金がありますか。

You can now say what you and others have, and in the next chapter you will count how many.`,
      nuance: 'For things you own and carry, 持っています is also common. You will meet it later. Time, money, family and pets are the safest everyday uses. A shorter form without the topic is common once the owner is clear: 兄がいます.',
      buildsOn: 'arimasu',
      bridge: 'Japanese says "to me, a thing exists". The owner is the topic, and the thing owned keeps が. Family and pets take います.',
      before: { t: 'お金がありません。', r: 'おかね が ありません。', e: 'There is no money.' },
      after: { t: 'わたしはお金がありません。', r: 'わたし わ おかね が ありません。', e: 'I have no money.' },
      formations: [
        { attachesTo: 'noun', rule: 'Owner + は + Thing + が + あります', example: 'わたしは時間があります。' },
        { attachesTo: 'noun', rule: 'Owner + は + Person or pet + が + います', example: 'わたしは兄がいます。' }
      ],
      examples: [
        { t: 'わたしは兄がいます。', r: 'わたし わ あに が います。', e: 'I have an older brother.' },
        { t: 'わたしは時間があります。', r: 'わたし わ じかん が あります。', e: 'I have time.' },
        { t: 'マリアさんはねこがいます。', r: 'まりあ さん わ ねこ が います。', e: 'Maria has a cat.' },
        { t: 'あなたはお金がありますか。', r: 'あなた わ おかね が あります か。', e: 'Do you have any money?' }
      ],
      mistakes: [
        { wrong: 'わたしは兄があります。', right: 'わたしは兄がいます。', why: 'A brother is a person, so he takes います even in a sentence about having.' },
        { wrong: 'わたしの時間があります。', right: 'わたしは時間があります。', why: 'の would only say "my time exists". To say you have time, make yourself the topic with は.' }
      ],
      patterns: []
    },
    {
      slug: 'arimasu-event',
      title: 'で + あります (events)',
      pattern: 'Place + で + Event + が + あります',
      category: 'construction',
      register: 'polite',
      meaningShort: 'An event takes place somewhere.',
      explanation: `The party is at school on Saturday. You want to say that it exists, and say where. But 学校にパーティーがあります sounds odd. Something is off.

You know that a thing sits in a place, so it takes に. 学校で勉強します uses で, the place where you do something. A party is not a thing that sits somewhere. It is something that happens, and an event happens in a place as an action does. So it takes で: 学校でパーティーがあります. "There is a party at school."

The verb is still あります, because an event is not a person or an animal. If it sits, に. If it happens, で.

Now you can say where a party, a test or a meeting will be. That covers most of your week.`,
      nuance: 'Words that name something that happens, such as パーティー and テスト, take で. The question is the same: どこでパーティーがありますか。',
      buildsOn: 'de-location',
      bridge: 'A thing sits in a place, so it takes に. An event happens in a place, so it takes で, like any action.',
      before: { t: '学校で勉強します。', r: 'がっこう で べんきょう します。', e: 'I study at school.' },
      after: { t: '学校でパーティーがあります。', r: 'がっこう で ぱーてぃー が あります。', e: 'There is a party at school.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + で + Event + が + あります', example: '学校でパーティーがあります。' }
      ],
      examples: [
        { t: '学校でパーティーがあります。', r: 'がっこう で ぱーてぃー が あります。', e: 'There is a party at school.' },
        { t: 'あした、ケンさんのうちでパーティーがあります。', r: 'あした、 けん さん の うち で ぱーてぃー が あります。', e: 'There is a party at Ken\'s house tomorrow.' },
        { t: 'どこでパーティーがありますか。', r: 'どこ で ぱーてぃー が あります か。', e: 'Where is the party?' },
        { t: '今日、学校でテストがあります。', r: 'きょう、 がっこう で てすと が あります。', e: 'There is a test at school today.' }
      ],
      mistakes: [
        { wrong: '学校にパーティーがあります。', right: '学校でパーティーがあります。', why: 'A party happens. Events take で, the place of an action, and not に.' }
      ],
      patterns: []
    },
    {
      slug: 'wakaru',
      title: '〜が分かります',
      pattern: 'Noun + が + 分かります',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Understanding: what you understand takes が.',
      explanation: `Someone shows you a sign and asks if you can read it. You want to say you understand it. 分かります is "understand", and it is a verb, so you would expect を.

You know the frame from 好き: the person is the topic, and the thing liked takes が. 日本語が好きです. 分かります behaves in the same way. What you understand is not something you act on, it is something that is clear to you. So it takes が too: 日本語が分かります. "I understand Japanese."

A question works the same way: これが分かりますか。 And the negative is 分かりません.

Now you can say what you understand and what you do not, which will be useful the moment someone speaks fast.`,
      nuance: 'The learner who says 日本語を分かります is understood, but it sounds wrong. If you cannot follow the speed, ぜんぜん分かりません sounds blunt. The gentle way is すみません、よく分かりません。',
      buildsOn: 'suki',
      bridge: '分かります is a verb, but it behaves like 好き: what you understand takes が, not を.',
      before: { t: '日本語が好きです。', r: 'にほんご が すき です。', e: 'I like Japanese.' },
      after: { t: '日本語が分かります。', r: 'にほんご が わかります。', e: 'I understand Japanese.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + 分かります', example: '日本語が分かります。' },
        { attachesTo: 'noun', rule: 'Noun + が + 分かりません (negative)', example: 'これが分かりません。' }
      ],
      examples: [
        { t: '日本語が分かります。', r: 'にほんご が わかります。', e: 'I understand Japanese.' },
        { t: 'マリアさんは英語が分かります。', r: 'まりあ さん わ えいご が わかります。', e: 'Maria understands English.' },
        { t: 'これが分かりますか。', r: 'これ が わかります か。', e: 'Do you understand this?' },
        { t: 'すみません、よく分かりません。', r: 'すみません、 よく わかりません。', e: 'Sorry, I do not understand well.' }
      ],
      mistakes: [
        { wrong: '日本語を分かります。', right: '日本語が分かります。', why: '分かります is not an action done to something. What you understand takes が, as what you like does.' }
      ],
      patterns: ['分かります']
    },
    {
      slug: 'dekiru',
      title: '〜ができます',
      pattern: 'Noun + が + できます',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Can do: a skill or activity is possible for you.',
      explanation: `A friend asks you to join a game of tennis. You know how to say that you play it. But what you want to say is that you can.

You know 日本語が分かります, with the thing understood taking が. **できます** uses the same frame. It says that an activity or skill is possible for you: 日本語ができます. "I can speak Japanese." 分かります is "understand", and できます is "can use". The person is the topic, the skill takes が, and できます closes the sentence. The negative is できません.

It works for activities too: テニスができます, "I can play tennis." Notice the noun. テニス is not テニスをします here. できます needs the activity as a noun and attaches to it.

Now you can say what you can do. And in a later chapter you will learn how to put a whole verb in front of できます.`,
      nuance: 'できます works with a language or a noun that names an activity: テニス, ピアノ, 料理, スポーツ. It is a statement about ability, and for your own skills できます is the modest choice.',
      buildsOn: 'wakaru',
      bridge: 'The same が frame. できます says a skill or activity is possible for you.',
      before: { t: '日本語が分かります。', r: 'にほんご が わかります。', e: 'I understand Japanese.' },
      after: { t: '日本語ができます。', r: 'にほんご が できます。', e: 'I can speak Japanese.' },
      formations: [
        { attachesTo: 'noun', rule: 'Activity noun + が + できます', example: 'テニスができます。' },
        { attachesTo: 'noun', rule: 'Activity noun + が + できません (negative)', example: 'スキーができません。' }
      ],
      examples: [
        { t: '日本語ができます。', r: 'にほんご が できます。', e: 'I can speak Japanese.' },
        { t: 'テニスができます。', r: 'てにす が できます。', e: 'I can play tennis.' },
        { t: 'ケンさんはピアノができます。', r: 'けん さん わ ぴあの が できます。', e: 'Ken can play the piano.' },
        { t: 'スキーができますか。', r: 'すきー が できます か。', e: 'Can you ski?' },
        { t: 'いいえ、できません。', r: 'いいえ、 できません。', e: 'No, I cannot.' }
      ],
      mistakes: [
        { wrong: 'テニスをできます。', right: 'テニスができます。', why: 'できます is not an action done to something. The skill takes が, as what you understand does.' }
      ],
      patterns: ['できます']
    },
    {
      slug: 'nani-ka',
      title: '何か / だれか / どこか',
      pattern: 'Question word + か',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Something, someone, somewhere.',
      explanation: `A friend has come round. You want to offer food without naming one. You do not mean one particular food. You mean anything at all, and you want to ask whether they would like some.

You know 何を食べますか。 It asks which thing. You also know か, which marks doubt and gives a yes-or-no question. Fix か straight onto the question word and you get a new word: **何か**. "Something." 何か食べますか。 "Will you eat something?" It is a yes-or-no question, and the answer is はい or いいえ, not a food.

The same trick works on the other question words: だれか is "someone", どこか is "somewhere". Notice that が and を usually drop out: 何か食べますか, not 何かを食べますか。

You can now offer, suggest and ask without knowing the word you are after.`,
      nuance: 'With 何を the answer is a food. With 何か the answer is はい or いいえ. The change of one particle changes the whole kind of question. 何か飲みませんか is a gentle invitation.',
      buildsOn: 'ka-question',
      bridge: 'か marks doubt. Fixed onto a question word it makes "some-": something, someone, somewhere. が and を usually drop after it.',
      before: { t: '何を食べますか。', r: 'なに お たべます か。', e: 'What will you eat?' },
      after: { t: '何か食べますか。', r: 'なにか たべます か。', e: 'Will you eat something?' },
      formations: [
        { attachesTo: 'question-word', rule: '何 / だれ / どこ + か', example: '何か食べますか。' }
      ],
      examples: [
        { t: '何か食べますか。', r: 'なにか たべます か。', e: 'Will you eat something?' },
        { t: 'だれかいますか。', r: 'だれか います か。', e: 'Is anyone there?' },
        { t: 'あした、どこかに行きましょう。', r: 'あした、 どこ か に いきましょう。', e: 'Let\'s go somewhere tomorrow.' },
        { t: '何か飲みませんか。', r: 'なにか のみません か。', e: 'Would you like something to drink?' },
        { t: '何か食べました。', r: 'なにか たべました。', e: 'I ate something.' }
      ],
      mistakes: [
        { wrong: '何を食べますか。(meaning "Will you eat anything?")', right: '何か食べますか。', why: 'With を, 何 asks which thing and the answer is a food. With か it asks yes or no.' }
      ],
      patterns: ['何か', 'だれか', 'どこか']
    },
    {
      slug: 'nani-mo',
      title: '何も / だれも + negative',
      pattern: 'Question word + も + negative',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Nothing, no one.',
      explanation: `Your friend asks if you ate something. You did not. You want to say that nothing at all went into your mouth.

You know 何か, "something". Swap か for も and the meaning flips from some to none: 何も. "Nothing." It must be followed by a negative verb, and the negative does the rest: 何も食べませんでした。 "I ate nothing." It is the も of "too", stretched to cover everything: this, that and every other thing. The negative says none of them.

だれ follows: だれもいません is "no one is there". The particles が and を drop away here too.

Now you can say that there was nothing and no one, without having to use a new word.`,
      nuance: 'These demand a negative verb. か gives "some" and も gives "none", so the whole meaning is decided by one particle. A positive verb after 何も would be a mistake: the sentence would not hold together.',
      buildsOn: 'nani-ka',
      bridge: '何か is "something". Swap か for も, put the verb in the negative, and it is "nothing".',
      before: { t: '何か食べました。', r: 'なにか たべました。', e: 'I ate something.' },
      after: { t: '何も食べませんでした。', r: 'なにも たべませんでした。', e: 'I ate nothing.' },
      formations: [
        { attachesTo: 'question-word', rule: '何 / だれ + も + negative', example: '何も食べませんでした。' }
      ],
      examples: [
        { t: '何も食べませんでした。', r: 'なにも たべませんでした。', e: 'I ate nothing.' },
        { t: 'だれもいません。', r: 'だれも いません。', e: 'There is no one.' },
        { t: '何もありません。', r: 'なにも ありません。', e: 'There is nothing.' }
      ],
      mistakes: [
        { wrong: '何も食べました。', right: '何も食べませんでした。', why: '何も needs a negative verb. か gives "something" and も gives "nothing".' }
      ],
      patterns: ['何も', 'だれも']
    },
    {
      slug: 'mo-mo',
      title: '〜も〜も',
      pattern: 'Noun + も + Noun + も',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Both A and B, or neither with a negative.',
      explanation: `You want to say that two people are both students, or that you eat both bread and eggs. One も says "too", and you need two.

You know わたしも学生です, where one も says "too". Put も on each of two nouns in a row, and the sentence says "both": マリアさんもわたしも学生です. "Both Maria and I are students." Each noun is marked, and the rest follows once. It works with verbs too: パンもたまごも食べます. "I eat both bread and eggs."

Make the verb negative and the same pair means "neither": パンもたまごも食べません. "I eat neither bread nor eggs." Only the ending changes the meaning, so listen to the end.

Now you can join two items without a と, and say that two things share the same fate.`,
      nuance: 'Both nouns need も. If you leave the second one bare, the sentence drifts. The pair swings from "both" to "neither" on the verb alone, so the ending has to be heard out.',
      buildsOn: 'mo-particle',
      bridge: 'One も means "too". Two in a row mean "both A and B", or "neither" with a negative.',
      before: { t: 'わたしも学生です。', r: 'わたし も がくせい です。', e: 'I am a student too.' },
      after: { t: 'マリアさんもわたしも学生です。', r: 'まりあ さん も わたし も がくせい です。', e: 'Both Maria and I are students.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + も + Noun + も + verb', example: 'パンもたまごも食べます。' },
        { attachesTo: 'noun', rule: 'Noun + も + Noun + も + negative verb: neither', example: 'パンもたまごも食べません。' }
      ],
      examples: [
        { t: 'パンもたまごも食べます。', r: 'ぱん も たまご も たべます。', e: 'I eat both bread and eggs.' },
        { t: 'マリアさんもケンさんも学生です。', r: 'まりあ さん も けん さん も がくせい です。', e: 'Both Maria and Ken are students.' },
        { t: 'ケンさんもマリアさんもいます。', r: 'けん さん も まりあ さん も います。', e: 'Both Ken and Maria are here.' },
        { t: 'お茶も水もありません。', r: 'おちゃ も みず も ありません。', e: 'There is neither tea nor water.' }
      ],
      mistakes: [
        { wrong: 'パンもたまごを食べます。', right: 'パンもたまごも食べます。', why: 'Both nouns need も. With one も only, the second noun is left hanging.' },
        { wrong: 'パンもたまごも食べます。(meaning "I eat neither")', right: 'パンもたまごも食べません。', why: 'The pair means "both" with a positive verb and "neither" with a negative one.' }
      ],
      patterns: []
    },
    {
      slug: 'particle-stacking',
      title: 'には / にも / からは',
      pattern: 'Particle + は / も',
      category: 'particle',
      register: 'polite',
      meaningShort: 'は and も ride on top of other particles.',
      explanation: `Imagine you go to the school but not to the station. You want to hold the two places up against each other, as you did with は and 犬. But you say 行きます, and the particle is に.

You know は from the contrast of 犬は好きですが、ねこは好きじゃありません. There, は took the place of が and を outright. Every other particle is different. It stays where it is, and は or も rides on top of it. 学校に行きます becomes 学校には行きます. The に is still there, and は sits behind it. So you can say 学校には行きますが、駅には行きません。 "I go to school, but I do not go to the station."

The same works with も, and with other particles. うちにもねこがいます is "there is a cat at home too". あしたからは行きません is "from tomorrow I will not go".

Now every particle you know can carry a contrast, or an "also". That makes your speech less flat.`,
      nuance: 'Only は and も replace が and を. They stack with every other particle, and the particle they follow stays. には, にも and からは are the commonest. では, とは and からも work the same way. Watch では and でも: they look like the words for "well then" and "but", and only the sentence tells them apart.',
      buildsOn: 'wa-contrast',
      bridge: 'は and も take the place of が and を outright. Every other particle stays where it is, and は or も rides on top.',
      before: { t: '犬は好きですが、ねこは好きじゃありません。', r: 'いぬ わ すき です が、 ねこ わ すき じゃ ありません。', e: 'I like dogs, but I do not like cats.' },
      after: { t: '学校には行きますが、駅には行きません。', r: 'がっこう に わ いきます が、 えき に わ いきません。', e: 'I go to school, but I do not go to the station.' },
      formations: [
        { attachesTo: 'particle', rule: 'に / から / で / と + は or も', example: '学校には行きます。' }
      ],
      examples: [
        { t: '学校には行きますが、駅には行きません。', r: 'がっこう に わ いきます が、 えき に わ いきません。', e: 'I go to school, but I do not go to the station.' },
        { t: 'うちにもねこがいます。', r: 'うち に も ねこ が います。', e: 'There is a cat at home too.' },
        { t: 'うちには本があります。でも、ペンはありません。', r: 'うち に わ ほん が あります。 でも、 ぺん わ ありません。', e: 'There are books at home. But there is no pen.' },
        { t: 'どこにも行きません。', r: 'どこ に も いきません。', e: 'I am not going anywhere.' },
        { t: 'あしたからは学校に行きません。', r: 'あした から わ がっこう に いきません。', e: 'From tomorrow I will not go to school.' }
      ],
      mistakes: [
        { wrong: 'パンをは食べません。', right: 'パンは食べません。', why: 'は and も take the place of を and が. They never sit beside them.' }
      ],
      patterns: ['には', 'にも', 'からは']
    }
  ]
}

export default chapter
