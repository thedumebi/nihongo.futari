import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 23,
  title: 'No time for that',
  arc: 'You can\'t yet say "I can\'t go on like this", "this is no time for it" or "he will not even look".',
  lessons: [
    {
      slug: 'te-wa-irarenai',
      title: '〜てはいられない',
      pattern: 'Verb て + はいられない',
      category: 'expression',
      meaningShort: '"Cannot go on doing": the situation will not let you.',
      explanation: `You have been crying for an hour after bad news. A friend sits with you. You wipe your eyes and say that you cannot go on like this: there is work to do. You want to tell her that the situation does not allow it.

You have **ないではいられない** from 22.4: 泣かないではいられなかった, "I could not help crying". Now take the negative out of the verb. Use the て-form, then はいられない: いつまでも泣いてはいられない. "I cannot go on crying for ever." いる, "to stay", is still there. The sentence says that you cannot stay in this state. The two sentences mean nearly opposite things. One says you could not stop. The other says you cannot afford to go on.

The reason is outside you: time, work, a duty, a person waiting. The word is not "I will not" but "I cannot afford to". It is often paired with いつまでも, "for ever", or こんなところで, "in a place like this": こんなところで寝てはいられない.

Now you can say that it is time to stop and get moving.`,
      nuance: 'てはいられない carries the pressure of the situation. It is often a call to oneself to start moving. In speech it contracts: 寝ちゃいられない. It is not a ban from another person. For that, use てはいけない.',
      buildsOn: 'zu-ni-wa-irarenai',
      bridge: 'Take the negative out of the verb: "cannot stay doing this". The situation will not allow it.',
      before: { t: '彼の話を聞いて、泣かないではいられなかった。', r: 'かれ の はなし お きいて、 なかない で わ いられなかった。', e: 'Hearing his story, I could not help crying.' },
      after: { t: 'いつまでも泣いてはいられない。', r: 'いつまでも ないて わ いられない。', e: 'I cannot go on crying for ever.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + はいられない', example: '泣いてはいられない' },
        { attachesTo: 'verb-te', rule: 'Verb て + はいられません (polite)', example: '休んではいられません' }
      ],
      examples: [
        { t: 'いつまでも落ち込んではいられない。', r: 'いつまでも おちこんで わ いられない。', e: 'I cannot stay down for ever.' },
        { t: '試験は明日だ。のんびりしてはいられない。', r: 'しけん わ あした だ。 のんびり して わ いられない。', e: 'The exam is tomorrow. I cannot take it easy.' },
        { t: '会社が大変なときに、休んではいられません。', r: 'かいしゃ が たいへんな とき に、 やすんで わ いられません。', e: 'When the company is in trouble, I cannot afford to rest.' },
        { t: 'こんなところで、寝てはいられない。', r: 'こんな ところ で、 ねて わ いられない。', e: 'I cannot be sleeping in a place like this.' },
        { t: '忙しくて、遊んではいられない。', r: 'いそがしくて、 あそんで わ いられない。', e: 'I am busy, and I cannot go on playing.' }
      ],
      mistakes: [
        { wrong: '悲しくて、泣いてはいられなかった。(you mean you could not stop crying)', right: '悲しくて、泣かないではいられなかった。', why: 'ないではいられない says you could not stop. てはいられない says the situation will not let you go on.' },
        { wrong: 'ここで遊んではいられる。', right: 'ここで遊んではいられない。', why: 'The phrase is always negative: はいられない.' }
      ],
      patterns: ['てはいられない', 'ではいられない', 'てはいられません', 'ではいられません']
    },
    {
      slug: 'dokoro-dewa-nai',
      title: '〜どころではない',
      pattern: 'Plain verb / Noun + どころではない',
      category: 'expression',
      meaningShort: '"This is no time for that": the situation rules it out.',
      explanation: `A friend invites you to a trip next week. Your deadline is in three days, and you have not slept. You could say 遊んではいられない, but you want something stronger. It is not only that you cannot go on. The very idea is out of place.

You have **てはいられない** from the last lesson: 忙しくて、遊んではいられない, "I am busy, and I cannot go on playing". **どころではない** says it with more force and wider reach: 忙しくて、遊ぶどころではない. "I am so busy that playing is out of the question." どころ is a "place" or "scope": the matter is no longer within the scope of a thing you can do. It is the same どころ as in どころか, which you met in Chapter 17.

It follows a plain verb or a noun, and it rules out what the other person suggests: 旅行どころではない, 食事どころではない. The reason sits before it: 忙しくて, 熱があって, 試験の前で.

Now you can refuse an idea on the grounds that the situation has no room for it.`,
      nuance: 'どころではない rules something out on grounds of circumstance, not preference. There are more pressing things. It can follow a noun directly: 旅行どころではない. It is not a refusal because you do not want to. It says the situation does not allow it.',
      buildsOn: 'te-wa-irarenai',
      bridge: 'Stronger and wider: this is no situation for that at all. The どころ is the same one as in どころか.',
      before: { t: '忙しくて、遊んではいられない。', r: 'いそがしくて、 あそんで わ いられない。', e: 'I am busy, and I cannot go on playing.' },
      after: { t: '忙しくて、遊ぶどころではない。', r: 'いそがしくて、 あそぶ どころ で わ ない。', e: 'I am so busy that playing is out of the question.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + どころではない', example: '遊ぶどころではない' },
        { attachesTo: 'noun', rule: 'Noun + どころではない', example: '旅行どころではない' }
      ],
      examples: [
        { t: '来週は試験があるので、旅行どころではない。', r: 'らいしゅう わ しけん が ある ので、 りょこう どころ で わ ない。', e: 'There is an exam next week, so a trip is out of the question.' },
        { t: '熱があるので、今は食事どころではない。', r: 'ねつ が ある ので、 いま わ しょくじ どころ で わ ない。', e: 'I have a fever, so a meal is out of the question right now.' },
        { t: '仕事が山ほどあって、休むどころではない。', r: 'しごと が やま ほど あって、 やすむ どころ で わ ない。', e: 'I have a mountain of work, and resting is out of the question.' },
        { t: '引っ越しの準備で忙しくて、料理どころではないと、マリアは言った。', r: 'ひっこし の じゅんび で いそがしくて、 りょうり どころ で わ ない と、 まりあ わ いった。', e: 'Maria said she was so busy getting ready to move that cooking was out of the question.' }
      ],
      mistakes: [
        { wrong: '熱があって、旅行してはいられない。(a friend invites you on a trip)', right: '熱があって、旅行どころではない。', why: 'てはいられない stops something you are already doing. To rule out an idea someone offers, use どころではない.' },
        { wrong: '映画は好きじゃないから、見るどころではない。(you do not want to go)', right: '映画は好きじゃないから、見たくない。', why: 'どころではない is about the situation, not your taste. For preference, say so directly.' },
        { wrong: '忙しくて、遊ぶどころない。', right: '忙しくて、遊ぶどころではない。', why: 'The phrase is どころではない, with では before ない.' }
      ],
      patterns: ['どころではない', 'どころではありません', 'どころではなかった']
    },
    {
      slug: 'te-bakari-wa-irarenai',
      title: '〜てばかりはいられない',
      pattern: 'Verb て + ばかりはいられない',
      category: 'expression',
      meaningShort: '"Cannot just keep on": time to stop doing only that.',
      explanation: `The summer holiday is nearly over, and you have spent it playing games. Job hunting starts next month. You want to tell yourself that this cannot go on, without giving up games for good.

You have **てばかり** from N4: 弟は遊んでばかりいる, "my brother does nothing but play". It says that one action fills the days. You have also learned, in 23.1, **てはいられない**: いつまでも泣いてはいられない. Join the two and you have **てばかりはいられない**: いつまでも遊んでばかりはいられない. "I cannot just keep on playing for ever."

ばかり comes in front of は and says "only that". いられない says that the situation does not allow it. It is often addressed to oneself, and it marks a turn from one stage to the next: grieving, resting, waiting.

Now you can say that a single activity has gone on long enough, in a way that is firm without being harsh.`,
      nuance: 'The subject is usually yourself or a group you belong to: いつまでも悲しんでばかりはいられない. Said of someone else, it sounds like a reprimand. It is often joined with いつまでも, "for ever". ばかりもいられない is a softer version: 休んでばかりもいられない.',
      buildsOn: 'n4:te-bakari',
      bridge: 'You know てばかりいる, "does nothing but". Join it to てはいられない from 23.1: I cannot just keep doing only that.',
      before: { t: '弟は遊んでばかりいる。', r: 'おとうと わ あそんで ばかり いる。', e: 'My younger brother does nothing but play.' },
      after: { t: 'いつまでも遊んでばかりはいられない。', r: 'いつまでも あそんで ばかり わ いられない。', e: 'I cannot just keep on playing for ever.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + ばかりはいられない', example: '遊んでばかりはいられない' },
        { attachesTo: 'verb-te', rule: 'Verb て + ばかりもいられない', example: '休んでばかりもいられない' }
      ],
      examples: [
        { t: 'いつまでも悲しんでばかりはいられない。', r: 'いつまでも かなしんで ばかり わ いられない。', e: 'I cannot just keep on grieving for ever.' },
        { t: '来月から就職活動だ。遊んでばかりはいられない。', r: 'らいげつ から しゅうしょく かつどう だ。 あそんで ばかり わ いられない。', e: 'Job hunting starts next month. I cannot just keep on playing.' },
        { t: '連絡が来るのを待ってばかりはいられません。', r: 'れんらく が くる の お まって ばかり わ いられません。', e: 'I cannot just keep on waiting for a message to arrive.' },
        { t: '忙しい時期だから、休んでばかりはいられない。', r: 'いそがしい じき だ から、 やすんで ばかり わ いられない。', e: 'It is a busy season, so I cannot just keep on resting.' }
      ],
      mistakes: [
        { wrong: '来月から就職活動だ。遊んでばかりいる。(you mean this cannot go on)', right: '来月から就職活動だ。遊んでばかりはいられない。', why: 'てばかりいる only describes what fills the days. To say it cannot go on, add は and いられない.' },
        { wrong: '今は忙しくて、遊ぶどころではない。(you want to say you cannot keep playing all the time)', right: '今は、遊んでばかりはいられない。', why: 'どころではない rules out the activity altogether. てばかりはいられない says you cannot do only that for ever.' }
      ],
      patterns: ['てばかりはいられない', 'でばかりはいられない', 'てばかりはいられません']
    },
    {
      slug: 'mo-shinai',
      title: '〜もしない',
      pattern: 'Verb ます-stem + もしない',
      category: 'expression',
      meaningShort: '"Does not even": not so much as the smallest act.',
      explanation: `You cooked a meal for a guest, and he did not eat a bite. You do not want to say only that he did not eat it. You want to say that he did not so much as try it.

You have **も** from N5, as in 私も行きます. It means "also". It can mean "even", too, as in 一度も行かなかった. Wedge it between the ます-stem and しない, and the same も says "not even": 彼は私の料理を食べもしなかった. "He did not even eat my cooking." The ます-stem of 食べる is 食べ, then も, then しない.

The sentence suggests a reproach. 食べなかった says only that he did not eat. 食べもしなかった says that he did not do the smallest thing, and that you are not pleased. する is irregular: 勉強する is 勉強もしない. The negative can be しない, しなかった, しません.

Now you can say that a person did not make even the smallest effort, and let the tone show how you feel.`,
      nuance: 'The も adds the reproach. 見ないで is neutral, and 見もしないで is an accusation. It is usually used about someone else, or about yourself in regret. It is natural in speech.',
      buildsOn: 'n5:mo-particle',
      bridge: 'も can mean "even". Wedge it between the ます-stem and しない: does not even do that much.',
      before: { t: '彼は私の料理を食べなかった。', r: 'かれ わ わたし の りょうり お たべなかった。', e: 'He did not eat my cooking.' },
      after: { t: '彼は私の料理を食べもしなかった。', r: 'かれ わ わたし の りょうり お たべ も しなかった。', e: 'He did not even eat my cooking.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + もしない / もしなかった', example: '食べもしなかった' },
        { attachesTo: 'verb-irregular', rule: 'Noun + も + しない (for する verbs)', example: '勉強もしない' }
      ],
      examples: [
        { t: '部長は、私の報告を聞きもしないで、反対した。', r: 'ぶちょう わ、 わたし の ほうこく お きき も しない で、 はんたい した。', e: 'The manager objected without even listening to my report.' },
        { t: '彼は、試験が近いのに、勉強もしない。', r: 'かれ わ、 しけん が ちかい のに、 べんきょう も しない。', e: 'He does not even study, though the exam is close.' },
        { t: 'その人は、私の顔を見もしなかった。', r: 'その ひと わ、 わたし の かお お み も しなかった。', e: 'That person did not even look at my face.' },
        { t: '手紙を送ったのに、アンナは読みもしなかったようだ。', r: 'てがみ お おくった のに、 あんな わ よみ も しなかった ようだ。', e: 'I sent a letter, but it seems Anna did not even read it.' }
      ],
      mistakes: [
        { wrong: '彼は私の料理を食べませんでした。(you are angry that he did not even try)', right: '彼は私の料理を食べもしませんでした。', why: 'The plain negative only says he did not eat. も between the stem and しない adds "not even", and the reproach.' },
        { wrong: '彼は私の料理を食べるもしなかった。', right: '彼は私の料理を食べもしなかった。', why: 'も follows the ます-stem, not the dictionary form.' }
      ],
      patterns: ['もしない', 'もしなかった', 'もしません', 'もしませんでした']
    }
  ]
}

export default chapter
