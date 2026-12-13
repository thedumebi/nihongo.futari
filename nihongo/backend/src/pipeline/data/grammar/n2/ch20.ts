import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 20,
  title: 'Certain, merely, not necessarily',
  arc: 'You can guess with だろう and に違いない. You can\'t yet say "it is merely", "not necessarily" or, among friends, "not a chance".',
  lessons: [
    {
      slug: 'ni-soui-nai',
      title: '〜に相違ない',
      pattern: 'Plain form / Noun + に相違ない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Without doubt": the same certainty as に違いない, in formal writing.',
      explanation: `You are reading a news report about a theft. The writer is sure who did it, but the sentence does not say 違いない. It says 相違ない, and it sounds heavier, like a verdict. You want to know whether the meaning has changed.

You have been saying **に違いない** since N3: "it must be so", a firm guess. 犯人はあの男に違いない. The new word is only the written face of the same idea. 相違 is the formal word for 違い, "a difference". 相違ない is "there is no difference between what I say and what is true". Put it where you put に違いない: after a plain verb or adjective, or after a noun. 犯人はあの男に相違ない.

This is the register of reports, statements to the police, official letters and news. You would not say it to a friend over lunch, and a casual sentence with 相違ない sounds like a joke. In daily talk, keep に違いない.

Now you can read the firm conclusions of formal writing, and write one yourself in a report.`,
      nuance: 'The meaning is the same as に違いない: the speaker is sure. Only the register moves up. You also meet 相違ない as a plain statement of fact in forms: 以上の記載内容に相違ありません, "the contents above are correct".',
      buildsOn: 'n3:ni-chigainai',
      bridge: 'に違いない is the everyday firm guess. に相違ない is the same certainty in formal writing. 相違 is the written word for 違い.',
      before: { t: '犯人はあの男に違いない。', r: 'はんにん わ あの おとこ に ちがいない。', e: 'The culprit must be that man.' },
      after: { t: '犯人はあの男に相違ない。', r: 'はんにん わ あの おとこ に そういない。', e: 'The culprit is without doubt that man.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + に相違ない', example: '知っているに相違ない' },
        { attachesTo: 'i-adj', rule: 'い-adjective + に相違ない', example: '高いに相違ない' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + に相違ない', example: '無理に相違ない' },
        { attachesTo: 'noun', rule: 'Noun + に相違ない', example: '事実に相違ない' }
      ],
      examples: [
        { t: 'この手紙は、本人が書いたものに相違ない。', r: 'この てがみ わ、 ほんにん が かいた もの に そういない。', e: 'This letter is without doubt something the person wrote.' },
        { t: '警察は、事故の原因は運転手の不注意に相違ないと発表した。', r: 'けいさつ わ、 じこ の げんいん わ うんてんしゅ の ふちゅうい に そういない と はっぴょう した。', e: 'The police announced that the cause of the accident was without doubt the driver\'s carelessness.' },
        { t: '今回の失敗が、会社に大きな損害を与えたに相違ない。', r: 'こんかい の しっぱい が、 かいしゃ に おおきな そんがい お あたえた に そういない。', e: 'This failure surely did great damage to the company.' },
        { t: '彼は、すでにその事実を知っていたに相違ない。', r: 'かれ わ、 すでに その じじつ お しって いた に そういない。', e: 'He surely already knew that fact.' }
      ],
      mistakes: [
        { wrong: 'ケン、あの店、きっと高いに相違ないよ。(chatting with a friend)', right: 'ケン、あの店、きっと高いに違いないよ。', why: 'に相違ない is the language of reports. Among friends, keep に違いない.' },
        { wrong: '以上の内容に相違ないです。(signing a form)', right: '以上の内容に相違ありません。', why: 'In polite formal writing, ない becomes ありません.' }
      ],
      patterns: ['に相違ない', 'に相違ありません']
    },
    {
      slug: 'towa-kagiranai',
      title: '〜とは限らない',
      pattern: 'Plain form + とは限らない',
      category: 'expression',
      meaningShort: '"Not necessarily": it is not always so.',
      explanation: `A friend says that expensive things are always good. You have bought a dear coat that fell apart in a month, and you know it is not so. You do not want to say that expensive things are never good. You only want to say that it does not always hold.

You have **わけではない** from N3: 高い物がみんないいわけではない denies a conclusion that someone might draw. **とは限らない** denies a rule instead. 限る is "to limit", and you met it in the chapter on limits. 限らない says "it is not limited to this", so "it does not always come out this way". Put the plain form in front, then とは: 高い物がいいとは限らない. "Expensive things are not necessarily good."

The plain form can be a verb, an adjective or a noun, with or without だ: 日本人とは限らない, 日本人だとは限らない. The sentence leaves room for the cases where the rule does hold. It says "not always", never "never".

Now you can push back on a sweeping claim without swinging to the opposite one.`,
      nuance: 'とは限らない denies that something always holds. It does not deny that it often does. So 高い物がいいとは限らない still allows that many dear things are good. It is common in speech and in writing. The は is often stressed: 高いからいいとは限らない.',
      buildsOn: 'n3:wake-dewa-nai',
      bridge: 'わけではない denies a conclusion. とは限らない denies a rule, using the 限る from chapter 6: it is not always so.',
      before: { t: '高い物がみんないいわけではない。', r: 'たかい もの が みんな いい わけ で わ ない。', e: 'It is not the case that all expensive things are good.' },
      after: { t: '高い物がいいとは限らない。', r: 'たかい もの が いい と わ かぎらない。', e: 'Expensive things are not necessarily good.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + とは限らない', example: '来るとは限らない' },
        { attachesTo: 'i-adj', rule: 'い-adjective + とは限らない', example: '安いとは限らない' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + だとは限らない', example: '便利だとは限らない' },
        { attachesTo: 'noun', rule: 'Noun + だとは限らない', example: '日本人だとは限らない' }
      ],
      examples: [
        { t: '有名な店だからといって、おいしいとは限りません。', r: 'ゆうめいな みせ だ から と いって、 おいしい と わ かぎりません。', e: 'Even if a shop is famous, it is not necessarily good.' },
        { t: '日本語が上手でも、日本人だとは限らない。', r: 'にほんご が じょうず でも、 にほんじん だ と わ かぎらない。', e: 'Even someone good at Japanese is not necessarily Japanese.' },
        { t: '親が言うことが、いつも正しいとは限らない。', r: 'おや が いう こと が、 いつも ただしい と わ かぎらない。', e: 'What parents say is not always right.' },
        { t: '天気予報が当たるとは限らないので、傘を持って行きます。', r: 'てんき よほう が あたる と わ かぎらない ので、 かさ お もって いきます。', e: 'The forecast is not necessarily right, so I will take an umbrella.' }
      ],
      mistakes: [
        { wrong: '肉が嫌いとは限らない。今日は食べたくないだけだ。(explaining your own feelings)', right: '肉が嫌いなわけではない。今日は食べたくないだけだ。', why: 'とは限らない is about what holds in general. To correct a wrong idea about your own feelings or reasons, use わけではない.' },
        { wrong: '高い物はいいと限らない。', right: '高い物はいいとは限らない。', why: 'The は after と is part of the phrase. Without it the sentence sounds broken.' }
      ],
      patterns: ['とは限らない', 'とは限りません']
    },
    {
      slug: 'ni-suginai',
      title: '〜にすぎない',
      pattern: 'Plain form / Noun + にすぎない',
      category: 'expression',
      meaningShort: '"Nothing more than": it is only that, and no more.',
      explanation: `Someone is treating your story as important. You only passed on what you had heard, and you do not want the blame or the credit. You want to say that it is nothing more than that.

You have **だけ** from N5: 私は聞いたことを話しただけだ. だけ draws a line round the thing and says nothing about how big it is. **にすぎない** also limits, but it belittles. 過ぎる is "to go past", so すぎない says "does not go past this point". 私は聞いたことを話したにすぎない. "I did no more than repeat what I heard."

Use it after a plain verb or after a noun: 噂にすぎない, "it is only a rumour". The speaker is shrinking the thing, usually so that no one makes too much of it. For a small thing it sounds modest. For someone else's claim it can sound cold.

Now you can cut a claim down to its real size, whether it is yours or someone else's.`,
      nuance: 'だけ is neutral. にすぎない always shrinks. If you use it of your own act, it sounds modest: 私はただ自分の仕事をしたにすぎません. If you use it of someone else\'s, it can sound dismissive. It often comes with ただ or 単なる: 単なる噂にすぎない.',
      buildsOn: 'n5:dake',
      bridge: 'だけ limits neutrally. にすぎない, "does not go past", belittles: nothing more than that.',
      before: { t: '私は聞いたことを話しただけだ。', r: 'わたし わ きいた こと お はなした だけ だ。', e: 'I only said what I had heard.' },
      after: { t: '私は聞いたことを話したにすぎない。', r: 'わたし わ きいた こと お はなした に すぎない。', e: 'I did no more than say what I had heard.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + にすぎない', example: '話したにすぎない' },
        { attachesTo: 'noun', rule: 'Noun + にすぎない', example: '噂にすぎない' }
      ],
      examples: [
        { t: 'それは、まだ私の意見にすぎません。', r: 'それ わ、 まだ わたし の いけん に すぎません。', e: 'That is still no more than my opinion.' },
        { t: 'その話は、単なる噂にすぎない。', r: 'その はなし わ、 たんなる うわさ に すぎない。', e: 'That story is nothing more than a rumour.' },
        { t: 'マリアは、ただ自分の仕事をしたにすぎないと言った。', r: 'まりあ わ、 ただ じぶん の しごと お した に すぎない と いった。', e: 'Maria said she had done no more than her own job.' },
        { t: '成功した人も、運がよかったにすぎないのかもしれない。', r: 'せいこう した ひと も、 うん が よかった に すぎない の かも しれない。', e: 'Perhaps even the people who succeeded were no more than lucky.' },
        { t: 'これは偶然にすぎない。', r: 'これ わ ぐうぜん に すぎない。', e: 'This is no more than a coincidence.' }
      ],
      mistakes: [
        { wrong: '信じられるのは、あなたにすぎない。', right: '信じられるのは、あなただけだ。', why: 'だけ can single out what is precious. にすぎない always belittles.' },
        { wrong: '私は話しただけにすぎない。', right: '私は話したにすぎない。', why: 'だけ and にすぎない do the same job. Use one of them, not both.' }
      ],
      patterns: ['にすぎない', 'にすぎません']
    },
    {
      slug: 'ni-hokanaranai',
      title: '〜にほかならない',
      pattern: 'Noun / Plain form + にほかならない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Nothing other than": it is exactly this, and nothing else.',
      explanation: `You are writing an essay and want to close a paragraph with force. A friend of yours won a prize, and people call it luck. You know it was not. You want to say that it was nothing other than her effort.

You met **にすぎない** in the last lesson: これは偶然にすぎない. The thing is shrunk to "only a coincidence". **にほかならない** points the other way, and you can feel the change of direction. ほか is "other", and ならない is "is not". So it says "it is no other than this". これは努力の結果にほかならない. "This is nothing other than the result of effort." Where にすぎない makes the thing small, にほかならない insists that it is exactly this one thing.

Note that this pair shows a shift of job, not a swap of form. The two sentences say different things about これ. They are placed side by side so that you can hear the difference in force.

It attaches to a noun, or to a clause with から and ため: 成功したのは、努力したからにほかならない. It belongs to essays, editorials and speeches. Now you can close an argument by naming the one true cause.`,
      nuance: 'にほかならない is used to name a cause or to identify something firmly. It sounds like the end of an argument, so it fits a conclusion. It is rare in casual talk. After a reason it is usually からにほかならない or ためにほかならない.',
      buildsOn: 'ni-suginai',
      bridge: 'にすぎない: no more than X. にほかならない: nothing other than X. One shrinks, the other insists.',
      before: { t: 'これは偶然にすぎない。', r: 'これ わ ぐうぜん に すぎない。', e: 'This is no more than a coincidence.' },
      after: { t: 'これは努力の結果にほかならない。', r: 'これ わ どりょく の けっか に ほかならない。', e: 'This is nothing other than the result of effort.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にほかならない', example: '努力の結果にほかならない' },
        { attachesTo: 'verb-plain', rule: 'Plain clause + からにほかならない', example: '努力したからにほかならない' }
      ],
      examples: [
        { t: '彼が成功したのは、毎日努力を続けたからにほかならない。', r: 'かれ が せいこう した の わ、 まいにち どりょく お つづけた から に ほかならない。', e: 'He succeeded for no other reason than that he kept up his effort every day.' },
        { t: '今回の事故の原因は、会社の管理が不十分だったことにほかならない。', r: 'こんかい の じこ の げんいん わ、 かいしゃ の かんり が ふじゅうぶん だった こと に ほかならない。', e: 'The cause of this accident is nothing other than the company\'s weak management.' },
        { t: '約束を守ることは、相手を大切にすることにほかならない。', r: 'やくそく お まもる こと わ、 あいて お たいせつ に する こと に ほかならない。', e: 'Keeping a promise is nothing other than valuing the other person.' },
        { t: '彼女の言葉は、私への応援にほかならない。', r: 'かのじょ の ことば わ、 わたし え の おうえん に ほかならない。', e: 'Her words are nothing other than support for me.' }
      ],
      mistakes: [
        { wrong: 'これは偶然にほかならないので、気にしなくていい。(you want to play it down)', right: 'これは偶然にすぎないので、気にしなくていい。', why: 'To shrink something, use にすぎない. にほかならない insists that it is exactly this.' },
        { wrong: '成功したのは、努力したにほかならない。', right: '成功したのは、努力したからにほかならない。', why: 'After a clause that gives a reason, put から first: からにほかならない.' }
      ],
      patterns: ['にほかならない', 'にほかならなかった']
    },
    {
      slug: 'kko-nai',
      title: '〜っこない',
      pattern: 'Verb ます-stem + っこない',
      category: 'expression',
      register: 'casual',
      meaningShort: '"No way": a chatty, firm denial of possibility.',
      explanation: `Your friend says she will finish a huge report in one day. You think it is out of the question, and you want to say so as a friend would, not as a report would. わけがない works, but you want it lighter and more blunt.

You have **わけがない** from N3: 一日で終わるわけがない, "there is no reason it would end". **っこない** says the same, in a chatty voice. Take the ます-stem of the verb, the form that comes before ます, and add っこない: 終わります → 終わり → 終わりっこない. 一日で終わりっこない. "There is no way it will finish in a day."

The stem attaches directly. 行く becomes 行きっこない, 食べる becomes 食べっこない, and する becomes しっこない. The word is spoken, among friends, so it belongs with casual endings. In a report, in a meeting or with your boss, keep わけがない.

Now you can wave off a bold claim in the way friends do: short, quick and certain.`,
      nuance: 'っこない only joins a verb stem. It cannot follow a noun or an adjective: use わけがない there. It is blunt, and sometimes rude if you say it about the other person\'s ability. In writing and in polite speech it is not used.',
      buildsOn: 'n3:wake-ga-nai',
      bridge: 'わけがない is the standard "there is no way". っこない is the chatty version, stuck on the ます-stem. Only among friends.',
      before: { t: '一日で終わるわけがない。', r: 'いちにち で おわる わけ が ない。', e: 'There is no way it will be finished in a day.' },
      after: { t: '一日で終わりっこない。', r: 'いちにち で おわり っこない。', e: 'No way it will be finished in a day.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + っこない', example: '終わりっこない' },
        { attachesTo: 'verb-irregular', rule: 'する → しっこない', example: 'しっこない' }
      ],
      examples: [
        { t: 'こんなに難しい問題、アンナには解けっこないよ。', r: 'こんなに むずかしい もんだい、 あんな に わ とけ っこない よ。', e: 'A problem this hard, Anna has no way of solving it.' },
        { t: '今から走っても、間に合いっこないって。', r: 'いま から はしって も、 まにあい っこない って。', e: 'Even if we run from now, there is no way we will make it.' },
        { t: '彼が本当のことなんか言いっこないよ。', r: 'かれ が ほんとう の こと なんか いい っこない よ。', e: 'There is no way he would tell the truth.' },
        { t: 'あの強いチームに、勝てっこないよ。', r: 'あの つよい チーム に、 かて っこない よ。', e: 'There is no way we can beat that strong team.' }
      ],
      mistakes: [
        { wrong: '部長、そんな計画は成功しっこありません。(to your boss in a meeting)', right: '部長、そんな計画は成功するわけがありません。', why: 'っこない is chatty and blunt. In a meeting, use わけがない.' },
        { wrong: 'あの人が先生っこない。', right: 'あの人が先生なわけがない。', why: 'っこない joins only a verb stem. For a noun, use わけがない.' }
      ],
      patterns: ['っこない', 'っこありません']
    }
  ]
}

export default chapter
