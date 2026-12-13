import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 1,
  title: 'Speech with the coat off',
  arc: 'You can read careful Japanese, but friends say 食べてる, 置いとく and 何だっけ, and you can\'t yet follow them or answer in kind.',
  lessons: [
    {
      slug: 'teru',
      title: '〜てる',
      pattern: 'Verb て-form + いる, said as てる',
      category: 'construction',
      register: 'casual',
      meaningShort: 'Casual 〜ている: the い drops out.',
      explanation: `You ring Ken on a Saturday afternoon. You do not say 何をしていますか. You hear him answer 今、ご飯食べてる, and the い has vanished. If you only know the careful form, the sentence sounds like it has a hole in it.

You already know 〜ている from N5. It said that an action is going on, or that a state has begun and still holds. 食べている is "is eating", and 住んでいる is "lives".

In speech the い is the weakest sound in the word, so it falls away. 食べている becomes **食べてる**, 読んでいる becomes **読んでる**, and 何を食べている becomes 何を食べてる. The meaning does not change at all, and neither do the rules for choosing 〜ている. Only the speed changes.

This lives in speech, in messages to friends and in dialogue. Reports and essays keep the い. Once you hear てる as ている, a great deal of fast speech opens up: every 〜ている you know has a short twin.`,
      nuance: 'The negative drops the い too: まだ食べてない. The polite form shortens in speech as well: 食べてます is normal at work. Only careful writing keeps 食べています.',
      buildsOn: 'n5:teiru',
      bridge: 'You know 〜ている. In speech the い drops out. Same meaning, said faster.',
      before: { t: '今、ご飯を食べている。', r: 'いま、 ごはん お たべて いる。', e: 'I am eating now.' },
      after: { t: '今、ご飯を食べてる。', r: 'いま、 ごはん お たべてる。', e: 'I am eating now.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + いる → てる', example: '食べている → 食べてる' },
        { attachesTo: 'verb-te', rule: 'で-form + いる → でる', example: '読んでいる → 読んでる' },
        { attachesTo: 'verb-te', rule: 'Negative: ていない → てない', example: '食べていない → 食べてない' }
      ],
      examples: [
        { t: '何を食べてる？', r: 'なに お たべてる？', e: 'What are you eating?' },
        { t: 'ケンは今、寝てるよ。', r: 'ケン わ いま、 ねてる よ。', e: 'Ken is asleep now.' },
        { t: '雨、降ってるね。', r: 'あめ、 ふってる ね。', e: 'It is raining, isn\'t it.' },
        { t: 'マリアは何を読んでる？', r: 'マリア わ なに お よんでる？', e: 'What is Maria reading?' }
      ],
      mistakes: [
        { wrong: '今、何をしてる？(you are speaking to your teacher)', right: '今、何をしていますか。', why: 'てる is the casual twin of ている. To a teacher you keep the full form and the polite ending.' },
        { wrong: '今、寝てるいる。', right: '今、寝てる。', why: 'てる already contains the いる. Do not add it again.' }
      ],
      patterns: ['てる', 'んでる']
    },
    {
      slug: 'toku',
      title: '〜とく',
      pattern: 'Verb て-form + おく, said as とく',
      category: 'construction',
      register: 'casual',
      meaningShort: 'Casual 〜ておく: "do it ahead of time".',
      explanation: `Before a trip, Anna asks if the tickets are sorted. Ken says チケット、買っとくね. If you only know 買っておく, the とく in the middle sounds like a different word.

You have been saying 〜ておく since N4, for doing something ahead of time or leaving it as it is. 買っておく is "buy it in advance".

In speech the てお in the middle is squeezed into one sound: **と**. 買っておく becomes **買っとく**, and 置いておく becomes 置いとく. When the て-form ends in で, the same squeeze makes **ど**: 読んでおく becomes **読んどく**. The meaning is the same as before.

Like てる, this is speech, between friends and family. It also turns up in the past: 買っといた, "I bought it ahead". With it you can promise a favour in the way a friend would: 先にやっとくよ.`,
      nuance: 'In writing and to a teacher, keep ておきます. You will hear 〜ときます between colleagues, but it stays casual.',
      buildsOn: 'n4:te-oku',
      bridge: '〜ておく gets squeezed too: てお becomes と, and でお becomes ど. Still "do it ahead of time".',
      before: { t: '飲み物を買っておく。', r: 'のみもの お かっておく。', e: 'I will buy drinks ahead of time.' },
      after: { t: '飲み物を買っとく。', r: 'のみもの お かっとく。', e: 'I will buy drinks ahead of time.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + おく → とく', example: '買っておく → 買っとく' },
        { attachesTo: 'verb-te', rule: 'で-form + おく → どく', example: '読んでおく → 読んどく' }
      ],
      examples: [
        { t: 'ホテル、予約しとくよ。', r: 'ホテル、 よやくし とく よ。', e: 'I will book the hotel ahead of time.' },
        { t: '窓、開けとく？', r: 'まど、 あけとく？', e: 'Shall I leave the window open?' },
        { t: 'この本、先に読んどくね。', r: 'この ほん、 さき に よんどく ね。', e: 'I will read this book first.' },
        { t: 'アンナがお土産を買っといた。', r: 'アンナ が おみやげ お かっといた。', e: 'Anna bought souvenirs ahead of time.' }
      ],
      mistakes: [
        { wrong: '明日までに読んどきます。(you are promising your teacher)', right: '明日までに読んでおきます。', why: 'とく is the casual squeeze of ておく. For a teacher, keep the full form.' },
        { wrong: '本を読むとく。', right: '本を読んどく。', why: 'とく follows the て-form, so 読んで becomes 読んど. It never follows the dictionary form.' }
      ],
      patterns: ['とく', 'どく']
    },
    {
      slug: 'tatte',
      title: '〜たって',
      pattern: 'Verb た-form + って',
      category: 'construction',
      register: 'casual',
      meaningShort: 'Casual 〜ても: "even if, no matter how".',
      explanation: `Maria says she is going to the beach tomorrow, rain or not. You want to tell her you will go too, and say it the way friends do. 雨が降っても行く is correct, but it sounds a little stiff.

You know 〜ても from N4. It says "even if", and it hooks onto the て-form: 降っても, 読んでも.

Between friends there is a looser way. Take the た-form, which you know from N5, and add **って**: 降った + って is **降ったって**. 読んだ + って is **読んだって**. An い-adjective builds it from its ても form: 高くても becomes **高くたって**, "even if it is expensive". The meaning of ても is kept.

It pairs well with 何 in 何を言ったって, "whatever you say". This way of speaking is for speech only. It lets you say "no matter what" with a shrug.`,
      nuance: 'The same ending, a た-form plus って, also quotes a past event: 「行った」って, "he said he went". Only the sentence tells you which one it is. In this lesson the って always sits after the first clause and is followed by a comma or a pause.',
      buildsOn: 'n4:temo',
      bridge: '〜ても said to a friend. Build it from the た form: 降った becomes 降ったって.',
      before: { t: '雨が降っても、行く。', r: 'あめ が ふって も、 いく。', e: 'Even if it rains, I will go.' },
      after: { t: '雨が降ったって、行く。', r: 'あめ が ふったって、 いく。', e: 'Even if it rains, I will go.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た-form + って', example: '降った → 降ったって' },
        { attachesTo: 'i-adj', rule: 'い-adjective く + たって', example: '高くたって' }
      ],
      examples: [
        { t: '高くたって、買うよ。', r: 'たかくたって、 かう よ。', e: 'Even if it is expensive, I will buy it.' },
        { t: '何を言ったって、ケンは聞かない。', r: 'なに お いったって、 ケン わ きかない。', e: 'Whatever you say, Ken will not listen.' },
        { t: '今から走ったって、間に合わないよ。', r: 'いま から はしったって、 まにあわない よ。', e: 'Even if you run from now, you will not make it.' },
        { t: '疲れたって、行くよ。', r: 'つかれたって、 いく よ。', e: 'Even if I am tired, I will go.' }
      ],
      mistakes: [
        { wrong: '雨が降ったって、行きます。(you are speaking to your teacher)', right: '雨が降っても、行きます。', why: 'たって is the speech version of ても. To a teacher, keep ても.' },
        { wrong: '雨が降るって、行く。(you mean "even if it rains")', right: '雨が降ったって、行く。', why: 'It is the た-form that carries "even if". With the dictionary form, って quotes instead.' }
      ],
      patterns: ['たって', 'くたって', 'だって、']
    },
    {
      slug: 'kke',
      title: '〜っけ',
      pattern: 'Plain form + っけ',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'Asking for something you knew and have lost.',
      explanation: `You are at the station with Ken. The meeting is today, you know you were told the time, and it has gone. You could say 会議は何時ですか, but that asks as if you had never heard it.

You know か from N5. It asks for something you do not know. 会議は何時ですか is a plain question, and the answer is new to you.

Say **っけ** instead, and the question changes. 会議は何時だっけ means "what time was the meeting again?" You did know, and you are trying to bring it back. っけ goes on the plain form: 何時だっけ, 来たっけ, 高かったっけ. With a noun or a な-adjective, add だ first.

It is often half a question to yourself, said aloud, but you can ask a friend with it too: 会議、明日だっけ？ Either way you are reaching for a memory. You can use it for names, dates, places and whether something has happened at all.`,
      nuance: 'At work, the polite form is でしたっけ: 会議は何時でしたっけ. Use it only for something you once knew: asking a stranger\'s name with っけ claims you were told it before.',
      buildsOn: 'n5:ka-question',
      bridge: 'か asks for something you do not know. っけ asks for something you knew and have lost.',
      before: { t: '会議は何時ですか。', r: 'かいぎ わ なんじ です か。', e: 'What time is the meeting?' },
      after: { t: '会議は何時だっけ。', r: 'かいぎ わ なんじ だ っけ。', e: 'What time was the meeting, again?' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だっけ', example: '何時だっけ' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + っけ', example: '来たっけ' },
        { attachesTo: 'i-adj', rule: 'い-adjective + っけ', example: '高かったっけ' }
      ],
      examples: [
        { t: '彼の名前、何だっけ。', r: 'かれ の なまえ、 なん だ っけ。', e: 'What was his name again?' },
        { t: '今日は何曜日だっけ。', r: 'きょう わ なんようび だ っけ。', e: 'What day is it today, again?' },
        { t: '鍵、どこに置いたっけ。', r: 'かぎ、 どこ に おいたっけ。', e: 'Where did I put the key?' },
        { t: '前にここに来たっけ。', r: 'まえ に ここ に きたっけ。', e: 'Have I been here before?' }
      ],
      mistakes: [
        { wrong: '会議は何時ですか。(you were told yesterday and have forgotten, and you are talking to yourself in front of a friend)', right: '会議は何時だっけ。', why: 'か asks as if the answer were new. っけ says you once knew it and are digging it up.' },
        { wrong: 'お名前は何だっけ。(you are asking someone you have just met, and you have never heard the name)', right: 'お名前は何ですか。', why: 'っけ only works for something you knew. For a first meeting, ask with か.' }
      ],
      patterns: ['っけ']
    },
    {
      slug: 'janai-ka',
      title: '〜じゃない (isn\'t it!)',
      pattern: 'Plain form + じゃない',
      category: 'expression',
      register: 'casual',
      meaningShort: 'A delighted reaction: "it is, isn\'t it!"',
      explanation: `Anna sings a song at karaoke, and she is much better than you expected. You want to say so, in the moment, to her face. Here is a trap. 上手じゃない means "she is not good at it", and that is the opposite of what you want.

You know じゃない from N5. 上手じゃない is the plain negative: "not good at it". Said flat, that is what it means.

Now say the same words with a bit of surprise: 上手じゃない！ It means "you're good, aren't you!" The negative is only a shape here. The speaker is pointing at something they have just noticed and asking you to see it too. Listen for ない: in the negative, the voice drops after な (じゃな↘い). In the reaction, じゃない runs on with no drop, and the end is said firmly or rises a little.

The Japanese on the page is identical, so the lesson needs the voice. Read the brackets as hints: 上手じゃない。 (not good at it) against 上手じゃない！ (you're good!). After a verb or an い-adjective there is no trap: すごいじゃない！ can only be the reaction, because "not amazing" is すごくない. Once you can hear the difference, this is one of the commonest ways to react to a nice surprise.`,
      nuance: 'It is a spoken reaction, so it often comes with あ, ほら or すごい. Rising at the end asks you to agree; said firmly, it is close to an exclamation. In both, ない has lost its own fall.',
      buildsOn: 'n5:ja-nai',
      bridge: 'The same words as the negative you know. Said with surprise, and with no drop inside ない, they mean the opposite: "it is, isn\'t it!"',
      before: { t: '上手じゃない。', r: 'じょうず じゃ ない。', e: 'You are not good at it. (said flat)' },
      after: { t: '上手じゃない！', r: 'じょうず じゃ ない！', e: 'You are good, aren\'t you! (said with surprise)' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective stem + じゃない！', example: '上手じゃない！' },
        { attachesTo: 'noun', rule: 'Noun + じゃない！', example: 'いい店じゃない！' },
        { attachesTo: 'i-adj', rule: 'い-adjective + じゃない！', example: 'すごいじゃない！' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + じゃない！', example: 'ちゃんと歌えるじゃない！' }
      ],
      examples: [
        { t: 'すごいじゃない！', r: 'すごい じゃ ない！', e: 'That is amazing, isn\'t it!' },
        { t: 'いい店じゃない！', r: 'いい みせ じゃ ない！', e: 'This is a good place, isn\'t it!' },
        { t: 'ちゃんと歌えるじゃない！', r: 'ちゃんと うたえる じゃ ない！', e: 'You can sing properly, can\'t you!' },
        { t: '歌も上手じゃない！', r: 'うた も じょうず じゃ ない！', e: 'You are good at singing too, aren\'t you!' }
      ],
      mistakes: [
        { wrong: '上手じゃありません！(you are delighted by a friend\'s drawing)', right: '上手じゃない！', why: 'The polite negative only says "not good". The warm reaction needs the plain じゃない, run on with no drop in the voice.' },
        { wrong: '上手じゃない。(you want to say a friend is good, and your voice drops after な)', right: '上手じゃない！', why: 'On paper the two are the same. A drop inside ない makes it the negative. For "you are good!", run じゃない on with no drop.' }
      ],
      patterns: ['じゃない！']
    },
    {
      slug: 'n-janai',
      title: '〜んじゃない (I\'d guess)',
      pattern: 'Plain form + んじゃない',
      category: 'expression',
      register: 'casual',
      meaningShort: 'A soft guess: "isn\'t it probably...?"',
      explanation: `Maria points at a new café and asks if it is expensive. You have not been, but the prices outside look high. You would like to say "I think it might be", and say it gently.

You have just met じゃない！, which pushes a point at the listener: この店、高いじゃない！ is "this place is expensive, you see!" It is a strong statement.

Put **ん** in front and the push softens into a guess. この店、高いんじゃない？ means "isn't this place probably expensive?" You know the ん from N5, where んです explained and asked. Here ん does the same gentle work, setting the sentence up as a view you are offering. The voice rises a little, as in a question.

Plain form plus んじゃない. Nouns and な-adjectives take な first: 休みなんじゃない. Now you can give an opinion without banging the table, and friends can say "maybe so" back.`,
      nuance: 'いいんじゃない？ is the everyday way to say "sounds fine to me": a guess that turns into gentle approval. To someone above you, say んじゃないでしょうか.',
      buildsOn: 'janai-ka',
      bridge: 'Slip ん in front and the push softens into a guess: "isn\'t it probably...?"',
      before: { t: 'この店、高いじゃない！', r: 'この みせ、 たかい じゃ ない！', e: 'This place is expensive, isn\'t it!' },
      after: { t: 'この店、高いんじゃない？', r: 'この みせ、 たかい ん じゃ ない？', e: 'Isn\'t this place probably expensive?' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + んじゃない？', example: '帰ったんじゃない？' },
        { attachesTo: 'i-adj', rule: 'い-adjective + んじゃない？', example: '高いんじゃない？' },
        { attachesTo: 'na-adj', rule: 'な-adjective / noun + なんじゃない？', example: '休みなんじゃない？' }
      ],
      examples: [
        { t: 'ケンは、もう帰ったんじゃない？', r: 'ケン わ、 もう かえった ん じゃ ない？', e: 'Ken\'s probably gone home already, hasn\'t he?' },
        { t: 'この問題、ちょっと難しいんじゃない？', r: 'この もんだい、 ちょっと むずかしい ん じゃ ない？', e: 'Isn\'t this question a bit hard?' },
        { t: 'すずきさん、疲れたんじゃない？', r: 'すずき さん、 つかれた ん じゃ ない？', e: 'Aren\'t you tired, Mr Suzuki?' },
        { t: 'あしたは雨が降るんじゃない？', r: 'あした わ あめ が ふる ん じゃ ない？', e: 'It\'ll probably rain tomorrow, don\'t you think?' }
      ],
      mistakes: [
        { wrong: 'この店、高いじゃない？(you only want to offer a guess)', right: 'この店、高いんじゃない？', why: 'じゃない alone is a push: "it is, you see!". The ん makes it a soft guess.' },
        { wrong: '今日は休みんじゃない？', right: '今日は休みなんじゃない？', why: 'Before ん, a noun or a な-adjective needs な.' }
      ],
      patterns: ['んじゃない']
    },
    {
      slug: 'nanka',
      title: '〜なんか',
      pattern: 'Noun + なんか',
      category: 'particle',
      register: 'casual',
      meaningShort: 'A noun said with a shrug: "things like that".',
      explanation: `Ken offers you a drink at a party. You do not want one, and you want to make it clear it is not your kind of thing. 私はお酒を飲みません is plain, but it does not say how you feel about it.

You know や〜など from N5. 本や雑誌など gives examples politely, and 私はお酒など飲みません uses など on its own for "alcohol and the like".

In speech, **なんか** takes the place of など. It sits after a noun, the same way. 私はお酒なんか飲まない. The meaning "things like" is still there, and, before a negative, there is now an attitude. The speaker is brushing the thing off: "not something like that".

It is also how people play themselves down. 私なんか、下手です means "someone like me is no good at it". Used about others, it can be scornful, so choose it with care. In writing and in polite speech, stay with など.`,
      nuance: 'なんか shrugs when a negative or a put-down follows: お酒なんか飲まない. Offering an example, it is neutral: これなんか、どう？, "how about this one?". About yourself the shrug is modest; about the person you are talking to it can be rude.',
      buildsOn: 'n5:ya-particle',
      bridge: 'や〜など gives examples politely. なんか is its spoken form, and it often shrugs the thing off.',
      before: { t: '私はお酒など飲みません。', r: 'わたし わ おさけ など のみません。', e: 'I do not drink alcohol or the like.' },
      after: { t: '私はお酒なんか飲まない。', r: 'わたし わ おさけ なんか のまない。', e: 'I do not drink alcohol or anything like that.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なんか', example: 'お酒なんか' }
      ],
      examples: [
        { t: 'ゲームなんか、しない。', r: 'ゲーム なんか、 しない。', e: 'I do not play games or anything like that.' },
        { t: 'ケンなんか、知らない。', r: 'ケン なんか、 しらない。', e: 'Ken? I don\'t care about him any more.' },
        { t: '私なんか、下手です。', r: 'わたし なんか、 へた です。', e: 'Someone like me is no good at it.' },
        { t: '虫なんか、こわくない。', r: 'むし なんか、 こわくない。', e: 'I am not scared of bugs or anything.' },
        { t: 'うそなんか、よくない。', r: 'うそ なんか、 よくない。', e: 'Lies and things like that are not good.' }
      ],
      mistakes: [
        { wrong: 'お酒なんか飲みません。(you are writing an email to your teacher)', right: 'お酒などは飲みません。', why: 'なんか carries an attitude and belongs in speech. In a polite email, keep など.' }
      ],
      patterns: ['なんか']
    },
    {
      slug: 'nante',
      title: '〜なんて',
      pattern: 'Plain form + なんて',
      category: 'particle',
      register: 'casual',
      meaningShort: 'After a whole sentence: surprise or scorn at it.',
      explanation: `Anna tells you that Ken lied to his boss. You are shocked. You want to say "to lie like that is wrong", but how do you make the whole act the thing you react to?

You have なんか from the last lesson. It sat on a noun and shrugged at it: うそなんか、よくない. The word it follows is a thing.

**なんて** goes on a whole sentence. うそをつく is "to tell a lie", and うそをつくなんて、よくない means "telling a lie, that is not right". The sentence before なんて is the thing you are reacting to, and what comes after is your reaction: よくない, すごい, 悪い.

This is how you say "I never thought he would" in one breath: ケンが来るなんて、思わなかった. なんて shows surprise, scorn or admiration. It is the feeling that makes it different from a plain こと: ケンが来ることは知らなかった only reports.`,
      nuance: 'なんて often feels emotional. Good surprise works too: 一人で行くなんて、すごいね. Only the tone tells you which way it leans. The reaction can be left unsaid: ここで会うなんて. "Fancy meeting you here."',
      buildsOn: 'nanka',
      bridge: 'なんか sits on a noun. なんて can sit on a whole sentence, and shows surprise or scorn at it.',
      before: { t: 'うそなんか、よくない。', r: 'うそ なんか、 よくない。', e: 'Lies and things like that are not good.' },
      after: { t: 'うそをつくなんて、よくない。', r: 'うそ お つく なんて、 よくない。', e: 'Telling a lie, that is not right.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + なんて', example: '来るなんて' },
        { attachesTo: 'i-adj', rule: 'い-adjective + なんて', example: 'こんなに高いなんて' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だなんて', example: '先生だなんて' }
      ],
      examples: [
        { t: 'こんなに高いなんて、知らなかった。', r: 'こんな に たかい なんて、 しらなかった。', e: 'I did not know it was this expensive.' },
        { t: 'ケンが社長にうそをつくなんて、信じられない。', r: 'ケン が しゃちょう に うそ お つく なんて、 しんじられない。', e: 'Ken lying to the boss? I can\'t believe it.' },
        { t: 'ケンが来るなんて、思わなかった。', r: 'ケン が くる なんて、 おもわなかった。', e: 'I never thought Ken would come.' },
        { t: '一人で行くなんて、すごいね。', r: 'ひとり で いく なんて、 すごい ね。', e: 'Going alone, that is impressive.' },
        { t: '泣くなんて、子どもみたいだ。', r: 'なく なんて、 こども みたい だ。', e: 'Crying over that? You\'re like a child.' }
      ],
      mistakes: [
        { wrong: 'ケンが来るなんか、思わなかった。(you are surprised he came)', right: 'ケンが来るなんて、思わなかった。', why: 'なんか sits on a noun. For a whole sentence that you react to, use なんて.' }
      ],
      patterns: ['なんて']
    },
    {
      slug: 'mon',
      title: '〜もん / 〜もの',
      pattern: 'Plain form + もん',
      category: 'particle',
      register: 'casual',
      meaningShort: 'A pouting reason: "because, you see".',
      explanation: `Ken asks Maria why she is not coming. She is sleepy, and it is a good enough reason for her, but she wants to say it with a pout. 眠いから is a reason, and it is a little flat.

You know から from N5. 行かない。眠いから gives the reason after the main point, and it is neutral.

Swap から for **もん**, and the reason has a mood. 行かない。眠いもん. It says "because I'm sleepy, that's why", and it pushes back a little, like a child or a friend making an excuse. **もの** is the same word, said a little more softly, often by women, in speech and in messages.

It follows the plain form and usually comes at the end, closing the sentence. With a noun or a な-adjective, だ goes before it: 嫌いだもん. It is for family and friends. Never use it with a boss.`,
      nuance: 'もん is an excuse, said with feeling. In an emotional chat it sounds cute. In a serious talk it sounds childish.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から gives a reason. もん gives one with a pout: an excuse, used with family and friends. もの is the same word said a little more softly.',
      before: { t: '行かない。眠いから。', r: 'いかない。 ねむい から。', e: 'I am not going. Because I am sleepy.' },
      after: { t: '行かない。眠いもん。', r: 'いかない。 ねむい もん。', e: 'I am not going. I am sleepy, so there.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + もん', example: '知らないもん' },
        { attachesTo: 'i-adj', rule: 'い-adjective + もん', example: '眠いもん' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だもん', example: '嫌いだもん' }
      ],
      examples: [
        { t: '食べない。おいしくないもん。', r: 'たべない。 おいしく ない もん。', e: 'I am not eating. It is not tasty, so there.' },
        { t: '知らないもん。', r: 'しらない もん。', e: 'I do not know, so there.' },
        { t: 'まだ遊びたいもん。', r: 'まだ あそびたい もん。', e: 'I still want to play, you see.' },
        { t: '聞いてなかったもの。', r: 'きいて なかった もの。', e: 'Well, nobody told me.' }
      ],
      mistakes: [
        { wrong: '遅れました。道が混んでたもん。(you are speaking to your boss)', right: '遅れました。道が混んでいましたから。', why: 'もん is a pout. To a boss, a reason is given with から and polite speech.' },
        { wrong: '食べない。嫌いもん。', right: '食べない。嫌いだもん。', why: 'A な-adjective or a noun needs だ before もん.' }
      ],
      patterns: ['もん']
    }
  ]
}

export default chapter
