import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 21,
  title: 'Possible, impossible, and written guesses',
  arc: 'You can say what a person is able to do. You can\'t yet say what is possible at all, warn that something might well happen, refuse politely, or guess in the written style.',
  lessons: [
    {
      slug: 'uru',
      title: '〜得る / 〜得ない',
      pattern: 'Verb ます-stem + 得る / 得ない',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Can happen": a thing is possible at all, not that someone is able.',
      explanation: `You are writing a report and want to say that a problem could happen. You are not saying that anyone is able to do something. You are saying that the world allows it. The potential form cannot say this well: 解決できる is about a person who has the skill.

You have the potential form from N4: この問題は一人では解決できない, "one person cannot solve this problem". It speaks of ability. **得る** speaks of possibility. Take the ます-stem and add 得る: この問題は一人では解決し得ない. "This problem cannot be solved by one person alone." The thing itself does not allow it.

Read 得る as うる or える. うる is more common, and both are correct. The negative is always えない: 考え得る becomes 考え得ない. The fixed phrase あり得る, "it can happen", and あり得ない, "impossible", is the one you will meet most.

Use it with verbs of events and states, not verbs of personal skill. 泳ぎ得る is wrong, because 泳ぐ is something a person can do well or badly.

Now you can say what is possible in the world, and what is not, in the voice of a report.`,
      nuance: '得る does not attach to verbs of personal ability such as 泳ぐ or 話す. For those, use the potential form. あり得る and あり得ない are the common spoken forms too: そんなことはあり得ない, "that cannot happen".',
      buildsOn: 'n4:potential-godan',
      bridge: 'The potential form says someone is able. 得る says a thing is possible at all. Read うる or える, but the negative is always えない.',
      before: { t: 'この問題は一人では解決できない。', r: 'この もんだい わ ひとり で わ かいけつ できない。', e: 'One person cannot solve this problem.' },
      after: { t: 'この問題は一人では解決し得ない。', r: 'この もんだい わ ひとり で わ かいけつ しえない。', e: 'This problem cannot be solved by one person alone.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 得る (うる / える)', example: '起こり得る' },
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 得ない (えない)', example: '考え得ない' },
        { attachesTo: 'verb-irregular', rule: 'する → し得る / し得ない', example: '解決し得ない' }
      ],
      examples: [
        { t: 'このような事故は、どこでも起こり得る。', r: 'この ような じこ わ、 どこ でも おこりうる。', e: 'An accident like this can happen anywhere.' },
        { t: 'そんなことは、あり得ない。', r: 'そんな こと わ、 ありえない。', e: 'That cannot happen.' },
        { t: 'そのような条件では、成功し得ない。', r: 'その ような じょうけん で わ、 せいこう しえない。', e: 'Under such conditions, success is not possible.' },
        { t: '起こり得る問題を、すべて考えておく必要がある。', r: 'おこりうる もんだい お、 すべて かんがえて おく ひつよう が ある。', e: 'We need to think through every problem that could arise.' }
      ],
      mistakes: [
        { wrong: '私は泳ぎ得る。(you mean you can swim)', right: '私は泳げる。', why: 'Verbs of personal skill take the potential form. 得る says that a thing is possible, not that you are able.' },
        { wrong: 'こんな失敗は、起こりうないだろう。', right: 'こんな失敗は、起こり得ないだろう。', why: '得る has no うない form. The negative is always えない.' }
      ],
      patterns: ['得る', '得ない']
    },
    {
      slug: 'gatai',
      title: '〜がたい',
      pattern: 'Verb ます-stem + がたい',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Hard to": you cannot bring yourself to, in a small set of verbs.',
      explanation: `A friend tells you a story so odd that you cannot believe it, however much you would like to. You can say 信じにくい, but that sounds as if the facts are tangled. What you mean is that you cannot bring yourself to believe it.

You have **にくい** from N4: この話は信じにくい, "this story is hard to believe", with a practical difficulty. Replace にくい with **がたい** and the difficulty moves from the facts to the mind: この話は信じがたい. "I find this story hard to believe." It is closer to "cannot" than to "hard".

がたい goes on the ます-stem, like にくい, but it only joins a small group of verbs, mostly of thinking, feeling and saying: 信じる, 許す, 忘れる, 理解する, 言う, 近寄る. 許しがたい行為, "an act that cannot be forgiven". 忘れがたい思い出, "a memory hard to forget". 成功したとは言いがたい, "it can hardly be called a success".

It belongs to writing and to careful speech. Now you can say what you cannot bring yourself to accept, with weight and with feeling.`,
      nuance: 'にくい can join almost any verb: 書きにくいペン. がたい cannot: you do not say 書きがたいペン. It is a fixed set of verbs, mostly about belief and feeling. It describes a state of mind, so it is not used for a physical difficulty.',
      buildsOn: 'n4:nikui',
      bridge: 'にくい: hard in practice. がたい: you cannot bring yourself to. It goes with a small set of verbs like 信じる and 許す.',
      before: { t: 'この話は信じにくい。', r: 'この はなし わ しんじにくい。', e: 'This story is hard to believe.' },
      after: { t: 'この話は信じがたい。', r: 'この はなし わ しんじ がたい。', e: 'This story is hard for me to believe.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + がたい', example: '信じがたい' }
      ],
      examples: [
        { t: '約束を破るなんて、許しがたい行為だ。', r: 'やくそく お やぶる なんて、 ゆるしがたい こうい だ。', e: 'Breaking a promise is an act that is hard to forgive.' },
        { t: '留学した一年は、忘れがたい思い出になった。', r: 'りゅうがく した いちねん わ、 わすれがたい おもいで に なった。', e: 'The year I studied abroad became a memory hard to forget.' },
        { t: '今回の計画が成功したとは、言いがたい。', r: 'こんかい の けいかく が せいこう した と わ、 いいがたい。', e: 'It is hard to say that this plan was a success.' },
        { t: 'すずき部長は、近寄りがたい人だと思われている。', r: 'すずき ぶちょう わ、 ちかよりがたい ひと だ と おもわれて いる。', e: 'People find Mr Suzuki, the department head, hard to approach.' }
      ],
      mistakes: [
        { wrong: 'このペンは書きがたい。(the ink skips)', right: 'このペンは書きにくい。', why: 'がたい is for what the mind cannot accept. A practical difficulty is にくい.' }
      ],
      patterns: ['がたい']
    },
    {
      slug: 'osore-ga-aru',
      title: '〜おそれがある',
      pattern: 'Plain verb / Noun の + 恐れがある (おそれがある)',
      category: 'expression',
      register: 'written',
      meaningShort: '"There is a risk that": a bad outcome might come.',
      explanation: `Look at a weather warning on the news: 大雨の恐れがあります. The announcer is not saying that rain might come, as you would say to a friend. A heavy rain is something to guard against. You want to know why the news does not use かもしれない.

You have **かもしれない** from N4: 台風が来るかもしれない, "a typhoon might come". It is neutral. It would be as happy to say 雨が降るかもしれない about a picnic as it is to say it about a flood. **おそれがある** is for bad outcomes only. 恐れ is "fear". It is written in kana equally often, おそれがある, and this course writes the kanji. 台風が来る恐れがある. "There is a risk that a typhoon will come."

A plain verb comes in front: 来る恐れがある. A noun takes の: 大雨の恐れがある. The things that follow are accidents, delays, damage and illness. It belongs to news, notices and official warnings.

Now you can read a warning, and write one that names the danger.`,
      nuance: 'Never use 恐れがある for something you hope for. 合格する恐れがある would mean that passing is a danger. For good or neutral guesses, かもしれない stays. The kana spelling おそれがある is the same word, and news broadcasts often write it that way.',
      buildsOn: 'n4:kamoshirenai',
      bridge: 'かもしれない is neutral. おそれがある is only for bad outcomes, in news and notices.',
      before: { t: '台風が来るかもしれない。', r: 'たいふう が くる かも しれない。', e: 'A typhoon might come.' },
      after: { t: '台風が来る恐れがある。', r: 'たいふう が くる おそれ が ある。', e: 'There is a risk that a typhoon will come.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 恐れがある', example: '来る恐れがある' },
        { attachesTo: 'noun', rule: 'Noun + の + 恐れがある', example: '大雨の恐れがある' }
      ],
      examples: [
        { t: '明日は、強い風が吹く恐れがあります。', r: 'あした わ、 つよい かぜ が ふく おそれ が あります。', e: 'There is a risk of strong wind tomorrow.' },
        { t: 'この薬は、眠くなる恐れがあるので、運転しないでください。', r: 'この くすり わ、 ねむく なる おそれ が ある ので、 うんてん しないで ください。', e: 'This medicine may make you drowsy, so please do not drive.' },
        { t: '大雨の恐れがあるため、試合は中止になった。', r: 'おおあめ の おそれ が ある ため、 しあい わ ちゅうし に なった。', e: 'Because of the risk of heavy rain, the match was cancelled.' },
        { t: 'このまま放っておくと、病気が悪くなる恐れがある。', r: 'この まま ほうって おく と、 びょうき が わるく なる おそれ が ある。', e: 'If it is left as it is, there is a risk the illness will get worse.' },
        { t: 'このままでは事故が起こる恐れがある。', r: 'この まま で わ じこ が おこる おそれ が ある。', e: 'At this rate there is a risk that an accident will happen.' }
      ],
      mistakes: [
        { wrong: '来週の試験に合格する恐れがある。(you want to pass)', right: '来週の試験に合格するかもしれない。', why: '恐れがある is only for bad outcomes. A hoped-for result takes かもしれない.' },
        { wrong: '大雨恐れがある。', right: '大雨の恐れがある。', why: 'A noun takes の in front of 恐れ.' }
      ],
      patterns: ['恐れがある', '恐れがあります', 'おそれがある']
    },
    {
      slug: 'kanenai',
      title: '〜かねない',
      pattern: 'Verb ます-stem + かねない',
      category: 'auxiliary',
      meaningShort: '"Might well": a worrying outcome that could easily happen.',
      explanation: `You read that a company is cutting corners. You want to say that, if it carries on, an accident could really happen. 恐れがある says it, but it sounds like a notice. You want a verb that carries the worry in its own body.

You have **恐れがある** from the last lesson: このままでは事故が起こる恐れがある. Take the verb, find its ます-stem, and add **かねない**: このままでは事故が起こりかねない. "At this rate an accident may well happen." The worry is no longer a noun with a verb after it. It is part of the verb.

かねない looks negative, because it ends in ない, but it does not negate. It says that it would not be strange. Only things that could go wrong come before it: 事故が起こりかねない, 大きな問題になりかねない, 誤解を招きかねない.

Now you can warn that a bad result is close, with one verb.`,
      nuance: 'かねない is for bad outcomes only, like 恐れがある. It is common in speech too, usually as かねませんよ, a gentle warning.',
      buildsOn: 'osore-ga-aru',
      bridge: 'The same worry, fixed onto the verb stem. It looks negative, but it means "might well".',
      before: { t: 'このままでは事故が起こる恐れがある。', r: 'この まま で わ じこ が おこる おそれ が ある。', e: 'At this rate there is a risk that an accident will happen.' },
      after: { t: 'このままでは事故が起こりかねない。', r: 'この まま で わ じこ が おこりかねない。', e: 'At this rate an accident may well happen.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + かねない', example: '起こりかねない' }
      ],
      examples: [
        { t: '睡眠不足のまま運転すると、大きな事故を起こしかねない。', r: 'すいみん ぶそく の まま うんてん する と、 おおきな じこ お おこしかねない。', e: 'If you drive while short of sleep, you may well cause a serious accident.' },
        { t: 'そんな言い方をすると、誤解を招きかねませんよ。', r: 'そんな いいかた お する と、 ごかい お まねき かねません よ。', e: 'If you put it like that, you may well cause a misunderstanding.' },
        { t: '彼なら、一人で判断しかねない。', r: 'かれ なら、 ひとり で はんだん し かねない。', e: 'He might well make the call on his own.' },
        { t: '小さな噂が、会社の信用を落としかねない。', r: 'ちいさな うわさ が、 かいしゃ の しんよう お おとしかねない。', e: 'A small rumour may well damage the company\'s reputation.' }
      ],
      mistakes: [
        { wrong: '大雨かねない。', right: '大雨の恐れがある。', why: 'かねない sits on a verb stem. With a noun, use の恐れがある.' },
        { wrong: 'この薬を飲むと、すぐ治りかねない。(you hope it will work)', right: 'この薬を飲むと、すぐ治るかもしれない。', why: 'かねない is only for bad outcomes. A hope takes かもしれない.' }
      ],
      patterns: ['かねない', 'かねません']
    },
    {
      slug: 'kaneru',
      title: '〜かねる',
      pattern: 'Verb ます-stem + かねる',
      category: 'auxiliary',
      register: 'formal',
      meaningShort: '"Cannot bring oneself to": a polite, reluctant refusal.',
      explanation: `A customer asks a question that you are not allowed to answer. You do not want to say できません, which is cold. In an office you hear another phrase: 私からはお答えしかねます. It means no, but gently.

You learnt **かねない** in the last lesson: 彼なら、一人で判断しかねない, "he might well make the call on his own". It looked like a negative, and it said "it could well happen". Take the ない off, and **かねる** says "I cannot", politely: 私には、一人では判断しかねる, "I cannot make that call on my own".

Note that this pair shows a shift of job, not a swap of form. The subject changes too, and so does the register. In real use, かねる is nearly always polite: いたしかねます, わかりかねます, 判断しかねます. It is a way to refuse without saying no. The speaker would like to help, but cannot.

Now you can decline a request in the language of a shop or an office.`,
      nuance: 'かねる is a polite refusal, and it is almost always used in the ます form: 賛成しかねます, 判断しかねます. The plain かねる sounds stiff. It is used by a person who is bound by a rule or by a position, so it does not mean "I will not". It means "I am not in a position to".',
      buildsOn: 'kanenai',
      bridge: 'You learnt かねない first: "might well happen". Its positive form かねる means, oddly, "cannot": a polite and reluctant one.',
      before: { t: '彼なら、一人で判断しかねない。', r: 'かれ なら、 ひとり で はんだん し かねない。', e: 'He might well make the call on his own.' },
      after: { t: '私には、一人では判断しかねる。', r: 'わたし に わ、 ひとり で わ はんだん し かねる。', e: 'I cannot make that call on my own.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + かねる', example: '決めかねる' },
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + かねます (polite)', example: '判断しかねます' }
      ],
      examples: [
        { t: '申し訳ありませんが、その件は私には判断しかねます。', r: 'もうしわけ ありません が、 その けん わ わたし に わ はんだん し かねます。', e: 'I am sorry, but I cannot judge that matter.' },
        { t: 'そのご質問には、私からはお答えしかねます。', r: 'その ごしつもん に わ、 わたし から わ おこたえ し かねます。', e: 'I am unable to answer that question myself.' },
        { t: 'そのご注文は、お受けしかねます。', r: 'その ごちゅうもん わ、 おうけ し かねます。', e: 'We are unable to accept that order.' },
        { t: '今の説明では、賛成しかねます。', r: 'いま の せつめい で わ、 さんせい し かねます。', e: 'I cannot agree with the explanation as it stands.' }
      ],
      mistakes: [
        { wrong: '彼なら、一人で判断しかねる。(you mean he might well make the call on his own)', right: '彼なら、一人で判断しかねない。', why: 'かねない warns that something might happen. かねる says that the speaker cannot.' },
        { wrong: 'ごめん、明日は行きかねる。(answering a friend\'s invitation)', right: 'ごめん、明日は行けない。', why: 'かねる is a formal refusal from a position. Among friends, say it plainly.' }
      ],
      patterns: ['かねる', 'かねます']
    },
    {
      slug: 'mai',
      title: '〜まい (probably not)',
      pattern: 'Verb dictionary form + まい',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Probably will not": a written guess at no.',
      explanation: `You are writing a commentary, and you want to say that the man will probably not come back. You can write 来ないだろう, but the paper's own voice uses a single short word for it.

You have **だろう** from N4: 彼はもう来るだろう is a guess at yes. 来ないだろう is a guess at no, said in two pieces: ない and だろう. **まい** packs both into one: 彼はもう来るまい. "He will probably not come any more." It is the written guess at no.

The shape is easy. A group 1 verb takes the dictionary form: 行くまい. A group 2 verb takes either the stem or the dictionary form: 食べまい, 食べるまい. する gives するまい or すまい, and 来る gives くるまい or こまい. Speakers vary, and all of these are fine.

Now you can write a careful guess at no, in the voice of news and commentary.`,
      nuance: 'まい is a written, a little old-fashioned word. In speech you will mostly hear ないだろう. With a third person, まい is a guess. With the first person, it can turn into a vow, which is the next lesson.',
      buildsOn: 'n4:darou',
      bridge: 'だろう guesses yes. まい is a written guess at no: ないだろう in one word.',
      before: { t: '彼はもう来ないだろう。', r: 'かれ わ もう こない だろう。', e: 'He will probably not come any more.' },
      after: { t: '彼はもう来るまい。', r: 'かれ わ もう くるまい。', e: 'He will probably not come any more.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Group 1 verb dictionary form + まい', example: '行くまい' },
        { attachesTo: 'verb-plain', rule: 'Group 2 verb stem or dictionary form + まい', example: '食べまい、食べるまい' },
        { attachesTo: 'verb-irregular', rule: 'する → するまい / すまい; 来る → くるまい / こまい', example: 'するまい、すまい' }
      ],
      examples: [
        { t: 'この天気では、雨はやむまい。', r: 'この てんき で わ、 あめ わ やむ まい。', e: 'In this weather, the rain will probably not stop.' },
        { t: '彼ほどの人が、そんなことを言うまい。', r: 'かれ ほど の ひと が、 そんな こと お いうまい。', e: 'A man of his standing would probably not say such a thing.' },
        { t: 'こんなに高い値段では、誰も買うまい。', r: 'こんなに たかい ねだん で わ、 だれ も かうまい。', e: 'At such a high price, probably nobody will buy it.' },
        { t: 'あの店は、もう開くまい。', r: 'あの みせ わ、 もう あくまい。', e: 'That shop will probably not open again.' },
        { t: 'これは間違いではあるまい。', r: 'これ わ まちがい で わ ある まい。', e: 'This is probably not a mistake.' }
      ],
      mistakes: [
        { wrong: '彼はもう来るまいだろう。', right: '彼はもう来るまい。', why: 'まい already means ないだろう. Adding だろう doubles the guess.' },
        { wrong: '彼はもう来ないまい。', right: '彼はもう来るまい。', why: 'まい attaches to the plain form, not to a verb that is already negative.' }
      ],
      patterns: ['るまい', 'くまい', 'むまい', 'すまい']
    },
    {
      slug: 'mai-volition',
      title: '〜まい (I will not)',
      pattern: 'Verb dictionary form + まい',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"I will never": a vow in the first person.',
      explanation: `You had a bad experience at a shop, and you promise yourself that it will not happen again. You want to say that you will never go back. 行かない is too weak for a promise to yourself. You want a word with a lock on it.

You have **まい** from the last lesson: 彼はもう来るまい, "he will probably not come any more". With a third person, まい guesses. Put yourself in as the subject and it stops being a guess. It turns into a vow: 私はもう二度と行くまい. "I will never go again."

The shape is the same, but the sentence now has a first person, and often ends with と思う or と決めた: 二度と忘れまいと心に決めた. "I resolved never to forget." The vow is firm, and it is mostly a thing you tell yourself.

Now you can write a promise that you make to yourself, or the resolve of a character in a story.`,
      nuance: 'The subject decides the meaning: third person, a guess; first person, a vow. So 私はもう行くまい is "I will never go", and 彼はもう行くまい is "he will probably not go". In speech, 二度と行かないつもりだ is the common way.',
      buildsOn: 'mai',
      bridge: 'When the subject is yourself, まい is not a guess but a vow: I will never.',
      before: { t: '彼はもう来るまい。', r: 'かれ わ もう くるまい。', e: 'He will probably not come any more.' },
      after: { t: '私はもう二度と行くまい。', r: 'わたし わ もう にど と いくまい。', e: 'I will never go again.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'First-person subject + verb + まい', example: '二度と行くまい' },
        { attachesTo: 'verb-plain', rule: 'Verb + まいと + 思う / 決める', example: '忘れまいと決めた' }
      ],
      examples: [
        { t: 'あんな店には、もう二度と行くまい。', r: 'あんな みせ に わ、 もう にど と いくまい。', e: 'I will never go to a shop like that again.' },
        { t: '試合では、負けまいと必死に走った。', r: 'しあい で わ、 まけまい と ひっし に はしった。', e: 'In the match I ran hard so as not to lose.' },
        { t: 'あの日の約束は、絶対に忘れまいと心に決めた。', r: 'あの ひ の やくそく わ、 ぜったい に わすれまい と こころ に きめた。', e: 'I resolved in my heart never to forget the promise of that day.' },
        { t: '同じ失敗は、二度とするまい。', r: 'おなじ しっぱい わ、 にど と する まい。', e: 'I will not make the same mistake twice.' }
      ],
      mistakes: [
        { wrong: '私はもう来るまい。(you are guessing about yourself, from outside)', right: '私はもう来ないだろう。', why: 'With a first person subject, まい is a vow. To guess about yourself, use ないだろう.' },
        { wrong: '友だちに、約束は忘れないまいと言った。', right: '友だちに、約束は忘れまいと言った。', why: 'まい follows the plain verb, not ない. 忘れまい already says "never forget".' }
      ],
      patterns: ['まいと']
    },
    {
      slug: 'dewa-arumai-ka',
      title: '〜(の)ではあるまいか',
      pattern: 'Plain form / Noun + ではあるまいか',
      category: 'expression',
      register: 'written',
      meaningShort: '"Might it not be that": a careful written suggestion.',
      explanation: `You are writing an essay, and you want to suggest, politely, that a plan may be wrong. You do not want to say it flatly. You want to float it as a question that a reader might agree with.

You have **まい** from the last two lessons. ではあるまい is the written way to say "is probably not": これは間違いではあるまい. "This is probably not a mistake." Turn it into a question with か and watch what happens: これは間違いではあるまいか. "Might this not be a mistake?"

Note that the meaning flips. ではあるまい leans towards no: "probably is not". ではあるまいか leans towards yes: "might it not be so?" The "no" in まい and the question cancel, as in 間違いではないか in everyday speech. The writer offers a view and lets the reader nod.

With a verb or an adjective, close with のではあるまいか: 会社が困るのではあるまいか. Now you can put forward a careful opinion in an essay, in the way that editorials do.`,
      nuance: 'The question is a rhetorical one: the writer expects agreement. It is written, a little old-fashioned, and found in editorials and essays. In speech, the matching form is ではないだろうか or のではないか.',
      buildsOn: 'mai',
      bridge: 'Turn まい into a question and the "no" cancels out: a careful written "might it not be that".',
      before: { t: 'これは間違いではあるまい。', r: 'これ わ まちがい で わ ある まい。', e: 'This is probably not a mistake.' },
      after: { t: 'これは間違いではあるまいか。', r: 'これ わ まちがい で わ ある まい か。', e: 'Might this not be a mistake?' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ではあるまいか', example: '間違いではあるまいか' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + ではあるまいか', example: '無理ではあるまいか' },
        { attachesTo: 'verb-plain', rule: 'Plain verb / い-adjective + のではあるまいか', example: '困るのではあるまいか' }
      ],
      examples: [
        { t: 'この計画は、少し無理ではあるまいか。', r: 'この けいかく わ、 すこし むり で わ ある まい か。', e: 'Is this plan not a little too much?' },
        { t: 'あの二人は、兄弟ではあるまいか。', r: 'あの ふたり わ、 きょうだい で わ ある まい か。', e: 'Might those two not be brothers?' },
        { t: 'このままでは、会社が困るのではあるまいか。', r: 'この まま で わ、 かいしゃ が こまる の で わ ある まい か。', e: 'At this rate, might the company not be in trouble?' },
        { t: '若い人の意見も、聞くべきではあるまいか。', r: 'わかい ひと の いけん も、 きく べき で わ ある まい か。', e: 'Should we not listen to the opinions of young people too?' }
      ],
      mistakes: [
        { wrong: 'これは間違いではあるまいか。(you want to say it is probably not a mistake)', right: 'これは間違いではあるまい。', why: 'ではあるまい leans to no. Add か and the sense flips towards yes: "might it not be?"' },
        { wrong: 'この計画は無理ではあるまいかな、ケン。(chatting with a friend)', right: 'この計画は無理じゃないかな、ケン。', why: 'ではあるまいか is for essays. Among friends, use じゃないか.' }
      ],
      patterns: ['あるまいか']
    },
    {
      slug: 'ka-ina-ka',
      title: '〜か否か',
      pattern: 'Plain form + か否か',
      category: 'expression',
      register: 'written',
      meaningShort: '"Whether or not": かどうか in formal writing.',
      explanation: `A notice says that a decision about the plan will be made next week. It does not say 計画を進めるかどうか, but 計画を進めるか否か. The sentence feels crisper, as if cut with a ruler.

You have **かどうか** from N4: 参加するかどうか、明日までに決める. It says "whether or not", and it is used in all registers. In writing, 否 takes the place of どうか. 否 is an old word for "no", which you also see in 否定, "denial". 参加するか否か、明日までに決める. "I will decide by tomorrow whether or not to take part."

The shape is the same as before. A plain verb, adjective or noun comes in front: 成功するか否か. It is read かいなか, and it is usually followed by は or を: 成功するか否かは、まだ分からない. Now you can write the formal "whether or not" in reports, rules and news.`,
      nuance: '否か is read いなか. Use it in writing, formal speech and set expressions. In a chat with a friend, かどうか is the natural word.',
      buildsOn: 'n4:ka-dou-ka',
      bridge: 'かどうか in a suit. 否 means "no".',
      before: { t: '参加するかどうか、明日までに決める。', r: 'さんか する か どうか、 あした まで に きめる。', e: 'I will decide by tomorrow whether or not to take part.' },
      after: { t: '参加するか否か、明日までに決める。', r: 'さんか する か いな か、 あした まで に きめる。', e: 'I will decide by tomorrow whether or not to take part.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + か否か', example: '成功するか否か' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective stem + か否か', example: '可能か否か' }
      ],
      examples: [
        { t: '新しい製品が売れるか否かは、価格によって決まる。', r: 'あたらしい せいひん が うれる か いな か わ、 かかく に よって きまる。', e: 'Whether or not the new product sells depends on its price.' },
        { t: 'その話が本当か否か、確かめる必要がある。', r: 'その はなし が ほんとう か いな か、 たしかめる ひつよう が ある。', e: 'We need to check whether or not that story is true.' },
        { t: '会議に出席できるか否か、今週中にお知らせください。', r: 'かいぎ に しゅっせき できる か いな か、 こんしゅうちゅう に おしらせ ください。', e: 'Please let us know within this week whether or not you can attend the meeting.' },
        { t: '契約するか否かは、来週決まる。', r: 'けいやく する か いな か わ、 らいしゅう きまる。', e: 'Whether or not to sign will be decided next week.' }
      ],
      mistakes: [
        { wrong: 'ケン、明日来るか否か教えて。(texting a friend)', right: 'ケン、明日来るかどうか教えて。', why: 'か否か is written and formal. Between friends, かどうか is the word.' },
        { wrong: '成功するか否かどうか、分からない。', right: '成功するか否か、分からない。', why: '否 and どうか are the same slot. Use one.' }
      ],
      patterns: ['か否か']
    },
    {
      slug: 'ka-no-you-da',
      title: '〜かのようだ / 〜かのように',
      pattern: 'Plain form + かのようだ / かのように',
      category: 'expression',
      meaningShort: '"As if": it looks just so, though you know it is not.',
      explanation: `Your colleague has just heard bad news, and she acts as if nothing has happened. You do not want to say that she did not hear. You want to say that she behaves as though she did not.

You have **ようだ** from N4: 彼は何も知らないようだ, "he seems to know nothing". It may well be true. **かのようだ** adds か and の, and the sentence opens a small gap: 彼は何も知らないかのようだ. "He acts as if he knew nothing." The speaker holds that it is not so. It only looks that way.

It takes a plain form before かの: a verb, an adjective, or a noun with である. When it joins another verb, it becomes かのように: 何もなかったかのように笑っている. "She laughs as if nothing had happened." Used at the end, かのようだ describes a scene: 町は眠っているかのようだった.

Now you can describe what something looks like without saying that it is so.`,
      nuance: 'ようだ leaves the question open. かのようだ closes it: the speaker believes it is not so. It often goes with まるで. To say that a thing is a noun, use である before か: 自分が社長であるかのように.',
      buildsOn: 'n4:you-da',
      bridge: 'ようだ: it seems so, and it may well be. かのようだ: it looks just as if, though you know it is not.',
      before: { t: '彼は何も知らないようだ。', r: 'かれ わ なにも しらない ようだ。', e: 'He seems to know nothing.' },
      after: { t: '彼は何も知らないかのようだ。', r: 'かれ わ なにも しらない か の ようだ。', e: 'He acts as if he knew nothing.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かのようだ / かのように', example: '知らないかのようだ' },
        { attachesTo: 'noun', rule: 'Noun + である + かのように', example: '社長であるかのように' }
      ],
      examples: [
        { t: '彼は、何もなかったかのように笑っている。', r: 'かれ わ、 なにも なかった か の ように わらって いる。', e: 'He is laughing as if nothing had happened.' },
        { t: 'アンナは、自分が社長であるかのように話す。', r: 'あんな わ、 じぶん が しゃちょう で ある か の ように はなす。', e: 'Anna talks as if she were the company president.' },
        { t: '夜の町は、眠っているかのように静かだ。', r: 'よる の まち わ、 ねむって いる か の ように しずかだ。', e: 'The town at night is quiet, as if it were asleep.' },
        { t: 'まるで夢を見ているかのようだ。', r: 'まるで ゆめ お みて いる か の ようだ。', e: 'It is just as if I were dreaming.' }
      ],
      mistakes: [
        { wrong: '彼は、今日は休みであるかのようだ。(you have only a guess)', right: '彼は、今日は休みのようだ。', why: 'ようだ is for a guess you may well be right about. かのようだ means you think it is not so.' },
        { wrong: '彼は何も知らないかのようにだ。', right: '彼は何も知らないかのようだ。', why: 'At the end, it is かのようだ. かのように is for a clause that comes before a verb.' }
      ],
      patterns: ['かのよう']
    },
    {
      slug: 'toka-hearsay',
      title: '〜とか (I hear, vaguely)',
      pattern: 'Plain form + とか',
      category: 'expression',
      meaningShort: '"I hear something like": loose hearsay, not vouched for.',
      explanation: `A friend tells you about a rumour, and you are not sure of the details. You heard that the new station is coming next month, but you are not going to swear to it. ということだ would sound too sure.

You have **ということだ** from N3: 来月、新しい駅ができるということだ, "I understand that a new station will open". It reports what you have heard, and you stand behind it. **とか** is the loose version. You may know it from N5 as the "A とか B" list. The same word, set at the end of a sentence after a plain form, makes a hazy report: 来月、新しい駅ができるとか. "Something about a new station opening next month."

The speaker is not vouching for the details. It may have been said slightly otherwise. It can also close a sentence with a rising tone, and the sentence sometimes trails off. It belongs to conversation, casual or polite, and to friendly letters. In reports and news, use ということだ or そうだ.

Now you can pass on a rumour and make clear that you are not the source.`,
      nuance: 'とか is about what you heard, not what you know. It has no note of surprise or of certainty. It often comes as とか聞いた or とか言っていた: 来週閉まるとか聞いたよ.',
      buildsOn: 'n3:to-iu-koto-da',
      bridge: 'The loose version: "something about...". You are not vouching for the details.',
      before: { t: '来月、新しい駅ができるということだ。', r: 'らいげつ、 あたらしい えき が できる と いう こと だ。', e: 'I understand that a new station will open next month.' },
      after: { t: '来月、新しい駅ができるとか。', r: 'らいげつ、 あたらしい えき が できる とか。', e: 'I hear something about a new station opening next month.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + とか (at the end)', example: 'できるとか' },
        { attachesTo: 'noun', rule: 'Noun + だとか', example: '来月だとか' }
      ],
      examples: [
        { t: 'ケンは来月、結婚するとか。', r: 'けん わ らいげつ、 けっこん する とか。', e: 'I hear Ken is getting married next month, or something.' },
        { t: 'やまださんは、先月会社をやめたとか。', r: 'やまだ さん わ、 せんげつ かいしゃ お やめた とか。', e: 'I hear Mr Yamada left the company last month, or something like that.' },
        { t: 'あの店は、来週閉まるとか聞いたよ。', r: 'あの みせ わ、 らいしゅう しまる とか きいた よ。', e: 'I heard something about that shop closing next week.' },
        { t: '駅の前に、大きな店ができるとかで、町は大騒ぎだ。', r: 'えき の まえ に、 おおきな みせ が できる とか で、 まち わ おおさわぎ だ。', e: 'They say a big shop is opening in front of the station, and the town is in an uproar.' }
      ],
      mistakes: [
        { wrong: '来月、新しい駅ができるとか、市役所が発表した。(an official announcement)', right: '来月、新しい駅ができると、市役所が発表した。', why: 'とか is vague hearsay. A firm announcement is と, or ということだ.' },
        { wrong: 'ケンは来月、結婚するとか。(you saw the invitation yourself)', right: 'ケンは来月、結婚する。', why: 'とか passes on something hazy. When you have seen it yourself, say it plainly.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
