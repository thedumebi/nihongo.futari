import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 14,
  title: 'Giving and getting',
  arc: 'You can act on things, but you can\'t yet aim an action at a person.',
  lessons: [
    {
      slug: 'ni-indirect-object',
      title: 'に (to a person)',
      pattern: 'Person + に + verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the person an action is aimed at.',
      explanation: `You want to write to a friend, and you want to say who the letter is for. So far you can say what you write, but not who receives it.

You know 学校に行きます. に marks where movement ends. A person can be a place where something ends up too: a letter, a phone call or a question has a person at the end of its journey. 友だちに手紙を書きます. "I write a letter to a friend." The person takes に, and the thing sent still takes を.

Meeting works the same way. You do not act on a friend when you meet one, you arrive at them: 友だちに会います. "I meet a friend." That is why it takes に and not を.

Now you can aim an action at a person: write to them, phone them, ask them, meet them.`,
      nuance: 'The person comes first, with に, and the thing comes second, with を. Both can be left out when they are clear. 会います is the verb that surprises learners: it takes に for the person you meet, and never を.',
      buildsOn: 'ni-destination',
      bridge: 'に is where movement ends. A person can be where a letter, a phone call or a question ends up. Meeting works the same way: 友だちに会います.',
      before: { t: '学校に行きます。', r: 'がっこう に いきます。', e: 'I go to school.' },
      after: { t: '友だちに手紙を書きます。', r: 'ともだち に てがみ お かきます。', e: 'I write a letter to a friend.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person + に + Thing + を + verb', example: '友だちに手紙を書きます。' },
        { attachesTo: 'noun', rule: 'Person + に + 会います', example: '友だちに会います。' }
      ],
      examples: [
        { t: '友だちに手紙を書きます。', r: 'ともだち に てがみ お かきます。', e: 'I write a letter to a friend.' },
        { t: '友だちに会います。', r: 'ともだち に あいます。', e: 'I meet a friend.' },
        { t: '先生に聞きます。', r: 'せんせい に ききます。', e: 'I ask the teacher.' },
        { t: 'ケンさんに電話します。', r: 'けん さん に でんわ します。', e: 'I phone Ken.' }
      ],
      mistakes: [
        { wrong: '友だちを会います。', right: '友だちに会います。', why: '会います is like a movement that ends at a person. The person takes に, not を.' },
        { wrong: '友だちを手紙を書きます。', right: '友だちに手紙を書きます。', why: 'を marks the thing. The person the letter goes to takes に.' }
      ],
      patterns: []
    },
    {
      slug: 'ageru',
      title: 'あげます',
      pattern: 'Person + に + Thing + を + あげます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Give: to someone outside yourself.',
      explanation: `It is a friend's birthday. You have bought a present, and you want to say that you are giving it.

You know 友だちに手紙を書きます. The letter went to a person with に. A present goes to a person in the same way, and the verb for giving it away from yourself is **あげます**: 友だちに本をあげます. "I give a friend a book." The pieces are all in place: the receiver with に, the thing with を, and then the verb.

あげます is for giving outward, away from you, to someone else. Ask with だれ: だれにあげますか。 And the past is あげました.

Now you can say who you gave something to. The next lesson shows the other direction, when a gift comes towards you.`,
      nuance: 'Between friends and family, あげます is the natural word. Giving to a teacher or a boss has a more respectful verb, which you will meet later.',
      buildsOn: 'ni-indirect-object',
      bridge: 'The letter went to a person with に. A present does too, and the verb for giving outward, away from yourself, is あげます.',
      before: { t: '友だちに手紙を書きます。', r: 'ともだち に てがみ お かきます。', e: 'I write a letter to a friend.' },
      after: { t: '友だちに本をあげます。', r: 'ともだち に ほん お あげます。', e: 'I give a friend a book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person + に + Thing + を + あげます', example: '友だちに本をあげます。' }
      ],
      examples: [
        { t: '友だちに本をあげます。', r: 'ともだち に ほん お あげます。', e: 'I give a friend a book.' },
        { t: 'マリアさんにケーキをあげました。', r: 'まりあ さん に けーき お あげました。', e: 'I gave Maria a cake.' },
        { t: 'ケンさんにペンをあげます。', r: 'けん さん に ぺん お あげます。', e: 'I give Ken a pen.' },
        { t: 'だれにあげますか。', r: 'だれ に あげます か。', e: 'Who will you give it to?' }
      ],
      mistakes: [
        { wrong: '友だちは本をあげます。(meaning "I give my friend a book")', right: '友だちに本をあげます。', why: 'The receiver is where the gift ends up, so it takes に, as the letter did. 友だちは makes the friend the giver.' }
      ],
      patterns: ['あげます', 'あげました']
    },
    {
      slug: 'kureru',
      title: 'くれます',
      pattern: 'Giver + は / が + わたしに + Thing + を + くれます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Give: to me or to my own people.',
      explanation: `A friend gave you a book last week. You want to say so, and あげます does not seem to fit.

You know 友だちに本をあげます, and you know that あげます moves things outward, away from the speaker. When a gift comes in, towards you or your family, Japanese uses a different verb: **くれます**. 友だちはわたしに本をくれました. "A friend gave me a book." The giver is the subject, the receiver takes に as before, and the verb is くれます.

The same word covers your family too: 友だちが妹に本をくれました. Here the receiver is your own sister, and the gift still comes in.

Now you can say when a gift comes to you. Japanese keeps the two directions apart: out is あげます, and in is くれます.`,
      nuance: 'The choice is about direction, not about who is generous. A gift to someone else, from someone else, uses あげます. A gift to you or yours uses くれます. The giver comes first as the subject, with は or が.',
      buildsOn: 'ageru',
      bridge: 'あげます moves things outward. When the gift comes in to you or your family, Japanese uses a different verb. The giver is the subject.',
      before: { t: '友だちはケンさんに本をあげました。', r: 'ともだち わ けん さん に ほん お あげました。', e: 'My friend gave Ken a book.' },
      after: { t: '友だちはわたしに本をくれました。', r: 'ともだち わ わたし に ほん お くれました。', e: 'My friend gave me a book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Giver + は / が + わたしに + Thing + を + くれます', example: '友だちはわたしに本をくれました。' }
      ],
      examples: [
        { t: '友だちはわたしに本をくれました。', r: 'ともだち わ わたし に ほん お くれました。', e: 'My friend gave me a book.' },
        { t: '先生がわたしにペンをくれました。', r: 'せんせい が わたし に ぺん お くれました。', e: 'The teacher gave me a pen.' },
        { t: 'マリアさんはわたしにケーキをくれます。', r: 'まりあ さん わ わたし に けーき お くれます。', e: 'Maria will give me a cake.' },
        { t: 'だれがくれましたか。', r: 'だれ が くれました か。', e: 'Who gave it to you?' }
      ],
      mistakes: [
        { wrong: '友だちはわたしに本をあげました。', right: '友だちはわたしに本をくれました。', why: 'The gift comes towards me, so the verb is くれます. あげます is for giving outward.' },
        { wrong: 'わたしは友だちに本をくれました。(meaning "I gave my friend a book")', right: 'わたしは友だちに本をあげました。', why: 'When I am the one giving outward, the verb is あげます.' }
      ],
      patterns: ['くれます', 'くれました']
    },
    {
      slug: 'morau',
      title: 'もらいます',
      pattern: 'Receiver + は + Giver + に + Thing + を + もらいます',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Receive: told from the receiver\'s side.',
      explanation: `A friend gave you a book, and you want to tell it from where you stand. Not what the friend did, but what happened to you.

You know 友だちはわたしに本をくれました. It tells the event from the giver's side: the friend is the subject, and the verb is くれます. **もらいます** tells the same event from the receiver's side: わたしは友だちに本をもらいました. "I received a book from a friend." Now you are the subject, the book is still marked with を, and the friend takes に, but this time に marks the source.

から works here too: 友だちから本をもらいました. It also marks where the gift came from. It is the から of "from a place" and "from a time", used for a person.

Now you can tell both sides of a gift. The giver tells it with あげます or くれます, and the receiver tells it with もらいます.`,
      nuance: 'The receiver is always the subject of もらいます. に and から are both fine for a person. When the giver is a school or a company, use から: 学校から. The sentence is about what you got, and who gave it can be left out.',
      buildsOn: 'kureru',
      bridge: 'くれます tells it from the giver\'s side. もらいます tells the same event from the receiver\'s side, and に now marks the source. から works too.',
      before: { t: '友だちはわたしに本をくれました。', r: 'ともだち わ わたし に ほん お くれました。', e: 'My friend gave me a book.' },
      after: { t: 'わたしは友だちに本をもらいました。', r: 'わたし わ ともだち に ほん お もらいました。', e: 'I received a book from a friend.' },
      formations: [
        { attachesTo: 'noun', rule: 'Receiver + は + Giver + に / から + Thing + を + もらいます', example: 'わたしは友だちに本をもらいました。' }
      ],
      examples: [
        { t: 'わたしは友だちに本をもらいました。', r: 'わたし わ ともだち に ほん お もらいました。', e: 'I received a book from a friend.' },
        { t: 'ケンさんはマリアさんにケーキをもらいました。', r: 'けん さん わ まりあ さん に けーき お もらいました。', e: 'Ken received a cake from Maria.' },
        { t: 'わたしは先生からペンをもらいました。', r: 'わたし わ せんせい から ぺん お もらいました。', e: 'I received a pen from the teacher.' },
        { t: 'ケンさんから本をもらいましたか。', r: 'けん さん から ほん お もらいました か。', e: 'Did you get a book from Ken?' }
      ],
      mistakes: [
        { wrong: 'わたしは友だちに本をくれました。(meaning "I got a book from my friend")', right: 'わたしは友だちに本をもらいました。', why: 'くれます has the giver as its subject. When I am the one who received, the verb is もらいます.' }
      ],
      patterns: ['もらいます', 'もらいました']
    }
  ]
}

export default chapter
