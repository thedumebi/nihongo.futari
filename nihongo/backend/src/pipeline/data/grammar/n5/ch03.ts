import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 3,
  title: 'Pointing and owning',
  arc: 'You can\'t yet point at a thing, ask what it is, or say whose it is.',
  lessons: [
    {
      slug: 'kosoado',
      title: 'これ / それ / あれ',
      pattern: 'これ / それ / あれ + は',
      category: 'expression',
      register: 'polite',
      meaningShort: 'This, that near you, that over there: pointing words for things.',
      explanation: `You are in a shop, holding something in your hand, and you want to talk about it. So far every topic you have set was a person: わたしは, すずきさんは. A book is not a person, and わたし is no use here.

You already know は sets the topic, and です says what it is. All you need is a word that stands for the thing you are pointing at. Japanese has three, and they are about distance from you and the person you are talking to. **これ** is near me: これは本です. "This is a book." **それ** is near you, the listener. **あれ** is far from both of us.

That makes three, not two. English folds それ and あれ together as "that". Japanese asks where the thing is, and also whose side of the conversation it sits on.

Now the topic can be anything you can point at. The same です, the same は, and a new kind of topic.`,
      nuance: 'それ is also used for something the other person has said: "that", as in "that is true". The distance is then in the conversation, not in the room. If you hold something up to show a friend, it is これ for you and それ for them.',
      buildsOn: 'wa-particle',
      bridge: 'So far the topic was a person. これ, それ and あれ let you make a thing the topic by pointing: near me, near you, away from us both.',
      before: { t: 'わたしは学生です。', r: 'わたし わ がくせい です。', e: 'I am a student.' },
      after: { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
      formations: [
        { attachesTo: 'noun', rule: 'これ / それ / あれ + は + Noun + です', example: 'これは本です。' }
      ],
      examples: [
        { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
        { t: 'それはペンです。', r: 'それ わ ぺん です。', e: 'That is a pen.' },
        { t: 'あれは学校です。', r: 'あれ わ がっこう です。', e: 'That over there is a school.' },
        { t: 'これはかばんです。', r: 'これ わ かばん です。', e: 'This is a bag.' }
      ],
      mistakes: [
        { wrong: 'わたしは本です。(pointing at a book)', right: 'これは本です。', why: 'わたし names a person. To make a thing the topic, point at it with これ, それ or あれ.' },
        { wrong: 'あれは本です。(the book is in the listener\'s hand)', right: 'それは本です。', why: 'それ is for something near the listener. あれ is for something far from both of you.' }
      ],
      patterns: ['これ', 'それ', 'あれ']
    },
    {
      slug: 'nan-desu-ka',
      title: '何ですか',
      pattern: '何 + ですか',
      category: 'expression',
      register: 'polite',
      meaningShort: '"What is it?": a question word that stands where the answer will go.',
      explanation: `You point at something on a stall, and you have no idea what it is. A yes or no question will not help you. You do not want to guess.

You already know か, which turns a statement into a question: これは本ですか. "Is this a book?" The answer is はい or いいえ. Now take the word that would be the answer, 本, and replace it with **何**. これは何ですか. "What is this?" The sentence has the same shape, the same ですか at the end. Only the slot where the answer goes has changed.

That is how every Japanese question word works, and you will see it again and again. The word order of the answer is the word order of the question. The reply to これは何ですか is これは本です, with 本 in the place where 何 was.

You can now ask what anything is. Walk around a shop and point.`,
      nuance: '何 is read なに by itself, and なん before です, の and many counters. It is the same word. The sound changes to whatever is easier to say next, so you say なんですか and never なにですか.',
      buildsOn: 'ka-question',
      bridge: 'A か question got you yes or no. Put 何 exactly where the answer will go and you get the answer itself. The word order does not change.',
      before: { t: 'これは本ですか。', r: 'これ わ ほん です か。', e: 'Is this a book?' },
      after: { t: 'これは何ですか。', r: 'これ わ なん です か。', e: 'What is this?' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic + は + 何 + ですか', example: 'これは何ですか。' }
      ],
      examples: [
        { t: 'これは何ですか。', r: 'これ わ なん です か。', e: 'What is this?' },
        { t: 'それは何ですか。', r: 'それ わ なん です か。', e: 'What is that?' },
        { t: 'あれは何ですか。', r: 'あれ わ なん です か。', e: 'What is that over there?' },
        { t: 'これは何ですか。ペンです。', r: 'これ わ なん です か。 ぺん です。', e: 'What is this? It is a pen.' }
      ],
      mistakes: [
        { wrong: 'これは何ですか。はい、本です。', right: 'これは何ですか。本です。', why: '何 asks for the thing itself. はい and いいえ answer a yes or no question, so they have no place here.' }
      ],
      patterns: ['何']
    },
    {
      slug: 'no-possessive',
      title: 'の (linking nouns)',
      pattern: 'Noun + の + Noun',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Joins two nouns: the first describes the second ("my book").',
      explanation: `Someone asks whose book it is, and the book is yours. これは本です is true, but it says nothing about you.

You know これは本です. A noun can name a thing. What you need is a second noun in front, to narrow the first one down. **の** does that: わたしの本. "My book." The first noun sits in front, の joins it to the second, and the second noun, the one you are really talking about, comes last. これはわたしの本です. "This is my book."

の does not mean "of" in one direction only. It covers owner (わたしの本), kind (日本語の本) and origin (日本の車). Whenever one noun can describe another, の is the glue.

You can now say whose something is, and say what kind it is, with the same small word.`,
      nuance: 'The order is the opposite of English "the book of mine". The noun that narrows comes first, and the noun you are talking about comes last. 日本語の先生 is a teacher of Japanese. A teacher who is Japanese is 日本人の先生. English \'a Japanese teacher\' can mean either. Japanese keeps them apart.',
      buildsOn: 'kosoado',
      bridge: 'これは本です names a thing. の hangs a second noun on the front to narrow it down: whose it is, what kind, where from. The main noun always comes last.',
      before: { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
      after: { t: 'これはわたしの本です。', r: 'これ わ わたし の ほん です。', e: 'This is my book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + Noun', example: 'わたしの本' }
      ],
      examples: [
        { t: 'これはわたしの本です。', r: 'これ わ わたし の ほん です。', e: 'This is my book.' },
        { t: 'それはケンさんのペンです。', r: 'それ わ けん さん の ぺん です。', e: 'That is Ken\'s pen.' },
        { t: 'あれは先生の車です。', r: 'あれ わ せんせい の くるま です。', e: 'That is the teacher\'s car.' },
        { t: 'あれは日本の車です。', r: 'あれ わ にほん の くるま です。', e: 'That is a Japanese car.' }
      ],
      mistakes: [
        { wrong: 'これは本のわたしです。', right: 'これはわたしの本です。', why: 'The noun you are talking about comes last. The describing noun and の go in front of it.' },
        { wrong: 'これはわたし本です。', right: 'これはわたしの本です。', why: 'Two nouns side by side need の between them.' }
      ],
      patterns: ['の']
    },
    {
      slug: 'nan-no',
      title: '何の',
      pattern: '何の + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: '"What kind of?": 何 in the slot in front of の.',
      explanation: `A friend shows you a book. You can see it is a book. What you want to know is what it is about.

You know の puts a noun in front of another to say what kind it is: 日本語の本, "a Japanese-language book". You also know 何 sits in the slot where an answer will go. Put the two together. The noun in front of の is the slot, so 何 goes there: 何の本ですか. "What kind of book is it?"

The answer fills the same slot. 何の本ですか。日本語の本です。 Nothing else has moved. You asked with 何, and they replied with a noun in the same spot.

You can now ask what kind of anything it is. The same pair works for 何のくるま, 何のノート, and 何の先生.`,
      nuance: '何の asks for a label: a subject, a use, a type. It does not ask whether the thing is good or bad. A question about what a thing is like has its own word, and it comes in a later chapter.',
      buildsOn: 'no-possessive',
      bridge: 'の put a noun in front of 本 to say what kind. Put 何 in that slot to ask what kind.',
      before: { t: 'これは日本語の本です。', r: 'これ わ にほんご の ほん です。', e: 'This is a Japanese-language book.' },
      after: { t: 'これは何の本ですか。', r: 'これ わ なん の ほん です か。', e: 'What kind of book is this?' },
      formations: [
        { attachesTo: 'noun', rule: '何 + の + Noun', example: '何の本ですか。' }
      ],
      examples: [
        { t: 'これは何の本ですか。', r: 'これ わ なん の ほん です か。', e: 'What kind of book is this?' },
        { t: 'それは何のノートですか。', r: 'それ わ なん の のーと です か。', e: 'What kind of notebook is that?' },
        { t: 'それは何のノートですか。日本語のノートです。', r: 'それ わ なん の のーと です か。 にほんご の のーと です。', e: 'What kind of notebook is that? It is a Japanese notebook.' },
        { t: 'あれは何の学校ですか。', r: 'あれ わ なん の がっこう です か。', e: 'What kind of school is that?' }
      ],
      mistakes: [
        { wrong: 'これは日本語の本ですか。(you want to know what kind)', right: 'これは何の本ですか。', why: 'Filling the slot with 日本語 states a guess. Put 何 there to ask for the kind itself.' }
      ],
      patterns: []
    },
    {
      slug: 'no-mine',
      title: 'の (noun left out)',
      pattern: 'Noun + の + です',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Stop after の and the noun is understood: "mine".',
      explanation: `Two books lie on the desk. You point at one of them, and say これはわたしの本です. Everybody can see it is a book. Saying 本 again is heavy.

You know の links a describing noun to the noun it describes. If the noun is obvious from the room, you may leave it out and stop after の. これはわたしのです. "This is mine." わたしの on its own has become a word that means "mine".

The idea is the same as a gap in conversation: whatever both people can see is dropped. In English the same job is done by "mine", "yours", "Ken's".

Now one small ending lets you claim things without naming them: わたしの, ケンさんの, 先生の.`,
      nuance: 'It only works when the missing noun is clear. This is why it is common in speech and rare in writing that has no picture to go with it.',
      buildsOn: 'no-possessive',
      bridge: 'When the thing is obvious, stop after の. わたしの on its own means "mine".',
      before: { t: 'これはわたしの本です。', r: 'これ わ わたし の ほん です。', e: 'This is my book.' },
      after: { t: 'これはわたしのです。', r: 'これ わ わたし の です。', e: 'This is mine.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + です', example: 'わたしのです。' }
      ],
      examples: [
        { t: 'これはわたしのです。', r: 'これ わ わたし の です。', e: 'This is mine.' },
        { t: 'それはケンさんのです。', r: 'それ わ けん さん の です。', e: 'That is Ken\'s.' },
        { t: 'あれはすずきさんのです。', r: 'あれ わ すずき さん の です。', e: 'That is Mr Suzuki\'s.' },
        { t: 'それは先生のです。', r: 'それ わ せんせい の です。', e: 'That is the teacher\'s.' }
      ],
      mistakes: [
        { wrong: 'これはわたしの本のです。', right: 'これはわたしのです。', why: 'Once you say the noun, it needs no の after it. Leave the noun out and stop on の, or keep it and drop the last の.' },
        { wrong: 'これはわたしです。(meaning "this is mine")', right: 'これはわたしのです。', why: 'Without の you say the thing is you. の is what turns わたし into "mine".' }
      ],
      patterns: []
    },
    {
      slug: 'kono-sono-ano',
      title: 'この / その / あの',
      pattern: 'この / その / あの + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: '"This / that ___": pointing words that must have a noun after them.',
      explanation: `You want to say that this particular book is yours, not the one next to it. これはわたしのです is clear when there is one thing. With two, you need to say which.

You know これ, それ, あれ. They stand alone, as a whole phrase. **この**, **その** and **あの** are the same three distances, with one change: they cannot stand alone, and a noun must follow them at once. この本はわたしのです. "This book is mine." The noun is part of the pointing.

Notice that the second half, わたしのです, is the sentence you already know. The only difference is what the topic looks like: これ for a lone thing, この本 for a thing you name as you point.

You can now tell books, cars and people apart. あの人 is "that person over there", and this one lets you point at a person politely.`,
      nuance: 'For a person, say あの人, never あれ, which treats them as a thing. あの方 is politer still, and you will hear it in shops.',
      buildsOn: 'kosoado',
      bridge: 'これ stands alone. この must be followed by a noun. Same three distances, a different job.',
      before: { t: 'これはわたしのです。', r: 'これ わ わたし の です。', e: 'This is mine.' },
      after: { t: 'この本はわたしのです。', r: 'この ほん わ わたし の です。', e: 'This book is mine.' },
      formations: [
        { attachesTo: 'noun', rule: 'この / その / あの + Noun', example: 'この本' }
      ],
      examples: [
        { t: 'この本はわたしのです。', r: 'この ほん わ わたし の です。', e: 'This book is mine.' },
        { t: 'その本はケンさんのです。', r: 'その ほん わ けん さん の です。', e: 'That book is Ken\'s.' },
        { t: 'あの車は先生のです。', r: 'あの くるま わ せんせい の です。', e: 'That car over there is the teacher\'s.' },
        { t: 'あの人は先生です。', r: 'あの ひと わ せんせい です。', e: 'That person is a teacher.' }
      ],
      mistakes: [
        { wrong: 'これ本はわたしのです。', right: 'この本はわたしのです。', why: 'これ stands alone. When a noun follows, the word is この.' },
        { wrong: 'あれは先生です。(pointing at a person)', right: 'あの人は先生です。', why: 'あれ is for things. To point at a person, use あの with 人.' }
      ],
      patterns: ['この', 'その', 'あの']
    },
    {
      slug: 'dare',
      title: 'だれ / だれの',
      pattern: 'だれ / だれの',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Who?" and "whose?": question words for people.',
      explanation: `A stranger stands at the back of the room. You want to know who it is. You have 何, but 何ですか asks what something is, and a person is not a thing.

You know 何 asks for the answer, in the slot where the answer will go. People get their own word. **だれ** is who: あの人はだれですか. "Who is that person?" The answer fills the same place: あの人はすずきさんです.

Add の and you ask about ownership, as you did with 何の: だれの. "Whose?" これはだれのですか. "Whose is this?" The answer is a name followed by の, like ケンさんの, and it is the の you already know.

Now you can ask the two questions that fill most of a first conversation: who someone is, and who something belongs to.`,
      nuance: 'だれ is plain and always fine. The more respectful どなた you will meet on a phone call or from a shop assistant. Learn だれ first.',
      buildsOn: 'nan-desu-ka',
      bridge: '何 asks about things. だれ asks about people, in the same slot. だれの asks whose.',
      before: { t: 'これは何ですか。', r: 'これ わ なん です か。', e: 'What is this?' },
      after: { t: 'あの人はだれですか。', r: 'あの ひと わ だれ です か。', e: 'Who is that person?' },
      formations: [
        { attachesTo: 'noun', rule: 'だれ + ですか', example: 'あの人はだれですか。' },
        { attachesTo: 'noun', rule: 'だれ + の + ですか', example: 'これはだれのですか。' }
      ],
      examples: [
        { t: 'あの人はだれですか。', r: 'あの ひと わ だれ です か。', e: 'Who is that person?' },
        { t: 'あの人はすずきさんです。', r: 'あの ひと わ すずき さん です。', e: 'That person is Mr Suzuki.' },
        { t: 'これはだれのですか。', r: 'これ わ だれ の です か。', e: 'Whose is this?' },
        { t: 'その本はだれのですか。', r: 'その ほん わ だれ の です か。', e: 'Whose book is that?' }
      ],
      mistakes: [
        { wrong: 'あの人は何ですか。', right: 'あの人はだれですか。', why: '何 asks about things. For a person, use だれ.' }
      ],
      patterns: ['だれ']
    },
    {
      slug: 'dore-dono',
      title: 'どれ / どの',
      pattern: 'どれ / どの + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Which one?": the question form of これ and この.',
      explanation: `Ken has a book somewhere among five on the shelf. You want to pick it up, and you do not know which one it is.

You know これ, それ, あれ for pointing, and この, その, あの for pointing with a noun. Each group has a fourth member that asks. **どれ** is "which one?" and stands alone, like これ. **どの** is "which ___?" and needs a noun straight after it, like この. ケンさんの本はどれですか. "Which one is Ken's book?"

The answer comes in the same slot: ケンさんの本はこれです. "Ken's book is this one." Where どれ stood, これ, それ or あれ now stands, and nothing else moves.

So four words in each group, each with its distance, and the last one is the question. The whole set is now in your hands.`,
      nuance: 'どれ is for picking from three or more things. When there are only two, Japanese has a different word that comes later. For now どれ and どの are fine whenever you are looking at several.',
      buildsOn: 'kono-sono-ano',
      bridge: 'これ and この point. どれ and どの are their question forms: which one, which noun.',
      before: { t: 'ケンさんの本はこれです。', r: 'けん さん の ほん わ これ です。', e: 'Ken\'s book is this one.' },
      after: { t: 'ケンさんの本はどれですか。', r: 'けん さん の ほん わ どれ です か。', e: 'Which one is Ken\'s book?' },
      formations: [
        { attachesTo: 'noun', rule: 'どれ + ですか', example: 'ケンさんの本はどれですか。' },
        { attachesTo: 'noun', rule: 'どの + Noun', example: 'どの本ですか。' }
      ],
      examples: [
        { t: 'ケンさんの本はどれですか。', r: 'けん さん の ほん わ どれ です か。', e: 'Which one is Ken\'s book?' },
        { t: 'すずきさんのかばんはどれですか。', r: 'すずき さん の かばん わ どれ です か。', e: 'Which one is Mr Suzuki\'s bag?' },
        { t: 'どの本ですか。', r: 'どの ほん です か。', e: 'Which book?' },
        { t: 'マリアさんはどの人ですか。', r: 'まりあ さん わ どの ひと です か。', e: 'Which person is Maria?' }
      ],
      mistakes: [
        { wrong: 'どれ本ですか。', right: 'どの本ですか。', why: 'どれ stands alone. Put a noun straight after, and the word is どの.' }
      ],
      patterns: ['どれ', 'どの']
    },
    {
      slug: 'koko-soko-asoko',
      title: 'ここ / そこ / あそこ',
      pattern: 'ここ / そこ / あそこ',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Here, there near you, over there: pointing words for places.',
      explanation: `You are standing at the gate of a building, and someone from out of town asks what it is. You want to say "this is a school", but これ is a thing in your hand. A school is a place you are standing in.

You know これ, それ, あれ point at things by their distance. Keep the same three distances and change the pointer so that it points at a place: **ここ** is near me, **そこ** is near you, **あそこ** is far from both. ここは学校です. "This is a school", or more exactly, "this place is a school."

Look at the sounds. これ, それ, あれ share the こ, そ, あ with ここ, そこ, あそこ. The first sound is the distance, and the rest tells you what kind of thing: れ for a thing, こ for a place.

You can now say where you are and what is around you.`,
      nuance: 'そこ and あそこ follow the same distance rule as それ and あれ: そこ is near the person you are talking to. In a shop, the assistant may call a spot near you そこ.',
      buildsOn: 'kosoado',
      bridge: 'これ points at a thing. ここ points at a place, with the same three distances.',
      before: { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
      after: { t: 'ここは学校です。', r: 'ここ わ がっこう です。', e: 'This is a school.' },
      formations: [
        { attachesTo: 'noun', rule: 'ここ / そこ / あそこ + は + Noun + です', example: 'ここは学校です。' }
      ],
      examples: [
        { t: 'ここは学校です。', r: 'ここ わ がっこう です。', e: 'This place is a school.' },
        { t: 'そこは駅です。', r: 'そこ わ えき です。', e: 'There is the station.' },
        { t: 'あそこはトイレです。', r: 'あそこ わ といれ です。', e: 'Over there is the toilet.' },
        { t: 'ここは日本です。', r: 'ここ わ にほん です。', e: 'This is Japan.' }
      ],
      mistakes: [
        { wrong: 'これは学校です。(talking about the building you are in)', right: 'ここは学校です。', why: 'これ points at a thing. For the place where you stand, use ここ.' }
      ],
      patterns: ['ここ', 'そこ', 'あそこ']
    },
    {
      slug: 'doko',
      title: 'どこ',
      pattern: 'どこ + ですか',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Where?": the question form of ここ.',
      explanation: `You are in a station, and you need the toilet. Somebody could point and say あそこです, but you cannot make them do that without asking.

You know ここ, そこ, あそこ. You know that each pointer has a question twin: どれ for これ, どの for この. The twin of ここ is **どこ**. トイレはどこですか. "Where is the toilet?" The sentence is the one you know: topic, は, a word in the answer slot, ですか.

The reply drops its word in the same slot: トイレはあそこです. "The toilet is over there." You ask, and the answer lands where どこ stood.

Now you can ask where anything is, and understand the three words people use when they point.`,
      nuance: 'どこ is the word you will use later to ask where someone is from or where they are going. The slot stays the same.',
      buildsOn: 'koko-soko-asoko',
      bridge: 'ここ, そこ and あそこ answer a question you could not ask yet. どこ is that question.',
      before: { t: 'トイレはあそこです。', r: 'といれ わ あそこ です。', e: 'The toilet is over there.' },
      after: { t: 'トイレはどこですか。', r: 'といれ わ どこ です か。', e: 'Where is the toilet?' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic + は + どこ + ですか', example: 'トイレはどこですか。' }
      ],
      examples: [
        { t: 'トイレはどこですか。', r: 'といれ わ どこ です か。', e: 'Where is the toilet?' },
        { t: '学校はどこですか。', r: 'がっこう わ どこ です か。', e: 'Where is the school?' },
        { t: 'ケンさんはここです。', r: 'けん さん わ ここ です。', e: 'Ken is here.' },
        { t: 'すずきさんはあそこです。', r: 'すずき さん わ あそこ です。', e: 'Mr Suzuki is over there.' }
      ],
      mistakes: [
        { wrong: 'トイレは何ですか。', right: 'トイレはどこですか。', why: '何 asks what something is. To ask where, use どこ.' }
      ],
      patterns: ['どこ']
    },
    {
      slug: 'o-go',
      title: 'お〜 / ご〜',
      pattern: 'お / ご + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: 'A polite prefix on things that belong to someone else, and on a few everyday words.',
      explanation: `You have been asking people their name: 名前は何ですか. It is correct, but it is a little bare, like asking a stranger "name?".

You know さん, which polishes another person's name. **お** and **ご** polish the things that belong to that person: お名前. "Your name." Put one in front of the noun and the sentence becomes gentler at once. お名前は何ですか. "What is your name?" It is the question you will hear most often from anyone being kind to you.

Some everyday words wear it all the time, and you will rarely see them bare: お茶 (tea), ごはん (rice, a meal). With these, the お or ご is part of the word.

Which of お and ご you use depends on the word. For now, learn each pair as a unit.`,
      nuance: 'お goes with native Japanese words and ご with words of Chinese origin, but there are exceptions, so learn the common ones whole. Never put it on your own things: わたしのお名前 sounds as if you are praising yourself.',
      buildsOn: 'san',
      bridge: 'さん polishes another person\'s name. お and ご polish the things that belong to them, and some everyday words wear them all the time (お茶, ごはん).',
      before: { t: '名前は何ですか。', r: 'なまえ わ なん です か。', e: 'What is the name?' },
      after: { t: 'お名前は何ですか。', r: 'お なまえ わ なん です か。', e: 'What is your name?' },
      formations: [
        { attachesTo: 'noun', rule: 'お + native word', example: 'お名前' },
        { attachesTo: 'noun', rule: 'ご + Sino-Japanese word', example: 'ごはん' }
      ],
      examples: [
        { t: 'お名前は何ですか。', r: 'お なまえ わ なん です か。', e: 'What is your name?' },
        { t: 'これはお茶です。', r: 'これ わ おちゃ です。', e: 'This is tea.' },
        { t: 'あれはごはんです。', r: 'あれ わ ごはん です。', e: 'That is the rice.' },
        { t: 'お名前はマリアさんですか。', r: 'お なまえ わ まりあ さん です か。', e: 'Is your name Maria?' }
      ],
      mistakes: [
        { wrong: 'わたしのお名前はマリアです。', right: 'わたしの名前はマリアです。', why: 'お is for someone else\'s things. For your own name, say 名前 bare, as you say your own name without さん.' }
      ],
      patterns: []
    },
    {
      slug: 'to-and',
      title: 'と (and)',
      pattern: 'Noun + と + Noun',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Joins nouns as equals and says the list is complete.',
      explanation: `On the desk there is a book and a notebook. You want to say both. これは日本語の本です names one, and you have no way to say two.

You know の. It joins two nouns so that the first describes the second. **と** also joins two nouns, but with a different job: neither describes the other. They are equals, side by side. これは本とノートです. "These are a book and a notebook." The list is finished; nothing else is there.

Compare the two with people. ケンさんの先生 is Ken's teacher, one person. ケンさんと先生 is Ken and the teacher, two people. If the nouns could swap places without changing the meaning, と is the word.

Now you can say two things at once, whether it is two objects or two people: マリアさんとケンさん.`,
      nuance: 'と joins nouns, and only nouns. To connect two whole sentences Japanese uses another way, and it comes later. と also means "with" a person, which is a different lesson.',
      buildsOn: 'no-possessive',
      bridge: 'の joins two nouns so that one describes the other. と joins them as equals, and the list is complete. It joins nouns only, never sentences.',
      before: { t: 'これは日本語の本です。', r: 'これ わ にほんご の ほん です。', e: 'This is a Japanese-language book.' },
      after: { t: 'これは本とノートです。', r: 'これ わ ほん と のーと です。', e: 'These are a book and a notebook.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + と + Noun', example: '本とノート' }
      ],
      examples: [
        { t: 'これは本とノートです。', r: 'これ わ ほん と のーと です。', e: 'These are a book and a notebook.' },
        { t: 'マリアさんとケンさんは学生です。', r: 'まりあ さん と けん さん わ がくせい です。', e: 'Maria and Ken are students.' },
        { t: 'わたしとケンさんは日本人じゃありません。', r: 'わたし と けん さん わ にほん じん じゃ ありません。', e: 'Ken and I are not Japanese.' },
        { t: 'かばんのなかは本とノートです。', r: 'かばん の なか わ ほん と のーと です。', e: 'In the bag are a book and a notebook.' }
      ],
      mistakes: [
        { wrong: 'ケンさんの先生です。(meaning Ken and the teacher)', right: 'ケンさんと先生です。', why: 'の makes Ken describe the teacher: his teacher. と puts the two side by side.' }
      ],
      patterns: ['と']
    },
    {
      slug: 'ya-particle',
      title: 'や〜など',
      pattern: 'Noun + や + Noun (+ など)',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Gives a few examples and leaves the list open; など says "and so on" aloud.',
      explanation: `A friend asks what is in your bag. There are books, a notebook, a pen and a cup. You do not want to name all of them, and you do not want to say that two things are the only things in there.

You know と lists everything. かばんのなかは本とノートです means exactly a book and a notebook. **や** gives a couple of examples and leaves the door open: かばんのなかは本やノートです. "In the bag there are things like books and notebooks." Same position, same order of nouns, a different promise. With と, nothing else is there. With や, there is more, and you are only naming a sample.

A hint can be missed, so there is a way to say it aloud. **など** goes after the last item and means "and so on": かばんのなかは本やノートなどです. "In the bag are books, notebooks and so on." It closes the list, and any particle the list needs comes after it: マリアさんやケンさんなどは学生です.

Most lists in everyday talk are never complete. や says so honestly, and など makes sure nobody misses it.`,
      nuance: 'や is neither casual nor formal. It is vague on purpose. When you want to be exact, use と. など also works alone after one noun to soften it: 本など, "a book or the like".',
      buildsOn: 'to-and',
      bridge: 'と lists everything. や gives a couple of examples and implies there are more. など after the last item says "and so on" out loud.',
      before: { t: 'かばんのなかは本とノートです。', r: 'かばん の なか わ ほん と のーと です。', e: 'In the bag are a book and a notebook.' },
      after: { t: 'かばんのなかは本やノートです。', r: 'かばん の なか わ ほん や のーと です。', e: 'In the bag there are things like books and notebooks.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + や + Noun', example: '本やノート' },
        { attachesTo: 'noun', rule: 'Noun + や + Noun + など', example: '本やノートなど' }
      ],
      examples: [
        { t: 'かばんのなかは本やノートです。', r: 'かばん の なか わ ほん や のーと です。', e: 'In the bag there are things like books and notebooks.' },
        { t: 'あさごはんはパンやたまごです。', r: 'あさごはん わ ぱん や たまご です。', e: 'Breakfast is things like bread and eggs.' },
        { t: 'かばんのなかは本やノートなどです。', r: 'かばん の なか わ ほん や のーと など です。', e: 'In the bag are books, notebooks and so on.' },
        { t: 'マリアさんやケンさんなどは学生です。', r: 'まりあ さん や けん さん など わ がくせい です。', e: 'Maria, Ken and others are students.' }
      ],
      mistakes: [
        { wrong: 'かばんのなかは本とノートです。(there are also pens and cups)', right: 'かばんのなかは本やノートです。', why: 'と says the list is complete. If more things are there, use や.' },
        { wrong: 'かばんのなかは本などやノートです。', right: 'かばんのなかは本やノートなどです。', why: 'など comes after the last item and closes the list. It does not go in the middle.' }
      ],
      patterns: ['や', 'など']
    }
  ]
}

export default chapter
