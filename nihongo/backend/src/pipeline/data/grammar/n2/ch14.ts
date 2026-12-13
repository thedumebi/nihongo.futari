import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 14,
  title: 'Blame and praise',
  arc: 'せいで blames and おかげで thanks. You can\'t yet blame one small thing, blame too much feeling, or say someone lives up to their name.',
  lessons: [
    {
      slug: 'no-amari',
      title: '〜あまり',
      pattern: 'Noun の / Verb plain + あまり',
      category: 'expression',
      register: 'written',
      meaningShort: '"So much that": a strong feeling or state that leads to something unusual.',
      explanation: `At a job interview you were so nervous that you could not say a word. You want to tell a friend, and you want the sentence to carry the size of those nerves. It was not the usual kind. It froze you.

You know **すぎる** from N5: too much. 緊張しすぎて、何も話せなかった. "I was too nervous, and could not speak." It says the amount went over the line, and that is all it says.

**あまり** here is the noun あまり, "the excess, the overflow". 緊張のあまり、何も話せなかった. "In my excess of nerves, I could not speak." It says that the feeling was so strong that it spilled over into something out of the ordinary. A noun for a feeling takes の: うれしさのあまり, 悲しみのあまり. A verb takes its plain form: 心配するあまり, 驚いたあまり.

What follows is an unusual reaction, often one you did not choose: 声が出なかった, 思わず叫んだ, 倒れてしまった. It is the grammar of stories and news, where feelings run over.

Now you can say how strong a feeling was, by what it made you do.`,
      nuance: 'あまり needs an unusual result. 「仕事が忙しいあまり、毎日コーヒーを飲む」 is wrong, because an ordinary habit does not need this much. This is the noun あまり, not the あまり of あまり〜ない that you know from N5.',
      buildsOn: 'n5:sugiru',
      bridge: 'すぎる says too much. あまり says so much of a feeling or state that something unusual came of it.',
      before: { t: '緊張しすぎて、何も話せなかった。', r: 'きんちょう し すぎて、 なにも はなせなかった。', e: 'I was too nervous, and could not say anything.' },
      after: { t: '緊張のあまり、何も話せなかった。', r: 'きんちょう の あまり、 なにも はなせなかった。', e: 'I was so nervous that I could not say anything.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + あまり', example: '緊張のあまり' },
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form or た) + あまり', example: '心配するあまり' }
      ],
      examples: [
        { t: '感動のあまり、声が出なかった。', r: 'かんどう の あまり、 こえ が でなかった。', e: 'Overcome with emotion, I could not speak.' },
        { t: '悲しみのあまり、何も食べられなかった。', r: 'かなしみ の あまり、 なにも たべられなかった。', e: 'In my grief, I could not eat anything.' },
        { t: '母の病気を心配するあまり、自分が倒れてしまった。', r: 'はは の びょうき お しんぱい する あまり、 じぶん が たおれて しまった。', e: 'Worrying so much about my mother\'s illness, I collapsed myself.' },
        { t: '急ぐあまり、かばんを忘れた。', r: 'いそぐ あまり、 かばん お わすれた。', e: 'In my rush, I forgot my bag.' }
      ],
      mistakes: [
        { wrong: 'この部屋は狭いあまり、ベッドが入らない。', right: 'この部屋は狭すぎて、ベッドが入らない。', why: 'あまり is for a feeling or a state of mind that runs over. A plain amount, like a small room, takes すぎる.' },
        { wrong: '仕事が忙しいあまり、毎日コーヒーを飲む。(an ordinary habit)', right: '仕事が忙しいので、毎日コーヒーを飲む。', why: 'あまり is followed by something unusual that the feeling caused. For an ordinary reason, ので.' },
        { wrong: '緊張あまり、何も話せなかった。', right: '緊張のあまり、何も話せなかった。', why: 'A noun needs の before あまり.' }
      ],
      patterns: ['のあまり', 'するあまり', 'たあまり', 'るあまり']
    },
    {
      slug: 'bakari-ni',
      title: '〜ばかりに',
      pattern: 'Plain verb (often た) / Noun である + ばかりに',
      category: 'expression',
      meaningShort: '"Just because of": one small thing, and the result is regretted.',
      explanation: `You told a lie once, a small one. Your friend found out, and the friendship ended. It still weighs on you. You want to say that the whole thing came from that single slip.

You know **せいで** from N3: a cause you blame. うそをついたせいで、友だちをなくした. "Because I lied, I lost a friend." It names the cause and puts the fault on it.

**ばかりに** points at one single thing and says "it was only because of that". 一度うそをついたばかりに、友だちをなくした. "Just because I lied once, I lost my friend." ばかり is the "only" you know, and に leads to the result. The part in front is a plain verb, often in the た-form, or a noun with である: 外国人であるばかりに. It is usually a small thing, and the result is large and regretted.

The feeling is regret, even bitterness: if only I had not done it. The result is nearly always bad: なくした, 失敗した, 損をした, 苦労した. It is a sentence a person says looking back.

Now you can say that one small slip cost you more than it should have.`,
      nuance: 'ばかりに is for a bad result that you regret, often one you caused yourself. For a good result, use おかげで. It is a little literary and sounds heavy in light chat. One fixed use is the exception: たいばかりに, "wanting it so badly", leads to the lengths someone went to: 会いたいばかりに、遠くまで来た. Do not confuse it with たばかり, "just did".',
      buildsOn: 'n3:sei-de',
      bridge: 'せいで blames a cause. ばかりに blames one single small thing, with regret: "just because of that".',
      before: { t: 'うそをついたせいで、友だちをなくした。', r: 'うそ お ついた せい で、 ともだち お なくした。', e: 'Because I lied, I lost a friend.' },
      after: { t: '一度うそをついたばかりに、友だちをなくした。', r: 'いちど うそ お ついた ばかり に、 ともだち お なくした。', e: 'Just because I lied once, I lost a friend.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form (often た) + ばかりに', example: 'ついたばかりに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なばかりに', example: '正直なばかりに' },
        { attachesTo: 'noun', rule: 'Noun + であるばかりに', example: '外国人であるばかりに' }
      ],
      examples: [
        { t: '傘を持たなかったばかりに、大切な本がぬれてしまった。', r: 'かさ お もたなかった ばかり に、 たいせつな ほん が ぬれて しまった。', e: 'Just because I did not take an umbrella, my precious book got wet.' },
        { t: '返事を急いだばかりに、大きな失敗をしてしまった。', r: 'へんじ お いそいだ ばかり に、 おおきな しっぱい お して しまった。', e: 'Just because I hurried my reply, I made a big mistake.' },
        { t: '一言多く言ったばかりに、友だちを怒らせてしまった。', r: 'ひとこと おおく いった ばかり に、 ともだち お おこらせて しまった。', e: 'Just because I said one word too many, I made my friend angry.' },
        { t: '約束を忘れたばかりに、大切な仕事を失った。', r: 'やくそく お わすれた ばかり に、 たいせつな しごと お うしなった。', e: 'Just because I forgot a promise, I lost an important job.' }
      ],
      mistakes: [
        { wrong: '台風ばかりに、電車が止まった。', right: '台風のせいで、電車が止まった。', why: 'せいで can blame any cause, the weather included. ばかりに points at one thing a person did or was, and regrets it.' },
        { wrong: 'ケンが手伝ってくれたばかりに、早く終わった。(a good result)', right: 'ケンが手伝ってくれたおかげで、早く終わった。', why: 'ばかりに regrets. A cause you are grateful for is おかげで.' }
      ],
      patterns: ['ばかりに']
    },
    {
      slug: 'dake-ni',
      title: '〜だけに',
      pattern: 'Plain form / Noun + だけに',
      category: 'expression',
      meaningShort: '"Precisely because": the result is just what that much deserves.',
      explanation: `A friend has lived in Japan for ten years, and her Japanese is excellent. Nobody is surprised. You want to say that it makes sense: after ten years, how could it be otherwise? A bare "because" does not carry that.

You know **から** from N5: a plain reason. 十年も日本に住んでいたから、日本語が上手だ. "Because she lived ten years in Japan, her Japanese is good." The sentence is correct, and it sounds flat.

**だけ** you know from N5 as "only", and from N3 as "as much as": 好きなだけ. Put it before に and it becomes a measure: the result is exactly as large as the cause deserves. 十年も日本に住んでいただけに、日本語が上手だ. "Precisely because she lived ten years in Japan, her Japanese is good." In front of だけに is the cause, in the plain form. A noun takes だけに directly, and a な-adjective takes な: 有名なだけに.

The pair starts from から, because that is the job だけに takes over. The だけ inside it is that だけ of extent. The result can also be a letdown: 期待していただけに、がっかりした, "I had hoped, so it hurt".

Now you can say "naturally", and also "all the more", about a result that fits its cause.`,
      nuance: 'だけに can lead to good results and to bad: the point is that the result is in proportion to the cause. 期待していただけに、がっかりした, "all the more disappointed". For praise only, the next lesson, だけあって, is the safer word.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から is a plain "because". だけに uses the だけ of extent: the result is just what that much deserves, "precisely because".',
      before: { t: '十年も日本に住んでいたから、日本語が上手だ。', r: 'じゅうねん も にほん に すんで いた から、 にほんご が じょうず だ。', e: 'Because she lived in Japan for ten years, her Japanese is good.' },
      after: { t: '十年も日本に住んでいただけに、日本語が上手だ。', r: 'じゅうねん も にほん に すんで いた だけ に、 にほんご が じょうず だ。', e: 'Precisely because she lived in Japan for ten years, her Japanese is good.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + だけに', example: '住んでいただけに' },
        { attachesTo: 'noun', rule: 'Noun + だけに', example: '有名な店だけに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なだけに', example: '親切なだけに' }
      ],
      examples: [
        { t: '期待していただけに、結果を聞いてがっかりした。', r: 'きたい して いた だけ に、 けっか お きいて がっかり した。', e: 'I had hoped so much, and I was all the more let down by the result.' },
        { t: '大切な試合だっただけに、負けたときはくやしかった。', r: 'たいせつな しあい だった だけ に、 まけた とき わ くやしかった。', e: 'It was an important match, so losing hurt all the more.' },
        { t: '有名な店だけに、いつも客でいっぱいだ。', r: 'ゆうめいな みせ だけ に、 いつも きゃく で いっぱい だ。', e: 'It is a famous shop, so it is always full of customers.' },
        { t: '十年も日本に住んでいただけに、日本語が上手だ。', r: 'じゅうねん も にほん に すんで いた だけ に、 にほんご が じょうず だ。', e: 'Precisely because she lived in Japan for ten years, her Japanese is good.' }
      ],
      mistakes: [
        { wrong: '今日は水曜日だけに、燃えるごみを出した。(a plain reason, no "just what you would expect")', right: '今日は水曜日だから、燃えるごみを出した。', why: 'だけに says the result is in proportion to the cause. For a plain "because", use から.' }
      ],
      patterns: ['だけに']
    },
    {
      slug: 'dake-atte',
      title: '〜だけあって',
      pattern: 'Plain form / Noun + だけあって',
      category: 'expression',
      meaningShort: '"As one would expect of": only for praise, it lives up to its name.',
      explanation: `You visit a famous hotel, and the service is exactly as good as the name promises. The cooking is perfect, and the rooms are quiet. You want to say that it lives up to its reputation.

You know **だけに** from the last lesson: a result in proportion to the cause. 十年も日本に住んでいただけに、日本語が上手だ. The result can be good or bad. 期待していただけに、がっかりした is a letdown, and だけに carries it.

**だけあって** narrows the field to praise. 十年も日本に住んでいただけあって、日本語が上手だ. "She lived in Japan for ten years, and her Japanese shows it." The reason is a quality, a career, a price or a reputation, and the result is a good one that matches it. あって is the て-form of ある: it says there is a worth in that cause, and it paid off.

It attaches the same way as だけに: plain forms, or a noun straight in front, or a な-adjective with な. The speaker is admiring. It is a good way to compliment a person or a place for being what it claims.

The same praise can also close a sentence, as a comment after you have seen the fact: このかばんは丈夫だ。高かっただけのことはある. The ending is fixed.

Now you can praise something for being worth its name.`,
      nuance: 'だけあって is for admiration. If the result is bad, it is wrong: 「十年も日本に住んでいただけあって、日本語が下手だ」. For a letdown that fits the cause, use だけに. For a result that goes against the cause, use のに. さすが (as expected) often comes first. As a closing comment, だけのことはある is a fixed phrase, and the negative だけのことはない is not used.',
      buildsOn: 'dake-ni',
      bridge: 'だけに can lead to good or bad results. だけあって is only for praise: it lives up to it.',
      before: { t: '十年も日本に住んでいただけに、日本語が上手だ。', r: 'じゅうねん も にほん に すんで いた だけ に、 にほんご が じょうず だ。', e: 'Precisely because she lived in Japan for ten years, her Japanese is good.' },
      after: { t: '十年も日本に住んでいただけあって、日本語が上手だ。', r: 'じゅうねん も にほん に すんで いた だけ あって、 にほんご が じょうず だ。', e: 'She lived in Japan for ten years, and her Japanese shows it.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + だけあって', example: '住んでいただけあって' },
        { attachesTo: 'noun', rule: 'Noun + だけあって', example: '一流のホテルだけあって' },
        { attachesTo: 'verb-plain', rule: 'As a closing comment: Plain form / Noun + だけのことはある', example: '専門家だけのことはある' }
      ],
      examples: [
        { t: '海外で育っただけあって、アンナは英語も上手だ。', r: 'かいがい で そだった だけ あって、 あんな わ えいご も じょうず だ。', e: 'Anna grew up abroad, and her English is good too.' },
        { t: '一流のホテルだけあって、サービスがいい。', r: 'いちりゅう の ほてる だけ あって、 さーびす が いい。', e: 'It is a first-class hotel, and it shows: the service is good.' },
        { t: '毎日練習しているだけあって、ケンの演奏はすばらしい。', r: 'まいにち れんしゅう して いる だけ あって、 けん の えんそう わ すばらしい。', e: 'Ken practises every day, and his playing is wonderful.' },
        { t: '高かっただけあって、このかばんは丈夫だ。', r: 'たかかった だけ あって、 この かばん わ じょうぶ だ。', e: 'It was expensive, and it shows: this bag is tough.' },
        { t: 'ケンは試合に勝った。あれだけ練習しただけのことはある。', r: 'けん わ しあい に かった。 あれ だけ れんしゅう した だけ の こと わ ある。', e: 'Ken won the match. All that practice paid off.' }
      ],
      mistakes: [
        { wrong: '期待していただけあって、がっかりした。', right: '期待していただけに、がっかりした。', why: 'だけあって only praises. When the result is a letdown, だけに.' },
        { wrong: '十年も日本に住んでいただけあって、日本語が下手だ。(a bad result)', right: '十年も日本に住んでいたのに、日本語が下手だ。', why: 'だけあって only praises. A result that goes against the cause needs のに.' },
        { wrong: 'このかばんは丈夫だ。高かっただけあって。', right: 'このかばんは丈夫だ。高かっただけのことはある。', why: 'だけあって leads into the praise and cannot close a sentence. To comment after the fact, end on だけのことはある.' }
      ],
      patterns: ['だけあって', 'だけのことはある', 'だけのことはあって']
    }
  ]
}

export default chapter
