import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 8,
  title: 'What one ought to do',
  arc: 'You can say "must" and "may". You can\'t yet say what is right, give a word of advice, wave a worry away, or say how the world works.',
  lessons: [
    {
      slug: 'beki',
      title: '〜べき',
      pattern: 'Plain verb (dictionary form) + べきだ',
      category: 'auxiliary',
      meaningShort: '"Ought to": the right thing, in the speaker\'s judgement.',
      explanation: `A friend borrowed money and has not paid it back. You think she should. You can say 返さなければならない, but that sounds as if a rule forces her. What you mean is that it is the right thing to do, and you are the one saying so.

You know なければならない from N5: it says there is no choice, because of a rule or a need. 約束は守らなければならない. **べき** says it from your own view of what is right. 約束は守るべきだ. "One ought to keep a promise." Add べき to the dictionary form of the verb and close with だ or です.

For する, there are two forms and both are in use: するべき and すべき. The verb in front of べき stays in the dictionary form. べき itself never changes; the だ or です after it carries the tense and the politeness.

To say "ought not", make べき negative and leave the verb alone: 人に言うべきではない. In speech, べきじゃない. The negative goes on べき, never on the verb: 人の悪口を言うべきではない, "one ought not to speak ill of others".

Now you can say what is right and what is not, and stand behind the judgement.`,
      nuance: 'べき is about what is right, not what is required. なければならない is an obligation imposed from outside. べき is a judgement the speaker is making, and it can sound strong, so it is often softened with と思う: 守るべきだと思います. べきではない is a judgement, not a ban. When a rule forbids something, use てはいけない: ここに入ってはいけない.',
      buildsOn: 'n5:nakereba-narimasen',
      bridge: 'なければならない: there is no choice. べき: it is the right thing, in my judgement.',
      before: { t: '約束は守らなければならない。', r: 'やくそく わ まもらなければ ならない。', e: 'You must keep a promise.' },
      after: { t: '約束は守るべきだ。', r: 'やくそく わ まもる べき だ。', e: 'One ought to keep a promise.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + べきだ', example: '守るべきだ' },
        { attachesTo: 'verb-irregular', rule: 'する → するべき or すべき', example: 'するべきだ、すべきだ' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + べきではない', example: '言うべきではない' }
      ],
      examples: [
        { t: '困っている人は、助けるべきです。', r: 'こまって いる ひと わ、 たすける べき です。', e: 'One ought to help people who are in trouble.' },
        { t: '親は、子どもと本を読む時間をつくるべきだ。', r: 'おや わ、 こども と ほん お よむ じかん お つくる べき だ。', e: 'Parents ought to make time to read with their children.' },
        { t: '大事な話の前には、十分に準備すべきだ。', r: 'だいじな はなし の まえ に わ、 じゅうぶん に じゅんび すべき だ。', e: 'You ought to prepare fully before an important talk.' },
        { t: '早く寝るべきだ。', r: 'はやく ねる べき だ。', e: 'You ought to go to bed early.' },
        { t: '学生は勉強するべきだ。', r: 'がくせい わ べんきょう する べき だ。', e: 'Students ought to study.' }
      ],
      mistakes: [
        { wrong: '会社の規則では、八時までに来るべきだ。(it is a company rule)', right: '会社の規則では、八時までに来なければならない。', why: 'When a rule forces it, use なければならない. べき is your own judgement of what is right.' },
        { wrong: 'もっと勉強したべきだ。', right: 'もっと勉強するべきだ。', why: 'べき follows the dictionary form. The verb never takes た in front of べき.' },
        { wrong: '人に言わないべきだ。', right: '人に言うべきではない。', why: 'The negative goes on べき, not on the verb. 言うべきではない keeps the verb as it was.' }
      ],
      patterns: ['べき', 'べきではない', 'べきではありません', 'べきじゃない']
    },
    {
      slug: 'koto-da',
      title: '〜ことだ (advice)',
      pattern: 'Plain verb + ことだ',
      category: 'construction',
      meaningShort: '"What you should do is": a tip from someone who knows.',
      explanation: `Your friend has a bad cold and asks you what to do. You have had colds before, and you know what helps. You do not want to lecture her about what is right. You want to give her a tip.

You know べき from the last lesson: 早く寝るべきだ is a judgement about what is right. **ことだ** is a different job. It is a piece of advice from one who has been there. 熱があるときは、早く寝ることだ. "When you have a fever, what you need to do is go to bed early." The verb is plain, and こと turns it into a thing you can name. Then だ says that this thing is the answer.

The advice often follows a goal or a trouble: 上手になりたいなら、毎日練習することだ. The negative is possible too: 太りたくなければ、食べすぎないことだ. It is advice from someone with more experience, so it suits a senior talking to a junior. Do not use it to your boss or teacher.

Now you can answer a friend who is stuck with the one thing that has helped you.`,
      nuance: 'ことだ gives advice for a goal. It does not make a moral judgement, and it does not suit a rule that applies to everyone. The advice often comes with a condition: たら, ば, ときは.',
      buildsOn: 'beki',
      bridge: 'べき judges. ことだ advises: one tip from someone who knows.',
      before: { t: '早く寝るべきだ。', r: 'はやく ねる べき だ。', e: 'One ought to go to bed early.' },
      after: { t: '熱があるときは、早く寝ることだ。', r: 'ねつ が ある とき わ、 はやく ねる こと だ。', e: 'When you have a fever, what you need is to go to bed early.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことだ', example: '寝ることだ' },
        { attachesTo: 'verb-nai', rule: 'Verb ない + ことだ', example: '食べすぎないことだ' }
      ],
      examples: [
        { t: '上手になりたいなら、毎日練習することだ。', r: 'じょうず に なりたい なら、 まいにち れんしゅう する こと だ。', e: 'If you want to get good, practise every day.' },
        { t: '太りたくなければ、食べすぎないことだ。', r: 'ふとりたくなければ、 たべすぎない こと だ。', e: 'If you do not want to put on weight, do not eat too much.' },
        { t: '困ったときは、すぐ先生に聞くことです。', r: 'こまった とき わ、 すぐ せんせい に きく こと です。', e: 'When you are stuck, ask your teacher straight away.' },
        { t: 'すぐ謝ることだ。', r: 'すぐ あやまる こと だ。', e: 'What you should do is apologise at once.' }
      ],
      mistakes: [
        { wrong: '約束は守ることだ。(you mean that it is simply right, for everyone)', right: '約束は守るべきだ。', why: 'ことだ is a tip for reaching a goal. A judgement about what is right for anyone is べき.' },
        { wrong: '部長、かぜのときは早く寝ることですよ。(to your boss)', right: '部長、かぜのときは早く休んだほうがいいですよ。', why: 'ことだ is advice from above. To someone senior, use ほうがいい.' }
      ],
      patterns: ['ないことだ']
    },
    {
      slug: 'koto-wa-nai',
      title: '〜ことはない',
      pattern: 'Plain verb + ことはない',
      category: 'construction',
      meaningShort: '"There is no need to": waves a worry or a duty away.',
      explanation: `Your friend broke a cup at your house, and she keeps saying sorry. It was nobody's fault, and you want her to stop. You could say 謝らないでください, but that is a request. You want to tell her it is not necessary.

You know ことだ from the last lesson: すぐ謝ることだ is the advice to apologise at once. Put は and ない after こと, and the advice turns over: there is no call for the act at all. **ことはない**. あなたが謝ることはない. "There is no need for you to apologise."

It comes with a warm, reassuring tone, and it can be used for worries, tasks and duties: 心配することはない, 急ぐことはない. It is a common answer to someone who is anxious. Because it brushes the need away, it does not forbid, and it does not blame.

Now you can reassure a friend, and release them from a duty that was never theirs.`,
      nuance: 'ことはない is not a ban. It says that doing it would be pointless or needless. The polite form is ことはありません. It sits in speech and in writing equally well. After a た form you have the N5 meaning: 行ったことはない, "I have never been".',
      buildsOn: 'koto-da',
      bridge: 'ことだ: this is the thing to do. ことはない: there is no need to do it.',
      before: { t: 'すぐ謝ることだ。', r: 'すぐ あやまる こと だ。', e: 'What you should do is apologise at once.' },
      after: { t: 'あなたが謝ることはない。', r: 'あなた が あやまる こと わ ない。', e: 'There is no need for you to apologise.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことはない', example: '謝ることはない' }
      ],
      examples: [
        { t: 'そんなに心配することはありません。', r: 'そんな に しんぱい する こと わ ありません。', e: 'There is no need to worry so much.' },
        { t: 'まだ時間があるから、急ぐことはない。', r: 'まだ じかん が ある から、 いそぐ こと わ ない。', e: 'There is still time, so there is no need to hurry.' },
        { t: '全部覚えることはありませんよ。', r: 'ぜんぶ おぼえる こと わ ありません よ。', e: 'There is no need to learn all of it.' },
        { t: 'そんなに怒ることはないでしょう。', r: 'そんな に おこる こと わ ない でしょう。', e: 'There is surely no need to get that angry.' }
      ],
      mistakes: [
        { wrong: 'あなたが謝ることだ。(you mean it was not her fault, so no need)', right: 'あなたが謝ることはない。', why: 'ことだ advises doing it. To say it is not needed, put は and ない after こと.' },
        { wrong: '心配したことはない。(you mean there is no need to worry)', right: '心配することはない。', why: 'After た, ことはない means "have never". For "no need", use the dictionary form.' }
      ],
      patterns: ['ことはない', 'ことはありません']
    },
    {
      slug: 'te-mo-kamawanai',
      title: '〜てもかまわない',
      pattern: 'Verb て + もかまわない',
      category: 'construction',
      meaningShort: '"I do not mind if": a warm, slightly formal permission.',
      explanation: `A guest arrives and hesitates at the door. She does not want to take your seat. You want to tell her that she can sit anywhere, and that you are not bothered at all.

You know てもいい from N5: "you may". ここに座ってもいいです is a plain permission. **てもかまわない** says it with a softer, more reassuring edge. かまう, often written 構う, is "to mind", so 構わない is "does not mind". ここに座っても構いません. "I do not mind if you sit here." The speaker is the one to whom it matters, and the speaker says that it is fine.

It sounds a little more formal and more generous than てもいい. It is common in polite speech and in notices. The form for asking is ても構いませんか: 写真を撮っても構いませんか.

Now you can put a guest at ease, and ask permission in a careful voice.`,
      nuance: 'The speaker is the person allowing it. 構いません is natural from the host to a guest. When you ask for permission, てもいいですか is plainer and safe. ても構いませんか is more careful.',
      buildsOn: 'n5:te-mo-ii',
      bridge: 'てもいい allows it. てもかまわない says "I do not mind", a little more formal and more reassuring.',
      before: { t: 'ここに座ってもいいです。', r: 'ここ に すわって も いい です。', e: 'You may sit here.' },
      after: { t: 'ここに座っても構いません。', r: 'ここ に すわって も かまいません。', e: 'I do not mind if you sit here.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + も構いません', example: '座っても構いません' },
        { attachesTo: 'i-adj', rule: 'い-adjective: くても + 構いません', example: '高くても構いません' }
      ],
      examples: [
        { t: '先に帰っても構いませんよ。', r: 'さき に かえって も かまいません よ。', e: 'I do not mind if you go home first.' },
        { t: '少し遅れても構いませんが、連絡してください。', r: 'すこし おくれて も かまいません が、 れんらく して ください。', e: 'I do not mind if you are a little late, but please let me know.' },
        { t: '辞書を使っても構いませんか。', r: 'じしょ お つかって も かまいません か。', e: 'Would you mind if I used a dictionary?' },
        { t: '高くても構わないので、いい部屋を探しています。', r: 'たかくて も かまわない ので、 いい へや お さがして います。', e: 'I do not mind if it is expensive, so I am looking for a good room.' }
      ],
      mistakes: [
        { wrong: '今度、みんなで旅行に行っても構わないね。(you are suggesting it would be nice)', right: '今度、みんなで旅行に行ってもいいね。', why: 'てもいい can also suggest an idea. ても構わない only says you do not mind, so it cannot suggest.' }
      ],
      patterns: ['構いません', '構わない']
    },
    {
      slug: 'mono-da',
      title: '〜ものだ (how things are)',
      pattern: 'Plain verb + ものだ',
      category: 'construction',
      meaningShort: '"That is how it is": a general truth that everyone knows.',
      explanation: `Your younger cousin is complaining that she has to study. You want to say that it is what students do, and everyone knows it. 学生は勉強するべきだ would be your own opinion, and it would sound like a lecture.

You know べき from earlier in this chapter: it is your judgement of what is right. **ものだ** is different. It states how things are, as a general truth that nobody argues with. 学生は勉強するものだ. "Students are supposed to study." Put もの after a plain verb and close with だ. The subject is a group or a type of person: 子ども, 学生, 人間.

ものだ does not give your opinion. It presents the thing as the way of the world, what people do and are expected to do: 人は間違えるものだ, 若いときは失敗するものだ. Because it leans on common sense, it can comfort (everyone makes mistakes) or quietly correct (目上の人にはけいごを使うものだ), but the weight is the world's, not yours.

Now you can talk about how people, ages and things tend to behave.`,
      nuance: 'ものだ can still sound like a lecture, because common sense is hard to argue with. If you mean it is right in your own view, use べき.',
      buildsOn: 'beki',
      bridge: 'べき is my judgement. ものだ is how things are, as everyone knows.',
      before: { t: '学生は勉強するべきだ。', r: 'がくせい わ べんきょう する べき だ。', e: 'Students ought to study.' },
      after: { t: '学生は勉強するものだ。', r: 'がくせい わ べんきょう する もの だ。', e: 'Students are supposed to study.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ものだ', example: '勉強するものだ' }
      ],
      examples: [
        { t: '子どもは外で遊ぶものだ。', r: 'こども わ そと で あそぶ もの だ。', e: 'Children are meant to play outside.' },
        { t: '人は誰でも間違えるものです。', r: 'ひと わ だれ でも まちがえる もの です。', e: 'Everyone makes mistakes. People do.' },
        { t: '若いときは、失敗するものだよ。', r: 'わかい とき わ、 しっぱい する もの だ よ。', e: 'When you are young, you make mistakes. That is how it is.' },
        { t: '親は子どものことを心配するものだ。', r: 'おや わ こども の こと お しんぱい する もの だ。', e: 'Parents always worry about their children.' }
      ],
      mistakes: [
        { wrong: '学生は勉強するべきだ。(you are only saying how students are, as everyone knows)', right: '学生は勉強するものだ。', why: 'べき is your judgement of what is right. ものだ states how things are.' }
      ],
      patterns: ['ものだ', 'ものです']
    },
    {
      slug: 'ta-mono-da',
      title: '〜たものだ (used to)',
      pattern: 'Verb た + ものだ',
      category: 'construction',
      meaningShort: '"Used to do": a fond memory of something done again and again.',
      explanation: `You are looking at a photograph of the river where you swam as a child. You want to say that you did it every summer, and that you miss it. 子どものころ、よく泳いだ is true, but it is only a fact.

You know ものだ from the last lesson, in the present: 子どもは外で遊ぶものだ is how children are. Put the verb in the past, and the same ending looks back instead: 子どものころ、よく外で遊んだものだ. "When I was a child, I used to play outside a lot." The truth that was general has become a memory that was yours, said with warmth.

It nearly always goes with words for time and often: 子どものころ, 若いころ, よく, 毎日. The feeling is fondness, or a touch of longing. The thing recalled happened many times, and does not any more.

Now you can tell the stories of your own past, with the feeling that they are gone.`,
      nuance: 'The two senses share a shape because both appeal to how things are. With た it becomes fond recollection rather than a rule. It does not fit a single event: 昨日、友だちに会った stays as it is.',
      buildsOn: 'mono-da',
      bridge: 'Put it in the past and "how things are" becomes "how things used to be", said fondly.',
      before: { t: '子どもは外で遊ぶものだ。', r: 'こども わ そと で あそぶ もの だ。', e: 'Children are meant to play outside.' },
      after: { t: '子どものころ、よく外で遊んだものだ。', r: 'こども の ころ、 よく そと で あそんだ もの だ。', e: 'When I was a child, I used to play outside a lot.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + ものだ', example: '遊んだものだ' }
      ],
      examples: [
        { t: '学生のころは、よく夜中まで友だちと話したものだ。', r: 'がくせい の ころ わ、 よく よなか まで ともだち と はなした もの だ。', e: 'When I was a student, I used to talk with friends until the middle of the night.' },
        { t: '若いころ、毎日一時間走ったものです。', r: 'わかい ころ、 まいにち いちじかん はしった もの です。', e: 'When I was young, I used to run for an hour every day.' },
        { t: 'この道は、よく母と歩いたものだ。', r: 'この みち わ、 よく はは と あるいた もの だ。', e: 'I used to walk along this road with my mother a lot.' },
        { t: '子どものころ、夏になると、川で泳いだものだ。', r: 'こども の ころ、 なつ に なる と、 かわ で およいだ もの だ。', e: 'As a child, I used to swim in the river when summer came.' }
      ],
      mistakes: [
        { wrong: '子どものころ、よく外で遊ぶものだ。(you are remembering your own childhood)', right: '子どものころ、よく外で遊んだものだ。', why: 'The present ものだ states how things are. To remember your own past, put the verb in た.' },
        { wrong: '昨日、友だちに会ったものだ。', right: '昨日、友だちに会った。', why: 'たものだ recalls something that happened again and again. A single event is just た.' }
      ],
      patterns: ['たものだ', 'んだものだ']
    }
  ]
}

export default chapter
