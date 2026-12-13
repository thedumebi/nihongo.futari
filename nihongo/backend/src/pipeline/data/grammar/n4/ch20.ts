import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 20,
  title: 'Passive',
  arc: 'You can say who did what. You can\'t yet tell it from the side of the one it happened to.',
  lessons: [
    {
      slug: 'passive',
      title: '受身形 (passive)',
      pattern: 'Verb → 〜れる / 〜られる',
      category: 'auxiliary',
      meaningShort: 'The verb seen from the side of the one it happens to.',
      explanation: `Your teacher called you to the front of the class, and you want to tell a friend. 先生は私を呼びました is true, but it puts the teacher at the centre. What you want to say is how it was for you: you were called.

You already know the ending られる from the lesson on 食べられる, "can eat". For る-verbs, the **passive** is the same られる: 見る becomes 見られる. The meaning is different. It is "be seen". For う-verbs, slide the last sound to the あ row and add れる: 書く becomes 書かれる, 呼ぶ becomes 呼ばれる. The irregulars are される (from する) and 来られる (こられる, from 来る).

The one it happened to becomes the topic, and the one who did it takes に. 先生は私を呼びました becomes 私は先生に呼ばれました. "I was called by the teacher." The verb is the same verb. Only the side you look from has moved.

You can now tell what happened to you, or to anyone, as the one on the receiving end.`,
      nuance: 'The same られる is also "can". The sentence tells them apart. この魚は食べられます is "you can eat this fish". この魚はねこに食べられました is "this fish was eaten by the cat". A doer marked with に points to the passive. A third meaning of the same ending, respect, comes later.',
      buildsOn: 'potential-ichidan',
      bridge: 'For る-verbs the passive is the same られる you learnt for "can", and context tells them apart. う-verbs slide to the あ row and add れる. The one on the receiving end is the topic and the doer takes に.',
      before: { t: '先生は私を呼びました。', r: 'せんせい わ わたし お よびました。', e: 'The teacher called me.' },
      after: { t: '私は先生に呼ばれました。', r: 'わたし わ せんせい に よばれました。', e: 'I was called by the teacher.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'う-verb: last sound to the あ row + れる', example: '書く → 書かれる' },
        { attachesTo: 'verb-ichidan', rule: 'る-verb: drop る + られる', example: 'ほめる → ほめられる' },
        { attachesTo: 'verb-irregular', rule: 'する → される, 来る → 来られる', example: 'される' }
      ],
      examples: [
        { t: 'わたしは毎朝、母に起こされます。', r: 'わたし わ まいあさ、 はは に おこされます。', e: 'My mother wakes me every morning.' },
        { t: 'わたしは友だちにたすけられました。', r: 'わたし わ ともだち に たすけられました。', e: 'I was helped by a friend.' },
        { t: 'マリアは先生に名前を聞かれました。', r: 'まりあ わ せんせい に なまえ お きかれました。', e: 'Maria was asked her name by the teacher.' },
        { t: 'ケンは先生に「静かにしてください」と言われました。', r: 'けん わ せんせい に 「 しずか に して ください 」 と いわれました。', e: 'Ken was told by the teacher to be quiet.' }
      ],
      mistakes: [
        { wrong: 'この魚は食べられます。(you see only bones; the cat ate it)', right: 'この魚はねこに食べられました。', why: 'Without a doer marked with に, 食べられます reads as "can eat". The doer with に shows the passive.' },
        { wrong: '私は先生が呼ばれました。', right: '私は先生に呼ばれました。', why: 'In the passive, the one who did the action takes に, not が.' }
      ],
      patterns: ['呼ばれ', '起こされ', '助けられ', '聞かれ', '言われ']
    },
    {
      slug: 'passive-things',
      title: '受身 (things as subject)',
      pattern: 'Thing は / が + passive (no doer)',
      category: 'auxiliary',
      meaningShort: 'A thing is the subject, and the doer is left out.',
      explanation: `You are at a temple, and you want to say when it was built. Nobody knows who built it, and nobody here cares. 八百年前にこの寺を建てました needs someone to do the building, and you do not have a someone.

You know the passive from the last lesson: the one it happens to becomes the topic. The one it happens to does not have to be a person. A temple is something that things happen to, so it can be the topic as well. この寺は八百年前に建てられました. "This temple was built eight hundred years ago." The temple is the topic, the verb is passive, and the doer has been left out.

This is how Japanese reports facts about places, products and events: ここでは英語が使われています, "English is used here". The thing takes は or が, and no に-doer is needed. With verbs of making, such as 建てる and 書く, the maker is not marked with に. Leave the maker out, as this lesson does.

You can now describe what is made, sold, held or spoken, without having to say by whom.`,
      nuance: 'Where English says "is used", "is sold" or "is held", Japanese usually uses the ている form of the passive for something that is true in general: 売られています. The plain past, 建てられました, tells you what happened once.',
      buildsOn: 'passive',
      bridge: 'When nobody knows or cares who did it, the thing itself becomes the subject and the doer is left out.',
      before: { t: '八百年前にこの寺を建てました。', r: 'はっぴゃく ねん まえ に この てら お たてました。', e: 'Someone built this temple eight hundred years ago.' },
      after: { t: 'この寺は八百年前に建てられました。', r: 'この てら わ はっぴゃく ねん まえ に たてられました。', e: 'This temple was built eight hundred years ago.' },
      formations: [
        { attachesTo: 'verb', rule: 'Thing は / が + passive (no doer)', example: 'この寺は建てられました。' }
      ],
      examples: [
        { t: '日本ではお米が作られています。', r: 'にほん で わ おこめ が つくられて います。', e: 'Rice is grown in Japan.' },
        { t: 'この店では毎日パンが売られています。', r: 'この みせ で わ まいにち ぱん が うられて います。', e: 'Bread is sold in this shop every day.' },
        { t: '会議は来週開かれます。', r: 'かいぎ わ らいしゅう ひらかれます。', e: 'The meeting will be held next week.' },
        { t: 'ここでは英語が使われています。', r: 'ここ で わ えいご が つかわれて います。', e: 'English is used here.' }
      ],
      mistakes: [
        { wrong: '日本でお米を作られています。(you mean rice is grown in Japan)', right: '日本ではお米が作られています。', why: 'In a passive, the thing becomes the subject, so it takes が (or は), not を. Nobody is named, so there is no doer.' }
      ],
      patterns: ['建てられ', '作られ', '売られ', '開かれ', '使われ']
    },
    {
      slug: 'passive-owner',
      title: '受身 (something of mine)',
      pattern: 'Owner は + thing を + passive',
      category: 'auxiliary',
      meaningShort: 'Something of yours was taken or touched, so you are the subject.',
      explanation: `Someone has stolen your wallet. You want to say so, and a straight report is flat: だれかが私の財布を盗みました puts the thief in the middle, and the wallet is only "my wallet". The loss is yours, and the sentence does not feel it.

You know the passive: the one it happens to takes the stage. Here the one it happens to is you, but the verb acts on something of yours. Make yourself the topic, keep the thing as it was, with を, and put the verb in the passive: 私は財布を盗まれました. "I had my wallet stolen." The wallet is still the thing that was taken, so を stays. What the passive adds is the feeling that this happened to you.

The same pattern works for a diary that was read, a bag that was taken, a letter that was read: 日記を読まれました, かばんを取られました, 手紙を読まれました. Often it hurts or annoys, but not always.

You can now say what was done to your things, and how it feels to be you.`,
      nuance: '私の財布が盗まれました is perfectly grammatical. Japanese prefers to make the owner the subject when the loss touches the speaker: 私は財布を盗まれました. The second sounds closer to what happened.',
      buildsOn: 'passive',
      bridge: 'When something is done to a thing of yours, Japanese prefers to make you the subject. The thing stays where it was, with を.',
      before: { t: 'だれかが私の財布を盗みました。', r: 'だれ か が わたし の さいふ お ぬすみました。', e: 'Someone stole my wallet.' },
      after: { t: '私は財布を盗まれました。', r: 'わたし わ さいふ お ぬすまれました。', e: 'I had my wallet stolen.' },
      formations: [
        { attachesTo: 'verb', rule: 'Owner は + thing を + passive', example: '私は財布を盗まれました。' }
      ],
      examples: [
        { t: 'わたしは友だちに日記を読まれました。', r: 'わたし わ ともだち に にっき お よまれました。', e: 'My friend read my diary.' },
        { t: 'ケンは弟にケーキを食べられました。', r: 'けん わ おとうと に けーき お たべられました。', e: 'Ken\'s little brother ate his cake.' },
        { t: 'ケンはとなりの人にかばんを取られました。', r: 'けん わ となり の ひと に かばん お とられました。', e: 'Ken had his bag taken by the person next to him.' }
      ],
      mistakes: [
        { wrong: 'だれかが私の財布を盗まれました。', right: '私はだれかに財布を盗まれました。', why: 'In the passive the doer moves to に, and you, the owner, become the topic.' }
      ],
      patterns: ['盗まれ', 'ぬすまれ', '読まれ', '取られ']
    },
    {
      slug: 'passive-meiwaku',
      title: '受身 (put out by it)',
      pattern: 'Person は + doer に + passive (no object)',
      category: 'auxiliary',
      meaningShort: 'Something happened and landed on you. Always unwelcome.',
      explanation: `You went out without an umbrella, and it rained, and you got soaked. You want to say that the rain was a nuisance to you, but 雨が降りました only reports the weather.

You know that the passive can be used when something of yours is affected: 私は財布を盗まれました. There the verb had an object, and the object was yours. Go one step further. Even a verb with no object, like 降る, can go into the passive when what happened landed on you. 私は雨に降られました. "I was rained on." The rain did nothing to you on purpose, but it came down on you, and the sentence says so.

This passive is only for things you did not want. 赤ちゃんに泣かれました, "the baby cried, and I suffered for it", is natural. A baby laughing, if you enjoyed it, would not use it. If the event was a pleasure, use another verb, such as てくれる.

You can now say that something happened and it was your trouble.`,
      nuance: 'English has no real equivalent, so the gloss "I was rained on" is only a clue. The sense is "it happened, and I was put out by it". It is called the "adversative" or "suffering" passive.',
      buildsOn: 'passive-owner',
      bridge: 'One step further. Even a verb with no object can be passive, if what happened landed on you. This passive is always unwelcome.',
      before: { t: '雨が降りました。', r: 'あめ が ふりました。', e: 'It rained.' },
      after: { t: '私は雨に降られました。', r: 'わたし わ あめ に ふられました。', e: 'I was caught in the rain.' },
      formations: [
        { attachesTo: 'verb', rule: 'Person は + doer に + intransitive verb in the passive', example: '私は雨に降られました。' }
      ],
      examples: [
        { t: 'ゆうべ、赤ちゃんに泣かれて、つかれました。', r: 'ゆうべ、 あかちゃん に なかれて、 つかれました。', e: 'Last night the baby cried, and I was worn out.' },
        { t: 'わたしは友だちに先に行かれました。', r: 'わたし わ ともだち に さき に いかれました。', e: 'My friend went ahead of me, and I was left behind.' },
        { t: 'ケンは雨に降られて、さむくなりました。', r: 'けん わ あめ に ふられて、 さむく なりました。', e: 'Ken was caught in the rain and got cold.' }
      ],
      mistakes: [
        { wrong: '私は友だちに来られて、うれしかったです。(a friend came and you were glad)', right: '友だちが来てくれて、うれしかったです。', why: 'This passive is only for things that were unwelcome. For a pleasure, use てくれる.' }
      ],
      patterns: ['降られ', '泣かれ', '行かれ']
    }
  ]
}

export default chapter
