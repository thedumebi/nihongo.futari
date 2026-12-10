import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 13,
  title: 'Counting things',
  arc: 'You can read numbers off clocks and price tags, but you can\'t yet count objects, people or hours.',
  lessons: [
    {
      slug: 'counter-tsu',
      title: '〜つ / いくつ',
      pattern: 'Noun + が / を + Number + つ',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The general counter: one thing, two things, three things.',
      explanation: `You are at a market and you want three apples, not apples in general. You can say that something exists, and you know numbers. You cannot yet put the two together.

You know りんごがあります. To say how many, put the number after the noun and its particle, with no particle of its own: りんごが三つあります. "There are three apples." Notice that 三つ is not followed by が. The が belongs to りんご.

**つ** is the general counter, the one that fits nearly anything. It uses the old native numbers: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, and とお for ten. Written, they are 一つ, 二つ, 三つ and so on. いくつ asks "how many?", and the answer goes in the same slot.

You can now count and ask for anything in a shop, which is most of what you need at first.`,
      nuance: 'つ runs from one to ten and then stops. Past ten, use the Chinese numbers on their own: 十一. Ten is とお, not じゅうつ. When you do not know which counter fits, つ is understood.',
      buildsOn: 'arimasu',
      bridge: 'You know りんごがあります. To say how many, put the number after the particle, with no particle of its own. つ is the general counter and uses the old numbers ひとつ to とお.',
      before: { t: 'りんごがあります。', r: 'りんご が あります。', e: 'There are apples.' },
      after: { t: 'りんごが三つあります。', r: 'りんご が みっつ あります。', e: 'There are three apples.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + Number + つ + あります', example: 'りんごが三つあります。' },
        { attachesTo: 'noun', rule: 'Noun + を + Number + つ + verb', example: 'りんごを二つください。' }
      ],
      examples: [
        { t: 'りんごが三つあります。', r: 'りんご が みっつ あります。', e: 'There are three apples.' },
        { t: 'りんごを二つください。', r: 'りんご お ふたつ ください。', e: 'Two apples, please.' },
        { t: 'りんごがいくつありますか。', r: 'りんご が いくつ あります か。', e: 'How many apples are there?' },
        { t: 'りんごを五つ食べました。', r: 'りんご お いつつ たべました。', e: 'I ate five apples.' }
      ],
      mistakes: [
        { wrong: 'りんごが三つがあります。', right: 'りんごが三つあります。', why: 'The number takes no particle of its own. が belongs to the noun and has already been used.' },
        { wrong: 'りんごが十つあります。', right: 'りんごがとおあります。', why: 'The old numbers stop at ten, and ten is とお.' }
      ],
      patterns: ['一つ', '二つ', '三つ', 'いくつ']
    },
    {
      slug: 'counter-nin',
      title: '〜人',
      pattern: 'Number + 人',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The counter for people.',
      explanation: `There are students in the room and you want to say how many. If you count them with つ, it sounds as though they were apples, and it is wrong.

You know りんごが三つあります, with the number after the noun and no particle of its own. People have their own counter, **人**. You know it from 日本人 and アメリカ人, where it means "person". After a number, it counts them: 学生が三人います. "There are three students."

The first two numbers are irregular. They are the old native numbers, surviving inside an otherwise Chinese-numbered counter: 一人 is ひとり and 二人 is ふたり. From three on it is regular: さんにん, よにん, ごにん. 何人 asks "how many people?" and reads なんにん.

Now you can count anyone: students in a class, friends at a table, guests at a party.`,
      nuance: 'Four people is よにん, not しにん. The two irregular readings, ひとり and ふたり, are the ones you will hear every day.',
      buildsOn: 'counter-tsu',
      bridge: 'The same slot, but people have their own counter. One and two are irregular, ひとり and ふたり, then さんにん onward.',
      before: { t: 'りんごが三つあります。', r: 'りんご が みっつ あります。', e: 'There are three apples.' },
      after: { t: '学生が三人います。', r: 'がくせい が さんにん います。', e: 'There are three students.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 人 (一人ひとり, 二人ふたり, then さんにん)', example: '三人' }
      ],
      examples: [
        { t: '学生が三人います。', r: 'がくせい が さんにん います。', e: 'There are three students.' },
        { t: '先生が一人います。', r: 'せんせい が ひとり います。', e: 'There is one teacher.' },
        { t: '友だちが四人います。', r: 'ともだち が よにん います。', e: 'I have four friends.' },
        { t: '学生が何人いますか。', r: 'がくせい が なんにん います か。', e: 'How many students are there?' }
      ],
      mistakes: [
        { wrong: '学生が三ついます。', right: '学生が三人います。', why: 'つ is for things. People have their own counter, 人.' },
        { wrong: '学生がににんいます。', right: '学生が二人います。', why: 'Two people is ふたり, never ににん.' }
      ],
      patterns: ['一人', '二人', '三人', '四人', '何人']
    },
    {
      slug: 'counter-mai',
      title: '〜枚',
      pattern: 'Number + 枚',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The counter for flat things.',
      explanation: `You are at the post office and you want three stamps. You could say 切手を三つください, and the clerk would understand you. But there is a counter that fits flat things better.

You know りんごを三つください, with つ as the general counter. Japanese counters classify things by shape. **枚** is the counter for flat things: paper, stamps, tickets, shirts, plates. 切手を三まいください. "Three stamps, please." The slot is the same, and the new piece is only the counter word.

枚 has no sound changes, which makes it the easiest of the shape counters. 一まい is いちまい, 二まい is にまい, 三まい is さんまい, and 何まい asks "how many?".

Now you can ask for flat things by their own counter, and it will sound a good deal more natural.`,
      nuance: 'Counters sort the world by shape. Flat is 枚. In the next lesson you will meet the counter for long, thin things. つ is understood when you are stuck, but it marks you as a beginner.',
      buildsOn: 'counter-tsu',
      bridge: 'つ counts anything. Flat things, such as paper, stamps, shirts and plates, are counted with 枚. No sound changes.',
      before: { t: 'りんごを三つください。', r: 'りんご お みっつ ください。', e: 'Three apples, please.' },
      after: { t: '切手を三まいください。', r: 'きって お さんまい ください。', e: 'Three stamps, please.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 枚', example: '三まい' }
      ],
      examples: [
        { t: '切手を三まいください。', r: 'きって お さんまい ください。', e: 'Three stamps, please.' },
        { t: 'シャツが二まいあります。', r: 'しゃつ が にまい あります。', e: 'There are two shirts.' },
        { t: 'ハンカチを一まいください。', r: 'はんかち お いちまい ください。', e: 'One handkerchief, please.' },
        { t: 'シャツが何まいありますか。', r: 'しゃつ が なんまい あります か。', e: 'How many shirts are there?' }
      ],
      mistakes: [
        { wrong: '切手を三つください。', right: '切手を三まいください。', why: 'つ is understood, but a stamp is flat, and flat things take 枚.' }
      ],
      patterns: ['一まい', '二まい', '三まい', '何まい']
    },
    {
      slug: 'counter-hon',
      title: '〜本',
      pattern: 'Number + 本',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The counter for long, thin things.',
      explanation: `Now you want pens, and a pen is not flat. It is long and thin. The counter for paper will not do.

You know 切手を三まいください. 枚 is for flat things. **本** is for long, thin ones: pens, umbrellas, bottles, trees, bananas. Notice that it is the same character as 本, "book". Here it is read ほん and counts shapes, not books. ペンを三本ください. "Three pens, please."

This counter shifts its first sound, depending on the number before it. 一本 is いっぽん, 二本 is にほん, 三本 is さんぼん, 六本 is ろっぽん, 八本 is はっぽん, 十本 is じゅっぽん. The rest are ほん: よんほん, ごほん, ななほん, きゅうほん. 何本 is なんぼん.

Now you can ask for pens, bottles and umbrellas, and you know that a counter can bend the sound of its number.`,
      nuance: 'The sound changes are regular once you have met them a few times: the ほん drops to ぽん after 一, 六, 八 and 十, and to ぼん after 三 and 何. Books themselves are not counted with 本, but with another counter that comes in the next lesson.',
      buildsOn: 'counter-mai',
      bridge: '枚 is for flat things, 本 for long thin ones. This counter shifts its first sound: いっぽん, にほん, さんぼん.',
      before: { t: '切手を三まいください。', r: 'きって お さんまい ください。', e: 'Three stamps, please.' },
      after: { t: 'ペンを三本ください。', r: 'ぺん お さんぼん ください。', e: 'Three pens, please.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 本 (いっぽん, にほん, さんぼん, よんほん, ごほん, ろっぽん)', example: '三本' }
      ],
      examples: [
        { t: 'ペンを三本ください。', r: 'ぺん お さんぼん ください。', e: 'Three pens, please.' },
        { t: 'ビールを一本ください。', r: 'びーる お いっぽん ください。', e: 'One bottle of beer, please.' },
        { t: 'かさが二本あります。', r: 'かさ が にほん あります。', e: 'There are two umbrellas.' },
        { t: 'ペンが何本ありますか。', r: 'ぺん が なんぼん あります か。', e: 'How many pens are there?' }
      ],
      mistakes: [
        { wrong: 'ペンを三まいください。', right: 'ペンを三本ください。', why: '枚 is for flat things. A pen is long and thin, so it takes 本.' },
        { wrong: 'ペンをさんほんください。', right: 'ペンを三本ください。', why: 'After three, ほん softens to ぼん: さんぼん.' }
      ],
      patterns: ['一本', '二本', '三本', '何本']
    },
    {
      slug: 'counter-others',
      title: '〜冊 / 〜台 / 〜匹 / 〜杯 / 〜個 / 〜階',
      pattern: 'Number + 冊 / 台 / 匹 / 杯 / 個 / 階',
      category: 'expression',
      register: 'polite',
      meaningShort: 'More counters: books, machines, small animals, cups, lumps, floors.',
      explanation: `You are in a book shop. Books are not flat in the way of paper, and they are not long and thin. They have a counter of their own, and so do cars, cats, cups and floors.

You know ペンを三本ください. Nothing in the grammar is new here. Every counter goes in the same slot: after the noun and its particle, with no particle of its own. Only the counter word changes. **冊** counts bound things, such as books and notebooks. **台** counts machines and vehicles: 車が二台あります. **匹** counts small animals, such as cats and dogs. **杯** counts cups and glasses. **個** counts small lumps: パンを三こください. **階** counts floors: 二階.

匹 and 杯 shift their sounds as 本 does: いっぴき, にひき, さんびき, and いっぱい, にはい, さんばい. 冊 and 個 and 階 shift a little too. Learn each as you meet it.

When you are stuck, つ is understood. Now you can count the things in a house, a shop or a street.`,
      nuance: 'Cats and dogs take 匹. Large animals such as cows take 頭, and birds 羽; you will not need them yet. Japan counts floors from the ground: 一階 is the ground floor.',
      buildsOn: 'counter-hon',
      bridge: 'Nothing new in the grammar: every counter goes in the same slot. 匹 and 杯 shift their sounds as 本 does. When you are stuck, つ is understood.',
      before: { t: 'ペンを三本ください。', r: 'ぺん お さんぼん ください。', e: 'Three pens, please.' },
      after: { t: 'コーヒーを二はいください。', r: 'こーひー お にはい ください。', e: 'Two cups of coffee, please.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 冊 / 台 / 匹 / 杯 / 個 / 階', example: '二はい' }
      ],
      examples: [
        { t: '本を二さつください。', r: 'ほん お に さつ ください。', e: 'Two books, please.' },
        { t: 'ねこが三びきいます。', r: 'ねこ が さん びき います。', e: 'There are three cats.' },
        { t: '車が二台あります。', r: 'くるま が にだい あります。', e: 'There are two cars.' },
        { t: 'コーヒーを二はいください。', r: 'こーひー お にはい ください。', e: 'Two cups of coffee, please.' },
        { t: 'トイレは二階です。', r: 'といれ わ にかい です。', e: 'The toilet is upstairs, on the first floor.' }
      ],
      mistakes: [
        { wrong: '車が二本あります。', right: '車が二台あります。', why: '本 is for long thin things. Machines and vehicles take 台.' },
        { wrong: 'ねこが二台います。', right: 'ねこが二ひきいます。', why: '台 is for machines. Small animals take 匹.' }
      ],
      patterns: ['冊', '台', '匹', '杯', '個', '階']
    },
    {
      slug: 'dake',
      title: '〜だけ',
      pattern: 'Noun / Amount + だけ',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Only: this much and no more.',
      explanation: `The shop assistant asks how many apples you want. You want exactly three, and you want her to know that three is all.

You know りんごが三つあります. It states the number. It does not say that there are no more. **だけ** after the number adds that: りんごが三つだけあります. "There are only three apples." The number comes first, and だけ sits straight behind it. Nothing else moves.

It works after plain nouns too, not only after amounts: わたしだけ行きます. "Only I will go." Put it behind whatever you want to limit.

Now you can say that this is all there is, and that you want only this much. The word is neutral. It does not say whether the amount is enough or too little.`,
      nuance: 'だけ is neutral about whether the amount is enough. It merely counts. The disappointed version comes in the next lesson. When だけ follows a noun, が and を may drop: ケンさんだけ来ました.',
      buildsOn: 'counter-tsu',
      bridge: '三つ states the number. だけ after it adds "and no more". It works after plain nouns too.',
      before: { t: 'りんごが三つあります。', r: 'りんご が みっつ あります。', e: 'There are three apples.' },
      after: { t: 'りんごが三つだけあります。', r: 'りんご が みっつ だけ あります。', e: 'There are only three apples.' },
      formations: [
        { attachesTo: 'amount', rule: 'Amount + だけ', example: '三つだけ' },
        { attachesTo: 'noun', rule: 'Noun + だけ', example: 'わたしだけ' }
      ],
      examples: [
        { t: 'りんごが三つだけあります。', r: 'りんご が みっつ だけ あります。', e: 'There are only three apples.' },
        { t: 'りんごを一つだけください。', r: 'りんご お ひとつ だけ ください。', e: 'One apple only, please.' },
        { t: 'ケンさんだけ来ました。', r: 'けん さん だけ きました。', e: 'Only Ken came.' },
        { t: '友だちが一人だけいます。', r: 'ともだち が ひとり だけ います。', e: 'I have only one friend.' }
      ],
      mistakes: [
        { wrong: 'りんごがだけ三つあります。', right: 'りんごが三つだけあります。', why: 'だけ goes straight behind the amount it limits.' }
      ],
      patterns: ['だけ']
    },
    {
      slug: 'shika-nai',
      title: '〜しか〜ません',
      pattern: 'Amount + しか + negative',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Only, with regret: it is less than you would like.',
      explanation: `You open your bag and there is one pen in it. You need three for the exam. You want to say that you have only that, and that it is not enough.

You know りんごが三つだけあります. だけ is neutral. **しか** sits in the same place, but it needs a negative verb, and it says that the amount is less than you would like: りんごが三つしかありません. "There are only three apples", and that is a pity. The word order is the same as with だけ. The negative at the end does the rest.

Notice the pair. しか gives "nothing except", and the negative closes the sentence: ペンが一本しかありません. "I have only one pen."

Now you can say that something is short, and that you wish it were more. Use it with the negative of any verb you know.`,
      nuance: 'だけ states a quantity, and しか regrets it. しか always needs a negative verb, and a positive verb after it is a mistake. が and を drop after しか: ケンさんしか来ませんでした.',
      buildsOn: 'dake',
      bridge: 'だけ is neutral. しか needs a negative verb and says the amount is less than you would like.',
      before: { t: 'りんごが三つだけあります。', r: 'りんご が みっつ だけ あります。', e: 'There are only three apples.' },
      after: { t: 'りんごが三つしかありません。', r: 'りんご が みっつ しか ありません。', e: 'There are only three apples, and that is too few.' },
      formations: [
        { attachesTo: 'amount', rule: 'Amount + しか + negative verb', example: '三つしかありません。' },
        { attachesTo: 'noun', rule: 'Noun + しか + negative verb', example: 'ケンさんしか来ませんでした。' }
      ],
      examples: [
        { t: 'りんごが三つしかありません。', r: 'りんご が みっつ しか ありません。', e: 'There are only three apples.' },
        { t: 'ペンが一本しかありません。', r: 'ぺん が いっぽん しか ありません。', e: 'There is only one pen.' },
        { t: '学生が一人しかいません。', r: 'がくせい が ひとり しか いません。', e: 'There is only one student.' },
        { t: 'パンを一つしか食べませんでした。', r: 'ぱん お ひとつ しか たべませんでした。', e: 'I ate only one piece of bread.' }
      ],
      mistakes: [
        { wrong: 'りんごが三つしかあります。', right: 'りんごが三つしかありません。', why: 'しか needs a negative verb. The negative is what carries the sense of "too few".' }
      ],
      patterns: ['しか']
    },
    {
      slug: 'zutsu',
      title: '〜ずつ',
      pattern: 'Amount + ずつ',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Each: the same amount to every one.',
      explanation: `You want both apples and tangerines, three of each. If you say りんごとみかんを三つください, the shop assistant will wonder whether you mean three in all.

You know りんごを三つください. 三つ is a total. **ずつ** after the amount hands out the same amount to each item: りんごとみかんを三つずつください. "Three of each, please." The amount comes first, and ずつ sits straight behind it. Nothing else moves.

It works with every counter you know: 二本ずつ, 一まいずつ, 一人ずつ. And it works with small amounts spread over time: 少しずつ is "little by little".

Now you can order a set of different things without saying the number twice.`,
      nuance: 'The total is three in the first sentence and six in the second. ずつ spreads the amount over each member, so it is always a sentence about a group, a list or a period. 少しずつ is the most common form.',
      buildsOn: 'counter-tsu',
      bridge: '三つ is a total. 三つずつ hands out the same amount to each one.',
      before: { t: 'りんごを三つください。', r: 'りんご お みっつ ください。', e: 'Three apples, please.' },
      after: { t: 'りんごとみかんを三つずつください。', r: 'りんご と みかん お みっつ ずつ ください。', e: 'Three apples and three tangerines, please.' },
      formations: [
        { attachesTo: 'amount', rule: 'Amount + ずつ', example: '三つずつ' }
      ],
      examples: [
        { t: 'りんごとみかんを三つずつください。', r: 'りんご と みかん お みっつ ずつ ください。', e: 'Three apples and three tangerines, please.' },
        { t: 'ペンを二本ずつください。', r: 'ぺん お にほん ずつ ください。', e: 'Two pens each, please.' },
        { t: 'りんごを一つずつ食べました。', r: 'りんご お ひとつ ずつ たべました。', e: 'We each ate one apple.' },
        { t: '少しずつ食べます。', r: 'すこし ずつ たべます。', e: 'I eat little by little.' }
      ],
      mistakes: [
        { wrong: 'りんごとみかんを三つください。(meaning "three of each")', right: 'りんごとみかんを三つずつください。', why: 'Without ずつ, 三つ is the total for both. ずつ makes it the amount for each.' }
      ],
      patterns: ['ずつ']
    },
    {
      slug: 'de-total',
      title: 'で (as a group, in total)',
      pattern: 'Number of people / Total + で',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the group or total an action is carried out with.',
      explanation: `You are going to the station with two friends. You want to say that the three of you go together. And you want to say that, all together, there are five of you.

You know バスで行きます. で marks what the action runs on: a bus, a tool, a language. A number of people works the same way. The group is what the action is carried out with: 三人で行きます. "The three of us will go." A single person fits too: 一人で食べました. "I ate alone." And a total: みんなで五人です. "We are five in all."

It is the same で stretched once more. The number sits in front of it, and nothing else moves.

Now you can say how many of you do something, and how many it comes to in total.`,
      nuance: 'で after a number says "as a group of this size" or "in this total". It is the natural way to say "alone": 一人で. To go with a particular person, use と: ケンさんと行きます.',
      buildsOn: 'de-means',
      bridge: 'で marks what an action runs on. A number of people or a total works the same way: 三人で, 一人で, みんなで.',
      before: { t: 'バスで行きます。', r: 'ばす で いきます。', e: 'I go by bus.' },
      after: { t: '三人で行きます。', r: 'さんにん で いきます。', e: 'The three of us will go.' },
      formations: [
        { attachesTo: 'number', rule: 'Number of people + で + verb', example: '三人で行きます。' },
        { attachesTo: 'number', rule: 'みんな / Total + で + amount', example: 'みんなで五人です。' }
      ],
      examples: [
        { t: '三人で行きます。', r: 'さんにん で いきます。', e: 'The three of us will go.' },
        { t: '一人で食べました。', r: 'ひとり で たべました。', e: 'I ate alone.' },
        { t: 'みんなで五人です。', r: 'みんな で ごにん です。', e: 'There are five of us in all.' },
        { t: '全部で三つです。', r: 'ぜんぶ で みっつ です。', e: 'It is three in all.' },
        { t: 'みんなで食べましょう。', r: 'みんな で たべましょう。', e: 'Let\'s all eat together.' }
      ],
      mistakes: [
        { wrong: '三人と行きます。(meaning "the three of us will go")', right: '三人で行きます。', why: '三人と行きます says you go with three other people. 三人で counts the group you are part of.' }
      ],
      patterns: []
    },
    {
      slug: 'mou-hitotsu',
      title: 'もう + amount',
      pattern: 'もう + Amount',
      category: 'adverb',
      register: 'polite',
      meaningShort: 'Another: that much again.',
      explanation: `The apple was good and you want another piece. You can say how many pieces you want, but you also want to say "again".

You know もう食べました. Before a past verb, もう means "already". Put もう in front of an amount instead of a verb, and it means "that much again": もう一つください. "One more, please." The word is the same. What follows it decides which meaning you hear.

A few come up all the time: もう一つ, "one more thing"; もう少し, "a little more"; もう一度, "one more time"; もう一杯, "one more cup".

Now you can ask for more at a table, and you will hear the same set of phrases from the person serving you.`,
      nuance: 'もう少し is also a polite way to ask for a bit more of something. Use もう一度 to ask for another go at something. In every case, it is the amount that follows.',
      buildsOn: 'mou',
      bridge: 'Before a past verb, もう means "already". Before an amount it means that much again: もう一つ, もう少し, もう一度.',
      before: { t: 'もう食べました。', r: 'もう たべました。', e: 'I have already eaten.' },
      after: { t: 'もう一つください。', r: 'もう ひとつ ください。', e: 'One more, please.' },
      formations: [
        { attachesTo: 'amount', rule: 'もう + Amount', example: 'もう一つ' }
      ],
      examples: [
        { t: 'もう一つください。', r: 'もう ひとつ ください。', e: 'One more, please.' },
        { t: 'もう少し食べます。', r: 'もう すこし たべます。', e: 'I will eat a little more.' },
        { t: 'もう一ぱい飲みませんか。', r: 'もう いっぱい のみません か。', e: 'Would you like another cup?' },
        { t: 'もう二まいください。', r: 'もう にまい ください。', e: 'Two more, please.' }
      ],
      mistakes: [
        { wrong: 'もうください。(meaning "one more, please")', right: 'もう一つください。', why: 'もう with no amount after it says nothing about "more". Add the amount.' }
      ],
      patterns: ['もう一つ', 'もう少し', 'もう一ぱい', 'もう二まい']
    },
    {
      slug: 'counter-jikan',
      title: '〜時間 / 〜日 / 〜週間 / 〜か月 / 〜年 (durations)',
      pattern: 'Number + 時間 / 日 / 週間 / か月 / 年',
      category: 'expression',
      register: 'polite',
      meaningShort: 'How long: lengths of time.',
      explanation: `You slept eight hours last night, and you want to say so. You know how to say that you sleep at eight o'clock. That is a different thing.

You know 八時にねます. 時 names a point on the clock, and it takes に. **時間** adds one character and measures a length of time: 八時間ねます. "I sleep for eight hours." A length of time takes no particle, and the number sits right in front of the verb.

The same slot holds the other units: 一日 and 二日 for days, 一週間 for weeks, 一か月 for months, 一年 for years. 何時間 asks "how many hours?" and どのくらい asks "how long?" in general.

Now you can say how long you did something, and ask how long someone did.`,
      nuance: 'The hour of the clock and the length of an hour differ by one character: 八時 is eight o\'clock and 八時間 is eight hours. 四時間 is よじかん, and 八時間 is はちじかん. For days, the readings are those of the calendar, 二日ふつか and 三日みっか, with one exception: one day is いちにち, not ついたち.',
      buildsOn: 'counter-ji',
      bridge: '時 is a point on the clock and takes に. 時間 is a length of time and takes no particle. どのくらい asks how long.',
      before: { t: '八時にねます。', r: 'はちじ に ねます。', e: 'I go to bed at eight.' },
      after: { t: '八時間ねます。', r: 'はちじかん ねます。', e: 'I sleep for eight hours.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 時間 / 日 / 週間 / か月 / 年 + verb', example: '八時間ねます。' }
      ],
      examples: [
        { t: '八時間ねます。', r: 'はちじかん ねます。', e: 'I sleep for eight hours.' },
        { t: '今日、三時間勉強しました。', r: 'きょう、 さんじかん べんきょう しました。', e: 'Today I studied for three hours.' },
        { t: '一週間休みました。', r: 'いっしゅうかん やすみました。', e: 'I took a week off.' },
        { t: 'どのくらいねますか。', r: 'どのくらい ねます か。', e: 'How long do you sleep?' },
        { t: '日本に何年いますか。', r: 'にほん に なんねん います か。', e: 'How many years will you be in Japan?' }
      ],
      mistakes: [
        { wrong: '八時間にねます。', right: '八時間ねます。', why: '時間 is a length, not a point on the clock. It takes no particle, unlike 八時に.' },
        { wrong: '八時ねます。(meaning "eight hours")', right: '八時間ねます。', why: '八時 is eight o\'clock. For eight hours, add 間.' }
      ],
      patterns: ['一時間', '二時間', '三時間', '八時間', '何時間', '一週間', '二週間', '一か月', '二か月']
    },
    {
      slug: 'gurai',
      title: '〜ぐらい / 〜くらい',
      pattern: 'Amount + ぐらい',
      category: 'particle',
      register: 'polite',
      meaningShort: 'About: an approximate amount or length.',
      explanation: `You do not remember exactly how long you slept. It was around eight hours, and that is what you want to say.

You know 八時ごろねます. ごろ loosens a point in time: "around eight o'clock". **ぐらい** does the same for an amount or a length: 八時間ぐらいねます. "I sleep about eight hours." Two things change here: the point becomes a length, and ごろ becomes ぐらい. Put ぐらい straight after the number, and the number goes soft.

It works with every counter and every unit you know: 三人ぐらい, 十本ぐらい, 一時間ぐらい. And the word in どのくらい, which you learned last lesson, is the same one: くらい is the other way of saying ぐらい.

Now you can be vague about numbers, which is how people usually speak.`,
      nuance: 'ぐらい and くらい mean the same and are used in the same way. ごろ never goes on a length: 八時間ごろ is wrong. ぐらい also loosens a clock time in speech: 八時ぐらいにねます.',
      buildsOn: 'goro',
      bridge: 'ごろ loosens a point in time. ぐらい loosens an amount or a length.',
      before: { t: '八時ごろねます。', r: 'はちじ ごろ ねます。', e: 'I go to bed around eight.' },
      after: { t: '八時間ぐらいねます。', r: 'はちじかん ぐらい ねます。', e: 'I sleep about eight hours.' },
      formations: [
        { attachesTo: 'amount', rule: 'Amount + ぐらい', example: '八時間ぐらい' }
      ],
      examples: [
        { t: '八時間ぐらいねます。', r: 'はちじかん ぐらい ねます。', e: 'I sleep about eight hours.' },
        { t: 'ペンが十本ぐらいあります。', r: 'ぺん が じゅっぽん ぐらい あります。', e: 'There are about ten pens.' },
        { t: '学生が三人ぐらいいます。', r: 'がくせい が さんにん ぐらい います。', e: 'There are about three students.' },
        { t: '一時間ぐらい休みました。', r: 'いちじかん ぐらい やすみました。', e: 'I rested for about an hour.' }
      ],
      mistakes: [
        { wrong: '八時間ごろねます。', right: '八時間ぐらいねます。', why: 'ごろ is for points in time. A length of time takes ぐらい.' }
      ],
      patterns: ['ぐらい']
    },
    {
      slug: 'counter-kai',
      title: '〜回',
      pattern: 'Number + 回',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The counter for times: how many times.',
      explanation: `You have been to Japan more than once, and you want to say how many times. よく and ときどき are vague, and they are not the same as a number.

You know 映画をよく見ます. The word よく says that you do it often, but it does not count. **回** counts the times exactly: 映画を三かい見ました. "I saw a film three times." It goes in the usual counter slot, after the noun and its particle, with no particle of its own.

The readings take a small っ as 本 does (いっかい, ろっかい, はっかい, じゅっかい), but 三回 stays さんかい. 何かい asks "how many times?" and reads なんかい.

Now you can say how often, precisely. A hint of a bigger picture comes in the next lesson, where a time and a count work together.`,
      nuance: 'The sound shift is the same one that 本 and 匹 follow: a small っ after 一, 六, 八 and 十. 回 counts occasions. It is not used for people or things.',
      buildsOn: 'frequency-adverbs',
      bridge: 'よく and ときどき are vague. 回 counts the times exactly, and goes in the usual counter slot.',
      before: { t: '映画をよく見ます。', r: 'えいが お よく みます。', e: 'I often watch films.' },
      after: { t: '映画を三かい見ました。', r: 'えいが お さんかい みました。', e: 'I saw a film three times.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 回 (いっかい, にかい, さんかい, ろっかい)', example: '三かい' }
      ],
      examples: [
        { t: '映画を三かい見ました。', r: 'えいが お さんかい みました。', e: 'I saw a film three times.' },
        { t: '日本に二かい行きました。', r: 'にほん に にかい いきました。', e: 'I went to Japan twice.' },
        { t: '何かい見ましたか。', r: 'なんかい みました か。', e: 'How many times did you see it?' },
        { t: '本を五かい読みました。', r: 'ほん お ごかい よみました。', e: 'I read the book five times.' }
      ],
      mistakes: [
        { wrong: '映画をよく三かい見ました。', right: '映画を三かい見ました。', why: 'よく is a vague "often". Once 回 gives the exact count, the vague word goes.' },
        { wrong: '映画をろくかい見ました。', right: '映画を六かい見ました。', why: '六かい is ろっかい, with a small っ.' }
      ],
      patterns: ['一かい', '二かい', '三かい', '五かい', '何かい']
    },
    {
      slug: 'ni-frequency',
      title: 'に (per)',
      pattern: 'Period + に + Count',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Per: how often within a period.',
      explanation: `Someone asks how often you go to the cinema. "Three times" is not quite an answer. You mean three times in a week.

You know 日曜日に映画を見ます. に pins an action to a point in time. After a length of time it does something close: it names the period that a count is measured against. 一週間に一かい、映画を見ます. "I see a film once a week." The period comes first with に, and the count comes second. It is the reverse of the English "three times a week".

The period can be any length you know: 一日に三かい, 一か月に一かい, 一年に二かい. A comma after the count is common in writing.

Now you can describe a habit with real numbers: how often, over what stretch of time.`,
      nuance: 'In speech the short words are usual: 週に一かい (しゅうにいっかい). The period is always first. 一週間に二かい is "twice a week", and 二かい一週間 is wrong. This is the same に as the one in 七時に: it names the frame in which the action happens.',
      buildsOn: 'ni-time',
      bridge: 'に pins an action to a point in time. After a length of time it gives the period a count is measured against.',
      before: { t: '日曜日に映画を見ます。', r: 'にちようび に えいが お みます。', e: 'I watch a film on Sunday.' },
      after: { t: '一週間に一かい、映画を見ます。', r: 'いっしゅうかん に いっかい、 えいが お みます。', e: 'I watch a film once a week.' },
      formations: [
        { attachesTo: 'number', rule: 'Period + に + Count', example: '一週間に一かい' }
      ],
      examples: [
        { t: '一週間に一かい、映画を見ます。', r: 'いっしゅうかん に いっかい、 えいが お みます。', e: 'I watch a film once a week.' },
        { t: '一日に三かい食べます。', r: 'いちにち に さんかい たべます。', e: 'I eat three times a day.' },
        { t: '一か月に一かい、本を買います。', r: 'いっかげつ に いっかい、 ほん お かいます。', e: 'I buy a book once a month.' },
        { t: '一年に二かい、日本に行きます。', r: 'いちねん に にかい、 にほん に いきます。', e: 'I go to Japan twice a year.' }
      ],
      mistakes: [
        { wrong: '三かい、一週間に映画を見ます。', right: '一週間に三かい、映画を見ます。', why: 'The period comes first and the count second. It is the reverse of English.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
