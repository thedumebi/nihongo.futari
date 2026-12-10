import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 9,
  title: 'Giving and receiving',
  arc: 'You can say someone did something, but not that it was a kindness, or which way it flowed.',
  lessons: [
    {
      slug: 'yaru',
      title: 'やる',
      pattern: 'Receiver に + thing を + やる',
      category: 'construction',
      meaningShort: 'あげる for plants, animals and little ones: giving downward.',
      explanation: `You water the plants every morning, and you feed the cat. A friend asks what you were doing, and you reach for あげる: 花に水をあげました. It is not wrong, but Japanese has a plainer word for exactly this kind of giving.

You know あげます. You gave a book to your sister: 妹に本をあげました. あげる moves a thing from you to someone else, and the person who gets it takes に. **やる** does the same job, and it is for a receiver who is below you in the picture: a plant, a pet, a bird, and sometimes a young child in your family. 花に水をやりました. The pattern is the same: the receiver takes に, and the thing takes を.

Look at who is on the receiving end, because that is the whole point. Giving a flower water is not something you do as a favour to a flower. That is why やる sounds rough when you use it about other adults: it treats them as if they were below you.

Now you can talk about caring for living things with the verb Japanese people use. Later, you will see that this "up and down" idea decides which verb every kind of giving takes.`,
      nuance: 'やる is also a very common casual verb meaning "to do" (宿題をやる). Context tells the two apart. And among adults, あげる is always safe. Some people also use あげる for plants and pets nowadays, and it is not wrong.',
      buildsOn: 'n5:ageru',
      bridge: 'あげる for giving downward: to plants and animals, and sometimes to your own younger family. It sounds rough when used about other people.',
      before: { t: '花に水をあげました。', r: 'はな に みず お あげました。', e: 'I gave the flowers water.' },
      after: { t: '花に水をやりました。', r: 'はな に みず お やりました。', e: 'I watered the flowers.' },
      formations: [
        { attachesTo: 'noun', rule: 'Receiver に + thing を + やる', example: '花に水をやる' }
      ],
      examples: [
        { t: '毎朝、花に水をやります。', r: 'まいあさ、 はな に みず お やります。', e: 'I water the flowers every morning.' },
        { t: 'ねこにごはんをやりました。', r: 'ねこ に ごはん お やりました。', e: 'I fed the cat.' },
        { t: '犬にパンをやらないでください。', r: 'いぬ に ぱん お やらないで ください。', e: 'Please do not give the dog bread.' },
        { t: '弟におかしをやりました。', r: 'おとうと に おかし お やりました。', e: 'I gave my little brother some sweets.' }
      ],
      mistakes: [
        { wrong: 'ケンさんに本をやりました。(Ken is a friend your own age)', right: 'ケンさんに本をあげました。', why: 'やる treats the receiver as below you. For people, あげる.' }
      ],
      patterns: ['やりました', 'やります', 'やらない']
    },
    {
      slug: 'te-ageru',
      title: '〜てあげる',
      pattern: 'Verb て-form + あげる',
      category: 'construction',
      meaningShort: 'Doing something for someone: an action as a gift.',
      explanation: `A friend lost her way, and you walked her to the station. You want to tell someone about it. You know 道を教えました, which says what you did. It does not say that you did it for her, as a kindness.

You know あげる: 友だちに本をあげました. That gives a thing. Often what you give is not a thing at all but your time, your help, a bit of effort. Put the verb in its て-form and let あげる follow: 道を教えてあげました, "I showed her the way, for her". You are giving an action. The person who gets it still takes に, as with any あげる.

The part before あげる does all the real work, and あげる only adds "for them". 友だちに本を貸してあげました is "I lent my friend a book, as a favour".

Now you can say that you did something for someone. Be careful who you say it to, because it can sound as if you think you did them a favour. The next lesson turns it round: a favour that comes to you.`,
      nuance: 'Said to someone above you, 〜てあげる can sound as if you were doing them a favour, and so it is often a bit proud. About your friends, your family and your juniors it is fine. To a teacher or a boss, you offer instead: 持ちましょうか.',
      buildsOn: 'n5:ageru',
      bridge: 'Put a て-form in front and the gift is an action. Careful: said to a superior\'s face it can sound as if you are doing them a favour.',
      before: { t: '友だちに本をあげました。', r: 'ともだち に ほん お あげました。', e: 'I gave my friend a book.' },
      after: { t: '友だちに本を貸してあげました。', r: 'ともだち に ほん お かして あげました。', e: 'I lent my friend a book.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + あげる', example: '貸してあげる' }
      ],
      examples: [
        { t: 'マリアさんに道を教えてあげました。', r: 'まりあ さん に みち お おしえて あげました。', e: 'I showed Maria the way.' },
        { t: '弟の宿題を手伝ってあげた。', r: 'おとうと の しゅくだい お てつだって あげた。', e: 'I helped my younger brother with his homework.' },
        { t: '子どもに本を読んであげます。', r: 'こども に ほん お よんで あげます。', e: 'I read a book to the child.' },
        { t: 'アンナさんにかさを貸してあげました。', r: 'あんな さん に かさ お かして あげました。', e: 'I lent Anna my umbrella.' }
      ],
      mistakes: [
        { wrong: '友だちに手伝いをあげました。', right: '友だちを手伝ってあげました。', why: 'あげる gives things. To give an action, put the verb in the て-form and add あげる.' },
        { wrong: '先生に道を教えてあげました。(to your teacher)', right: '先生に道を教えました。', why: 'To someone above you, 〜てあげる can sound proud. Say what you did, without the favour.' }
      ],
      patterns: ['てあげ', 'であげ']
    },
    {
      slug: 'te-kureru',
      title: '〜てくれる',
      pattern: 'Verb て-form + くれる',
      category: 'construction',
      meaningShort: 'Someone does something for you: an action given to you.',
      explanation: `A friend gave up her afternoon to help you move. You want to say so to your sister, and you want her to hear that you are grateful. 友だちが手伝いました says what happened. It does not say it was for you.

You know くれる: 友だちが本をくれました. A thing came to you from a friend. くれる is the verb for something that comes towards you or your own side, and the giver takes が. Now do what you did with あげる and put a て-form in front: 友だちが手伝ってくれました. "My friend helped me." The action came to you as a gift, and the thanks are in the verb.

The direction matters. あげる goes out from you. くれる comes in to you. 友だちが本を貸してくれました and 友だちに本を貸してあげました are the same event told from the two ends.

Now you can say that someone did something for you, with the gratitude built in. It is how Japanese speakers thank people without saying ありがとう at all.`,
      nuance: 'The giver takes が and you are on the receiving end, often left out. Because the thanks are in the verb, a bare verb can sound cold about a kindness. 先生が教えてくれました is warmer than 先生が教えました.',
      buildsOn: 'n5:kureru',
      bridge: 'An action given to you. It carries the thanks that a bare verb leaves out.',
      before: { t: '友だちが本をくれました。', r: 'ともだち が ほん お くれました。', e: 'My friend gave me a book.' },
      after: { t: '友だちが本を貸してくれました。', r: 'ともだち が ほん お かして くれました。', e: 'My friend lent me a book.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + くれる', example: '貸してくれる' }
      ],
      examples: [
        { t: '友だちが手伝ってくれました。', r: 'ともだち が てつだって くれました。', e: 'My friend helped me.' },
        { t: '先生が道を教えてくれました。', r: 'せんせい が みち お おしえて くれました。', e: 'The teacher showed me the way.' },
        { t: 'ケンさんが駅まで送ってくれました。', r: 'けん さん が えき まで おくって くれました。', e: 'Ken took me to the station.' },
        { t: '母がケーキを作ってくれた。', r: 'はは が けーき お つくって くれた。', e: 'My mother made me a cake.' }
      ],
      mistakes: [
        { wrong: 'ケンさんがわたしに道を教えてあげました。', right: 'ケンさんが道を教えてくれました。', why: 'あげる is the direction out from you. When the action comes in to you, くれる.' },
        { wrong: '友だちに手伝ってくれました。', right: '友だちが手伝ってくれました。', why: 'With くれる the one who helps is the subject and takes が. に belongs to もらう.' }
      ],
      patterns: ['てくれ', 'でくれ']
    },
    {
      slug: 'te-morau',
      title: '〜てもらう',
      pattern: 'Verb て-form + もらう',
      category: 'construction',
      meaningShort: 'Having someone do something for you: an action received.',
      explanation: `You want to tell a friend about your haircut. It was lovely, and your sister did it. You could say 妹が切ってくれました. But maybe you asked her, and you want to put yourself at the centre of the story.

You know もらう: 友だちに本をもらいました. You are the subject, and the giver takes に. Put a て-form in front, and you receive an action: 友だちに本を貸してもらいました. "I had my friend lend me a book." The pattern is the same as it was with things. You are still the one receiving, and the giver still takes に.

The sense is slightly different from くれる. With くれる the giver is the one who acts, and the kindness is theirs. With もらう you are the one who made it happen, and often you were the one who asked.

Now you can tell the same kindness from your own side. 友だちが貸してくれました and 友だちに貸してもらいました describe one event, with a different person at the centre.`,
      nuance: 'Because もらう starts from you, it fits when you asked. If a kindness came without your asking, くれる is more natural.',
      buildsOn: 'n5:morau',
      bridge: 'An action received. You are the subject, and often you were the one who asked.',
      before: { t: '友だちに本をもらいました。', r: 'ともだち に ほん お もらいました。', e: 'I got a book from a friend.' },
      after: { t: '友だちに本を貸してもらいました。', r: 'ともだち に ほん お かして もらいました。', e: 'I got my friend to lend me a book.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + もらう', example: '貸してもらう' }
      ],
      examples: [
        { t: '先生に道を教えてもらいました。', r: 'せんせい に みち お おしえて もらいました。', e: 'I had the teacher show me the way.' },
        { t: 'ケンさんに手伝ってもらいました。', r: 'けん さん に てつだって もらいました。', e: 'I got Ken to help me.' },
        { t: '母に服を買ってもらった。', r: 'はは に ふく お かって もらった。', e: 'I got my mother to buy me clothes.' },
        { t: 'アンナさんに写真を撮ってもらいました。', r: 'あんな さん に しゃしん お とって もらいました。', e: 'I got Anna to take a photo for me.' }
      ],
      mistakes: [
        { wrong: '友だちが本を貸してもらいました。', right: '友だちに本を貸してもらいました。', why: 'With もらう you are the subject, and the one who does it for you takes に. が belongs to くれる.' },
        { wrong: '先生に教えてくれました。', right: '先生に教えてもらいました。', why: 'に marks the person you receive from, so the verb has to be もらう. With くれる the giver would take が.' }
      ],
      patterns: ['てもらい', 'てもらう', 'てもらった', 'でもらい']
    },
    {
      slug: 'te-kuremasen-ka',
      title: '〜てくれませんか / 〜てもらえませんか',
      pattern: 'Verb て-form + くれませんか / もらえませんか',
      category: 'expression',
      meaningShort: 'A request softer than てください: "would you do it for me?"',
      explanation: `You are in a shop and you cannot reach the top shelf. You know 取ってください, but a stranger might hear it as an order. You want something softer: a question that leaves the other person free to say no.

You know 友だちが手伝ってくれました, a favour done to you. Now turn that into a question and ask it in the negative: 手伝ってくれませんか. "Won't you help me?" Asking a negative question is how Japanese leaves the door open. The same ませんか you learned in 行きませんか now invites someone to do you a favour.

The second form comes from もらう. もらえる is もらう in its "can" shape, so もらえませんか asks "could I receive this?": 手伝ってもらえませんか. It is a little more polite than くれませんか, because you ask whether it is possible rather than whether the other person will.

Now you can ask for help without sounding like an order. Both forms are everyday and safe with people you do not know well.`,
      nuance: 'Both can be shortened for friends: 手伝ってくれない？ and 手伝ってもらえない？. Between friends, 手伝ってくれる？ with a rising voice is enough. For a customer in a shop or an older stranger, use もらえませんか or a more polite form.',
      buildsOn: 'te-kureru',
      bridge: 'Turn the favour into a question and you have a request softer than 〜てください. もらえませんか uses the potential of もらう: "could I receive?".',
      before: { t: '友だちが手伝ってくれました。', r: 'ともだち が てつだって くれました。', e: 'My friend helped me.' },
      after: { t: '手伝ってくれませんか。', r: 'てつだって くれません か。', e: 'Would you help me?' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + くれませんか', example: '手伝ってくれませんか' },
        { attachesTo: 'verb-te', rule: 'て-form + もらえませんか', example: '手伝ってもらえませんか' }
      ],
      examples: [
        { t: 'すみません、ドアを開けてくれませんか。', r: 'すみません、 どあ お あけて くれません か。', e: 'Excuse me, would you open the door?' },
        { t: 'ちょっと待ってくれませんか。', r: 'ちょっと まって くれません か。', e: 'Could you wait a moment?' },
        { t: 'もう一度言ってくれませんか。', r: 'もう いちど いって くれません か。', e: 'Could you say that once more?' },
        { t: '写真を撮ってくれませんか。', r: 'しゃしん お とって くれません か。', e: 'Would you take a photo for me?' },
        { t: 'もう少しゆっくり話してもらえませんか。', r: 'もう すこし ゆっくり はなして もらえません か。', e: 'Could you speak a little more slowly?' }
      ],
      mistakes: [
        { wrong: '手伝ってくれましたか。(you want to ask for help now)', right: '手伝ってくれませんか。', why: 'ましたか asks whether it already happened. To ask for a favour now, ませんか.' },
        { wrong: '手伝ってもらいませんか。', right: '手伝ってもらえませんか。', why: 'To ask "could I receive this?", use もらえる, the "can" shape. もらいませんか sounds like an invitation to get someone else to do it.' }
      ],
      patterns: ['くれませんか', 'もらえませんか']
    },
    {
      slug: 'te-hoshii',
      title: '〜てほしい',
      pattern: 'Person に + Verb て-form + ほしい',
      category: 'construction',
      meaningShort: 'You want someone else to do something.',
      explanation: `You are on a long train ride, and the person beside you is on a loud phone call. You do not want to ask outright, but you want to tell a friend what is in your mind: you wish the man would be quiet. You know ほしい, but ほしい wants things.

You know 時間がほしいです. "I want time." ほしい is about a thing you would like to have. Now the thing you want is not an object but an action by someone else. Put the verb in its て-form and let ほしい follow: 来てほしいです, "I want you to come". The person who is to do it takes に: ケンさんに来てほしいです.

The shape of the idea is the same as with あげる and くれる. A て-form turns the verb into something to be handed over, and the verb after it says how: ほしい says "I want it". It is your wish, so it is for your own feelings only.

Now you can say what you hope other people will do, without making it an order. For a request aimed at the person, use 〜てください, and keep 〜てほしい for a wish.`,
      nuance: 'For the negative, put ない before で: 大きい声で話さないでほしいです. And 〜てほしい states a wish, so it is not a request in itself. Said to the person, 来てほしい can sound pressing.',
      buildsOn: 'n5:hoshii',
      bridge: 'ほしい wants a thing. てほしい wants someone else to do something. That person takes に.',
      before: { t: '時間がほしいです。', r: 'じかん が ほしい です。', e: 'I want time.' },
      after: { t: 'ケンさんに来てほしいです。', r: 'けん さん に きて ほしい です。', e: 'I want Ken to come.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Person に + て-form + ほしい', example: 'ケンさんに来てほしい' },
        { attachesTo: 'verb-nai', rule: 'ない-form + で + ほしい', example: '話さないでほしい' }
      ],
      examples: [
        { t: 'アンナさんにもう少し待ってほしいです。', r: 'あんな さん に もう すこし まって ほしい です。', e: 'I want Anna to wait a little longer.' },
        { t: 'あの人にしずかにしてほしいです。', r: 'あの ひと に しずか に して ほしい です。', e: 'I wish that man would be quiet.' },
        { t: 'ここでは写真を撮らないでほしいです。', r: 'ここ で わ しゃしん お とらない で ほしい です。', e: 'I do not want people to take photos here.' },
        { t: '友だちにも日本語を勉強してほしい。', r: 'ともだち にも にほんご お べんきょうして ほしい。', e: 'I want my friend to study Japanese too.' }
      ],
      mistakes: [
        { wrong: 'ケンさんが来てほしいです。', right: 'ケンさんに来てほしいです。', why: 'が marks the thing wanted in 時間がほしい. The person you want to act is marked with に.' },
        { wrong: 'わたしは来てほしいです。(you want to come yourself)', right: 'わたしは来たいです。', why: 'てほしい is for what you want someone else to do. For your own wish, たい.' }
      ],
      patterns: ['てほしい', 'でほしい', 'ないでほしい']
    }
  ]
}

export default chapter
