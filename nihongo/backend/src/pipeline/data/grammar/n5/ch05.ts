import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 5,
  title: 'Describing things',
  arc: 'You can name things, but you can\'t say what they are like.',
  lessons: [
    {
      slug: 'i-adjective',
      title: 'い-adjectives',
      pattern: 'Adjective in い + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Words like 高い that describe, and end in い.',
      explanation: `You are holding a book in a shop, and you want to say it is expensive. これは本です names it. It does not say what the book is like.

You know a noun needs です to become a sentence: 本です. Some words need nothing. **高い** means "expensive", and it is already a full predicate. この本は高い is a complete thought. です is added afterwards, only for politeness: この本は高いです. "This book is expensive."

That is the whole difference, and it drives this chapter. A noun needs です to say anything. An い-adjective says it alone, and です only makes it polite. These words end in い, and the い belongs to the word: 安い, 大きい, 新しい.

You can now say what a thing is like, in the same frame as before: topic, は, a word that says something about it.`,
      nuance: 'The い is part of the adjective and does not come off in this form: 高いです is right and 高です is wrong. Later you will see that this same い is what changes when the sentence turns negative or past.',
      buildsOn: 'desu',
      bridge: 'A noun needs です to become a sentence. An い-adjective is already a full predicate, and です only adds politeness. That one difference drives the rest of this chapter.',
      before: { t: 'これは本です。', r: 'これ わ ほん です。', e: 'This is a book.' },
      after: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'Topic + は + い-adjective + です', example: 'この本は高いです。' }
      ],
      examples: [
        { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
        { t: 'あの車は安いです。', r: 'あの くるま わ やすい です。', e: 'That car is cheap.' },
        { t: 'あの学校は大きいです。', r: 'あの がっこう わ おおきい です。', e: 'That school is big.' },
        { t: 'この本は新しいです。', r: 'この ほん わ あたらしい です。', e: 'This book is new.' }
      ],
      mistakes: [
        { wrong: 'この本は高です。', right: 'この本は高いです。', why: 'The い belongs to the adjective. です follows it and does not replace it.' }
      ],
      patterns: []
    },
    {
      slug: 'i-adj-modifying',
      title: 'い-adjective + noun',
      pattern: 'い-adjective + Noun',
      category: 'construction',
      register: 'polite',
      meaningShort: 'An adjective straight in front of a noun describes it.',
      explanation: `You want to point at a book and say "an expensive book", and then say something else about it. 高いです ends a sentence. It will not sit in front of a noun that way.

You know この本は高いです: the adjective says something about the topic. Take the adjective and put it straight in front of the noun, with nothing in between: 高い本. "An expensive book." The adjective describes the noun, and the noun stays where it was.

The word does not change shape. 高い at the end of a sentence and 高い in front of 本 are the same 高い. これは高い本です. "This is an expensive book."

You can now describe a noun before you name it: a small bag, an old school, a new car.`,
      nuance: 'Think of it as the same kind of stacking you did with の. The thing you are really talking about is always last. 高い本 is a kind of book. 本の高い makes no sense.',
      buildsOn: 'i-adjective',
      bridge: 'At the end of a sentence the adjective says something about the topic. Placed straight in front of a noun, with nothing in between, it describes that noun.',
      before: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      after: { t: 'これは高い本です。', r: 'これ わ たかい ほん です。', e: 'This is an expensive book.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective + Noun', example: '高い本' }
      ],
      examples: [
        { t: 'これは高い本です。', r: 'これ わ たかい ほん です。', e: 'This is an expensive book.' },
        { t: 'あれは新しい車です。', r: 'あれ わ あたらしい くるま です。', e: 'That is a new car.' },
        { t: 'それは大きいかばんです。', r: 'それ わ おおきい かばん です。', e: 'That is a big bag.' },
        { t: '古い学校です。', r: 'ふるい がっこう です。', e: 'It is an old school.' }
      ],
      mistakes: [
        { wrong: 'これは高いです本です。', right: 'これは高い本です。', why: 'In front of a noun the adjective has no です. です only closes a sentence.' }
      ],
      patterns: []
    },
    {
      slug: 'i-adj-negative',
      title: '〜くないです',
      pattern: 'い-adjective (い → くない) + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The negative of an い-adjective: "is not".',
      explanation: `A friend says the book must be expensive. It is not, and you want to say so.

You know 高いです. Nouns say "not" by changing です to じゃありません. An い-adjective is different: the adjective itself changes. The final い becomes **くない**: 高い becomes 高くない. です stays on the end for politeness: この本は高くないです. "This book is not expensive."

So the "not" lives inside the adjective, and です has no part in it. This is why 高いじゃありません is wrong. です and じゃありません belong to nouns. The adjective has its own way to deny.

Now you can say "not" about anything you can describe: not big, not new, not cheap.`,
      nuance: 'くない is formed the same way every time: take off い, add くない. There is one exception, which gets its own lesson. You will also hear 高くありません. It means the same and is a little more formal.',
      buildsOn: 'i-adjective',
      bridge: 'Nouns say "not" by changing です. An い-adjective changes itself: い becomes くない and です stays. Never 高いじゃありません.',
      before: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      after: { t: 'この本は高くないです。', r: 'この ほん わ たかくない です。', e: 'This book is not expensive.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: い → くない, then + です', example: '高くないです。' }
      ],
      examples: [
        { t: 'この本は高くないです。', r: 'この ほん わ たかくない です。', e: 'This book is not expensive.' },
        { t: 'あの車は安くないです。', r: 'あの くるま わ やすくない です。', e: 'That car is not cheap.' },
        { t: 'あの学校は大きくないです。', r: 'あの がっこう わ おおきくない です。', e: 'That school is not big.' },
        { t: 'この本は新しくないです。', r: 'この ほん わ あたらしくない です。', e: 'This book is not new.' }
      ],
      mistakes: [
        { wrong: 'この本は高いじゃありません。', right: 'この本は高くないです。', why: 'じゃありません is for nouns. An い-adjective changes its own ending: い becomes くない.' }
      ],
      patterns: ['くないです']
    },
    {
      slug: 'ii-yoi',
      title: 'いい → よくない',
      pattern: 'いい → よくない',
      category: 'construction',
      register: 'polite',
      meaningShort: 'いい ("good") makes its negative from an older form, よい.',
      explanation: `You want to say that a book is good, and then that it is not good. いい is one of the most common words you will meet.

You know the rule: take off い, add くない. If you did that to いい you would get いくない. That is wrong. いい comes from an older word, **よい**, and in the negative it goes back to its old form: よくない. この本はいいです. "This book is good." この本はよくないです. "This book is not good."

So it is the same rule as any other い-adjective, applied to よい. In everyday speech you say いい, and in the negative the よ comes back.

Learn it once and use it every day. No other い-adjective does this.`,
      nuance: 'いい is the form you use for the plain positive. よい exists, but it sounds formal and old-fashioned. The よ shows up again when you go to the past: よかった.',
      buildsOn: 'i-adj-negative',
      bridge: 'Every い-adjective follows the くない rule but one. いい changes from its older form よい, so its negative is よくない.',
      before: { t: 'この本は高くないです。', r: 'この ほん わ たかくない です。', e: 'This book is not expensive.' },
      after: { t: 'この本はよくないです。', r: 'この ほん わ よくない です。', e: 'This book is not good.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'いい → よくない', example: 'よくないです。' }
      ],
      examples: [
        { t: 'これはいい本です。', r: 'これ わ いい ほん です。', e: 'This is a good book.' },
        { t: 'この本はよくないです。', r: 'この ほん わ よくない です。', e: 'This book is not good.' },
        { t: 'あれはいい学校です。', r: 'あれ わ いい がっこう です。', e: 'That is a good school.' },
        { t: 'あの車はよくないです。', r: 'あの くるま わ よくない です。', e: 'That car is not good.' }
      ],
      mistakes: [
        { wrong: 'この本はいくないです。', right: 'この本はよくないです。', why: 'いい is the one exception. Its negative comes from the old form よい, so it is よくない.' }
      ],
      patterns: ['よくない']
    },
    {
      slug: 'i-adj-past',
      title: '〜かったです',
      pattern: 'い-adjective (い → かった) + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The past of an い-adjective: "was".',
      explanation: `It was cold yesterday, and you want to say so. You have きのう, and you have でした for nouns.

You know きのうは休みでした: for a noun, the past sits on です. An い-adjective is different. It carries its own past. The final い becomes **かった**: 寒い becomes 寒かった. です stays on the end for politeness: きのうは寒かったです. "Yesterday was cold."

Never put でした after an い-adjective: 寒いでした is wrong. The adjective has already done that job, and です is left alone, as it was in the negative.

Now you can look back and say what something was like. いい goes through the same change from the older form: よかった.`,
      nuance: 'You can already see the pattern: for an い-adjective, every change happens to the い, and です stays still.',
      buildsOn: 'deshita',
      bridge: 'Nouns put the past on です. An い-adjective carries its own past: い becomes かった and です is left alone. Never 寒いでした. いい gives よかった.',
      before: { t: 'きのうは休みでした。', r: 'きのう わ やすみ でした。', e: 'Yesterday was a day off.' },
      after: { t: 'きのうは寒かったです。', r: 'きのう わ さむかった です。', e: 'Yesterday was cold.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: い → かった, then + です', example: '寒かったです。' }
      ],
      examples: [
        { t: 'きのうは寒かったです。', r: 'きのう わ さむかった です。', e: 'Yesterday was cold.' },
        { t: 'この本は高かったです。', r: 'この ほん わ たかかった です。', e: 'This book was expensive.' },
        { t: 'あの車は安かったです。', r: 'あの くるま わ やすかった です。', e: 'That car was cheap.' },
        { t: 'きのうはよかったです。', r: 'きのう わ よかった です。', e: 'Yesterday was good.' }
      ],
      mistakes: [
        { wrong: 'きのうは寒いでした。', right: 'きのうは寒かったです。', why: 'でした is for nouns. An い-adjective puts the past on itself: い becomes かった.' }
      ],
      patterns: ['かったです']
    },
    {
      slug: 'i-adj-negative-past',
      title: '〜くなかったです',
      pattern: 'い-adjective (い → くなかった) + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The negative past of an い-adjective: "was not".',
      explanation: `The book was not expensive, and you want to say that. You can say "not expensive" and you can say "was expensive". You need both together.

You know 高くない, "is not expensive". Look at its ending: くない ends in い. That means it is itself an い-adjective, and it takes the past the same way as any other. Take off the final い and add かった: くない becomes **くなかった**. この本は高くなかったです. "This book was not expensive."

You are not learning a new rule. You are applying the past rule to a word that already carries the negative. Say 高くない first, and then turn that into the past.

Now the four forms of an い-adjective are complete: is, is not, was, was not.`,
      nuance: 'Say it in two steps if you get lost: 高い, 高くない, 高くなかった. The past always lands on the very end of the adjective.',
      buildsOn: 'i-adj-negative',
      bridge: 'くない itself ends in い, so it takes the past the same way as any い-adjective.',
      before: { t: 'この本は高くないです。', r: 'この ほん わ たかくない です。', e: 'This book is not expensive.' },
      after: { t: 'この本は高くなかったです。', r: 'この ほん わ たかくなかった です。', e: 'This book was not expensive.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: い → くなかった, then + です', example: '寒くなかったです。' }
      ],
      examples: [
        { t: 'きのうは寒くなかったです。', r: 'きのう わ さむくなかった です。', e: 'Yesterday was not cold.' },
        { t: 'この本は高くなかったです。', r: 'この ほん わ たかくなかった です。', e: 'This book was not expensive.' },
        { t: 'あの車は安くなかったです。', r: 'あの くるま わ やすくなかった です。', e: 'That car was not cheap.' },
        { t: 'あの学校は大きくなかったです。', r: 'あの がっこう わ おおきくなかった です。', e: 'That school was not big.' }
      ],
      mistakes: [
        { wrong: 'きのうは寒くないでした。', right: 'きのうは寒くなかったです。', why: 'The past goes on the ない part: ない becomes なかった. でした is not used after an い-adjective.' }
      ],
      patterns: ['くなかったです']
    },
    {
      slug: 'na-adjective',
      title: 'な-adjectives',
      pattern: 'な-adjective + です',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The second kind of adjective: it leans on です like a noun.',
      explanation: `You want to say a friend is well. 元気 means "healthy, lively", and it does not end in い. It does not behave like 高い.

You know a noun needs です: 学生です. The second kind of adjective works the same way. **元気** does not change at all. It leans on です exactly as a noun does: ケンさんは元気です. "Ken is well." Compare ケンさんは学生です. The shape is identical.

These words are called な-adjectives, for a reason you will see in the next lesson. For the moment, treat them as nouns that mean something about a person or a thing: 元気, 有名, 親切.

You now have both kinds of adjective. い-adjectives carry their own endings. な-adjectives lean on です, as nouns do.`,
      nuance: 'Nothing about a な-adjective changes when you move through negative or past. The change falls on です, as it does for nouns. The checking question is always: does the word end in い and change, or does it stay and lean on です?',
      buildsOn: 'desu',
      bridge: 'The second kind of adjective does not change at all. It leans on です exactly as a noun does.',
      before: { t: 'ケンさんは学生です。', r: 'けん さん わ がくせい です。', e: 'Ken is a student.' },
      after: { t: 'ケンさんは元気です。', r: 'けん さん わ げんき です。', e: 'Ken is well.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'Topic + は + な-adjective + です', example: 'ケンさんは元気です。' }
      ],
      examples: [
        { t: 'ケンさんは元気です。', r: 'けん さん わ げんき です。', e: 'Ken is well.' },
        { t: 'すずきさんは親切です。', r: 'すずき さん わ しんせつ です。', e: 'Mr Suzuki is kind.' },
        { t: 'マリアさんは有名です。', r: 'まりあ さん わ ゆうめい です。', e: 'Maria is famous.' },
        { t: 'あの学校は有名です。', r: 'あの がっこう わ ゆうめい です。', e: 'That school is famous.' }
      ],
      mistakes: [
        { wrong: 'ケンさんは元気。', right: 'ケンさんは元気です。', why: 'Like a noun, a な-adjective needs です to finish a polite sentence.' },
        { wrong: 'ケンさんは元気いです。', right: 'ケンさんは元気です。', why: '元気 is not an い-adjective. Do not add い.' }
      ],
      patterns: []
    },
    {
      slug: 'na-adj-modifying',
      title: 'な-adjective + noun',
      pattern: 'な-adjective + な + Noun',
      category: 'construction',
      register: 'polite',
      meaningShort: 'A な-adjective needs な to join a noun.',
      explanation: `You want to say "a famous school", and then say something about it. 有名です ends a sentence, and in front of a noun it does not fit.

You know an い-adjective touches its noun directly: 高い本. A な-adjective needs a small bridge, and the bridge is **な**: 有名な学校. "A famous school." The word stays the same, and な comes after it and before the noun.

That is where the name comes from. な-adjective means "the adjective that takes な". You will see it every time you place one before a noun: 親切な人, 元気な人.

So now both kinds of adjective can sit in front of a noun. い-adjectives go straight on, and な-adjectives bring な.`,
      nuance: 'Two common な-adjectives end in い: きれい "pretty, clean" and きらい "disliked". Nothing in the spelling warns you, so learn them as exceptions: きれいな, きらいな.',
      buildsOn: 'i-adj-modifying',
      bridge: 'An い-adjective touches its noun directly. A な-adjective needs な in between, which is where the name comes from. きれい and きらい end in い but are な-adjectives.',
      before: { t: 'これは高い本です。', r: 'これ わ たかい ほん です。', e: 'This is an expensive book.' },
      after: { t: 'これはきれいな本です。', r: 'これ わ きれい な ほん です。', e: 'This is a pretty book.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective + な + Noun', example: 'きれいな本' }
      ],
      examples: [
        { t: 'これはきれいな本です。', r: 'これ わ きれい な ほん です。', e: 'This is a pretty book.' },
        { t: 'あれは有名な学校です。', r: 'あれ わ ゆうめい な がっこう です。', e: 'That is a famous school.' },
        { t: 'ここはきれいな町です。', r: 'ここ わ きれい な まち です。', e: 'This is a pretty town.' },
        { t: 'すずきさんは親切な先生です。', r: 'すずき さん わ しんせつ な せんせい です。', e: 'Mr Suzuki is a kind teacher.' }
      ],
      mistakes: [
        { wrong: 'これは有名本です。', right: 'これは有名な本です。', why: 'Unlike an い-adjective, a な-adjective needs な before the noun.' }
      ],
      patterns: ['な']
    },
    {
      slug: 'na-adj-negative',
      title: 'な-adjectives: not, was, was not',
      pattern: 'な-adjective + じゃありません / でした / じゃありませんでした',
      category: 'construction',
      register: 'polite',
      meaningShort: 'A な-adjective takes every noun ending: is not, was, was not.',
      explanation: `Yesterday a friend was not well. You want to say how things were and how they were not, and the word you need is 元気.

You know what a noun can do with its ending. 学生じゃありません is "is not". 休みでした is "was". 休みじゃありませんでした is "was not". You also know that a な-adjective leans on です exactly as a noun does: 元気です.

So it takes every one of those endings, and the adjective itself never changes. 元気じゃありません. "(He) is not well." 元気でした. "(He) was well." 元気じゃありませんでした. "(He) was not well." あの学校は有名じゃありません. "That school is not famous."

Both kinds of adjective now have all four forms. い-adjectives change their own ending. な-adjectives leave it alone and let the noun endings do the work.`,
      nuance: 'The longer written form, ではありません, works the same. Do not mix the two systems: 寒かったです for an い-adjective, but 元気でした for a な-adjective, and never 元気かったです or 高いじゃありません.',
      buildsOn: 'ja-arimasen-deshita',
      bridge: 'A noun stacks every ending: じゃありません, でした, じゃありませんでした. A な-adjective leans on です like a noun, so it takes them all.',
      before: { t: 'きのうは休みじゃありませんでした。', r: 'きのう わ やすみ じゃ ありません でした。', e: 'Yesterday was not a day off.' },
      after: { t: 'きのうは元気じゃありませんでした。', r: 'きのう わ げんき じゃ ありません でした。', e: 'I was not well yesterday.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective + じゃありません', example: '有名じゃありません。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + でした', example: '元気でした。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + じゃありませんでした', example: '元気じゃありませんでした。' }
      ],
      examples: [
        { t: 'あの学校は有名じゃありません。', r: 'あの がっこう わ ゆうめい じゃ ありません。', e: 'That school is not famous.' },
        { t: 'きのうは元気でした。', r: 'きのう わ げんき でした。', e: 'I was well yesterday.' },
        { t: 'すずきさんは親切でした。', r: 'すずき さん わ しんせつ でした。', e: 'Mr Suzuki was kind.' },
        { t: 'ケンさんは元気じゃありませんでした。', r: 'けん さん わ げんき じゃ ありません でした。', e: 'Ken was not well.' }
      ],
      mistakes: [
        { wrong: 'この町はきれくないです。', right: 'この町はきれいじゃありません。', why: 'きれい ends in い, but it is a な-adjective. It says "not" the way a noun does.' },
        { wrong: 'ケンさんは元気くないです。', right: 'ケンさんは元気じゃありません。', why: 'くない is for い-adjectives. A な-adjective denies the way a noun does.' },
        { wrong: 'ケンさんは元気かったです。', right: 'ケンさんは元気でした。', why: 'かった is for い-adjectives. A な-adjective takes the past on です, as a noun does.' }
      ],
      patterns: []
    },
    {
      slug: 'totemo',
      title: 'とても',
      pattern: 'とても + Adjective',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"Very": turns an adjective up.',
      explanation: `You want to say the book is not only expensive but very expensive. 高いです is flat.

You know 高いです says it is expensive. **とても** in front turns it up: この本はとても高いです. "This book is very expensive." The adjective is exactly what it was, and とても sits in front of it like a volume dial.

It works with both kinds of adjective. とても大きいです for an い-adjective, とても元気です for a な-adjective. It does not change either form, and it does not take a particle.

Now you can say how much, not only what. Adjectives stop being flat.`,
      nuance: 'とても is for the positive. In the negative it sounds odd, and a different word does that job, which is the next lesson. In casual speech you will also hear とっても, which is the same word said with more feeling.',
      buildsOn: 'i-adjective',
      bridge: 'An adjective on its own is flat. とても in front turns it up.',
      before: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      after: { t: 'この本はとても高いです。', r: 'この ほん わ とても たかい です。', e: 'This book is very expensive.' },
      formations: [
        { attachesTo: 'adjective', rule: 'とても + Adjective', example: 'とても高い' }
      ],
      examples: [
        { t: 'この本はとても高いです。', r: 'この ほん わ とても たかい です。', e: 'This book is very expensive.' },
        { t: 'あの車はとても安いです。', r: 'あの くるま わ とても やすい です。', e: 'That car is very cheap.' },
        { t: 'あの学校はとても大きいです。', r: 'あの がっこう わ とても おおきい です。', e: 'That school is very big.' },
        { t: 'ケンさんはとても元気です。', r: 'けん さん わ とても げんき です。', e: 'Ken is very well.' }
      ],
      mistakes: [
        { wrong: 'この本は高いとてもです。', right: 'この本はとても高いです。', why: 'とても goes in front of the word it turns up, not after it.' }
      ],
      patterns: ['とても']
    },
    {
      slug: 'amari',
      title: 'あまり〜ない',
      pattern: 'あまり + negative',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"Not very": softens a negative.',
      explanation: `The book is a little expensive, but not very. 高くないです flatly denies it, and that is more than you mean.

You know とても turns an adjective up. **あまり** softens a negative to "not very": この本はあまり高くないです. "This book is not very expensive." You are not denying it completely. You are saying it is below the mark.

あまり always needs a negative after it. あまり高いです is not a sentence. The word waits for くない or じゃありません to arrive. It works the same with both kinds of adjective.

Now you have a soft "no" for describing things: not very big, not very well, not very cheap.`,
      nuance: 'あまり is a gentle way of disagreeing, and it is usually preferred to a flat くない when you talk about people. あまり元気じゃありません sounds kinder than 元気じゃありません.',
      buildsOn: 'i-adj-negative',
      bridge: 'とても strengthens a positive. あまり softens a negative to "not very", and it always needs the negative form after it.',
      before: { t: 'この本は高くないです。', r: 'この ほん わ たかくない です。', e: 'This book is not expensive.' },
      after: { t: 'この本はあまり高くないです。', r: 'この ほん わ あまり たかくない です。', e: 'This book is not very expensive.' },
      formations: [
        { attachesTo: 'adjective', rule: 'あまり + negative adjective', example: 'あまり高くない' }
      ],
      examples: [
        { t: 'この本はあまり高くないです。', r: 'この ほん わ あまり たかくない です。', e: 'This book is not very expensive.' },
        { t: 'あの車はあまり安くないです。', r: 'あの くるま わ あまり やすくない です。', e: 'That car is not very cheap.' },
        { t: 'すずきさんはあまり元気じゃありません。', r: 'すずき さん わ あまり げんき じゃ ありません。', e: 'Mr Suzuki is not very well.' },
        { t: 'あの学校はあまり有名じゃありません。', r: 'あの がっこう わ あまり ゆうめい じゃ ありません。', e: 'That school is not very famous.' }
      ],
      mistakes: [
        { wrong: 'この本はあまり高いです。', right: 'この本はあまり高くないです。', why: 'あまり needs a negative after it. Without one the sentence is incomplete.' }
      ],
      patterns: ['あまり']
    },
    {
      slug: 'zenzen',
      title: 'ぜんぜん〜ない',
      pattern: 'ぜんぜん + negative',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"Not at all": the strongest negative.',
      explanation: `You asked if the book was expensive. Not at all, you say. あまり is too weak, because it only says "not very".

You know あまり softens a negative to "not very". **ぜんぜん** goes the other way, all the way to "not at all": この本はぜんぜん高くないです. "This book is not expensive at all." It stands in the same place as あまり, in front of the negative.

Like あまり it needs the negative after it. ぜんぜん高いです is not a sentence in careful Japanese.

You now have three steps on the same ladder: とても, あまり, ぜんぜん. Very, not very, not at all.`,
      nuance: 'In casual speech young people now use ぜんぜん with a positive for emphasis, as in ぜんぜんいい. In the polite speech of a textbook, and in any exam, it needs the negative.',
      buildsOn: 'amari',
      bridge: 'あまり is "not very". ぜんぜん goes all the way to "not at all", and it needs the negative as well.',
      before: { t: 'この本はあまり高くないです。', r: 'この ほん わ あまり たかくない です。', e: 'This book is not very expensive.' },
      after: { t: 'この本はぜんぜん高くないです。', r: 'この ほん わ ぜんぜん たかくない です。', e: 'This book is not expensive at all.' },
      formations: [
        { attachesTo: 'adjective', rule: 'ぜんぜん + negative adjective', example: 'ぜんぜん高くない' }
      ],
      examples: [
        { t: 'この本はぜんぜん高くないです。', r: 'この ほん わ ぜんぜん たかくない です。', e: 'This book is not expensive at all.' },
        { t: 'ケンさんはぜんぜん元気じゃありません。', r: 'けん さん わ ぜんぜん げんき じゃ ありません。', e: 'Ken is not well at all.' },
        { t: 'あの学校はぜんぜん大きくないです。', r: 'あの がっこう わ ぜんぜん おおきくない です。', e: 'That school is not big at all.' },
        { t: 'きのうはぜんぜん寒くなかったです。', r: 'きのう わ ぜんぜん さむくなかった です。', e: 'Yesterday was not cold at all.' }
      ],
      mistakes: [
        { wrong: 'この本はぜんぜん高いです。', right: 'この本はぜんぜん高くないです。', why: 'ぜんぜん needs a negative after it, as あまり does.' }
      ],
      patterns: ['ぜんぜん']
    },
    {
      slug: 'dou',
      title: 'どうですか',
      pattern: 'どう + ですか',
      category: 'expression',
      register: 'polite',
      meaningShort: '"How is it?": asks for a description.',
      explanation: `A friend has read a book, and you want to know what it was like. 何ですか would only ask what it is, and you can see that.

You know 何 asks for a noun, in the slot where the answer goes. **どう** asks for a description. この本はどうですか. "How is this book?" The sentence has the usual shape: topic, は, a question word, ですか.

The answer drops an adjective into the slot: この本は高いです, この本は有名です. Both kinds of adjective fit, because both answer "how is it?".

Now you can ask about almost anything: a book, a school, a day. How was it? How is it?`,
      nuance: 'どうですか also offers: コーヒーはどうですか, "how about a coffee?". The situation tells you which.',
      buildsOn: 'nan-desu-ka',
      bridge: '何 asks for a noun. どう asks for a description, so the answer is an adjective.',
      before: { t: 'これは何ですか。', r: 'これ わ なん です か。', e: 'What is this?' },
      after: { t: 'この本はどうですか。', r: 'この ほん わ どう です か。', e: 'How is this book?' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic + は + どう + ですか', example: 'この本はどうですか。' }
      ],
      examples: [
        { t: 'この本はどうですか。', r: 'この ほん わ どう です か。', e: 'How is this book?' },
        { t: 'あの学校はどうですか。', r: 'あの がっこう わ どう です か。', e: 'How is that school?' },
        { t: 'きのうはどうでしたか。', r: 'きのう わ どう でした か。', e: 'How was yesterday?' },
        { t: '日本語の先生はどうですか。', r: 'にほんご の せんせい わ どう です か。', e: 'What is your Japanese teacher like?' }
      ],
      mistakes: [
        { wrong: 'この本は何ですか。(asking what it is like)', right: 'この本はどうですか。', why: '何 asks what something is. To ask what it is like, use どう.' }
      ],
      patterns: ['どうですか']
    },
    {
      slug: 'donna',
      title: 'どんな',
      pattern: 'どんな + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: '"What sort of ___?": asks for a description of the noun.',
      explanation: `A friend has a new teacher. You want to know what that teacher is like. 何の先生ですか would give you a subject, such as "a Japanese teacher", and that is not what you want.

You know 何の asks for a label and gets a noun back: 日本語の先生. **どんな** asks what the noun is like, and gets an adjective back: どんな先生ですか. "What sort of teacher is he?" The answer is 親切な先生です. "A kind teacher."

The difference is what comes back. 何の only ever gets a label. どんな usually gets a description. They sit in the same place in front of a noun, and the reply tells you which you asked.

You can now ask what anything is like, whether it is a person, a place or a thing.`,
      nuance: 'The reply is usually a whole noun phrase with an adjective in front: 親切な先生, 高い本. That is why you learned that adjectives go in front of nouns first.',
      buildsOn: 'nan-no',
      bridge: '何の asks for a label and gets a noun back (日本語の本). どんな asks what it is like and gets an adjective back (おもしろい本).',
      before: { t: '何の本ですか。', r: 'なん の ほん です か。', e: 'What kind of book is it?' },
      after: { t: 'どんな本ですか。', r: 'どんな ほん です か。', e: 'What sort of book is it?' },
      formations: [
        { attachesTo: 'noun', rule: 'どんな + Noun + ですか', example: 'どんな本ですか。' }
      ],
      examples: [
        { t: 'どんな本ですか。', r: 'どんな ほん です か。', e: 'What sort of book is it?' },
        { t: 'どんな先生ですか。', r: 'どんな せんせい です か。', e: 'What sort of teacher is he?' },
        { t: 'どんな学校ですか。', r: 'どんな がっこう です か。', e: 'What sort of school is it?' },
        { t: 'すずきさんはどんな人ですか。', r: 'すずき さん わ どんな ひと です か。', e: 'What sort of person is Mr Suzuki?' }
      ],
      mistakes: [
        { wrong: '何の本ですか。おもしろい本です。', right: 'どんな本ですか。おもしろい本です。', why: '何の asks for a label. "Interesting" describes, and describing is what どんな asks for.' }
      ],
      patterns: ['どんな']
    },
    {
      slug: 'no-pronoun',
      title: 'の (one)',
      pattern: 'Adjective + の',
      category: 'particle',
      register: 'polite',
      meaningShort: 'の stands in for a noun after an adjective: "the new one".',
      explanation: `Two bags lie on the table. You want the new one, and saying 新しいかばん again is heavy.

You know わたしの on its own means "mine": the noun is left out and の stands where it was. The same の stands in for the noun after an adjective. 赤いの is "the red one", and 新しいの is "the new one". あの新しいのはケンさんのです. "That new one is Ken's."

The adjective is the same, and の only takes the noun's place. You have used this move once already, after a person. Now it works after a describing word.

With a な-adjective, the な stays: きれいなの. So you can pick things out by what they are like, and not only by who owns them.`,
      nuance: 'The の here has to point at a noun already clear from the situation, or already mentioned. It cannot stand for a person: use 人 for that.',
      buildsOn: 'no-mine',
      bridge: 'わたしの left the noun out after a person. The same の stands in for the noun after an adjective: "the red one". な-adjectives keep their な: きれいなの.',
      before: { t: 'これはわたしのです。', r: 'これ わ わたし の です。', e: 'This is mine.' },
      after: { t: 'これは赤いのです。', r: 'これ わ あかい の です。', e: 'This is the red one.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective + の', example: '新しいの' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + の', example: 'きれいなの' }
      ],
      examples: [
        { t: 'これは赤いのです。', r: 'これ わ あかい の です。', e: 'This is the red one.' },
        { t: 'あの新しいのはケンさんのです。', r: 'あの あたらしい の わ けん さん の です。', e: 'That new one is Ken\'s.' },
        { t: '大きいのはどれですか。', r: 'おおきい の わ どれ です か。', e: 'Which is the big one?' },
        { t: 'きれいなのはこれです。', r: 'きれい な の わ これ です。', e: 'The pretty one is this.' }
      ],
      mistakes: [
        { wrong: 'これは新しいです。(meaning "this is the new one")', right: 'これは新しいのです。', why: 'これは新しいです says this is new. To mean "the new one", add の.' },
        { wrong: 'これはきれいのです。', right: 'これはきれいなのです。', why: 'A な-adjective keeps its な in front of の.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
