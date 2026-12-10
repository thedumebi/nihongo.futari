import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 16,
  title: 'Spans and deadlines',
  arc: 'You can say when (とき) and until (まで). You can\'t yet say "all the while", "at some point during" or "by".',
  lessons: [
    {
      slug: 'aida',
      title: '〜間 (all the while)',
      pattern: 'Verb (ている) / Noun の + 間',
      category: 'construction',
      meaningShort: '"While": a stretch of time that the second half fills.',
      explanation: `You spent the summer holiday at home, and you want to say you were there the whole time. 夏休みのとき、国に帰りました says something else. It names one moment and a single trip.

You know 夏休みのとき. とき points at a point in time, a moment that something happens at. A holiday, though, is a stretch, and for a stretch you need a word with length. That word is **間**, read あいだ. It means "the space between", and in time it means the whole stretch from start to end. 夏休みの間、ずっと国にいました. "All through the summer holiday, I was at home."

The second half lasts for the whole of the stretch. That is why it is often a state or a continuing action, and why ずっと, "all the time", sits happily in it. Before 間 comes a noun with の, or a verb that describes something going on: a ている form, or いる and ある themselves. 子どもが寝ている間、本を読んでいました. "While the child was sleeping, I was reading."

Now you can talk about what went on during a stretch, not only at a moment.`,
      nuance: 'The two halves usually run side by side. If the second half is a single event that happens once in the stretch, you need a different word, which is the next lesson.',
      buildsOn: 'n5:toki',
      bridge: 'とき is a point in time. 間 is a stretch, and the second half lasts the whole of it. Before it comes 〜ている or a noun with の.',
      before: { t: '夏休みのとき、国に帰りました。', r: 'なつやすみ の とき、 くに に かえりました。', e: 'I went back to my country in the summer holiday.' },
      after: { t: '夏休みの間、ずっと国にいました。', r: 'なつやすみ の あいだ、 ずっと くに に いました。', e: 'I was in my country all through the summer holiday.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + 間', example: '夏休みの間' },
        { attachesTo: 'verb-te', rule: 'Verb (ている) + 間', example: '寝ている間' }
      ],
      examples: [
        { t: '子どもが寝ている間、本を読んでいました。', r: 'こども が ねて いる あいだ、 ほん お よんで いました。', e: 'While the child was sleeping, I was reading a book.' },
        { t: '夏休みの間、毎日およぎました。', r: 'なつやすみ の あいだ、 まいにち およぎました。', e: 'I swam every day throughout the summer holiday.' },
        { t: '母が出かけている間、わたしは犬を見ています。', r: 'はは が でかけて いる あいだ、 わたし わ いぬ お みて います。', e: 'While my mother is out, I am looking after the dog.' },
        { t: '日本にいる間、いろいろな人に会いたいです。', r: 'にほん に いる あいだ、 いろいろ な ひと に あいたい です。', e: 'While I am in Japan, I want to meet all kinds of people.' }
      ],
      mistakes: [
        { wrong: '子どもが寝る間、本を読んでいました。', right: '子どもが寝ている間、本を読んでいました。', why: 'For a stretch that is going on, the first half takes ている. The bare 寝る is a different, one-off action.' },
        { wrong: '夏休み間、ずっと国にいました。', right: '夏休みの間、ずっと国にいました。', why: 'A noun joins 間 with の.' }
      ],
      patterns: ['の間', 'ている間']
    },
    {
      slug: 'aida-ni',
      title: '〜間に (at some point during)',
      pattern: 'Verb (ている) / Noun の + 間に',
      category: 'construction',
      meaningShort: '"While": one thing that happens at a point inside a stretch.',
      explanation: `The child is asleep, and you have a small window. You want to say you went shopping during it. 子どもが寝ている間、買い物に行きました would mean you were out shopping the whole time. It sounds strange, because shopping does not go on all afternoon, and you came back.

You know 寝ている間, "all the while the child was asleep". 間 gives a stretch, and the second half fills it. To pick one point inside the stretch instead, add に, the に that marks a point in time, as in 七時に. A stretch contains many points, and に picks one. 子どもが寝ている間に、買い物に行きました. "While the child was asleep, I went shopping."

The second half now happens once, and it happens before the stretch ends. That is why 間に often brings a sudden event: 留守の間に、友だちが来ました, "my friend came while I was out".

You can now say what happened inside a stretch, and you can tell a long action from a single one with one small に.`,
      nuance: 'The に is doing real work here. 留守の間 is the whole absence. 留守の間に is something that happened during it. When the stretch will end soon, 間に has a feel of "while the chance lasts".',
      buildsOn: 'aida',
      bridge: 'Add に and you pin one point inside the stretch. The second half happens once, before the stretch ends.',
      before: { t: '子どもが寝ている間、本を読んでいました。', r: 'こども が ねて いる あいだ、 ほん お よんで いました。', e: 'While the child was sleeping, I was reading a book.' },
      after: { t: '子どもが寝ている間に、買い物に行きました。', r: 'こども が ねて いる あいだ に、 かいもの に いきました。', e: 'While the child was sleeping, I went shopping.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + 間に', example: '留守の間に' },
        { attachesTo: 'verb-te', rule: 'Verb (ている) + 間に', example: '寝ている間に' }
      ],
      examples: [
        { t: '留守の間に、友だちが来ました。', r: 'るす の あいだ に、 ともだち が きました。', e: 'A friend came while I was out.' },
        { t: '日本にいる間に、京都に行きたいです。', r: 'にほん に いる あいだ に、 きょうと に いきたい です。', e: 'While I am in Japan, I want to go to Kyoto.' },
        { t: '母が料理をしている間に、わたしは手紙を書きました。', r: 'はは が りょうり お して いる あいだ に、 わたし わ てがみ お かきました。', e: 'While my mother was cooking, I wrote a letter.' },
        { t: '雨がやんでいる間に、帰りましょう。', r: 'あめ が やんで いる あいだ に、 かえりましょう。', e: 'Let\'s go home while the rain has stopped.' }
      ],
      mistakes: [
        { wrong: '子どもが寝ている間、買い物に行きました。(you went once and came back)', right: '子どもが寝ている間に、買い物に行きました。', why: 'Without に, the shopping fills the whole stretch. A single event inside the stretch needs に.' },
        { wrong: '夏休みの間に、毎日およぎました。', right: '夏休みの間、毎日およぎました。', why: 'Something that goes on all through the stretch does not take に.' }
      ],
      patterns: ['間に']
    },
    {
      slug: 'made-ni',
      title: '〜までに (by)',
      pattern: 'Noun / Verb + までに',
      category: 'particle',
      meaningShort: '"By": the action happens once, no later than a time.',
      explanation: `Your teacher says the homework is due on Friday. You want to say you will hand it in on or before Friday. Friday is a limit, and the thing you do has to happen once before the limit arrives.

You know 五時まで働きます. まで marks the end of a stretch: you keep working up to five o'clock, and then you stop. The action goes on throughout. To say that an action happens once, and no later than a time, add に: 五時までに帰ります. "I will be home by five."

This is the same に that you met in 七時に, a point in time. まで gives the end of a stretch, and に picks a point inside it. Together they say that the action will happen at some point before the end. That is the difference in meaning, and it is the same one as in 間 and 間に.

Now you can set deadlines. Use まで for what continues up to a time, and までに for what must be finished by then.`,
      nuance: 'Ask yourself whether the action could go on the whole time. 働く can fill the hours up to five, so まで. 帰る happens once, so までに. Nouns for a day or a time go straight before までに: 金曜日までに.',
      buildsOn: 'n5:made-time',
      bridge: 'The same に at work. まで: the action continues up to that time. までに: it happens once, no later than that time.',
      before: { t: '五時まで働きます。', r: 'ごじ まで はたらきます。', e: 'I work until five.' },
      after: { t: '五時までに帰ります。', r: 'ごじ まで に かえります。', e: 'I will be home by five.' },
      formations: [
        { attachesTo: 'noun', rule: 'Time / day + までに', example: '五時までに' },
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + までに', example: '子どもが帰るまでに' }
      ],
      examples: [
        { t: '金曜日までに、本を返してください。', r: 'きんようび まで に、 ほん お かえして ください。', e: 'Please return the book by Friday.' },
        { t: '七時までに、駅に着きます。', r: 'しちじ まで に、 えき に つきます。', e: 'I will arrive at the station by seven.' },
        { t: 'あしたまでに、宿題をしなければなりません。', r: 'あした まで に、 しゅくだい お し なければ なりません。', e: 'I have to do my homework by tomorrow.' },
        { t: '十時までに、ねます。', r: 'じゅうじ まで に、 ねます。', e: 'I will go to bed by ten.' }
      ],
      mistakes: [
        { wrong: '五時までに働きます。(you work until five)', right: '五時まで働きます。', why: 'までに is for something that happens once before the time. Working goes on up to five, so it is まで.' },
        { wrong: '五時まで、駅に着きます。', right: '五時までに、駅に着きます。', why: 'Arriving happens once. Use までに for the deadline.' }
      ],
      patterns: ['までに']
    },
    {
      slug: 'juu-chuu',
      title: '〜中 (じゅう / ちゅう)',
      pattern: 'Noun + 中',
      category: 'construction',
      meaningShort: '"Throughout" or "in the middle of": 間 squeezed into a suffix.',
      explanation: `The sign outside a meeting room says that phones cannot be answered while the meeting is on. A sign cannot afford a long sentence, and it does not need one.

You know 会議の間、電話に出られません. 間 gives a stretch, and a noun with の comes before it. Take away の間 and put one character after the noun: **中**. 会議中は、電話に出られません. "During the meeting, I cannot answer the phone." The shape is shorter, and the idea is the same.

There are two readings, and each has its own meaning. Read じゅう, and 中 means "throughout, all over": 一日中, "all day", and 世界中, "all over the world". Read ちゅう, and it means "in the middle of": 会議中, 食事中, "while eating". The reading is not decided by a rule. Learn it with each word, as you learn the reading of any other word.

Now you can read the signs and notices that use it, and say it yourself in a few characters.`,
      nuance: 'The readings do not follow a clean rule. 午前中 is ちゅう and 今日中 is じゅう. With に, 今日中に means "some time within today", a deadline like までに. Treat each word as vocabulary. Words for a time or a place that is a whole, like 世界, 一日 and 今日, tend to take じゅう. Words for an activity tend to take ちゅう.',
      buildsOn: 'aida',
      bridge: '間 squeezed into a suffix. Read じゅう it means throughout (一日中, 世界中). Read ちゅう it means in the middle of (会議中, 食事中). The reading is learned word by word.',
      before: { t: '会議の間、電話に出られません。', r: 'かいぎ の あいだ、 でんわ に でられません。', e: 'I cannot answer the phone during the meeting.' },
      after: { t: '会議中は、電話に出られません。', r: 'かいぎ ちゅう わ、 でんわ に でられません。', e: 'I cannot answer the phone while the meeting is on.' },
      formations: [
        { attachesTo: 'noun', rule: 'Activity noun + 中 (ちゅう): in the middle of', example: '会議中' },
        { attachesTo: 'noun', rule: 'Time or place noun + 中 (じゅう): throughout', example: '一日中' }
      ],
      examples: [
        { t: '一日中、雨でした。', r: 'いちにち じゅう、 あめ でした。', e: 'It rained all day.' },
        { t: '世界中の人が、この歌を知っています。', r: 'せかい じゅう の ひと が、 この うた お しって います。', e: 'People all over the world know this song.' },
        { t: '食事中は、テレビを見ません。', r: 'しょくじ ちゅう わ、 てれび お みません。', e: 'I do not watch television while eating.' },
        { t: '今日中に、手紙を送ります。', r: 'きょう じゅう に、 てがみ お おくります。', e: 'I will send the letter by the end of today.' }
      ],
      mistakes: [
        { wrong: '会議のなかは、電話に出られません。(during the meeting)', right: '会議中は、電話に出られません。', why: '中 read なか means "inside" a place. For "in the middle of an event", the reading is ちゅう.' }
      ],
      patterns: ['会議中', '食事中', '世界中', '今日中']
    },
    {
      slug: 'baai',
      title: '〜場合',
      pattern: 'Verb / Noun の + 場合',
      category: 'construction',
      register: 'formal',
      meaningShort: '"In the case that": a situation that may or may not arise.',
      explanation: `You are writing the rules for a school trip, and you want to say what happens if it rains. A rule has to describe something that may happen, and it may not.

You know 雨のときは、中止です. とき is a time when something happens, and it covers things that will certainly come, like 朝, or that are happening now. 雨のときは is fine, but it sounds like a time that arrives. To describe a case that you have prepared for, which might never come, use **場合** instead: 雨の場合は、中止です. "In the case of rain, it is cancelled."

場合 means "case, circumstance". It joins what comes before it the way とき does: a noun takes の, and a verb takes its plain form. It is the word of rules, notices and instructions, so you will see 場合は at the head of a line in a manual.

Now you can write and read the "if this happens" lines of rules, and say what to do in a case that may never arise.`,
      nuance: '場合 reads coldly in conversation, where たら would do. It belongs where someone has planned for a situation: notices, manuals, contracts, tests. Do not use it for something that will certainly happen, such as 夏休みになる場合.',
      buildsOn: 'n5:toki',
      bridge: 'とき is a time that comes. 場合 is a case that may or may not arise. You will see it in rules and instructions.',
      before: { t: '雨のときは、中止です。', r: 'あめ の とき わ、 ちゅうし です。', e: 'When it rains, it is cancelled.' },
      after: { t: '雨の場合は、中止です。', r: 'あめ の ばあい わ、 ちゅうし です。', e: 'In the case of rain, it is cancelled.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + 場合', example: '雨の場合' },
        { attachesTo: 'verb-plain', rule: 'Verb (plain form) + 場合', example: '分からない場合' }
      ],
      examples: [
        { t: '火事の場合は、このドアから出てください。', r: 'かじ の ばあい わ、 この どあ から でて ください。', e: 'In the case of a fire, please leave by this door.' },
        { t: '分からない場合は、先生に聞いてください。', r: 'わからない ばあい わ、 せんせい に きいて ください。', e: 'If you do not understand, please ask the teacher.' },
        { t: '大学に入れなかった場合は、どうしますか。', r: 'だいがく に はいれなかった ばあい わ、 どう します か。', e: 'What will you do if you do not get into university?' },
        { t: '時間がない場合は、電話で話しましょう。', r: 'じかん が ない ばあい わ、 でんわ で はなしましょう。', e: 'If there is no time, let\'s talk by phone.' }
      ],
      mistakes: [
        { wrong: '夏休みになる場合は、国に帰ります。', right: '夏休みになるときは、国に帰ります。', why: 'The summer holiday will certainly come, so it is a time, とき. 場合 is for a case that may not happen.' }
      ],
      patterns: ['場合']
    },
    {
      slug: 'mama',
      title: '〜まま',
      pattern: 'Verb (た) / Noun の + まま',
      category: 'construction',
      meaningShort: '"As it is": left in one state while something else goes on.',
      explanation: `You came home tired, and in the morning you woke up still wearing your coat, with the window open. You want to say that you slept without closing it.

You know 窓が開いています. The state of the window is how it is: it is open. Now you want to say that you left it as it was while you did something else, and that you would usually do something about it. **まま** means "as it is". You put the action in the た-form in front of it, and the state that the action left behind stays on: 窓を開けたまま、寝ました. "I slept with the window left open."

The first half names the state you left, and the second half is what you did while it stayed. It is nearly always something you would expect to change. You would normally shut the window, take your shoes off, or sit down before you eat. まま says that did not happen.

Now you can describe things left undone, and the slightly careless things people do.`,
      nuance: 'After a noun, まま takes の: 昔のまま, "exactly as it was long ago". It suits verbs that leave a state behind, such as 開ける, つける, 着る and 立つ.',
      buildsOn: 'n5:teiru-state',
      bridge: '開いている says the result remains. 〜たまま says it was left as it was while something else went on, usually when you would expect it to change.',
      before: { t: '窓が開いています。', r: 'まど が あいて います。', e: 'The window is open.' },
      after: { t: '窓を開けたまま、寝ました。', r: 'まど お あけた まま、 ねました。', e: 'I slept with the window left open.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb (た form) + まま', example: '開けたまま' },
        { attachesTo: 'noun', rule: 'Noun + の + まま', example: '昔のまま' }
      ],
      examples: [
        { t: 'コートを着たまま、部屋に入りました。', r: 'こーと お きた まま、 へや に はいりました。', e: 'I went into the room with my coat on.' },
        { t: '立ったまま、ごはんを食べます。', r: 'たった まま、 ごはん お たべます。', e: 'I eat standing up.' },
        { t: 'めがねをかけたまま、顔を洗いました。', r: 'めがね お かけた まま、 かお お あらいました。', e: 'I washed my face with my glasses still on.' },
        { t: 'ドアを開けたまま、出かけました。', r: 'どあ お あけた まま、 でかけました。', e: 'I went out with the door left open.' }
      ],
      mistakes: [
        { wrong: '窓を開けているまま、寝ました。', right: '窓を開けたまま、寝ました。', why: 'まま follows the た-form, which names the state that was left behind. It does not take ている.' }
      ],
      patterns: ['たまま']
    },
    {
      slug: 'zuni',
      title: '〜ずに',
      pattern: 'Verb (ない form, ない → ず) + に',
      category: 'construction',
      register: 'written',
      meaningShort: '"Without doing": 〜ないで in its written clothes.',
      explanation: `You are reading a short diary written by a learner of your own level. One line says he left the house without eating breakfast. The line does not say 食べないで, and the verb ends in something you do not know yet.

You know 朝ごはんを食べないで、出かけました. ないで means "without doing". It is spoken, and it does not look out of place in writing. There is a more formal way to say the same thing, which you see in writing, in speeches and in set phrases. Swap ない for **ず** and add に: 朝ごはんを食べずに、出かけました. "I went out without eating breakfast."

The meaning is the same as before. Only the clothes changed. One verb is special: する becomes せずに, not しずに: 勉強せずに、遊びました.

Now you can read and write "without doing" in the careful voice, and you will recognise it when you see ずに on a page.`,
      nuance: 'ずに is written and slightly formal, yet common in everyday talk for a few verbs, such as 何も言わずに. ずに cannot make a request. Use ないで for that: 何も言わないでください.',
      buildsOn: 'n5:te-negative',
      bridge: '〜ないで in its written clothes. Swap ない for ず and add に. する becomes せずに.',
      before: { t: '朝ごはんを食べないで、出かけました。', r: 'あさごはん お たべない で、 でかけました。', e: 'I went out without eating breakfast.' },
      after: { t: '朝ごはんを食べずに、出かけました。', r: 'あさごはん お たべず に、 でかけました。', e: 'I went out without eating breakfast.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb (ない form) ない → ず + に', example: '食べずに' },
        { attachesTo: 'verb-suru', rule: 'する → せずに', example: '勉強せずに' }
      ],
      examples: [
        { t: '何も言わずに、帰りました。', r: 'なにも いわず に、 かえりました。', e: 'I went home without saying anything.' },
        { t: '傘を持たずに、出かけました。', r: 'かさ お もたず に、 でかけました。', e: 'I went out without an umbrella.' },
        { t: '辞書を使わずに、この本を読みました。', r: 'じしょ お つかわず に、 この ほん お よみました。', e: 'I read this book without using a dictionary.' },
        { t: '休まずに、一年間働きました。', r: 'やすまず に、 いちねんかん はたらきました。', e: 'I worked for a year without taking a day off.' },
        { t: '練習せずに、試合に出ました。', r: 'れんしゅう せず に、 しあい に でました。', e: 'I played in the match without practising.' }
      ],
      mistakes: [
        { wrong: '何も言わずにください。', right: '何も言わないでください。', why: 'ずに joins two halves of a sentence. To ask someone not to do something, you need ないでください.' },
        { wrong: '食べないずに、出かけました。', right: '食べずに、出かけました。', why: 'ず takes the place of ない. It does not follow it.' }
      ],
      patterns: ['ずに']
    }
  ]
}

export default chapter
