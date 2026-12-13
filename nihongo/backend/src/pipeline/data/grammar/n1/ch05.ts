import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 5,
  title: 'The old "will" and "won\'t": ん and まい',
  arc: 'You know まい as "will not" and "surely not", but you can\'t yet read it inside set patterns, or spot the old volitional ん that hides there too.',
  lessons: [
    {
      slug: 'dewa-arumai-shi',
      title: '〜ではあるまいし',
      pattern: 'Noun + ではあるまいし (spoken: じゃあるまいし)',
      category: 'expression',
      meaningShort: '"You are not X, so stop acting like it": a scolding reason.',
      explanation: `A grown man sulks and cries because he lost a game. You want to say that he is behaving like a child, and that he is not one. 子供ではないのだから is correct, but it is flat. It gives a reason and nothing more. What you want is the sting.

You know **あるまい** from N2: the old negative guess, "surely is not". 彼は子供ではあるまい means "he is surely not a child". Now add し, the same し that lists reasons. 子供ではあるまいし, 泣くな. "You are no child, so do not cry." The first half is a reason that is plainly true, and the second half tells the person to act like it. The effect is a scolding.

You have been saying あるまい since N2, and ではある since N2 as well. Only the ending し is new here. In speech it becomes **じゃあるまいし**, which is how you will hear it from an irritated friend or parent. The sentence that follows is a command, a complaint, or a judgement of what the person should manage.

Now you can tell someone, with some bite, that they are not what their behaviour suggests. Use it with people close to you. It is rude to a superior.`,
      nuance: 'The noun is something the speaker is sure the listener is not: 子供, 神様, 初めて, 新入社員. What follows tells them to behave accordingly. It is a sharp expression, written or spoken, and it is not polite.',
      buildsOn: 'n2:mai',
      bridge: 'You know あるまい, "surely is not". Add し and it becomes a scolding reason: you are no X, so stop acting like one. Spoken as じゃあるまいし.',
      before: { t: '子供ではないのだから、泣くな。', r: 'こども で わ ない の だから、 なくな。', e: 'You are not a child, so do not cry.' },
      after: { t: '子供ではあるまいし、泣くな。', r: 'こども で わ ある まい し、 なくな。', e: 'You are no child, so do not cry.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ではあるまいし', example: '子供ではあるまいし' },
        { attachesTo: 'noun', rule: 'Noun + じゃあるまいし (spoken)', example: '子供じゃあるまいし' }
      ],
      examples: [
        { t: '神様ではあるまいし、何でも知っているわけではない。', r: 'かみさま で わ ある まい し、 なんでも しって いる わけ で わ ない。', e: 'I am no god, so I do not know everything.' },
        { t: '初めてではあるまいし、もう慣れているはずだ。', r: 'はじめて で わ ある まい し、 もう なれて いる はず だ。', e: 'It is not your first time, so you should be used to it by now.' },
        { t: '新入社員ではあるまいし、挨拶くらいできるでしょう。', r: 'しんにゅうしゃいん で わ ある まい し、 あいさつ くらい できる でしょう。', e: 'You are not a new recruit, so you can manage a greeting.' },
        { t: 'ケン、子供じゃあるまいし、いつまでも怒っているなよ。', r: 'けん、 こども じゃ ある まい し、 いつまでも おこって いる な よ。', e: 'Ken, you are no child, so stop being angry about it.' }
      ],
      mistakes: [
        { wrong: '子供ではあるまい、泣くな。', right: '子供ではあるまいし、泣くな。', why: 'あるまい alone is a guess, "surely is not". To give a reason and scold, add し.' },
        { wrong: '部長、子供じゃあるまいし、そんなに騒がないでください。(to your boss)', right: '部長、どうか落ち着いてください。', why: 'じゃあるまいし is a rebuke. It does not suit someone senior to you.' }
      ],
      patterns: ['まいし']
    },
    {
      slug: 'you-ga',
      title: '〜ようが / 〜ようと',
      pattern: 'Volitional form + が / と',
      category: 'expression',
      register: 'written',
      meaningShort: '"No matter what happens": a shrug at any outcome.',
      explanation: `Someone is criticising your plan, and you have decided to go ahead anyway. You want to say that whatever they say makes no difference. You can use ても: 何を言われても、気にしない. That is correct, but it is the polite shrug.

You know **ても** from N4: "even if". The volitional form, the one you use for 食べよう and 行こう, has another job here. Put が or と after it and the clause becomes a wave of the hand. 何を言われようが、気にしない. "Whatever I am told, I do not care." The volitional is not "let's" here. It is the old sense of "let it be that": let them say what they like, nothing changes.

Make the volitional in the usual way. A う-verb goes to the お row and adds う: 降る → 降ろう. A る-verb adds よう: 言われる → 言われよう. する is しよう and 来る is 来よう. Then が or と follows. が is a little blunter, と a little more formal, and the meaning is the same. The question word is often there before it: 何を, 誰が, どれほど.

Now you can brush off any outcome in one phrase, and later chapters build on exactly this shape.`,
      nuance: 'ようが and ようと are at home in writing, in speeches, and in a firm, dismissive voice. The main clause states what stays the same, often a decision or a fact. It does not ask or invite.',
      buildsOn: 'n4:temo',
      bridge: 'ても says "even if". The volitional plus が or と says it with a shrug: let it happen, nothing changes.',
      before: { t: '何を言われても、気にしない。', r: 'なに お いわれ ても、 き に しない。', e: 'Whatever I am told, I do not mind.' },
      after: { t: '何を言われようと、気にしない。', r: 'なに お いわれ よう と、 き に しない。', e: 'Whatever I am told, I do not mind.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'Volitional (お row + う) + が / と', example: '降ろうが' },
        { attachesTo: 'verb-ichidan', rule: 'Stem + よう + が / と', example: '言われようが' },
        { attachesTo: 'verb-irregular', rule: 'する → しよう, 来る → 来よう', example: 'しようが、来ようと' }
      ],
      examples: [
        { t: '誰が反対しようと、計画は変わらない。', r: 'だれ が はんたい しよう と、 けいかく わ かわらない。', e: 'No matter who opposes it, the plan will not change.' },
        { t: 'どんなに努力しようと、結果は同じだった。', r: 'どんなに どりょく しよう と、 けっか わ おなじ だった。', e: 'However hard we tried, the result was the same.' },
        { t: '親に止められようが、アンナは行くと決めていた。', r: 'おや に とめられ よう が、 あんな わ いく と きめて いた。', e: 'Even if her parents tried to stop her, Anna had made up her mind to go.' },
        { t: 'どんなに笑われようが、この夢は諦めない。', r: 'どんなに わらわれ よう が、 この ゆめ わ あきらめない。', e: 'However much people laugh at me, I will not give up this dream.' },
        { t: '雨が降ろうが、行く。', r: 'あめ が ふろう が、 いく。', e: 'Even if it rains, I will go.' }
      ],
      mistakes: [
        { wrong: '失敗しようが、大丈夫だよ。(comforting a nervous friend)', right: '失敗しても、大丈夫だよ。', why: 'ようが waves the outcome away with a hard edge. To comfort someone, the gentle ても is the one.' },
        { wrong: '何を言われてようが、気にしない。', right: '何を言われようと、気にしない。', why: 'ようが attaches to the volitional itself, not to the て form.' },
        { wrong: '雨が降るようが、行く。', right: '雨が降ろうが、行く。', why: 'A う-verb takes the お row plus う: 降る → 降ろう. The dictionary form does not take よう.' }
      ],
      patterns: ['ようが', 'ようと']
    },
    {
      slug: 'you-ga-you-ga',
      title: '〜ようが〜まいが',
      pattern: 'Volitional + が + Verb (dictionary) + まいが',
      category: 'expression',
      register: 'written',
      meaningShort: '"Whether or not": both branches wave away.',
      explanation: `You are about to go on a trip, and the weather forecast is unclear. It may rain and it may not. Either way you are going. You could say 雨が降っても降らなくても、行く. That is fine, but it takes a long breath.

You know **ようが** from the last lesson: 雨が降ろうが、行く. One clause waves away one case. Now meet its pair. **まい** is the old negative volitional, which you have known since N2 as "will not". Put it after the same verb and the second clause says the opposite case: 雨が降ろうが降るまいが、行く. "Whether it rains or not, I am going."

The first verb takes the volitional, 降ろう. The second takes the dictionary form plus まい, 降るまい. A る-verb may drop る and take まい straight on the stem, so 見るまい or 見まい. する can be するまい or しまい, and 来る is 来るまい. Both forms of each are in use.

Now you can set aside both branches of any question at once. This pair is one of the commonest places the old まい still lives, so it is a good place to get used to it.`,
      nuance: 'The two halves use the same verb: one as volitional, the other with まい. The main clause says what holds in both cases. It is written, a little formal, and often a firm statement of decision or of fact.',
      buildsOn: 'you-ga',
      bridge: 'One ようが brushes off one case. Pair it with まい, its negative, and you brush off both: whether or not.',
      before: { t: '雨が降ろうが、行く。', r: 'あめ が ふろう が、 いく。', e: 'Even if it rains, I will go.' },
      after: { t: '雨が降ろうが降るまいが、行く。', r: 'あめ が ふろう が ふる まい が、 いく。', e: 'Whether it rains or not, I will go.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'Volitional + が + dictionary form + まいが', example: '降ろうが降るまいが' },
        { attachesTo: 'verb-ichidan', rule: 'Stem + よう + が + stem + まいが', example: '見ようが見まいが' },
        { attachesTo: 'verb-irregular', rule: 'しようがするまいが, 来ようが来るまいが', example: '来ようが来るまいが' }
      ],
      examples: [
        { t: '客が来ようが来るまいが、店は予定どおり十時に開ける。', r: 'きゃく が こよう が くる まい が、 みせ わ よてい どおり じゅうじ に あける。', e: 'Whether customers come or not, the shop opens at ten as planned.' },
        { t: '親が賛成しようがするまいが、ケンは留学するつもりだ。', r: 'おや が さんせい しよう が する まい が、 けん わ りゅうがく する つもり だ。', e: 'Whether or not his parents agree, Ken intends to study abroad.' },
        { t: '人が見ていようが見ていまいが、ルールは守るべきだ。', r: 'ひと が みて いよう が みて い まい が、 るーる わ まもる べき だ。', e: 'Whether or not anyone is watching, rules should be kept.' },
        { t: '景気がよくなろうがなるまいが、この会社は変わらない。', r: 'けいき が よく なろう が なる まい が、 この かいしゃ わ かわらない。', e: 'Whether or not the economy improves, this company will not change.' }
      ],
      mistakes: [
        { wrong: '雨が降ろうが降らないが、行く。', right: '雨が降ろうが降るまいが、行く。', why: 'In this pair, the second half uses まい, not ない.' },
        { wrong: '雨が降ろうが降らまいが、行く。', right: '雨が降ろうが降るまいが、行く。', why: 'まい follows the dictionary form of a う-verb, so 降るまい. It does not follow the ない stem.' }
      ],
      patterns: ['まいが']
    },
    {
      slug: 'n-ga-tame',
      title: '〜んがため',
      pattern: 'Verb ない stem + んがため(に)',
      category: 'expression',
      register: 'written',
      meaningShort: '"For the sake of doing": a purpose said with force.',
      explanation: `A coach is writing a speech for his team. He wants to say that every hour of practice was for one purpose: to win. 勝つために練習した is correct, but it is as mild as a bus timetable. In a speech, you want a stronger voice.

You know **ために** from N4: "in order to". 勝つために練習する. The solemn version is **んがために**, and it is built from the old volitional. In old Japanese, む (later ん) added to a verb's ない stem meant "will do" or "let us do". 勝たん is "will win". Add が, the old が that did the work of の, and ため, "purpose". 勝たんがために. "For the sake of winning." する becomes せん: 成功せんがために.

Be careful. There is another ん, the one in spoken 知らん, which is a short ぬ, the negative you met at N2. 知らん means "I do not know". 勝たんがため means "in order to win". The two look the same, because both attach to the ない stem. The difference is the が ため that follows: 勝たんがため is a purpose, always.

Now you can say a purpose with weight, the way a speech, an editorial or a motto does.`,
      nuance: 'んがため is solemn and written. It expresses purpose only, never cause, and the subject is usually a person, a group or a company acting with determination. In everyday speech it would sound theatrical.',
      buildsOn: 'n4:tame-ni',
      bridge: 'The old volitional was む, later ん, joined to the ない stem. 勝たん is "will win", so 勝たんがため is "for the sake of winning", said with force. する becomes せん.',
      before: { t: '勝つために、練習する。', r: 'かつ ため に、 れんしゅう する。', e: 'I practise in order to win.' },
      after: { t: '勝たんがために、練習する。', r: 'かたん が ため に、 れんしゅう する。', e: 'I practise for the sake of winning.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'ない stem + んがため(に)', example: '勝たんがために' },
        { attachesTo: 'verb-irregular', rule: 'する → せんがため(に)', example: '成功せんがために' }
      ],
      examples: [
        { t: '勝たんがために、ケンは毎日十時間練習した。', r: 'かたん が ため に、 けん わ まいにち じゅうじかん れんしゅう した。', e: 'In order to win, Ken practised ten hours a day.' },
        { t: '売らんがために、店は値段を下げた。', r: 'うらん が ため に、 みせ わ ねだん お さげた。', e: 'The shop lowered its prices for the sake of selling.' },
        { t: '合格せんがために、マリアは夜遅くまで勉強した。', r: 'ごうかく せん が ため に、 まりあ わ よるおそく まで べんきょう した。', e: 'In order to pass, Maria studied late into the night.' },
        { t: '事実を伝えんがため、記者は危険な現場へ向かった。', r: 'じじつ お つたえん が ため、 きしゃ わ きけんな げんば え むかった。', e: 'To report the facts, the journalist headed for the dangerous scene.' }
      ],
      mistakes: [
        { wrong: '雨が降らんがために、試合が中止になった。(the rain was the reason)', right: '雨が降ったために、試合が中止になった。', why: 'ために can give a cause. んがため gives a purpose, never a cause.' },
        { wrong: '成功すんがために、努力した。', right: '成功せんがために、努力した。', why: 'する is irregular here. It becomes せん, like the ない stem せ.' }
      ],
      patterns: ['んがため', 'んがために']
    },
    {
      slug: 'n-bakari',
      title: '〜んばかり',
      pattern: 'Verb ない stem + んばかり(の / に)',
      category: 'expression',
      register: 'written',
      meaningShort: '"All but doing it": so close you could see it coming.',
      explanation: `A student receives her result and her face tells everything. She does not cry, but she is only just holding back. 泣きそうな顔 describes it, and it is fine. But in a novel or a report you want to show that her face was at the very edge, almost doing it.

You have just met the old volitional ん in 勝たんがため. Here is the same ん again, on the same stem. 泣く becomes 泣かん, "will cry", and ばかり, "only, about", adds the sense of "just this much". 泣かんばかり is "all but crying", "on the point of crying". The tone is dramatic: the scene is vivid and the person is right at the edge.

You can place it before a noun with の: 泣かんばかりの顔. Or you can use に to describe the action: 泣かんばかりに喜んだ. The verb is always in the ない stem plus ん. する is せん: 土下座せんばかりに. A common use is 言わんばかり, "as if to say", which you will see in the next lesson.

Now you can describe an expression or a movement that is on the verge of tipping over.`,
      nuance: 'It describes how something looks, often a face, a crowd or a gesture, and it is exaggerated on purpose. 割れんばかりの拍手, "applause fit to split the hall", is one of its set phrases. It is narrative writing, not conversation.',
      buildsOn: 'n-ga-tame',
      bridge: 'The same ん, "about to". Add ばかり and you get "all but doing it": so close you could see it coming.',
      before: { t: 'マリアは泣きそうな顔をしていた。', r: 'まりあ わ なきそうな かお お して いた。', e: 'Maria looked as if she might cry.' },
      after: { t: 'マリアは泣かんばかりの顔をしていた。', r: 'まりあ わ なかん ばかり の かお お して いた。', e: 'Maria had a face on the very edge of tears.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'ない stem + んばかりの + noun', example: '泣かんばかりの顔' },
        { attachesTo: 'verb-nai', rule: 'ない stem + んばかりに + verb', example: '飛びかからんばかりに怒る' },
        { attachesTo: 'verb-irregular', rule: 'する → せんばかり', example: '土下座せんばかりに謝る' }
      ],
      examples: [
        { t: '会場は割れんばかりの拍手に包まれた。', r: 'かいじょう わ われん ばかり の はくしゅ に つつまれた。', e: 'The hall was wrapped in applause fit to split it.' },
        { t: 'ケンは今にも飛びかからんばかりに怒っていた。', r: 'けん わ いまにも とびかからん ばかり に おこって いた。', e: 'Ken was so angry he looked ready to leap at someone.' },
        { t: '部長は「出ていけ」と言わんばかりに、ドアを指した。', r: 'ぶちょう わ 「 でて いけ 」 と いわん ばかり に、 どあ お さした。', e: 'The manager pointed at the door, as if to say, "Get out."' },
        { t: '彼女は飛び上がらんばかりに喜んだ。', r: 'かのじょ わ とびあがらん ばかり に よろこんだ。', e: 'She was so happy she all but jumped for joy.' }
      ],
      mistakes: [
        { wrong: '明日は雨が降らんばかりだ。(reading the forecast)', right: '明日は雨が降りそうだ。', why: 'んばかり paints something on the very edge, right now, as a vivid picture. A plain forecast is そうだ.' },
        { wrong: '泣きんばかりの顔をしていた。', right: '泣かんばかりの顔をしていた。', why: 'ん joins the ない stem, 泣か, not the ます stem 泣き.' },
        { wrong: '彼は土下座すんばかりに謝った。', right: '彼は土下座せんばかりに謝った。', why: 'する becomes せん, as in せんがため.' }
      ],
      patterns: ['んばかり', 'んばかりの', 'んばかりに']
    },
    {
      slug: 'to-bakari-ni',
      title: '〜とばかりに',
      pattern: 'Quote + とばかりに',
      category: 'expression',
      register: 'written',
      meaningShort: '"As if to say": an act that speaks for itself.',
      explanation: `A friend slams a hand on the table and says nothing. His face says, 「もう我慢できない」. You want to write that scene, with the unspoken words in brackets. The last lesson gave you 言わんばかり, "all but saying", and it works: 「もう我慢できない」と言わんばかりに. But the long ending can be cut.

You know **と言わんばかり** from the last lesson. The 言わん is the only part that is heavy. Drop it and leave the quote standing alone: 「もう我慢できない」とばかりに. The と quotes the words, and ばかり keeps the sense of "all but". The meaning is the same: "as if to say".

What stands in the brackets is what the person might have said, in their own voice. After とばかりに comes a vivid action: stood up, pointed, ran. It is a literary tool, common in novels and in reports of events, and rarely used in speech.

Now you can show what someone means without anyone saying it, by quoting the words they did not speak.`,
      nuance: 'The quoted words were not spoken. If they were, use と言った. とばかりに often has a slightly dramatic or mocking tone. ここぞとばかりに, "as if to say: now is the time", is a set phrase and is written without brackets.',
      buildsOn: 'n-bakari',
      bridge: 'と言わんばかりに means "all but saying". Drop 言わん and the quote stands alone: as if to say.',
      before: { t: '部長は「出ていけ」と言わんばかりに、ドアを指した。', r: 'ぶちょう わ 「 でて いけ 」 と いわん ばかり に、 どあ お さした。', e: 'The manager pointed at the door, as if to say, "Get out."' },
      after: { t: '部長は「出ていけ」とばかりに、ドアを指した。', r: 'ぶちょう わ 「 でて いけ 」 と ばかり に、 どあ お さした。', e: 'The manager pointed at the door, as if to say, "Get out."' },
      formations: [
        { attachesTo: 'quote', rule: '「words」 + とばかりに + action', example: '「出ていけ」とばかりに' }
      ],
      examples: [
        { t: '「もう我慢できない」とばかりに、マリアは立ち上がった。', r: '「もう がまん できない」 と ばかり に、 まりあ わ たちあがった。', e: 'As if to say, "I cannot stand it any more," Maria stood up.' },
        { t: '「見ろ」とばかりに、ケンは優勝カップを高く掲げた。', r: '「みろ」 と ばかり に、 けん わ ゆうしょう かっぷ お たかく かかげた。', e: 'As if to say "Look at this", Ken held the trophy high.' },
        { t: 'ここぞとばかりに、店は一斉に値引きを始めた。', r: 'ここ ぞ と ばかり に、 みせ わ いっせい に ねびき お はじめた。', e: 'Seizing the moment, the shops all began cutting prices at once.' },
        { t: '犬が「遊んで」とばかりに、ボールをくわえて走ってきた。', r: 'いぬ が 「あそんで」 と ばかり に、 ぼーる お くわえて はしって きた。', e: 'The dog ran up with a ball in its mouth, as if to say, "Play with me."' }
      ],
      mistakes: [
        { wrong: '「出ていけ」ばかりに、ドアを指した。', right: '「出ていけ」とばかりに、ドアを指した。', why: 'と quotes the unspoken words. Without it, ばかりに means something else.' },
        { wrong: '「出ていけ」とばかりに、大声で言った。(he really said it aloud)', right: '「出ていけ」と大声で言った。', why: 'とばかりに is for words that were not spoken. If he said it, use と言った.' }
      ],
      patterns: ['とばかりに', 'とばかり']
    }
  ]
}

export default chapter
