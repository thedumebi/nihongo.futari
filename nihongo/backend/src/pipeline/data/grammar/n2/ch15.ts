import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 15,
  title: 'Now that',
  arc: 'から states a cause. It can\'t yet say "having committed to this, I am bound to follow through".',
  lessons: [
    {
      slug: 'ijou',
      title: '〜以上(は)',
      pattern: 'Plain form + 以上(は)',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"Now that": since this is so, a duty or a resolve follows.',
      explanation: `Ken has promised to help a colleague move house on Saturday. Then a better offer comes along. He can say 約束したから、行かなければならない, and it is true, but it sounds as if the promise is only a cause, one reason among several. What he means is heavier: he gave his word, so there is no way out.

You know **から** from N5. It states a cause, any cause, and what follows can be anything. **以上** keeps the cause and adds weight. 約束した以上、行かなければならない. "Now that I have promised, I have to go." You know 以上 as "or more": 三人以上. It means "from this point up". After a clause it keeps that sense: from this fact onwards, there is only one way to go. The fact in front of 以上 is something already settled: a promise made, a job accepted, a place chosen. Because it is settled, what follows is a duty, a resolve or a firm judgement, never a casual remark.

以上 follows the plain form of a verb, including ない, or a noun with である. You can add は for a little more stress: 約束した以上は. The pattern lives in writing and in serious talk: reports, speeches and promises.

Now you can say "since I have committed, I will see it through", which is a very different thing from "I will go because I have time".`,
      nuance: 'What comes after 以上 is a duty, a resolve or a judgement: なければならない, つもりだ, べきだ, わけにはいかない. A plain fact does not suit it: 約束した以上、雨が降った sounds odd. It is a written and formal pattern, so it fits a report or a speech more than a chat.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から states a cause. 以上 says "now that this is so", and what follows is a duty, a resolve or a firm judgement.',
      before: { t: '約束したから、行かなければならない。', r: 'やくそく した から、 いかなければ ならない。', e: 'I promised, so I have to go.' },
      after: { t: '約束した以上、行かなければならない。', r: 'やくそく した いじょう、 いかなければ ならない。', e: 'Now that I have promised, I have to go.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 以上(は)', example: '引き受けた以上' },
        { attachesTo: 'verb-plain', rule: 'Negative ない + 以上', example: '時間がない以上' },
        { attachesTo: 'noun', rule: 'Noun + である + 以上', example: '社会人である以上' }
      ],
      examples: [
        { t: '仕事を引き受けた以上、最後まで責任を持つつもりだ。', r: 'しごと お ひきうけた いじょう、 さいご まで せきにん お もつ つもり だ。', e: 'Now that I have taken the job, I intend to take responsibility to the end.' },
        { t: '日本で働く以上、日本の法律を守らなければならない。', r: 'にほん で はたらく いじょう、 にほん の ほうりつ お まもらなければ ならない。', e: 'Since you work in Japan, you have to keep Japanese law.' },
        { t: 'やると言った以上は、途中でやめるわけにはいかない。', r: 'やる と いった いじょう わ、 とちゅう で やめる わけ に わ いかない。', e: 'Having said I will do it, I cannot stop halfway.' },
        { t: 'マリアは日本に留学する以上、日本語だけで生活するつもりだ。', r: 'まりあ わ にほん に りゅうがく する いじょう、 にほんご だけ で せいかつ する つもり だ。', e: 'Since Maria is going to study in Japan, she means to live in Japanese only.' },
        { t: '試合に出る以上、勝ちたい。', r: 'しあい に でる いじょう、 かちたい。', e: 'Now that I am in the match, I want to win.' }
      ],
      mistakes: [
        { wrong: '雨が降った以上、道がぬれている。', right: '雨が降ったから、道がぬれている。', why: '以上 must lead to a duty, a resolve or a judgement. A plain fact of cause and effect stays with から.' }
      ],
      patterns: ['以上', '以上は']
    },
    {
      slug: 'kara-niwa',
      title: '〜からには',
      pattern: 'Plain form + からには',
      category: 'conjunction',
      meaningShort: '"Now that": the same as 以上, with more of the speaker\'s resolve.',
      explanation: `Anna has signed up for a marathon. Her friends tease her that it is a long way. She does not laugh. She says that having entered, she means to finish. You want to give her that voice, one with her own determination in it.

You know **以上** from the last lesson: 出る以上、勝ちたい. It sets a settled fact in front of a duty or a resolve. **からには** does the same job with the から you have known since N5. 試合に出るからには、勝ちたい. "Now that I am in the match, I want to win." Where 以上 sounds like a report, からには sounds like a person. The fact comes first, and the speaker's own will answers it. In most sentences you can swap 以上 and からには: what changes is the voice, not the meaning.

The endings are the same kind as before: a wish, a decision, a duty, a firm judgement. 始めたからには、続けるべきだ. 約束したからには、守ります. A plain fact does not follow it.

Now you can say what you are determined to do, and why the decision is already made.`,
      nuance: 'からには and 以上 are very close. からには is a little more spoken and a little more personal, and it often leads to a resolve (つもりだ, たい, ます). 以上 leans towards a duty. In older writing you may meet からは, with the に left out: 約束したからは. It means the same. Do not use it when what follows is plain description.',
      buildsOn: 'ijou',
      bridge: 'The same meaning built on から itself. A little more spoken, with more personal resolve in it.',
      before: { t: '試合に出る以上、勝ちたい。', r: 'しあい に でる いじょう、 かちたい。', e: 'Now that I am in the match, I want to win.' },
      after: { t: '試合に出るからには、勝ちたい。', r: 'しあい に でる から に わ、 かちたい。', e: 'Now that I am in the match, I want to win.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + からには', example: '出るからには' },
        { attachesTo: 'noun', rule: 'Noun + である + からには', example: '教師であるからには' }
      ],
      examples: [
        { t: '始めたからには、最後まで続けます。', r: 'はじめた から に わ、 さいご まで つづけます。', e: 'Now that I have begun, I will carry on to the end.' },
        { t: '日本に来たからには、日本の料理を食べてみたい。', r: 'にほん に きた から に わ、 にほん の りょうり お たべて みたい。', e: 'Now that I have come to Japan, I want to try Japanese food.' },
        { t: 'ケンは行くと決めたからには、反対があっても行くだろう。', r: 'けん わ いく と きめた から に わ、 はんたい が あって も いく だろう。', e: 'Now that Ken has decided to go, he will go even if people object.' },
        { t: 'こんなことになったからには、最後までやろう。', r: 'こんな こと に なった から に わ、 さいご まで やろう。', e: 'Now that it has come to this, let\'s see it through.' }
      ],
      mistakes: [
        { wrong: '試合に出るからに、勝ちたい。', right: '試合に出るからには、勝ちたい。', why: 'からには keeps its は. Without it, the phrase does not stand.' },
        { wrong: '朝ごはんを食べたからには、お腹がいっぱいだ。', right: '朝ごはんを食べたから、お腹がいっぱいだ。', why: 'からには leads to a duty or a resolve, not to a plain result. A plain result stays with から.' }
      ],
      patterns: ['からには']
    },
    {
      slug: 'ue-wa',
      title: '〜上は',
      pattern: 'Plain verb (た or dictionary form) + 上は',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Now that": the stiffest form, standing on this fact there is only one way to go.',
      explanation: `A company has made a mistake, and the manager stands in front of the press. He does not say that he feels like apologising. He says that things having come to this, he will take responsibility. The voice is steady and formal, and nothing in it is casual.

You know **からには** from the last lesson: こんなことになったからには、最後までやろう. **上は** does the same job in its stiffest form. こんなことになった上は、最後までやろう. It is the 上 you know, "on top". The fact is the ground you stand on, and from there only one road is open.

上は is always used with a verb. It leads to a statement of resolve or a duty: 決まった上は、最後までやる. It is the voice of speeches, official notices and old-fashioned promises, and in everyday talk it sounds grand.

Now you can say "since it has come to this" in the language of a statement or a formal announcement.`,
      nuance: 'The resolve after 上は is firm: する, つもりだ, しかない. It rarely ends in a wish or a request. In daily talk からには is the safer choice, and 上は is saved for formal speech and writing. こんなことになった上は and 決まった上は are the common set openings.',
      buildsOn: 'kara-niwa',
      bridge: 'The stiffest of the three. It is the 上 you know: standing on this fact, there is only one way to go.',
      before: { t: 'こんなことになったからには、最後までやろう。', r: 'こんな こと に なった から に わ、 さいご まで やろう。', e: 'Now that it has come to this, let\'s see it through.' },
      after: { t: 'こんなことになった上は、最後までやろう。', r: 'こんな こと に なった うえ わ、 さいご まで やろう。', e: 'Now that it has come to this, let\'s see it through.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + 上は', example: 'こんなことになった上は' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + 上は (rarer)', example: 'やる上は' }
      ],
      examples: [
        { t: 'こんなことになった上は、すずき先生に正直に話すしかない。', r: 'こんな こと に なった うえ わ、 すずき せんせい に しょうじき に はなす しか ない。', e: 'Now that it has come to this, there is nothing for it but to tell Professor Suzuki honestly.' },
        { t: '委員長に選ばれた上は、責任を持って仕事をします。', r: 'いいんちょう に えらばれた うえ わ、 せきにん お もって しごと お します。', e: 'Now that I have been chosen as chair, I will do the work with responsibility.' },
        { t: '会社が決めた上は、私たちも従うべきだ。', r: 'かいしゃ が きめた うえ わ、 わたしたち も したがう べき だ。', e: 'Now that the company has decided, we too ought to follow.' },
        { t: '調査の結果が出た上は、すぐに発表する。', r: 'ちょうさ の けっか が でた うえ わ、 すぐ に はっぴょう する。', e: 'Now that the survey results are out, we will announce them at once.' }
      ],
      mistakes: [
        { wrong: 'ここまで来た上は、最後までやろうよ。(chatting with a friend halfway up a mountain)', right: 'ここまで来たからには、最後までやろうよ。', why: '上は is stiff and formal. In a casual chat with a friend, からには.' },
        { wrong: '約束したから上は、行きます。', right: '約束した上は、行きます。', why: '上は stands on its own after a verb. It is not joined to から.' }
      ],
      patterns: ['上は']
    }
  ]
}

export default chapter
