import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 15,
  title: 'That\'s all there is to it',
  arc: 'You can say だけだ and 必要はない, but you can\'t yet say "then I will simply do this", "I only did what I did" or "no need to go that far".',
  lessons: [
    {
      slug: 'made-da',
      title: '〜までだ',
      pattern: 'Plain verb (dictionary form) + までだ',
      category: 'construction',
      meaningShort: '"Then I will do this, and no more": a resolve to fall back on one last step.',
      explanation: `Your plan may fail, and you have already decided what you will do if it does. You do not want to sound worried. You want to say, calmly, that the fallback costs you nothing.

You know **だけ** from N5: it says "only". だめなら、やめるだけだ is correct, but it describes a state of affairs: there is nothing to do except quit. **までだ** turns the same sentence into a resolve. まで is "as far as", and the speaker draws the line: if it comes to that, I will go as far as this and no further. だめなら、やめるまでだ. "If it does not work, I will give up, and that is that."

Put a plain verb in the dictionary form in front of までだ, nearly always after a condition such as たら, なら or ば. The tone is flat and a little stoic. It lives in speech and in plain written sentences, and it is how a determined person says "so be it".

Now you can name your fallback plan without drama. The next lesson turns the same words round to look back at something you have already done.`,
      nuance: 'までだ is spoken from the first person, or as a decision about what someone will do. It does not describe what other people tend to do. Do not use it for a plan that has no condition behind it: it needs an "if that fails" in the air.',
      buildsOn: 'n5:dake',
      bridge: 'だけだ says "only". After a plain verb, までだ says it as a resolve: if it comes to that, I will go as far as this and no further.',
      before: { t: 'だめなら、やめるだけだ。', r: 'だめ なら、 やめる だけ だ。', e: 'If it is no good, all that is left is to quit.' },
      after: { t: 'だめなら、やめるまでだ。', r: 'だめ なら、 やめる まで だ。', e: 'If it is no good, I will quit, and that is that.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + までだ', example: 'やめるまでだ' },
        { attachesTo: 'verb-plain', rule: 'Condition (たら / なら / ば) + dictionary form + までだ', example: '断られたら、他をあたるまでだ' }
      ],
      examples: [
        { t: '断られたら、他の店をあたるまでだ。', r: 'ことわられたら、 ほか の みせ お あたる まで だ。', e: 'If they turn us down, we will try another shop, that is all.' },
        { t: '電車が止まっていれば、歩いて行くまでだ。', r: 'でんしゃ が とまって いれば、 あるいて いく まで だ。', e: 'If the trains are stopped, I will walk, and that is that.' },
        { t: '負けたら、また一から練習するまでだ。', r: 'まけたら、 また いち から れんしゅう する まで だ。', e: 'If I lose, I will start practising again from the beginning.' },
        { t: 'ケンが来ないなら、自分で行くまでだ。', r: 'けん が こない なら、 じぶん で いく まで だ。', e: 'If Ken does not come, I will go myself, and that is that.' },
        { t: '聞かれたら、答えるまでだ。', r: 'きかれたら、 こたえる まで だ。', e: 'If I am asked, I will answer, and that is that.' }
      ],
      mistakes: [
        { wrong: '私にできるのは、待つまでだ。', right: '私にできるのは、待つことだけだ。', why: 'This sentence counts what is left, and counting is だけ\'s job. までだ is a resolve after a condition: だめなら、待つまでだ.' }
      ],
      patterns: ['までだ']
    },
    {
      slug: 'ta-made-da',
      title: '〜たまでだ',
      pattern: 'Plain past verb + までだ / までのことだ',
      category: 'construction',
      meaningShort: '"I only did what I did": no more meant by it than that.',
      explanation: `Someone thanks you warmly for something you did, or accuses you of a hidden motive. You want to say that you meant nothing more by it than what you did.

The last lesson gave you **までだ** after a dictionary verb: 聞かれたら、答えるまでだ, "if I am asked, I will answer, and that is that". Put the verb in the past, and the same words look back instead. 聞かれたから、答えたまでだ. "I was asked, so I answered. That is all." The line is drawn round something already done: I went that far, and no further.

You will often meet the longer form **たまでのことだ**, with the same meaning and a slightly firmer ring. 頼まれたから、手伝ったまでのことだ. Both close a sentence, and both usually come after a reason such as から or ので.

Now you can wave off praise, or defend yourself, in one calm line. 当然のことをしたまでです is how a modest person answers "thank you".`,
      nuance: 'It can sound modest, as in 当然のことをしたまでです, or defensive, as in 本当のことを言ったまでだ. The tone depends on the voice. Keep the verb in the plain past, even when you finish with です.',
      buildsOn: 'made-da',
      bridge: 'After a dictionary verb, までだ is a resolve. After a past verb, it looks back: I went that far and meant nothing more by it.',
      before: { t: '聞かれたら、答えるまでだ。', r: 'きかれたら、 こたえる まで だ。', e: 'If I am asked, I will answer, and that is that.' },
      after: { t: '聞かれたから、答えたまでだ。', r: 'きかれた から、 こたえた まで だ。', e: 'I was asked, so I answered. That is all.' },
      formations: [
        { attachesTo: 'verb-past', rule: 'Plain past verb + までだ', example: '答えたまでだ' },
        { attachesTo: 'verb-past', rule: 'Plain past verb + までのことだ', example: '手伝ったまでのことだ' }
      ],
      examples: [
        { t: '当然のことをしたまでです。', r: 'とうぜん の こと お した まで です。', e: 'I only did what was natural.' },
        { t: '頼まれたから、手伝ったまでのことだ。', r: 'たのまれた から、 てつだった まで の こと だ。', e: 'I was asked, so I helped. Nothing more to it.' },
        { t: '本当のことを言ったまでだ。', r: 'ほんとう の こと お いった まで だ。', e: 'I only said what is true.' },
        { t: 'アンナさんに道を聞かれたので、教えたまでだ。', r: 'あんな さん に みち お きかれた ので、 おしえた まで だ。', e: 'Anna asked me the way, so I told her. That is all.' }
      ],
      mistakes: [
        { wrong: '聞かれたから、答えるまでだ。(you already answered, and are now explaining why)', right: '聞かれたから、答えたまでだ。', why: 'The dictionary form looks forward to a resolve. To look back at what you did, put the verb in the past.' }
      ],
      patterns: ['たまでだ', 'たまでです', 'たまでのことだ', 'たまでのことです']
    },
    {
      slug: 'ba-sore-made-da',
      title: '〜ばそれまでだ',
      pattern: 'Verb ば form + それまでだ',
      category: 'construction',
      meaningShort: '"If that happens, that is the end": everything stops there.',
      explanation: `A glass vase takes weeks to make and one second to break. You want to say that some things, once lost, cannot be got back. The line is no longer one you choose. It is where everything ends.

You met **までだ**, with a line the speaker draws: やめるまでだ. Here the line is fixed by the world. Put the verb in the ば form, and finish with **それまでだ**: if that happens, that is that. 命を失えば、それまでだ. "If you lose your life, that is the end of it." それ means "that", and まで is the same "as far as": everything goes up to that point and no further.

The verb is the event that ends things, and it is often a て-form plus しまう before ば: 使ってしまえば、それまでだ. The ending stays それまでだ whatever the sentence is about. It is a warning in the form of a plain statement.

You will also meet it after と言ってしまえば: put it like that, and there is nothing more to say. It waves off an easy explanation, and a が usually follows.

Now you can say that something has a point of no return.`,
      nuance: 'The sentence is often a reminder that it is no good to be careless: "however much you save, once it is spent, that is the end". It states the end, and does not say what to do about it. Add a だから clause to say that.',
      buildsOn: 'made-da',
      bridge: 'までだ draws a line you choose. ばそれまでだ draws the line where everything ends: if that happens, that is that.',
      before: { t: 'だめなら、やめるまでだ。', r: 'だめ なら、 やめる まで だ。', e: 'If it is no good, I will quit, and that is that.' },
      after: { t: 'やめてしまえば、それまでだ。', r: 'やめて しまえば、 それ まで だ。', e: 'Once you quit, that is the end of it.' },
      formations: [
        { attachesTo: 'verb-ba', rule: 'Verb ば form + それまでだ', example: '失えばそれまでだ' },
        { attachesTo: 'verb-te', rule: 'Verb て + しまえば + それまでだ', example: '使ってしまえばそれまでだ' }
      ],
      examples: [
        { t: '運が悪かったと言ってしまえばそれまでだが、準備も足りなかった。', r: 'うん が わるかった と いって しまえば それ まで だ が、 じゅんび も たりなかった。', e: 'You could put it down to bad luck and leave it there, but we were not ready either.' },
        { t: 'どんなに貯金しても、使ってしまえばそれまでだ。', r: 'どんなに ちょきん して も、 つかって しまえば それ まで だ。', e: 'However much you save, once it is spent, that is that.' },
        { t: 'この大会は、一度負ければそれまでだ。', r: 'この たいかい わ、 いちど まければ それ まで だ。', e: 'In this tournament, once you lose, it is over.' },
        { t: '信用は、一度失えばそれまでだ。', r: 'しんよう わ、 いちど うしなえば それ まで だ。', e: 'Trust, once lost, is gone for good.' }
      ],
      mistakes: [
        { wrong: 'だめなら、やめればそれまでだ。(you are calmly announcing your fallback plan)', right: 'だめなら、やめるまでだ。', why: 'A line you choose is までだ. ばそれまでだ says everything ends there, whatever anyone wants.' }
      ],
      patterns: ['ばそれまでだ', 'ばそれまでです']
    },
    {
      slug: 'made-mo-nai',
      title: '〜までもない',
      pattern: 'Plain verb (dictionary form) + までもない',
      category: 'construction',
      meaningShort: '"There is no need to go as far as": it is too obvious to do.',
      explanation: `A colleague is about to look up something that everyone already knows, or fetch something that is in front of him. You want to say, without rudeness, that he need not go to that trouble.

You know **まで** from the last three lessons: "as far as". までだ says "I will go as far as this and no further". **までもない** turns it round: it says that going as far as doing it is more than the case calls for. 簡単な問題だから、先生に聞くまでもない. "It is an easy question, so there is no need to ask the teacher." The verb is in the dictionary form, and もない says "not even".

To describe a result that comes without the effort, use **までもなく**: 調べるまでもなく、答えは明らかだ. The best-known set phrase is 言うまでもない, "needless to say", where the thing is so obvious that to say it would be wasted.

Now you can say that something is too obvious or too small to do, and judge the effort in a sentence.`,
      nuance: 'までもない judges the need coldly. It says the effort would be wasted, and it can sting if said to a person who is trying to help. To say the same thing kindly to someone else, the next lesson gives you 〜には及ばない.',
      buildsOn: 'made-da',
      bridge: 'まで is "as far as". までもない: there is no need to go as far as doing it.',
      before: { t: 'ケンが来ないなら、自分で行くまでだ。', r: 'けん が こない なら、 じぶん で いく まで だ。', e: 'If Ken does not come, I will go myself, and that is that.' },
      after: { t: '自分で行くまでもない。', r: 'じぶん で いく まで も ない。', e: 'There is no need for me to go myself.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + までもない', example: '聞くまでもない' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + までもなく', example: '調べるまでもなく' }
      ],
      examples: [
        { t: 'そんなことは、言うまでもない。', r: 'そんな こと わ、 いう まで も ない。', e: 'That goes without saying.' },
        { t: '簡単な問題だから、先生に聞くまでもない。', r: 'かんたんな もんだい だから、 せんせい に きく まで も ない。', e: 'It is an easy question, so there is no need to ask the teacher.' },
        { t: '調べるまでもなく、答えは明らかだ。', r: 'しらべる まで も なく、 こたえ わ あきらか だ。', e: 'There is no need to look it up. The answer is clear.' },
        { t: 'この程度の傷なら、病院へ行くまでもない。', r: 'この ていど の きず なら、 びょういん え いく まで も ない。', e: 'A cut like this does not call for a trip to the hospital.' },
        { t: 'ここまで来るまでもない。', r: 'ここ まで くる まで も ない。', e: 'There is no need to come all this way.' }
      ],
      mistakes: [
        { wrong: 'こんな小さな傷は、病院へ行くまでだ。(it is a trivial cut)', right: 'こんな小さな傷は、病院へ行くまでもない。', why: 'までだ states a resolve to go. To say it is not worth going, use までもない.' }
      ],
      patterns: ['までもない', 'までもなく', 'までもありません']
    },
    {
      slug: 'ni-wa-oyobanai',
      title: '〜には及ばない',
      pattern: 'Plain verb (dictionary form) / Noun + には及ばない',
      category: 'expression',
      register: 'formal',
      meaningShort: '"There is no need to": a kind way to say please do not trouble yourself.',
      explanation: `A guest has come a long way to see you off at the station, and you do not want them to wait in the cold. Telling them 見送るまでもない would be correct, but it also says "it is not worth it". You want to say it so that it sounds like care.

You met **までもない**, which judges how much effort a thing needs. 及ぶ means "to reach, to extend to", and **には及ばない** says that it need not reach that far. わざわざ来るには及びません. "Please do not trouble yourself to come all this way." The judgement is the same, but the point of view has changed: you are speaking to the other person's comfort, and not weighing their work.

It follows a dictionary verb or a noun: 謝るには及ばない, お見送りには及びません. Two set phrases are the ones you will hear most: ご心配には及びません and お礼には及びません. It is polite and slightly formal, so it suits a host, a shopkeeper, and a letter.

Now you can tell a person that no trouble is needed, and have it sound like a kindness.`,
      nuance: 'には及ばない is for speaking to the person who would be put to trouble. It is gentle. Use までもない when you are judging a thing, and には及ばない when you are speaking to someone. After a verb the は can be dropped in writing: 心配するに及ばない. After a noun keep it: 姉に及ばない means "is no match for my sister".',
      buildsOn: 'made-mo-nai',
      bridge: 'までもない judges the need. には及ばない says it kindly to another person: please do not trouble yourself.',
      before: { t: 'ここまで来るまでもない。', r: 'ここ まで くる まで も ない。', e: 'There is no need to come all this way.' },
      after: { t: 'ここまで来るには及びません。', r: 'ここ まで くる に わ およびません。', e: 'Please do not trouble yourself to come all this way.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + には及ばない', example: '来るには及ばない' },
        { attachesTo: 'noun', rule: 'Noun + には及ばない', example: 'お礼には及ばない' }
      ],
      examples: [
        { t: 'ご心配には及びません。', r: 'ご しんぱい に わ およびません。', e: 'There is no need to worry.' },
        { t: 'お礼には及びません。', r: 'おれい に わ およびません。', e: 'There is no need to thank me.' },
        { t: 'お見送りには及びません。', r: 'おみおくり に わ およびません。', e: 'Please do not trouble yourself to see me off.' },
        { t: 'ケンが謝るには及ばない。', r: 'けん が あやまる に わ およばない。', e: 'There is no need for Ken to apologise.' }
      ],
      mistakes: [
        { wrong: 'ここまでお越しいただくまでもありません。(said kindly to a guest)', right: 'ここまでお越しいただくには及びません。', why: 'までもない weighs the work and can sound cold. には及ばない speaks to the other person with care.' }
      ],
      patterns: ['には及ばない', 'には及びません']
    }
  ]
}

export default chapter
