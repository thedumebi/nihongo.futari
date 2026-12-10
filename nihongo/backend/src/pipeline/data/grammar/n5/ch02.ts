import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 2,
  title: 'Saying what something is',
  arc: 'You can greet people, but you can\'t yet say who you are or what anything is.',
  lessons: [
    {
      slug: 'desu',
      title: 'です',
      pattern: 'Noun + です',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite "is": ties a noun to the sentence.',
      explanation: `You have said hello to someone and they have said hello back. Now there is a silence, and you want to fill it with the one thing every stranger wants to know: who you are.

You already know こんにちは. It greets, but it cannot state a fact. For that you need a word that says "is". **です** is that word. Put it straight after a noun and you have a complete, polite sentence: マリアです. "(I) am Maria." Nothing comes before the name and nothing is built around it. The noun and です are the whole sentence.

That is the first time in this course that you have built something rather than copied it. Swap the noun and the sentence changes with it: 学生です, "(I) am a student." 先生です, "(I) am a teacher." The です stays the same every time.

You can now say who you are and what you do, in a way that is polite to anyone.`,
      nuance: 'です marks politeness toward the person you are talking to. It does not show respect for the thing you are describing. It also has no plural and no "a" or "the": 学生です can be "a student" or "students", whichever the situation supplies.',
      buildsOn: 'greetings',
      bridge: 'A greeting says hello, but it can\'t state a fact. Put です after a noun and you have a complete polite sentence: "(it) is X".',
      before: { t: 'こんにちは。', r: 'こんにちは。', e: 'Hello.' },
      after: { t: 'こんにちは。マリアです。', r: 'こんにちは。 まりあ です。', e: 'Hello. I am Maria.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + です', example: '学生です。' }
      ],
      examples: [
        { t: 'マリアです。', r: 'まりあ です。', e: 'I am Maria.' },
        { t: '学生です。', r: 'がくせい です。', e: 'I am a student.' },
        { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
        { t: '日本人です。', r: 'にほん じん です。', e: 'I am Japanese.' }
      ],
      mistakes: [
        { wrong: '学生。', right: '学生です。', why: 'The bare noun is only a word. Add です and it becomes a polite sentence.' }
      ],
      patterns: ['です']
    },
    {
      slug: 'hajimemashite',
      title: 'はじめまして / どうぞよろしく',
      pattern: 'Set phrases',
      category: 'expression',
      register: 'polite',
      meaningShort: 'How do you do; pleased to meet you.',
      explanation: `You are meeting someone for the first time: a classmate, a neighbour, a colleague. You can say your name. It feels a little bare.

マリアです gives your name, and that is a fact. Japanese wraps the first meeting in two set phrases, and they work like the greetings did: learn them whole. **はじめまして** opens it, and means "this is the first time we meet". **どうぞよろしく** closes it, a request that the person be kind to you from now on.

Put them around what you already have, and you have the full introduction: はじめまして。マリアです。どうぞよろしく。 You know どうぞ from the last chapter. Here it is softening a request, and よろしく is the part that asks for the good will.

There is no grammar to work out in either phrase. They are chunks, and with them your introduction sounds like an introduction.`,
      nuance: 'In Japan the self-introduction is close to a script, so these phrases are expected, not optional. Say them with a small bow. The fuller form is どうぞよろしくお願いします, built from the お願いします you already know. It is the safe choice with anyone older or senior.',
      buildsOn: 'desu',
      bridge: 'マリアです gives your name. Wrap it in these two set phrases and it becomes a proper first meeting. They are chunks, like the greetings.',
      before: { t: 'マリアです。', r: 'まりあ です。', e: 'I am Maria.' },
      after: { t: 'はじめまして。マリアです。どうぞよろしく。', r: 'はじめまして。 まりあ です。 どうぞ よろしく。', e: 'How do you do. I am Maria. Pleased to meet you.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'Opening: はじめまして', example: 'はじめまして。' },
        { attachesTo: 'set-phrase', rule: 'Closing: どうぞよろしく', example: 'どうぞよろしく。' }
      ],
      examples: [
        { t: 'はじめまして。', r: 'はじめまして。', e: 'How do you do. (first meeting)' },
        { t: 'どうぞよろしく。', r: 'どうぞ よろしく。', e: 'Pleased to meet you.' },
        { t: 'はじめまして。ケンです。', r: 'はじめまして。 けん です。', e: 'How do you do. I am Ken.' },
        { t: 'はじめまして。ケンです。よろしくお願いします。', r: 'はじめまして。 けん です。 よろしく おねがいします。', e: 'How do you do. I am Ken. Pleased to meet you.' }
      ],
      mistakes: [
        { wrong: 'はじめまして。(to someone you met last week)', right: 'こんにちは。', why: 'はじめまして means we have never met. Once you have met, a greeting does the job.' }
      ],
      patterns: []
    },
    {
      slug: 'san',
      title: '〜さん',
      pattern: 'Name + さん',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Mr, Ms, Mrs: a polite tag on another person\'s name.',
      explanation: `You have just met someone called Suzuki, and you want to say their name. You know how to say your own: マリアです.

Your own name goes bare. Everyone else's name wears **さん**. Put it straight after the name: すずきさん. It works for a man or a woman, young or old, married or not, and it works with a first name just as well as a surname. It is the plain way of saying "I respect that you are a separate person".

Add です and you can say who someone else is: すずきさんです. "That is Mr Suzuki." マリアです was about you. すずきさんです is about someone else.

The one rule to hold on to: never put さん on yourself. It is like putting a title on your own name. With it, you can talk about other people politely from your very first week.`,
      nuance: 'さん follows the name, never goes before it, and is never used for yourself. Children and close friends may drop it, and a teacher or a doctor is usually called by the title: 先生. Use さん until someone tells you otherwise.',
      buildsOn: 'desu',
      bridge: 'Your own name goes bare. Everyone else\'s name wears さん. Never put it on yourself.',
      before: { t: 'マリアです。', r: 'まりあ です。', e: 'I am Maria.' },
      after: { t: 'すずきさんです。', r: 'すずき さん です。', e: 'It is Mr Suzuki.' },
      formations: [
        { attachesTo: 'noun', rule: 'Name + さん', example: 'すずきさん' },
        { attachesTo: 'noun', rule: 'Name + さん + です', example: 'すずきさんです。' }
      ],
      examples: [
        { t: 'すずきさんです。', r: 'すずき さん です。', e: 'It is Mr Suzuki.' },
        { t: 'ケンさんです。', r: 'けん さん です。', e: 'It is Ken.' },
        { t: 'マリアさんです。', r: 'まりあ さん です。', e: 'It is Maria.' },
        { t: 'やまださんです。', r: 'やまだ さん です。', e: 'It is Ms Yamada.' }
      ],
      mistakes: [
        { wrong: 'マリアさんです。(introducing yourself)', right: 'マリアです。', why: 'Your own name goes bare. さん belongs on other people\'s names.' }
      ],
      patterns: ['さん']
    },
    {
      slug: 'wa-particle',
      title: 'は (topic)',
      pattern: 'Noun + は',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Sets the topic: "as for X".',
      explanation: `Three of you are chatting, and someone asks which of you is the student. 学生です leaves it open: it does not say who.

You already know 学生です. It leaves out who you are talking about. **は** fills that in. It marks the topic of the sentence, the thing you are about to say something about, and it sits straight after it: わたしは学生です. "As for me, I am a student." Topic first, then です says something about it.

Notice that は is written with the kana は but said わ. As the topic marker, は is said わ. Inside ordinary words, such as はい and はじめまして, it keeps its own sound. Two more particles play the same trick later: へ and を. In readings here the topic は appears as わ.

Now you can name the topic and then comment on it, which is how nearly every Japanese statement is built. すずきさんは先生です. "As for Mr Suzuki, he is a teacher."`,
      nuance: 'は carries a faint contrast: "as for this one, as opposed to others". With わたしは the contrast is mild, and in a first meeting it sets the scene. The same は appeared in こんにちは and こんばんは: each began as "as for today" and "as for tonight".',
      buildsOn: 'desu',
      bridge: '学生です leaves out who you are talking about. は sets the topic first, "as for X", and です says something about it.',
      before: { t: '学生です。', r: 'がくせい です。', e: 'I am a student.' },
      after: { t: 'わたしは学生です。', r: 'わたし わ がくせい です。', e: 'I am a student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + は + Noun + です', example: 'わたしは学生です。' }
      ],
      examples: [
        { t: 'わたしはマリアです。', r: 'わたし わ まりあ です。', e: 'I am Maria.' },
        { t: 'すずきさんは先生です。', r: 'すずき さん わ せんせい です。', e: 'Mr Suzuki is a teacher.' },
        { t: 'ケンさんは学生です。', r: 'けん さん わ がくせい です。', e: 'Ken is a student.' },
        { t: 'きむらさんは日本人です。', r: 'きむら さん わ にほん じん です。', e: 'Ms Kimura is Japanese.' }
      ],
      mistakes: [
        { wrong: '学生です。(three people, and you mean Ken)', right: 'ケンさんは学生です。', why: '学生です leaves out who. は names the topic first.' },
        { wrong: 'わたしわ学生です。', right: 'わたしは学生です。', why: 'The topic marker is written は even though you say わ.' }
      ],
      patterns: ['は']
    },
    {
      slug: 'ja-arimasen',
      title: '〜じゃありません',
      pattern: 'Noun + じゃありません',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite "is not".',
      explanation: `Someone takes you for a teacher. You are not one, and you want to say so politely.

You know わたしは学生です, and です says "is". To say "is not", you swap です for **じゃありません**. Everything else stays where it was: わたしは学生じゃありません. "I am not a student." The noun still comes first, and the polite ending still comes last.

じゃありません is longer than です, and you can hear why: it is two parts. じゃ stands in for the "is", and ありません is the part that says "not". You do not need to take them apart yet. Learn it as the pair that takes over from です.

Now you can say what you are, and what you are not. That is enough to correct a mistake without losing your manners. A more formal form, ではありません, says the same thing.`,
      nuance: 'じゃ is the spoken form of では. In a letter, a form or a speech you will see ではありません. The meaning is identical. In everyday talk, じゃありません is what people say.',
      buildsOn: 'desu',
      bridge: 'です says "is". じゃありません takes its place to say "is not". The formal form is ではありません.',
      before: { t: 'わたしは学生です。', r: 'わたし わ がくせい です。', e: 'I am a student.' },
      after: { t: 'わたしは学生じゃありません。', r: 'わたし わ がくせい じゃ ありません。', e: 'I am not a student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + じゃありません', example: '学生じゃありません。' },
        { attachesTo: 'noun', rule: 'Noun + ではありません (more formal)', example: '学生ではありません。' }
      ],
      examples: [
        { t: 'わたしは先生じゃありません。', r: 'わたし わ せんせい じゃ ありません。', e: 'I am not a teacher.' },
        { t: 'すずきさんは学生じゃありません。', r: 'すずき さん わ がくせい じゃ ありません。', e: 'Mr Suzuki is not a student.' },
        { t: 'ケンさんは日本人じゃありません。', r: 'けん さん わ にほん じん じゃ ありません。', e: 'Ken is not Japanese.' },
        { t: 'わたしはマリアじゃありません。', r: 'わたし わ まりあ じゃ ありません。', e: 'I am not Maria.' }
      ],
      mistakes: [
        { wrong: 'わたしは学生です。(meaning "I am not")', right: 'わたしは学生じゃありません。', why: 'です says "is". To say "is not", swap it for じゃありません.' },
        { wrong: 'わたしは学生じゃです。', right: 'わたしは学生じゃありません。', why: 'じゃ cannot sit next to です. The negative is じゃありません, with です gone.' }
      ],
      patterns: ['じゃありません']
    },
    {
      slug: 'ka-question',
      title: 'か (question)',
      pattern: 'Sentence + か',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Turns a statement into a question.',
      explanation: `You are sitting across from a stranger and you want to know if he is a student. You have the words, but every sentence you can build so far is a statement.

A statement ends in です. Add **か** and the same words become a question: すずきさんは学生ですか。 "Is Mr Suzuki a student?" Nothing moves, nothing is added in the middle, and no question mark is needed. か is a small sound that goes last, and the sentence turns into an ask.

This is the same trick as a raised voice in English, written into the sentence. The word order of すずきさんは学生です is the word order of すずきさんは学生ですか. Only the tail changes.

With か, every statement you have built so far becomes something you can ask. Anyone you meet can now answer you, and the next lesson gives them the words.`,
      nuance: 'In writing, か takes the place of a question mark, though a full stop is the usual ending. In speech, the voice rises slightly on か. With people you know well か is often dropped and a rising voice does all the work.',
      buildsOn: 'desu',
      bridge: 'A statement ends in です。 Add か and the same words become a question. Nothing moves, and no question mark is needed.',
      before: { t: 'すずきさんは学生です。', r: 'すずき さん わ がくせい です。', e: 'Mr Suzuki is a student.' },
      after: { t: 'すずきさんは学生ですか。', r: 'すずき さん わ がくせい です か。', e: 'Is Mr Suzuki a student?' },
      formations: [
        { attachesTo: 'sentence', rule: 'Statement + か', example: 'すずきさんは学生ですか。' }
      ],
      examples: [
        { t: 'すずきさんは学生ですか。', r: 'すずき さん わ がくせい です か。', e: 'Is Mr Suzuki a student?' },
        { t: 'マリアさんは先生ですか。', r: 'まりあ さん わ せんせい です か。', e: 'Is Maria a teacher?' },
        { t: 'あなたは日本人ですか。', r: 'あなた わ にほん じん です か。', e: 'Are you Japanese?' },
        { t: 'やまださんは日本人ですか。', r: 'やまだ さん わ にほん じん です か。', e: 'Is Ms Yamada Japanese?' }
      ],
      mistakes: [
        { wrong: 'すずきさんは学生か。', right: 'すずきさんは学生ですか。', why: 'か goes after です, not in its place. Without です the question sounds blunt.' }
      ],
      patterns: ['か']
    },
    {
      slug: 'hai-iie',
      title: 'はい / いいえ',
      pattern: 'はい / いいえ + sentence',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Yes and no, followed by the answer.',
      explanation: `Someone asks you, すずきさんは学生ですか。 You know the answer. You want to say it.

か asks. **はい** and **いいえ** answer. はい means "yes, that is right". いいえ means "no, that is not right". Either one is followed by the sentence you already know how to build: はい、学生です。 or いいえ、学生じゃありません。 The first half agrees or disagrees. The second half says what is true.

The short answers are also worth keeping. はい、そうです means "yes, that's so". いいえ、ちがいます means "no, that's wrong". You can learn them as two chunks.

Now every question from the last lesson can be answered, and a real exchange is possible. One person asks with か, the other answers with はい or いいえ and a full sentence.`,
      nuance: 'はい is often only "I am listening", not "I agree". In a long conversation you will hear it as a nod. いいえ is used less than the English "no": Japanese speakers often soften a refusal, so a flat いいえ can sound abrupt.',
      buildsOn: 'ka-question',
      bridge: 'か asks. はい and いいえ answer, followed by the sentence you already know how to build. The short answers are はい、そうです and いいえ、ちがいます.',
      before: { t: 'すずきさんは学生ですか。', r: 'すずき さん わ がくせい です か。', e: 'Is Mr Suzuki a student?' },
      after: { t: 'はい、学生です。', r: 'はい、 がくせい です。', e: 'Yes, he is a student.' },
      formations: [
        { attachesTo: 'sentence', rule: 'はい + 、 + statement', example: 'はい、学生です。' },
        { attachesTo: 'sentence', rule: 'いいえ + 、 + negative statement', example: 'いいえ、学生じゃありません。' }
      ],
      examples: [
        { t: 'はい、学生です。', r: 'はい、 がくせい です。', e: 'Yes, I am a student.' },
        { t: 'いいえ、学生じゃありません。', r: 'いいえ、 がくせい じゃ ありません。', e: 'No, I am not a student.' },
        { t: 'はい、そうです。', r: 'はい、 そう です。', e: 'Yes, that is right.' },
        { t: 'いいえ、ちがいます。', r: 'いいえ、 ちがいます。', e: 'No, that is wrong.' }
      ],
      mistakes: [
        { wrong: '学生ですか。(as the answer to a question)', right: 'はい、学生です。', why: 'か asks a question. To answer, say はい or いいえ and drop か.' },
        { wrong: 'いいえ、学生です。(meaning "No, I am not")', right: 'いいえ、学生じゃありません。', why: 'After いいえ, say the negative. 学生です says "I am".' }
      ],
      patterns: ['はい', 'いいえ']
    },
    {
      slug: 'sou-desu-ka',
      title: 'そうですか',
      pattern: 'そうですか',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Is that so?" or "Oh, I see."',
      explanation: `A new friend tells you she is a doctor. You did not know, and you want to show you heard her. A reply of はい would be odd. She did not ask you anything.

You know か, which turns a statement into a question. そうです is "that is so", from the last lesson. Put the two together and you have **そうですか**. With a rising voice it asks a real question: "Is that so?" With a falling voice it asks nothing. It means "Oh, I see." The words do not change, only the tune does.

That second use is very common. It is the way a listener says "go on, I'm following you". You can say it when you hear any piece of news, big or small.

Now you can keep a conversation going without having anything to add. This is how listeners show they are listening in Japanese.`,
      nuance: 'Tone does the work. Rising, そうですか is real surprise or a real question. Falling, it is a neutral acknowledgement. Said flatly and too quickly it can sound bored, so say it warmly.',
      buildsOn: 'ka-question',
      bridge: 'か with a rising voice asks a real question. そうですか with a falling voice asks nothing: it means "oh, I see".',
      before: { t: '学生ですか。', r: 'がくせい です か。', e: 'Are you a student?' },
      after: { t: 'そうですか。', r: 'そう です か。', e: 'Oh, I see.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'そう + です + か', example: 'そうですか。' }
      ],
      examples: [
        { t: 'そうですか。', r: 'そう です か。', e: 'Oh, I see. (falling voice)' },
        { t: 'はい、そうです。', r: 'はい、 そう です。', e: 'Yes, that is so.' },
        { t: 'ケンさんは学生です。そうですか。', r: 'けん さん わ がくせい です。 そう です か。', e: 'Ken is a student. Oh, I see.' }
      ],
      mistakes: [
        { wrong: 'そうですか。(as the answer to a yes or no question)', right: 'はい、そうです。', why: 'そうですか reacts to news. To answer a question, say はい、そうです.' }
      ],
      patterns: ['そうですか']
    },
    {
      slug: 'subject-drop',
      title: 'Leaving things out',
      pattern: '(Topic は) + Noun + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Drop what both people already understand.',
      explanation: `You have been saying わたしは学生です every time. It is correct, and it is exhausting. After the third わたしは you sound as if you are shouting your own name.

You know は sets the topic. Once it is set, it does not have to be set again. If both of you know that the talk is about you, say 学生です and leave out わたしは. The sentence is complete without it, and it sounds more natural.

The idea is simple: anything both speakers already understand is dropped, above all わたし and あなた. A question like 学生ですか is understood as "are you a student?", because who else would it be about? The answer はい、学生です is understood as "yes, I am".

This is not laziness. Spoken Japanese is full of sentences with the obvious left out. It is the normal, polite way to talk.`,
      nuance: 'Repeating わたしは in every sentence can sound as if you are contrasting yourself with someone else. Keep it when you introduce yourself, or when you really mean "I, not you". Otherwise leave it out.',
      buildsOn: 'wa-particle',
      bridge: 'は names the topic once. After that, repeating it sounds heavy. Anything both speakers understand is dropped, above all わたし and あなた.',
      before: { t: 'はい、わたしは学生です。', r: 'はい、 わたし わ がくせい です。', e: 'Yes, I am a student.' },
      after: { t: 'はい、学生です。', r: 'はい、 がくせい です。', e: 'Yes, I am a student.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Leave out the topic when both people know it', example: '学生です。' }
      ],
      examples: [
        { t: '学生ですか。', r: 'がくせい です か。', e: 'Are you a student?' },
        { t: 'はい、学生です。', r: 'はい、 がくせい です。', e: 'Yes, I am a student.' },
        { t: 'わたしはマリアです。学生です。', r: 'わたし わ まりあ です。 がくせい です。', e: 'I am Maria. I am a student.' },
        { t: 'いいえ、先生じゃありません。', r: 'いいえ、 せんせい じゃ ありません。', e: 'No, I am not a teacher.' }
      ],
      mistakes: [
        { wrong: 'はい、わたしは学生です。わたしは先生じゃありません。わたしは日本人じゃありません。', right: 'はい、学生です。先生じゃありません。日本人じゃありません。', why: 'は already set the topic once. Say it again and again and the speech sounds heavy.' }
      ],
      patterns: []
    },
    {
      slug: 'mo-particle',
      title: 'も (also)',
      pattern: 'Noun + も',
      category: 'particle',
      register: 'polite',
      meaningShort: '"Also", "too": replaces は.',
      explanation: `Maria says she is a student. You are a student too, and you want to say so without repeating the whole sentence.

You know わたしは学生です. は sets a new topic. **も** takes the place of は when the same thing is true of this topic as well: わたしも学生です. "I am a student too." Swap one small word, and the sentence now says "also".

も sits where は sat. It does not stack on top: わたしはも is wrong. It replaces は. So the word order never changes, and the rest of the sentence stays exactly as before.

You can now agree with someone in a single breath. マリアさんは学生です。わたしも学生です。 Two sentences, one connected idea, and it sounds friendly.`,
      nuance: 'も can also join a negative: わたしも学生じゃありません, "I am not a student either". The rest of the sentence stays the same, and も still stands where は would be.',
      buildsOn: 'wa-particle',
      bridge: 'は sets a new topic. も takes the place of は when the same thing is true of this topic too.',
      before: { t: 'わたしは学生です。', r: 'わたし わ がくせい です。', e: 'I am a student.' },
      after: { t: 'わたしも学生です。', r: 'わたし も がくせい です。', e: 'I am a student too.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + も + Noun + です', example: 'わたしも学生です。' }
      ],
      examples: [
        { t: 'わたしも学生です。', r: 'わたし も がくせい です。', e: 'I am a student too.' },
        { t: 'すずきさんも先生です。', r: 'すずき さん も せんせい です。', e: 'Mr Suzuki is a teacher too.' },
        { t: 'あなたも日本人ですか。', r: 'あなた も にほん じん です か。', e: 'Are you Japanese too?' },
        { t: 'マリアさんも学生じゃありません。', r: 'まりあ さん も がくせい じゃ ありません。', e: 'Maria is not a student either.' }
      ],
      mistakes: [
        { wrong: 'わたしはも学生です。', right: 'わたしも学生です。', why: 'も takes the place of は. They do not sit side by side.' }
      ],
      patterns: ['も']
    }
  ]
}

export default chapter
