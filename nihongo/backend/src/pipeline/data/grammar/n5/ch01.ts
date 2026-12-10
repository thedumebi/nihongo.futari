import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 1,
  title: 'Words that work whole',
  arc: 'You can\'t yet say anything at all. These phrases work before you know why.',
  lessons: [
    {
      slug: 'greetings',
      title: 'おはようございます / こんにちは / こんばんは',
      pattern: 'Set phrases, one for each time of day',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Good morning, hello, good evening.',
      explanation: `You are about to walk into a shop, a classroom or a neighbour's hallway, and you want your first words to land well. You don't know any grammar yet. You don't need any.

Japanese gives you one whole phrase for each part of the day. **おはようございます** is for the morning. **こんにちは** covers the daytime, from late morning until the light starts to go. **こんばんは** takes over in the evening and after dark. Learn each one as a single sound, the way you learn a song title.

There is grammar hiding inside them. こんにちは and こんばんは both end in the same small word, and so do many sentences you will meet later. For now it does no harm to leave it hidden. The grammar gets cashed in at chapter 2.

With these three you can greet anyone, at any hour, and be understood at once. Everything else in this course starts from here.`,
      nuance: 'おはようございます is the polite form. Between close friends it shrinks to おはよう, but start with the long one: it is never wrong. Where the morning ends and こんにちは begins is loose, and people change over around ten or eleven.',
      buildsOn: null,
      bridge: 'The very first thing: one whole phrase for each time of day. Learn them as sounds. The grammar hiding inside is cashed in later.',
      before: null,
      after: { t: 'こんにちは。', r: 'こんにちは。', e: 'Hello.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'Morning: おはようございます', example: 'おはようございます。' },
        { attachesTo: 'set-phrase', rule: 'Daytime: こんにちは', example: 'こんにちは。' },
        { attachesTo: 'set-phrase', rule: 'Evening: こんばんは', example: 'こんばんは。' }
      ],
      examples: [
        { t: 'おはようございます。', r: 'おはよう ございます。', e: 'Good morning.' },
        { t: 'こんにちは。', r: 'こんにちは。', e: 'Hello.' },
        { t: 'こんばんは。', r: 'こんばんは。', e: 'Good evening.' },
        { t: '先生、おはようございます。', r: 'せんせい、 おはよう ございます。', e: 'Good morning, teacher.' }
      ],
      mistakes: [
        { wrong: 'こんばんは。(at nine in the morning)', right: 'おはようございます。', why: 'Each phrase belongs to its own part of the day. Morning wants おはようございます.' },
        { wrong: 'おはよう。(to a shopkeeper)', right: 'おはようございます。', why: 'The short おはよう is for friends. With anyone else, keep ございます.' }
      ],
      patterns: []
    },
    {
      slug: 'sumimasen',
      title: 'すみません',
      pattern: 'Set phrase',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Excuse me; I\'m sorry; thank you for the trouble.',
      explanation: `You are in a café and the waiter is across the room, facing the other way. こんにちは won't turn him round, because a greeting is for someone who is already looking at you.

**すみません** is for someone who isn't. You already know こんにちは, which starts a conversation with someone facing you. すみません starts one with someone who is not. Say it and the waiter turns: "Excuse me." It works on a station platform as well as in a café.

It has a second job too. You bump a shoulder, and すみません says sorry. Someone picks up the pen you dropped, and すみません says thank you for the trouble.

One word now covers getting attention, apologising and thanking for a small kindness. It is probably the most used phrase in the language, and you can already use it.`,
      nuance: 'The thanks meaning leans on the idea that you have put someone to trouble. When the kindness is bigger, or you want plain thanks, there are other words, and you will meet one in the next lesson.',
      buildsOn: 'greetings',
      bridge: 'A greeting opens a conversation with someone who is already facing you. すみません opens one with someone who isn\'t, and it also says sorry.',
      before: { t: 'こんにちは。', r: 'こんにちは。', e: 'Hello.' },
      after: { t: 'すみません。', r: 'すみません。', e: 'Excuse me.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'Said on its own, as a call, an apology or a thank-you', example: 'すみません。' }
      ],
      examples: [
        { t: 'すみません。', r: 'すみません。', e: 'Excuse me. (calling a waiter)' },
        { t: 'すみません、先生。', r: 'すみません、 せんせい。', e: 'Excuse me, teacher.' },
        { t: 'あ、すみません。', r: 'あ、 すみません。', e: 'Oh, sorry. (after bumping into someone)' }
      ],
      mistakes: [
        { wrong: 'こんにちは。(to a waiter who is facing away)', right: 'すみません。', why: 'こんにちは greets someone who is already facing you. To get a stranger\'s attention, use すみません.' }
      ],
      patterns: []
    },
    {
      slug: 'douzo-doumo',
      title: 'どうぞ / どうも',
      pattern: 'Set phrases',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Please, go ahead; thanks.',
      explanation: `Someone holds a door open for you, or you hold one for them. A moment passes in which nobody knows who goes first. You need a word that settles it.

**どうぞ** is that word when you are the one offering. Hold out a cup of tea and say どうぞ: "Please, here you are." Gesture at a chair and say どうぞ: "Please, sit." It hands something over, whether that is a thing, a seat or your turn.

すみません asked for a moment of someone's attention. どうぞ gives something away, and **どうも** is the other side: it receives. どうも is a light "thanks", and it fits any small kindness, such as a door held or a cup passed.

So now one person says どうぞ, and the other answers どうも. Two words, one small exchange, and the awkward pause is gone.`,
      nuance: 'どうも on its own is quite casual, a quick thanks, and it can also act as a vague greeting or goodbye. The full thanks is ありがとうございます, and どうもありがとうございます is the warmest. Learn them whole, like the greetings. Both どうぞ and どうも are so loose that the situation supplies most of the meaning.',
      buildsOn: 'sumimasen',
      bridge: 'すみません asks for a moment of someone\'s attention. どうぞ hands something over, and どうも receives it.',
      before: { t: 'すみません。', r: 'すみません。', e: 'Excuse me.' },
      after: { t: 'どうぞ。どうも。', r: 'どうぞ。 どうも。', e: 'Please, go ahead. Thanks.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'Offering: どうぞ', example: 'どうぞ。' },
        { attachesTo: 'set-phrase', rule: 'Receiving: どうも', example: 'どうも。' }
      ],
      examples: [
        { t: 'どうぞ。', r: 'どうぞ。', e: 'Please, go ahead. (holding a door)' },
        { t: 'どうも。', r: 'どうも。', e: 'Thanks. (taking the cup)' },
        { t: 'お茶、どうぞ。', r: 'おちゃ、 どうぞ。', e: 'Here\'s some tea. (handing it over)' },
        { t: 'どうぞ。どうも。', r: 'どうぞ。 どうも。', e: 'Here you are. Thanks.' },
        { t: 'どうもありがとうございます。', r: 'どうも ありがとう ございます。', e: 'Thank you very much.' }
      ],
      mistakes: [
        { wrong: 'どうも。(holding out a cup of tea)', right: 'どうぞ。', why: 'どうぞ is said by the one giving. どうも is said by the one receiving.' }
      ],
      patterns: []
    },
    {
      slug: 'onegaishimasu',
      title: 'お願いします',
      pattern: 'Noun + お願いします',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Please (I would like this).',
      explanation: `You are at a counter, and the person behind it is waiting. You know what you want. You cannot yet say it.

どうぞ offers. **お願いします** is the other side of the counter: it asks. On its own it means "please, I'm counting on you". Put a word in front of it and you have made an order. コーヒー、お願いします: "Coffee, please."

You already know すみません, so a whole transaction is within reach. すみません gets the waiter to turn round, then a noun and お願いします say what you want. すみません、水、お願いします. Nobody has to know any grammar for that to work.

The same shape orders food, asks for a taxi, books a room and requests the bill. Name the thing, then add お願いします.`,
      nuance: 'お願いします literally means something close to "I make a request". It carries respect for the person you are asking, which is why it is the safe way to ask for almost anything. The ending します is a verb ending that comes back in chapter 9.',
      buildsOn: 'douzo-doumo',
      bridge: 'どうぞ offers. お願いします is the other side of the counter: it asks. Put a word in front and you have ordered it.',
      before: { t: 'どうぞ。', r: 'どうぞ。', e: 'Please, go ahead.' },
      after: { t: 'コーヒー、お願いします。', r: 'こーひー、 おねがいします。', e: 'Coffee, please.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + お願いします', example: 'コーヒー、お願いします。' },
        { attachesTo: 'set-phrase', rule: 'On its own: お願いします', example: 'お願いします。' }
      ],
      examples: [
        { t: 'コーヒー、お願いします。', r: 'こーひー、 おねがいします。', e: 'Coffee, please.' },
        { t: '水、お願いします。', r: 'みず、 おねがいします。', e: 'Water, please.' },
        { t: 'お茶、お願いします。', r: 'おちゃ、 おねがいします。', e: 'Tea, please.' },
        { t: 'すみません、水、お願いします。', r: 'すみません、 みず、 おねがいします。', e: 'Excuse me, water, please.' }
      ],
      mistakes: [
        { wrong: 'コーヒー、どうぞ。(ordering at the counter)', right: 'コーヒー、お願いします。', why: 'どうぞ is for offering something to someone. When you are the one asking, use お願いします.' }
      ],
      patterns: []
    },
    {
      slug: 'itadakimasu',
      title: 'いただきます / ごちそうさま',
      pattern: 'Set phrases',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Said before and after a meal.',
      explanation: `Your host sets dinner down in front of you. In Japan there is a small ritual before the first mouthful, and doing it tells everyone at the table that you are not a stranger to their customs.

You asked for the food with お願いします. These two phrases frame eating it. Put your hands together and say **いただきます** before you start. It means roughly "I gratefully receive this". When the meal is over, say **ごちそうさま**, "thank you for the feast". Add でした for a slightly fuller version: ごちそうさまでした.

Both are said to the cook, to your host, and to nobody in particular. You say them even when you eat alone. Notice that いただきます ends in ます, like お願いします. That ending comes back in chapter 9, and you will see it was doing the same job all along.

You now have a complete visit: greet, call, ask, receive, thank. None of it needed a verb you had to build.`,
      nuance: 'いただく is a humble word for "receive", so you are placing yourself below the food and the people who made it. ごちそう means a feast, and the phrase thanks the host for the trouble of preparing one. At a restaurant, ごちそうさまでした to the staff as you leave is normal.',
      buildsOn: 'onegaishimasu',
      bridge: 'You asked for the food with お願いします. These two phrases frame eating it. Notice that both お願いします and いただきます end in ます: that ending comes back in chapter 9.',
      before: { t: 'コーヒー、お願いします。', r: 'こーひー、 おねがいします。', e: 'Coffee, please.' },
      after: { t: 'いただきます。', r: 'いただきます。', e: 'Thank you for the food. (before eating)' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'Before eating: いただきます', example: 'いただきます。' },
        { attachesTo: 'set-phrase', rule: 'After eating: ごちそうさま(でした)', example: 'ごちそうさまでした。' }
      ],
      examples: [
        { t: 'いただきます。', r: 'いただきます。', e: 'Thank you for the food. (before eating)' },
        { t: 'ごちそうさま。', r: 'ごちそうさま。', e: 'Thank you for the meal. (after eating)' },
        { t: 'ごちそうさまでした。', r: 'ごちそうさま でした。', e: 'Thank you for the meal. (fuller, polite)' }
      ],
      mistakes: [
        { wrong: 'いただきます。(after the plate is empty)', right: 'ごちそうさまでした。', why: 'いただきます opens the meal. ごちそうさま closes it.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
