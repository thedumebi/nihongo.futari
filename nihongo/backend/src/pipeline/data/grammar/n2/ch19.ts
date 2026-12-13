import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 19,
  title: 'As long as, unless, without',
  arc: 'You have four conditionals. None of them says "as long as", "unless", "without" or "it all depends on".',
  lessons: [
    {
      slug: 'kagiri',
      title: '〜かぎり (as long as)',
      pattern: 'Plain form + かぎり',
      category: 'conjunction',
      meaningShort: '"As long as": for as long as that stays true.',
      explanation: `Ken has moved to Japan for work. He promises himself that as long as he is there, he will use Japanese. It is not "if". It is a promise that lasts for exactly as long as one condition does.

You know **ば** from N4: 日本にいれば、日本語を使う. "If I am in Japan, I use Japanese." It states a condition, and the result follows when it is met. **かぎり** adds a time span to the condition. 日本にいるかぎり、日本語を使う. "For as long as I am in Japan, I will use Japanese." The condition is a state that keeps going, and the result holds throughout. When the state ends, the promise ends with it.

かぎり follows a plain form, usually of a verb that describes a state or an ongoing situation: いる, ある, 動く, 続く. The result is often a promise, a resolve or a rule. 限り is the same word in kanji, and both spellings are common; this course writes かぎり.

Now you can make a promise or a rule that stays in force for exactly as long as something stays true.`,
      nuance: 'かぎり needs a condition that lasts: いる, ある, 続ける, 生きている. A one-off event does not suit it: 雨が降ったかぎり is not natural. The result usually holds without a change: a rule, a resolve or a plain fact.',
      buildsOn: 'n4:ba-conditional',
      bridge: 'ば is "if". かぎり is "for as long as that stays true".',
      before: { t: '日本にいれば、日本語を使う。', r: 'にほん に いれば、 にほんご お つかう。', e: 'If I am in Japan, I use Japanese.' },
      after: { t: '日本にいるかぎり、日本語を使う。', r: 'にほん に いる かぎり、 にほんご お つかう。', e: 'As long as I am in Japan, I use Japanese.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かぎり', example: 'いるかぎり' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + かぎり', example: '元気なかぎり' },
        { attachesTo: 'noun', rule: 'Noun + である + かぎり', example: '学生であるかぎり' }
      ],
      examples: [
        { t: '体が動くかぎり、働き続けたい。', r: 'からだ が うごく かぎり、 はたらきつづけたい。', e: 'As long as my body moves, I want to keep working.' },
        { t: 'この店が開いているかぎり、毎日来るつもりだ。', r: 'この みせ が あいて いる かぎり、 まいにち くる つもり だ。', e: 'As long as this shop is open, I intend to come every day.' },
        { t: '体が丈夫なかぎり、働きたい。', r: 'からだ が じょうぶ な かぎり、 はたらきたい。', e: 'As long as my body is strong, I want to work.' },
        { t: 'ここに住んでいるかぎり、町の決まりを守らなければならない。', r: 'ここ に すんで いる かぎり、 まち の きまり お まもらなければ ならない。', e: 'As long as you live here, you have to keep the rules of the town.' },
        { t: '私がいるかぎり、心配はない。', r: 'わたし が いる かぎり、 しんぱい わ ない。', e: 'As long as I am here, there is nothing to worry about.' }
      ],
      mistakes: [
        { wrong: '日本にいれば、ずっと日本語を使う。(you mean "for as long as I am here")', right: '日本にいるかぎり、ずっと日本語を使う。', why: 'ば states a plain condition. かぎり says the result lasts exactly as long as the condition does.' },
        { wrong: '財布を落としたかぎり、困る。', right: '財布を落としたら、困る。', why: 'かぎり needs a condition that goes on. A one-off event takes たら.' }
      ],
      patterns: ['かぎり']
    },
    {
      slug: 'kagiri-range',
      title: '〜かぎり (as far as)',
      pattern: 'Plain verb + かぎり',
      category: 'conjunction',
      meaningShort: '"As far as": a limit of knowledge, effort or what is in sight.',
      explanation: `A friend asks whether Ken is coming to the party. You do not know for certain. You have only heard what you have heard. You want to say that, as far as you know, he is not, and that your answer goes no further than your information.

You know **かぎり** from the last lesson: 私がいるかぎり、心配はない. It was a limit in time: "for as long as". The same word marks a limit of another kind. 私が知っているかぎり、彼は来ない. "As far as I know, he is not coming." What is limited is not a stretch of time, but the reach of what you know. The word still means "up to this limit".

This use appears with verbs of knowing, seeing and trying: 知る, 見る, 調べる, 聞く, できる. 私の知るかぎり, 見たかぎりでは, できるかぎり. The pair shows a shift of use, not of form: time becomes knowledge or effort.

Now you can say how far your knowledge or your effort goes, and stop there.`,
      nuance: 'In this use, the verb is about what you know, see or can do: 知る, 見る, 聞く, 調べる, できる. 私の知るかぎり and 私が知っているかぎり are both common. できるかぎり, "as much as I can", is a set phrase for effort.',
      buildsOn: 'kagiri',
      bridge: 'A limit in time becomes a limit of knowledge or effort: as far as I know, as much as I can.',
      before: { t: '私がいるかぎり、心配はない。', r: 'わたし が いる かぎり、 しんぱい わ ない。', e: 'As long as I am here, there is nothing to worry about.' },
      after: { t: '私が知っているかぎり、彼は来ない。', r: 'わたし が しって いる かぎり、 かれ わ こない。', e: 'As far as I know, he is not coming.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb of knowing / seeing + かぎり', example: '知っているかぎり' },
        { attachesTo: 'verb-plain', rule: 'Verb (potential) + かぎり', example: 'できるかぎり' }
      ],
      examples: [
        { t: '私の知るかぎり、あの店は一度も休んだことがない。', r: 'わたし の しる かぎり、 あの みせ わ いちど も やすんだ こと が ない。', e: 'As far as I know, that shop has never once closed.' },
        { t: 'できるかぎり早く返事をします。', r: 'できる かぎり はやく へんじ お します。', e: 'I will reply as soon as I can.' },
        { t: '見たかぎりでは、故障はないようだ。', r: 'みた かぎり で わ、 こしょう わ ない よう だ。', e: 'As far as I could see, there is no fault.' },
        { t: '調べたかぎり、その情報は正しい。', r: 'しらべた かぎり、 その じょうほう わ ただしい。', e: 'As far as I checked, that information is correct.' }
      ],
      mistakes: [
        { wrong: '私がいるかぎり、彼は来ない。(you mean "as far as I know")', right: '私が知っているかぎり、彼は来ない。', why: 'いるかぎり is "as long as I am here", a limit in time. For a limit of knowledge, use a verb like 知る or 見る.' },
        { wrong: '知らないかぎり、彼は来ない。', right: '私が知っているかぎり、彼は来ない。', why: 'In this use, the verb is positive: what you do know. The negative ないかぎり is a different pattern, "unless".' }
      ],
      patterns: ['かぎりでは']
    },
    {
      slug: 'nai-kagiri',
      title: '〜ないかぎり',
      pattern: 'Verb ない + かぎり',
      category: 'conjunction',
      meaningShort: '"Unless": as long as it does not happen.',
      explanation: `Anna wants to keep working at her company for as long as she can. She adds one thing: unless she falls ill. She is not putting a time limit on a state that continues. She is naming the one event that would break it.

You know **かぎり** from the last two lessons: 体が丈夫なかぎり、働きたい. It means "as long as" and holds a result for the length of a state. Put a negative verb in front, and "as long as" becomes "as long as this does not happen": 病気にならないかぎり、働きたい. That is "unless I fall ill".

ないかぎり follows a plain negative verb. The second half is a fact or a plan that stays in place: it tells you what will not change. It is often negative too, and it can take a plain, forceful sentence: 努力しないかぎり、上手にならない.

Now you can say "unless" in a way that fits a plan, a rule or a firm judgement.`,
      nuance: 'ないかぎり is stronger than なければ. It says that nothing will change until the event happens, often with a firm tone. The second half is usually a negative or a fact that holds: ない, できない, 変わらない. It is written and spoken alike.',
      buildsOn: 'kagiri',
      bridge: 'かぎり is "as long as". With ない it becomes "as long as not", which is "unless".',
      before: { t: '体が丈夫なかぎり、働きたい。', r: 'からだ が じょうぶ な かぎり、 はたらきたい。', e: 'As long as my body is strong, I want to work.' },
      after: { t: '病気にならないかぎり、働きたい。', r: 'びょうき に ならない かぎり、 はたらきたい。', e: 'Unless I fall ill, I want to keep working.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない + かぎり', example: 'ならないかぎり' }
      ],
      examples: [
        { t: '約束を守らないかぎり、信用は取り戻せない。', r: 'やくそく お まもらない かぎり、 しんよう わ とりもどせない。', e: 'Unless you keep your promise, you cannot win back trust.' },
        { t: '努力しないかぎり、上手にならない。', r: 'どりょく しない かぎり、 じょうず に ならない。', e: 'Unless you make an effort, you will not get good.' },
        { t: '雨が降らないかぎり、試合は行われる。', r: 'あめ が ふらない かぎり、 しあい わ おこなわれる。', e: 'Unless it rains, the match will be played.' },
        { t: '社長が認めないかぎり、この計画は進まない。', r: 'しゃちょう が みとめない かぎり、 この けいかく わ すすまない。', e: 'Unless the president approves, this plan will not move forward.' },
        { t: '食べてみないかぎり、味はわからない。', r: 'たべて みない かぎり、 あじ わ わからない。', e: 'Unless you try it, you cannot know the taste.' }
      ],
      mistakes: [
        { wrong: '病気にならなければ、働きたい。(you mean "I will not stop until X happens")', right: '病気にならないかぎり、働きたい。', why: 'なければ is a plain "if not". ないかぎり says the situation stays the same, and nothing changes unless that event happens.' },
        { wrong: '私が行くないかぎり、始まらない。', right: '私が行かないかぎり、始まらない。', why: 'The verb takes the ない form in front of かぎり. The ない of ないかぎり is part of the verb.' }
      ],
      patterns: ['ないかぎり']
    },
    {
      slug: 'nai-koto-niwa',
      title: '〜ないことには',
      pattern: 'Verb ない + ことには',
      category: 'conjunction',
      meaningShort: '"Not until": nothing can be judged or done until this happens.',
      explanation: `You are asked whether a dish is good. You have never tasted it. You cannot say. You want to explain that the judgement is not yours to give until you try. It is not "unless" in the sense of a plan. It is closer to "I cannot even begin".

You know **ないかぎり** from the last lesson: 食べてみないかぎり、味はわからない. It names the event that would break a state: unless you try, you do not know. **ないことには** says something close, with a sharper edge. 食べてみないことには、味はわからない. "Until I try it, I cannot tell what it tastes like." The event is not only a switch. It is a first step, and without it, you cannot judge or act at all.

ないことには follows the ない form of a verb. What comes after is a negative: わからない, できない, 始まらない, 話にならない. It often expresses frustration or a limit: you cannot move on until A is done.

Now you can say "I cannot judge, or even start, until this is done", with the weight of someone who is stuck.`,
      nuance: 'ないことには is a little spoken and often shows a bit of impatience or worry. What follows is always a negative or a limit: できない, 始まらない, わからない. It does not express a plan or a resolve, so it does not replace ないかぎり everywhere.',
      buildsOn: 'nai-kagiri',
      bridge: 'Another "unless", for when you cannot even begin to judge or act until A is done.',
      before: { t: '食べてみないかぎり、味はわからない。', r: 'たべて みない かぎり、 あじ わ わからない。', e: 'Unless you try it, you cannot know the taste.' },
      after: { t: '食べてみないことには、味はわからない。', r: 'たべて みない こと に わ、 あじ わ わからない。', e: 'Until you try it, you cannot tell what it tastes like.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない + ことには', example: '食べてみないことには' }
      ],
      examples: [
        { t: '実際に使ってみないことには、いい物かどうかわからない。', r: 'じっさい に つかって みない こと に わ、 いい もの か どうか わからない。', e: 'Until I actually use it, I cannot tell whether it is good.' },
        { t: '本人に会ってみないことには、話が進まない。', r: 'ほんにん に あって みない こと に わ、 はなし が すすまない。', e: 'Until we meet the person, the talks will not move forward.' },
        { t: '資料が届かないことには、仕事が始められない。', r: 'しりょう が とどかない こと に わ、 しごと が はじめられない。', e: 'Until the materials arrive, we cannot start the work.' },
        { t: '試験に合格しないことには、留学できない。', r: 'しけん に ごうかく しない こと に わ、 りゅうがく できない。', e: 'Until you pass the exam, you cannot study abroad.' }
      ],
      mistakes: [
        { wrong: '雨が降らないことには、試合をします。', right: '雨が降らないかぎり、試合をします。', why: 'ないことには leads to a negative: you cannot do something until the event. A plan that stays on until something breaks it takes ないかぎり.' },
        { wrong: '食べてみることには、味はわからない。', right: '食べてみないことには、味はわからない。', why: 'ことには needs the ない form in front.' }
      ],
      patterns: ['ないことには']
    },
    {
      slug: 'nashi-ni',
      title: '〜なしに',
      pattern: 'Noun + なしに',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Without": for nouns, the way ずに is for verbs.',
      explanation: `A colleague took the day off without telling anyone. You want to say so in a plain, firm way in your report. 連絡せずに休んだ names the action he did not do. But you want to name the thing that was missing, as a noun: a call, a notice, a permission.

You know **ずに** from N4: 彼は連絡せずに休んだ. "He took the day off without getting in touch." ずに follows a verb and says the action was skipped. **なしに** does the same job for nouns. 彼は連絡なしに休んだ. "He took the day off without any contact." The noun in front is the thing that should have been there. なし is the noun "none" or "lack", and に makes it an adverb: the action took place in a state of lacking it.

なしに follows a noun directly, or a する-noun: 連絡なしに, 許可なしに, 説明なしに. It is a formal, written link, common in notices and rules. In everyday speech people say なしで, which is softer. After a verb, you use ずに instead.

Now you can say what was missing from an action with one noun and one short word.`,
      nuance: 'なしに is mostly used with する-nouns and abstract nouns: 連絡, 許可, 説明, 努力. For a physical object, なしで is more natural: 砂糖なしで. なしに often carries a note of criticism, because it names something that should have been there.',
      buildsOn: 'n4:zuni',
      bridge: 'ずに is "without doing", for verbs. なしに does the same job for nouns.',
      before: { t: '彼は連絡せずに休んだ。', r: 'かれ わ れんらく せずに やすんだ。', e: 'He took the day off without getting in touch.' },
      after: { t: '彼は連絡なしに休んだ。', r: 'かれ わ れんらく なし に やすんだ。', e: 'He took the day off without any contact.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なしに', example: '連絡なしに' },
        { attachesTo: 'noun', rule: 'Noun + なしで (more casual)', example: '砂糖なしで' }
      ],
      examples: [
        { t: '許可なしに、この部屋に入ってはいけない。', r: 'きょか なし に、 この へや に はいって わ いけない。', e: 'You must not enter this room without permission.' },
        { t: 'きむらさんは、事前の連絡なしに会社を休んだ。', r: 'きむら さん わ、 じぜん の れんらく なし に かいしゃ お やすんだ。', e: 'Kimura took time off work without any prior notice.' },
        { t: '努力なしに、上手になる人はいない。', r: 'どりょく なし に、 じょうず に なる ひと わ いない。', e: 'Nobody gets good without effort.' },
        { t: 'ルールは、説明なしに変わってしまった。', r: 'ルール わ、 せつめい なし に かわって しまった。', e: 'The rules changed without any explanation.' },
        { t: 'あいさつなしに、会議が始まった。', r: 'あいさつ なし に、 かいぎ が はじまった。', e: 'The meeting began without a greeting.' }
      ],
      mistakes: [
        { wrong: '彼は連絡しなしに休んだ。', right: '彼は連絡せずに休んだ。', why: 'なしに follows a noun. After a verb, use ずに.' },
        { wrong: '彼は連絡ずに休んだ。', right: '彼は連絡なしに休んだ。', why: 'ずに follows a verb. After a noun, use なしに.' }
      ],
      patterns: ['なしに', 'なしで']
    },
    {
      slug: 'nuki-ni',
      title: '〜抜きに / 〜抜きで',
      pattern: 'Noun + 抜きに / 抜きで',
      category: 'expression',
      meaningShort: '"Leaving out": a thing that is normally included is dropped on purpose.',
      explanation: `At a restaurant, you order sushi, but you do not like wasabi. You want to say that it should be left out. わさびなしで says what you want on the plate. 抜きで says that something which normally comes with the dish should be taken out, and it is the word sushi counters use.

You know **なしに** from the last lesson: あいさつなしに、会議が始まった. "The meeting began without a greeting." The greeting was missing, and nobody chose that. **抜き** adds the choice. 抜く is "to pull out" or "to omit", and 抜き is the noun: "an omission". あいさつは抜きにして、会議を始めましょう. "Let us leave the greetings out and start the meeting." Something that is normally part of the thing is dropped on purpose.

抜きに and 抜きで both follow a noun. 抜きにして works as a clause on its own, often in a suggestion. 抜きで sits right in front of what is done without it: わさび抜きで, 朝ごはん抜きで. Both are common in speech and writing.

Now you can leave something out on purpose, and say so politely.`,
      nuance: 'なしに says something was absent. 抜き says it was taken out, and so it fits things that normally come with the whole: わさび抜き, 朝食抜き, 冗談抜き. In a suggestion, 抜きにして is common: 冗談は抜きにして.',
      buildsOn: 'nashi-ni',
      bridge: 'なしに: it was not there. 抜き: something normally included is left out on purpose.',
      before: { t: 'あいさつなしに、会議が始まった。', r: 'あいさつ なし に、 かいぎ が はじまった。', e: 'The meeting began without a greeting.' },
      after: { t: 'あいさつは抜きにして、会議を始めましょう。', r: 'あいさつ わ ぬき に して、 かいぎ お はじめましょう。', e: 'Let us leave out the greetings and begin the meeting.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + 抜きにして', example: '冗談は抜きにして' },
        { attachesTo: 'noun', rule: 'Noun + 抜きで', example: 'わさび抜きで' }
      ],
      examples: [
        { t: '冗談は抜きにして、本当の理由を教えてください。', r: 'じょうだん わ ぬき に して、 ほんとう の りゆう お おしえて ください。', e: 'Joking aside, please tell me the real reason.' },
        { t: '砂糖抜きで、コーヒーをお願いします。', r: 'さとう ぬき で、 コーヒー お おねがいします。', e: 'Coffee without sugar, please.' },
        { t: 'マリアは朝ごはん抜きで、会社に行った。', r: 'まりあ わ あさごはん ぬき で、 かいしゃ に いった。', e: 'Maria went to work without breakfast.' },
        { t: '前置きは抜きにして、すぐ本題に入ります。', r: 'まえおき わ ぬき に して、 すぐ ほんだい に はいります。', e: 'I will leave out the preamble and go straight to the main point.' },
        { t: 'あいさつは抜きにして、会議を始めた。', r: 'あいさつ わ ぬき に して、 かいぎ お はじめた。', e: 'We left out the greetings and started the meeting.' }
      ],
      mistakes: [
        { wrong: '許可抜きに、この部屋に入ってはいけない。(it should have been there, and it was missing)', right: '許可なしに、この部屋に入ってはいけない。', why: 'なしに is for what was missing. 抜き is for something dropped on purpose.' }
      ],
      patterns: ['抜きに', '抜きで']
    },
    {
      slug: 'nuki-ni-shite-wa',
      title: '〜を抜きにしては〜ない',
      pattern: 'Noun + を抜きにしては + negative',
      category: 'expression',
      register: 'written',
      meaningShort: '"Without X, it cannot be done": X is a necessary part.',
      explanation: `A team has finished a project, and you are asked to write a thank-you note. One colleague did more than anyone. You want to say that the project would have been impossible without his help. You do not want to sound as though you are only thanking him for kindness. You want to say that his help was a necessary part of it.

You know **抜きにして** from the last lesson: あいさつは抜きにして、会議を始めた. The greeting is dropped, and the meeting can go on. Put は and a negative after it, and the idea turns over: the thing cannot be dropped. 彼の協力を抜きにしては、会議は開けなかった. "Without his cooperation, the meeting could not have been held." What is left out is essential.

The pair above shows a shift of job, not of form. In the first sentence, 抜きにして is a suggestion to drop something unimportant. In the second, 抜きにしては is a statement that dropping it makes the whole thing fail. The noun takes を, and the ending is a negative: できない, 語れない, 成功しなかった.

Now you can say that something was a necessary part of a result, in a firm, written voice.`,
      nuance: 'を抜きにしては always leads to a negative or a statement of impossibility. The noun is something essential: 協力, 努力, 歴史. A written pattern, common in speeches, articles and thank-you notes. It is also written を抜きにしては語れない in set phrases about history or a person.',
      buildsOn: 'nuki-ni',
      bridge: 'Leave it out and the thing cannot be done: "without X, impossible".',
      before: { t: 'あいさつは抜きにして、会議を始めた。', r: 'あいさつ わ ぬき に して、 かいぎ お はじめた。', e: 'We left out the greetings and started the meeting.' },
      after: { t: '彼の協力を抜きにしては、会議は開けなかった。', r: 'かれ の きょうりょく お ぬき に して わ、 かいぎ わ ひらけなかった。', e: 'Without his cooperation, the meeting could not have been held.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を抜きにしては + negative', example: '協力を抜きにしては' }
      ],
      examples: [
        { t: '練習を抜きにしては、上達はない。', r: 'れんしゅう お ぬき に して わ、 じょうたつ わ ない。', e: 'Without practice, there is no improvement.' },
        { t: '家族の協力を抜きにしては、留学の話は進められない。', r: 'かぞく の きょうりょく お ぬき に して わ、 りゅうがく の はなし わ すすめられない。', e: 'Without my family\'s cooperation, I cannot go ahead with studying abroad.' },
        { t: '日本の歴史を抜きにしては、この町は語れない。', r: 'にほん の れきし お ぬき に して わ、 この まち わ かたれない。', e: 'You cannot speak of this town without Japan\'s history.' },
        { t: 'お金の問題を抜きにしては、この話はできない。', r: 'おかね の もんだい お ぬき に して わ、 この はなし わ できない。', e: 'Without bringing in the money problem, we cannot discuss this.' }
      ],
      mistakes: [
        { wrong: '冗談を抜きにしては、話そう。(you mean "let us drop the joking")', right: '冗談は抜きにして、話そう。', why: 'を抜きにしては needs a negative ending: it says the thing is essential. To drop something, use 抜きにして.' },
        { wrong: '彼の協力を抜きにしては、会議が開けた。', right: '彼の協力を抜きにしては、会議は開けなかった。', why: 'The second half of を抜きにしては must be a negative.' }
      ],
      patterns: ['抜きにしては']
    },
    {
      slug: 'shidai-de',
      title: '〜次第で / 〜次第だ (depends on)',
      pattern: 'Noun + 次第で / 次第だ',
      category: 'expression',
      meaningShort: '"Depends on": everything hangs on this noun.',
      explanation: `A friend asks whether you will leave on Saturday. You do not know. It depends on the weather. You can say 天気がよければ行く, but that gives one case only. What you want to say is that the weather decides the whole matter, and that everything swings on it.

You know **次第** from Chapter 8, where it means "as soon as": 駅に着き次第、電話します. After a verb stem, it means "the moment A happens, B follows". Put the same word after a noun, and it takes a new job: 出発するかどうかは、天気次第だ. "Whether we leave depends on the weather." 次第 here means "the way things unfold", and the noun in front of it is what decides it.

次第だ closes a sentence: 結果は練習次第だ. 次第で leads into a clause: 天気次第で、試合は中止になることもある. "Depending on the weather, the match may be cancelled." The pair shows a shift of job, not of form: the same word, after a stem for timing and after a noun for dependence.

Now you can say what decides a matter, and show that it could go either way.`,
      nuance: 'The noun before 次第 is the deciding factor: 天気, 気持ち, 努力, 値段. 次第で leads to a result that varies; 次第だ ends the sentence. 次第では picks out the case where things go one particular way: 天気次第では、中止になる. Do not confuse it with 次第 after a verb stem, which means "as soon as".',
      buildsOn: 'shidai',
      bridge: '次第 is "how things unfold". After a verb stem: as soon as it happens. After a noun: everything hangs on it.',
      before: { t: '駅に着き次第、電話します。', r: 'えき に つき しだい、 でんわ します。', e: 'As soon as I arrive at the station, I will call.' },
      after: { t: '出発するかどうかは、天気次第だ。', r: 'しゅっぱつ する か どうか わ、 てんき しだい だ。', e: 'Whether we leave depends on the weather.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + 次第だ', example: '天気次第だ' },
        { attachesTo: 'noun', rule: 'Noun + 次第で + clause', example: '天気次第で' }
      ],
      examples: [
        { t: 'この仕事がうまくいくかどうかは、あなたの努力次第だ。', r: 'この しごと が うまく いく か どうか わ、 あなた の どりょく しだい だ。', e: 'Whether this job goes well depends on your effort.' },
        { t: '天気次第で、試合は中止になることもある。', r: 'てんき しだい で、 しあい わ ちゅうし に なる こと も ある。', e: 'Depending on the weather, the match may be cancelled.' },
        { t: '考え方次第で、同じ出来事も違って見える。', r: 'かんがえかた しだい で、 おなじ できごと も ちがって みえる。', e: 'Depending on how you think, the same event looks different.' },
        { t: '行くかどうかは、ケンの気持ち次第だ。', r: 'いく か どうか わ、 けん の きもち しだい だ。', e: 'Whether to go depends on how Ken feels.' }
      ],
      mistakes: [
        { wrong: '天気がよくなり次第だ。(you mean "it depends on the weather")', right: '出発するかどうかは、天気次第だ。', why: 'After a verb stem, 次第 means "as soon as". To say that a noun decides the matter, put 次第 after the noun.' },
        { wrong: '天気次第、試合は中止になる。', right: '天気次第で、試合は中止になる。', why: 'To lead into a clause, use 次第で. The で marks the thing the result hangs on.' }
      ],
      patterns: ['次第で', '次第だ']
    },
    {
      slug: 'mono-nara',
      title: '〜ものなら',
      pattern: 'Verb (potential) + ものなら',
      category: 'conjunction',
      meaningShort: '"If only it were possible": a wish, and it hardly is.',
      explanation: `You have a long list of things to do, and you wish you could go home early. You know it is not possible. You want to say "if I could go, I would", in a way that already admits the answer is no. A plain なら would sound as if the matter were open.

You know **なら** from N4: 行けるなら、行きたい. "If I can go, I want to." It states a condition and leaves the answer open. **ものなら** after a potential verb says that the answer is almost surely no. 行けるものなら、行きたい. "If only I could go, I would like to." The もの makes the condition sound like a long shot. The speaker wants it, and knows it is out of reach.

ものなら follows a potential verb in its plain form: 行ける, 会える, 帰れる, 戻れる. What comes after is a wish: たい, てほしい, or a dare: やれるものならやってみろ, "try it if you can". The speaker often follows with a but: 帰れるものなら帰りたいが、仕事がある.

Now you can say a wish that you know you cannot have.`,
      nuance: 'ものなら is about a wish for something very unlikely. The verb is nearly always a potential form: できる, 会える, 戻れる. It often ends with a regret clause: が、無理だ. The dare やれるものならやってみろ, "try it if you can", is a very common use. It is spoken and written alike.',
      buildsOn: 'n4:nara-conditional',
      bridge: 'なら: if that is the case. ものなら after a potential verb: if only it were possible, and it hardly is.',
      before: { t: '行けるなら、行きたい。', r: 'いける なら、 いきたい。', e: 'If I can go, I want to go.' },
      after: { t: '行けるものなら、行きたい。', r: 'いける もの なら、 いきたい。', e: 'If only I could go, I would like to.' },
      formations: [
        { attachesTo: 'verb-potential', rule: 'Potential verb (plain) + ものなら', example: '行けるものなら' }
      ],
      examples: [
        { t: 'できるものなら、もう一度学生に戻りたい。', r: 'できる もの なら、 もう いちど がくせい に もどりたい。', e: 'If only I could, I would go back to being a student once more.' },
        { t: '会えるものなら、今すぐ会いたい。', r: 'あえる もの なら、 いま すぐ あいたい。', e: 'If only I could see her, I would see her right now.' },
        { t: '休めるものなら休みたいが、仕事が山ほどある。', r: 'やすめる もの なら やすみたい が、 しごと が やま ほど ある。', e: 'If only I could rest, I would, but there is a mountain of work.' },
        { t: '帰れるものなら、今日中に帰りたい。', r: 'かえれる もの なら、 きょうじゅう に かえりたい。', e: 'If only I could go home, I would go home today.' },
        { t: '休めるものなら、休みたい。', r: 'やすめる もの なら、 やすみたい。', e: 'If only I could rest, I would.' }
      ],
      mistakes: [
        { wrong: '時間があるものなら、手伝います。(you mean "if I have time", an open case)', right: '時間があるなら、手伝います。', why: 'ものなら is for a long shot you hardly expect. An ordinary open condition takes なら.' },
        { wrong: '行くものなら、行きたい。', right: '行けるものなら、行きたい。', why: 'ものなら follows the potential form: 行ける, not the plain 行く.' }
      ],
      patterns: ['ものなら']
    },
    {
      slug: 'you-mono-nara',
      title: '〜ようものなら',
      pattern: 'Verb volitional + ものなら',
      category: 'conjunction',
      meaningShort: '"If you so much as": a warning that trouble follows.',
      explanation: `Your manager is strict. If you take even one day off, work piles up and the whole team is in trouble. You want to warn a new colleague about it, and you want the warning to feel sharp. A plain たら or ば would sound mild.

You know **ものなら** from the last lesson: 休めるものなら、休みたい. It follows a potential verb and expresses a wish that is hardly possible. Swap the potential for the volitional form, and the wish turns into a warning. 一日でも休もうものなら、仕事がたまってしまう. "If you so much as take a day off, the work piles up." The volitional 休もう is the speaker's picture of a small, bold step. The result is a big, unwelcome consequence.

It follows the volitional form: 休もう, 言おう, 遅れよう. A small word of minimum often comes before: 一日でも, 少しでも, ちょっとでも. The second half is a bad result: trouble, anger, a loss.

Now you can warn someone that even the smallest step brings trouble, and say it with real weight.`,
      nuance: 'ようものなら always leads to a bad result: たまる, しかられる, 失う. The clause in front is a small act: 一日でも, 少しでも, ちょっとでも. It is spoken and written, and it sounds emphatic.',
      buildsOn: 'mono-nara',
      bridge: 'Swap the potential for the volitional form and the wish turns into a warning: if you so much as do A, trouble follows.',
      before: { t: '休めるものなら、休みたい。', r: 'やすめる もの なら、 やすみたい。', e: 'If only I could rest, I would.' },
      after: { t: '一日でも休もうものなら、仕事がたまってしまう。', r: 'いちにち でも やすもう もの なら、 しごと が たまって しまう。', e: 'If you so much as take a day off, the work piles up.' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional verb + ものなら', example: '休もうものなら' }
      ],
      examples: [
        { t: '少しでも気を抜こうものなら、すぐに失敗する。', r: 'すこし でも き お ぬこう もの なら、 すぐ に しっぱい する。', e: 'If you let your guard down even slightly, you fail at once.' },
        { t: '上司に文句を言おうものなら、仕事を失うかもしれない。', r: 'じょうし に もんく お いおう もの なら、 しごと お うしなう かも しれない。', e: 'If you so much as complain to your boss, you might lose your job.' },
        { t: '遅刻しようものなら、部長に厳しくしかられる。', r: 'ちこく しよう もの なら、 ぶちょう に きびしく しかられる。', e: 'If you so much as arrive late, the manager tells you off severely.' },
        { t: '夜中に外へ出ようものなら、父が大声で怒る。', r: 'よなか に そと え でよう もの なら、 ちち が おおごえ で おこる。', e: 'If I so much as go out at night, my father shouts at me.' }
      ],
      mistakes: [
        { wrong: '休めるものなら、仕事がたまってしまう。(you mean "if you so much as rest")', right: '休もうものなら、仕事がたまってしまう。', why: '休める is a potential, so it expresses a wish. For a warning, use the volitional form 休もう.' },
        { wrong: '一日でも休もうものなら、うれしくなる。', right: '一日でも休もうものなら、仕事がたまってしまう。', why: 'ようものなら leads to a bad result. A pleasant outcome does not fit.' }
      ],
      patterns: ['ようものなら']
    }
  ]
}

export default chapter
