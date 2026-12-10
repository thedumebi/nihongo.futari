import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 8,
  title: 'Building on the ます-stem',
  arc: 'You can say you did something too much (食べすぎる). The same stem carries many more endings you don\'t have yet.',
  lessons: [
    {
      slug: 'yasui',
      title: '〜やすい',
      pattern: 'Verb ます-stem + やすい',
      category: 'construction',
      meaningShort: '"Easy to do": an い-adjective built on a verb.',
      explanation: `A friend is choosing between two kinds of medicine. One is a small tablet and the other is a big capsule, and you want to say that the tablet is easy to swallow. You can say この薬を飲みます, and you can say a thing is cheap or good, but you cannot yet say how a thing feels to do.

You already know the stem. In 買いに行きます the ます came off and 買い was left, and in 食べすぎます it was 食べ. That bare stem is a handy block that other words can ride on. Put **やすい** on it: 飲みます becomes 飲み, and 飲み + やすい is 飲みやすい, "easy to drink".

The result is an ordinary い-adjective, so everything you learned about い-adjectives in N5 still works: 飲みやすいです, 飲みやすくないです, 飲みやすかったです, and 飲みやすい薬 before a noun. The thing that is easy to do is the topic, so it takes は or が, not を: この薬は飲みやすいです.

Now you can describe things by how they behave in your hands, and that is most of what people say when they recommend a pen, a pair of shoes or a teacher.`,
      nuance: 'Careful: 分かりやすい says a thing is easy to understand, and 書きやすい a pen is easy to write with. The word before やすい is what you do to the thing, and the thing itself is the topic.',
      buildsOn: 'n5:ni-purpose',
      bridge: 'You have used the stem in 買いに行きます and 食べすぎます. Put やすい on the same stem and you get "easy to do".',
      before: { t: 'この薬を飲みます。', r: 'この くすり お のみます。', e: 'I take this medicine.' },
      after: { t: 'この薬は飲みやすいです。', r: 'この くすり わ のみ やすい です。', e: 'This medicine is easy to take.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + やすい', example: '飲みやすい' },
        { attachesTo: 'i-adj', rule: 'やすい bends like any い-adjective', example: '飲みやすくない、飲みやすかった' }
      ],
      examples: [
        { t: 'このペンは書きやすいです。', r: 'この ぺん わ かき やすい です。', e: 'This pen is easy to write with.' },
        { t: 'このくつは歩きやすいです。', r: 'この くつ わ あるき やすい です。', e: 'These shoes are easy to walk in.' },
        { t: 'この車は運転しやすいです。', r: 'この くるま わ うんてんし やすい です。', e: 'This car is easy to drive.' },
        { t: 'この本は読みやすかった。', r: 'この ほん わ よみ やすかった。', e: 'This book was easy to read.' }
      ],
      mistakes: [
        { wrong: 'この薬は飲みにやすいです。', right: 'この薬は飲みやすいです。', why: 'に is for 買いに行きます, going somewhere to do it. やすい joins straight onto the bare stem.' },
        { wrong: 'この薬は飲むやすいです。', right: 'この薬は飲みやすいです。', why: 'やすい needs the ます-stem, not the dictionary form.' }
      ],
      patterns: ['やすい', 'やすかった']
    },
    {
      slug: 'nikui',
      title: '〜にくい',
      pattern: 'Verb ます-stem + にくい',
      category: 'construction',
      meaningShort: '"Hard to do": the opposite of やすい.',
      explanation: `The friend picks the capsule after all, and now you want to say the opposite about it: it is hard to swallow. You have the pattern for "easy". You need its mirror.

You know 読みやすいです. Keep the stem and change the ending. **にくい** is the opposite of やすい, and it is built the same way: 読み + にくい is 読みにくい, "hard to read". It is an い-adjective too, so 読みにくいです, 読みにくくないです and 読みにくかったです all work.

Nothing else changes. The thing you are judging is still the topic and takes は or が: この字は読みにくいです. The stem is still the bare ます-stem.

Now you can complain as well as recommend. Between やすい and にくい you can grade almost anything people use or do: a road, a fish with many bones, a phone with tiny buttons.`,
      nuance: 'にくい sits on a verb and says the doing is awkward. A thing that is hard in itself, such as an exam, is 難しい: この試験は難しいです.',
      buildsOn: 'yasui',
      bridge: 'やすい and にくい are a pair. Same stem, opposite meaning.',
      before: { t: 'この字は読みやすいです。', r: 'この じ わ よみ やすい です。', e: 'This writing is easy to read.' },
      after: { t: 'この字は読みにくいです。', r: 'この じ わ よみ にくい です。', e: 'This writing is hard to read.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + にくい', example: '読みにくい' },
        { attachesTo: 'i-adj', rule: 'にくい bends like any い-adjective', example: '読みにくくない、読みにくかった' }
      ],
      examples: [
        { t: 'この道は歩きにくいです。', r: 'この みち わ あるき にくい です。', e: 'This road is hard to walk on.' },
        { t: 'この魚は食べにくいです。', r: 'この さかな わ たべ にくい です。', e: 'This fish is hard to eat.' },
        { t: 'このペンは書きにくい。', r: 'この ぺん わ かき にくい。', e: 'This pen is hard to write with.' },
        { t: 'この地図は見にくいです。', r: 'この ちず わ み にくい です。', e: 'This map is hard to read.' }
      ],
      mistakes: [
        { wrong: 'この字は読みにくいです。(the writing is big and neat)', right: 'この字は読みやすいです。', why: 'にくい says hard, やすい says easy. The stem stays the same, so check which way the judgement goes.' },
        { wrong: 'この字は読むにくいです。', right: 'この字は読みにくいです。', why: 'Like やすい, にくい joins onto the ます-stem.' }
      ],
      patterns: ['にくい', 'にくかった']
    },
    {
      slug: 'kata',
      title: '〜方',
      pattern: 'Verb ます-stem + 方',
      category: 'construction',
      meaningShort: '"The way of doing": a noun built from a verb.',
      explanation: `You have a new camera and you cannot work it out. You want to tell the shop assistant that you do not know how to use it. You can say the camera is hard to use, but you cannot yet say "how".

You know このカメラは使いにくいです: the stem 使い with an adjective on it. Put a noun on the stem instead and you get **方**, read かた: 使い + 方 is 使い方, "the way of using". It is a noun, so it can sit anywhere a noun sits.

Because the result is a noun, it can no longer take を. The thing you use becomes a noun that belongs to the way, and の links them, as it links any two nouns: このカメラの使い方. And 使い方 itself is a thing you can know, ask about or teach: このカメラの使い方が分かりません.

Now you can ask how to do things, and tell someone how: 漢字の書き方, 料理の作り方, 駅への行き方. 方 can also be read ほう, as in のほうが, but after a stem it is かた.`,
      nuance: 'The を of the object turns into の: 漢字を書きます becomes 漢字の書き方. 方 goes on actions you can do well or badly: 書き方, 作り方, 話し方.',
      buildsOn: 'nikui',
      bridge: 'やすい and にくい made an adjective from the stem. 方 makes a noun. Because it is a noun, the object\'s を becomes の.',
      before: { t: 'このカメラは使いにくいです。', r: 'この かめら わ つかい にくい です。', e: 'This camera is hard to use.' },
      after: { t: 'このカメラの使い方が分かりません。', r: 'この かめら の つかい かた が わかりません。', e: 'I do not understand how to use this camera.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 方', example: '使い方' },
        { attachesTo: 'noun', rule: 'Object + の + stem + 方', example: 'カメラの使い方' }
      ],
      examples: [
        { t: '漢字の書き方を教えてください。', r: 'かんじ の かき かた お おしえて ください。', e: 'Please teach me how to write the kanji.' },
        { t: 'この料理の作り方が分かりません。', r: 'この りょうり の つくり かた が わかりません。', e: 'I do not know how to make this dish.' },
        { t: '駅への行き方を聞きました。', r: 'えき え の いき かた お ききました。', e: 'I asked the way to the station.' },
        { t: 'すずきさんの話し方はやさしいです。', r: 'すずき さん の はなし かた わ やさしい です。', e: 'Mr Suzuki\'s way of speaking is gentle.' }
      ],
      mistakes: [
        { wrong: 'このカメラは使いにくいです。(you mean you do not know how to work it)', right: 'このカメラの使い方が分かりません。', why: '使いにくい says the camera is awkward. Not knowing how needs the noun 使い方.' },
        { wrong: 'このカメラを使い方が分かりません。', right: 'このカメラの使い方が分かりません。', why: '使い方 is a noun, so it cannot take を. The camera joins it with の.' }
      ],
      patterns: ['方']
    },
    {
      slug: 'hajimeru',
      title: '〜始める',
      pattern: 'Verb ます-stem + 始める',
      category: 'construction',
      meaningShort: '"Start doing": a verb that rides on another verb.',
      explanation: `You are telling a friend about a dinner. You sat down at seven, and by quarter past you had already started eating. You know how to say you ate too much, but not that you began.

You know 食べすぎました. すぎる is a verb that rides on the stem of another verb: 食べ + すぎる. **始める** rides the same way. 食べ + 始める is 食べ始める, "start eating". The first verb says what, and 始める says that it is the beginning.

始める is a verb in its own right, so it bends like one: 食べ始めます, 食べ始めました, 食べ始めない. Only the last part changes, and the stem stays put.

Now you can mark the beginning of any action. Next you will see a sudden start, and then words for the middle and the end.`,
      nuance: 'The thing begun is usually something with a natural run, such as eating, reading or raining. For a one-moment action like 死ぬ or 着く, use another verb.',
      buildsOn: 'n5:sugiru',
      bridge: 'すぎる rides on a verb\'s stem. 始める rides the same way: "start doing".',
      before: { t: '食べすぎました。', r: 'たべ すぎました。', e: 'I ate too much.' },
      after: { t: '食べ始めました。', r: 'たべ はじめました。', e: 'I started eating.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 始める', example: '食べ始める' }
      ],
      examples: [
        { t: '雨が降り始めました。', r: 'あめ が ふり はじめました。', e: 'It started to rain.' },
        { t: '先生が話し始めました。', r: 'せんせい が はなし はじめました。', e: 'The teacher began to speak.' },
        { t: '去年、日本語を勉強し始めました。', r: 'きょねん、 にほんご お べんきょうし はじめました。', e: 'I started studying Japanese last year.' },
        { t: 'アンナさんが歌い始めた。', r: 'あんな さん が うたい はじめた。', e: 'Anna began to sing.' }
      ],
      mistakes: [
        { wrong: 'ケーキを食べ始めました。(you ate far more than you should have)', right: 'ケーキを食べすぎました。', why: 'すぎる is "too much". 始める is "begin". Both ride on the stem, so the meaning of the second verb is all that differs.' },
        { wrong: 'ケーキを食べて始めました。', right: 'ケーキを食べ始めました。', why: '始める joins onto the bare stem, not onto the て-form.' }
      ],
      patterns: ['始め']
    },
    {
      slug: 'dasu',
      title: '〜出す',
      pattern: 'Verb ます-stem + 出す',
      category: 'construction',
      meaningShort: '"Burst into doing": a sudden start.',
      explanation: `You are in a quiet room. A baby has been lying there peacefully, and without warning she starts to cry. You can say she began to cry. 泣き始めました is correct, but it is flat. It does not say how suddenly it came.

You know 始める: stem plus 始める is a plain beginning. Another verb sits on the stem in the same way, and it is **出す**. 出す is the verb "to put out", and after a stem it has come to mean something bursting out. 泣き出す is "burst into tears", 笑い出す is "burst out laughing", and 雨が降り出す is "it suddenly starts to rain".

Where 始める is neutral, 出す is sudden and unplanned. That fits, because the original picture is of something being let out. The stem is the same and the shape is the same. Only the feeling of the beginning is different.

Now you can say when something sets off by itself and catches everyone by surprise.`,
      nuance: 'A thing you do on purpose and plan, such as a lesson or a meeting, takes 始める. You cannot 出す a thing that you decide to start: 勉強し出す sounds as if the study began by itself.',
      buildsOn: 'hajimeru',
      bridge: 'Both mean "start". 始める is a plain beginning. 出す is sudden and unplanned: it bursts out.',
      before: { t: '赤ちゃんが泣き始めました。', r: 'あかちゃん が なき はじめました。', e: 'The baby started crying.' },
      after: { t: '赤ちゃんが泣き出しました。', r: 'あかちゃん が なき だしました。', e: 'The baby burst into tears.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 出す', example: '泣き出す' }
      ],
      examples: [
        { t: '急に雨が降り出しました。', r: 'きゅう に あめ が ふり だしました。', e: 'Suddenly it started to rain.' },
        { t: 'ケンさんは急に笑い出しました。', r: 'けん さん わ きゅう に わらい だしました。', e: 'Ken suddenly burst out laughing.' },
        { t: '犬が走り出した。', r: 'いぬ が はしり だした。', e: 'The dog suddenly ran off.' },
        { t: 'バスが動き出しました。', r: 'ばす が うごき だしました。', e: 'The bus started to move.' }
      ],
      mistakes: [
        { wrong: '来月から、日本語を勉強し出します。(a plan you made)', right: '来月から、日本語を勉強し始めます。', why: '出す is for sudden, unplanned starts. A start you planned is 始める.' },
        { wrong: '赤ちゃんが泣き出す。(you want to say it is crying right now)', right: '赤ちゃんが泣いています。', why: '出す is the moment of bursting out. For something under way, ている.' }
      ],
      patterns: ['出し']
    },
    {
      slug: 'tsuzukeru',
      title: '〜続ける',
      pattern: 'Verb ます-stem + 続ける',
      category: 'construction',
      meaningShort: '"Keep on doing": the middle of an action.',
      explanation: `You are telling a friend about a long hike. You started in the morning, and you did not stop until the evening. You have the word for the beginning, 歩き始めました, but nothing yet for the long middle.

You know 歩き始めました: the stem 歩き with 始める. A third verb sits on the same stem: **続ける**, read つづける. 歩き + 続ける is 歩き続ける, "keep on walking". It carries on from the start, so it fits what you already said: 歩き始めました。そして、歩き続けました.

続ける is a verb, so it bends as one does: 歩き続けます, 歩き続けました, 歩き続けない. The stem does not change.

Now you can describe an action that goes on and on. You can already say ている for "in progress", and 続ける adds the feeling of effort or of not stopping.`,
      nuance: 'For rain and snow, 降りつづく is the usual verb. Use 続ける for actions a person carries on with, such as walking, reading and working.',
      buildsOn: 'hajimeru',
      bridge: 'After the start, the middle: "keep on doing".',
      before: { t: '歩き始めました。', r: 'あるき はじめました。', e: 'I started walking.' },
      after: { t: '歩き続けました。', r: 'あるき つづけました。', e: 'I kept on walking.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 続ける', example: '歩き続ける' }
      ],
      examples: [
        { t: 'ケンさんは三時間走り続けました。', r: 'けん さん わ さんじかん はしり つづけました。', e: 'Ken kept running for three hours.' },
        { t: '毎日、日本語を勉強し続けています。', r: 'まいにち、 にほんご お べんきょうし つづけて います。', e: 'I keep on studying Japanese every day.' },
        { t: '子どもは夜まで遊び続けた。', r: 'こども わ よる まで あそび つづけた。', e: 'The children kept playing until night.' },
        { t: 'マリアさんは朝から本を読み続けています。', r: 'まりあ さん わ あさ から ほん お よみ つづけて います。', e: 'Maria has been reading since the morning.' }
      ],
      mistakes: [
        { wrong: '歩き始めました。(you walked from morning to evening without stopping)', right: '歩き続けました。', why: '始める marks the beginning only. For going on without stopping, 続ける.' },
        { wrong: 'ずっと歩いて続けました。', right: 'ずっと歩き続けました。', why: '続ける joins onto the bare stem, not the て-form.' }
      ],
      patterns: ['続け']
    },
    {
      slug: 'owaru',
      title: '〜終わる',
      pattern: 'Verb ます-stem + 終わる',
      category: 'construction',
      meaningShort: '"Finish doing": the end of an action.',
      explanation: `You are on the phone to a friend, and she asks whether you have finished the book she lent you. You want to say you have read it all the way to the last page. 読み始めました says you began, and 読み続けました says you kept at it. Neither says you are done.

You know 歩き始めました and 歩き続けました, the start and the middle. The end rides on the stem in the same way: **終わる**. 読み + 終わる is 読み終わる, "finish reading". It is another verb that bends as usual: 読み終わりました, 読み終わらない.

The first verb has to be a task with a natural end: a book, a meal, a letter, a piece of homework. You can finish reading a book, but you cannot 歩き終わる a walk that you took for pleasure and ended whenever you liked.

Now you have the whole line: 始める, 続ける, 終わる. You can tell the story of an action from its first moment to its last.`,
      nuance: 'There is a second verb, 終える, which says the same thing as a deliberate act. 終わる is what you will hear most. And 読み終わった本 is a perfectly good phrase: "a book I have finished reading".',
      buildsOn: 'tsuzukeru',
      bridge: 'And the end: "finish doing". It is used for tasks that have a natural end.',
      before: { t: '本を読み続けました。', r: 'ほん お よみ つづけました。', e: 'I kept on reading the book.' },
      after: { t: '本を読み終わりました。', r: 'ほん お よみ おわりました。', e: 'I finished reading the book.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 終わる', example: '読み終わる' }
      ],
      examples: [
        { t: 'ごはんを食べ終わりました。', r: 'ごはん お たべ おわりました。', e: 'I finished eating.' },
        { t: '手紙を書き終わった。', r: 'てがみ お かき おわった。', e: 'I finished writing the letter.' },
        { t: 'ばんごはんを作り終わってから、テレビを見ます。', r: 'ばんごはん お つくり おわって から、 てれび お みます。', e: 'After I finish making dinner, I will watch TV.' },
        { t: 'この本は、もう読み終わりましたか。', r: 'この ほん わ、 もう よみ おわりました か。', e: 'Have you finished reading this book yet?' }
      ],
      mistakes: [
        { wrong: '本を読み続けました。(you reached the last page)', right: '本を読み終わりました。', why: '続ける is the middle, with no end in sight. 終わる says you got to the end.' },
        { wrong: '本を読んで終わりました。', right: '本を読み終わりました。', why: '終わる joins onto the bare stem, not the て-form.' }
      ],
      patterns: ['終わり', '終わった']
    },
    {
      slug: 'sa',
      title: '〜さ',
      pattern: 'い-adjective (い dropped) / な-adjective + さ',
      category: 'construction',
      meaningShort: 'Turns an adjective into a noun for its degree.',
      explanation: `You are choosing a room, and you want to ask how big it is. You can say the room is spacious, 広いです, but you cannot yet put the size itself in a sentence and ask what the figure is.

You know この部屋は広いです. 広い tells you what the room is like. To talk about how much of it there is, you need a noun. Take the い off the adjective and put **さ** in its place: 広い becomes 広さ, "spaciousness, area". 高い becomes 高さ, "height", 長い becomes 長さ, "length", and 重い becomes 重さ, "weight".

A な-adjective takes さ directly: 便利 becomes 便利さ, "convenience". Because 広さ is a noun, it works like any noun and can take は, が or を: この部屋の広さはどのくらいですか, "how big is this room?"

Now you can measure and compare things in a sentence of their own, and ask how much of a quality something has.`,
      nuance: 'Not every adjective makes a natural さ word. The common ones are the ones that measure something: 高さ, 長さ, 重さ, 広さ, 大きさ. Feelings turn up too (うれしさ, 楽しさ), but you will meet them in reading more than in speech.',
      buildsOn: 'n5:i-adjective',
      bridge: 'Swap an adjective\'s い for さ and it becomes a noun you can measure: height, length, weight.',
      before: { t: 'この部屋は広いです。', r: 'この へや わ ひろい です。', e: 'This room is spacious.' },
      after: { t: 'この部屋の広さはどのくらいですか。', r: 'この へや の ひろさ わ どの くらい です か。', e: 'How big is this room?' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective, い dropped + さ', example: '広い → 広さ' },
        { attachesTo: 'na-adj', rule: 'な-adjective + さ', example: '便利 → 便利さ' }
      ],
      examples: [
        { t: '大きさは同じです。', r: 'おおきさ わ おなじ です。', e: 'The size is the same.' },
        { t: 'この町の便利さが好きです。', r: 'この まち の べんりさ が すき です。', e: 'I like how convenient this town is.' },
        { t: '今日は風の強さが気になります。', r: 'きょう わ かぜ の つよさ が き に なります。', e: 'I am worried about how strong the wind is today.' },
        { t: 'この部屋の広さは、ちょうどいいです。', r: 'この へや の ひろさ わ、 ちょうど いい です。', e: 'The size of this room is just right.' }
      ],
      mistakes: [
        { wrong: 'この部屋は広さです。(you mean the room is spacious)', right: 'この部屋は広いです。', why: 'さ makes a noun for the amount of a quality. To say that something has the quality, keep the adjective.' },
        { wrong: 'この部屋の広いはどのくらいですか。', right: 'この部屋の広さはどのくらいですか。', why: 'After の, the adjective needs to become a noun with さ.' }
      ],
      patterns: ['広さ', '大きさ', '便利さ', '強さ']
    },
    {
      slug: 'garu',
      title: '〜がる',
      pattern: 'Adjective stem + がる',
      category: 'construction',
      meaningShort: 'Shows signs of feeling it: for other people\'s feelings.',
      explanation: `Your little brother is standing outside in the wind with his arms wrapped around himself, and you want to tell a friend that he is cold. You know 寒いです. But 弟は寒いです sounds odd, as if you were reading his mind.

You know 私は寒いです, and you know 私は新しいくつがほしいです. An adjective of feeling states something only you can feel, so about yourself it is plain and direct. For someone else, Japanese says that they show signs of it. Drop the い from the adjective and add **がる**: 寒い becomes 寒がる, and ほしい becomes ほしがる. The brother is "showing that he is cold".

がる makes a verb, and a verb takes を, so the が of ほしい becomes を: 弟は新しいくつをほしがっています. The ている is the usual ending, because you are describing what you can see him doing at this moment.

Now you can talk about the feelings of other people without claiming to feel them yourself. Other adjectives work the same way: こわい becomes こわがる, and a な-adjective such as いや becomes いやがる.`,
      nuance: 'がる is used for feelings that show: wanting, fearing, being cold. For the speaker, use the plain adjective. If you use がる about yourself, it sounds as if you were watching yourself from outside.',
      buildsOn: 'n5:hoshii',
      bridge: 'You can state your own feelings, but not someone else\'s as fact. がる says they show signs of it. It makes a verb, so が becomes を, and it is usually said がっている.',
      before: { t: '私は新しいくつがほしいです。', r: 'わたし わ あたらしい くつ が ほしい です。', e: 'I want new shoes.' },
      after: { t: '弟は新しいくつをほしがっています。', r: 'おとうと わ あたらしい くつ お ほしがって います。', e: 'My younger brother wants new shoes.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective, い dropped + がる', example: '寒い → 寒がる、ほしい → ほしがる' },
        { attachesTo: 'na-adj', rule: 'な-adjective + がる', example: 'いや → いやがる' }
      ],
      examples: [
        { t: '子どもは犬を怖がっています。', r: 'こども わ いぬ お こわがって います。', e: 'The child is afraid of the dog.' },
        { t: '弟は寒がっている。', r: 'おとうと わ さむがって いる。', e: 'My younger brother is feeling the cold.' },
        { t: '子どもはその薬を嫌がっています。', r: 'こども わ その くすり お いやがって います。', e: 'The child does not want that medicine.' },
        { t: 'ケンさんは暑がっています。', r: 'けん さん わ あつがって います。', e: 'Ken is feeling the heat.' }
      ],
      mistakes: [
        { wrong: 'わたしは新しいくつをほしがっています。', right: 'わたしは新しいくつがほしいです。', why: 'がる is for what you see in someone else. Your own feeling is said straight, with the adjective.' },
        { wrong: '弟は新しいくつがほしがっています。', right: '弟は新しいくつをほしがっています。', why: 'がる makes a verb, so the thing wanted takes を, not が.' }
      ],
      patterns: ['がって', 'がる', 'がり']
    },
    {
      slug: 'tagaru',
      title: '〜たがる',
      pattern: 'Verb ます-stem + たがる',
      category: 'construction',
      meaningShort: 'Another person wants to do something: たい plus がる.',
      explanation: `A child at the station is pulling at her mother's sleeve, and you want to say she wants to go home. You know 帰りたいです, but that is your own wish, and you cannot know hers.

You know ほしがる: take the い off ほしい and add がる, to show that someone else wants a thing. But ほしい is for things. For wanting to do something you learned たい, and たい ends in い, as ほしい does. It is an い-adjective, so it takes がる in the same way: たい becomes **たがる**. 帰りたい becomes 帰りたがる, and the usual ending is たがっています.

The particle is the same as it was. The thing the person wants to do is a verb, so the object takes を as it always did: 子どもはお茶を飲みたがっています. With たい you may hear が: お茶が飲みたい. With たがる it is always を.

Now you can say what other people want to do, as you see it, and you can describe a child, a friend or a pet without speaking for them.`,
      nuance: 'Because たがる describes what is visible, it is natural for children, pets and anyone whose wish shows in their behaviour. About a person you do not know well, a cautious speaker uses ようです or そうです.',
      buildsOn: 'garu',
      bridge: 'たい ends in い like ほしい, so it takes がる in the same way.',
      before: { t: '私は帰りたいです。', r: 'わたし わ かえりたい です。', e: 'I want to go home.' },
      after: { t: '子どもは帰りたがっています。', r: 'こども わ かえりたがって います。', e: 'The child wants to go home.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + たい → たがる', example: '帰りたがる' }
      ],
      examples: [
        { t: '弟は日本へ行きたがっています。', r: 'おとうと わ にほん え いきたがって います。', e: 'My younger brother wants to go to Japan.' },
        { t: '子どもはもっと遊びたがっています。', r: 'こども わ もっと あそびたがって います。', e: 'The child wants to play more.' },
        { t: 'マリアさんは日本の本を買いたがっています。', r: 'まりあ さん わ にほん の ほん お かいたがって います。', e: 'Maria wants to buy a Japanese book.' },
        { t: 'ケンさんは早く帰りたがっている。', r: 'けん さん わ はやく かえりたがって いる。', e: 'Ken wants to get home early.' }
      ],
      mistakes: [
        { wrong: '弟はケーキを食べたいです。(you are describing what your brother wants)', right: '弟はケーキを食べたがっています。', why: 'たい states your own wish. For someone else, たがる.' },
        { wrong: 'わたしは帰りたがっています。', right: 'わたしは帰りたいです。', why: 'For your own feeling, say たい. たがる is for what you see in others.' }
      ],
      patterns: ['たがって', 'たがる']
    }
  ]
}

export default chapter
