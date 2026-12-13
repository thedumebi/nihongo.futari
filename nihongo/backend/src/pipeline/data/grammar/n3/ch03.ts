import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 3,
  title: 'Not doing, half doing, doing again',
  arc: 'You can say what you did, but not yet what you skipped, swapped, left half done or did over.',
  lessons: [
    {
      slug: 'zu',
      title: '〜ず',
      pattern: 'Verb ない-stem + ず',
      category: 'conjunction',
      register: 'written',
      meaningShort: 'Written 〜ない joined to the next clause: "not doing, and...".',
      explanation: `You are reading a report about a long day. 彼は朝から何も食べず、何も飲まず、働いた. The sentence strings several negatives together with no ない in sight, and you cannot yet read it.

You know ずに from N4: 何も言わずに帰った, "he went home without saying anything". Take the に away. What is left is **ず**, and it works as a link. 食べない becomes 食べず, 飲まない becomes 飲まず. The sentence carries on after a comma, and the negatives can be piled up one after another.

It is built on the ない-stem, the form you know from ない, with ず in place of ない. Often it still means "without": 傘を持たず歩いた is 傘を持たずに歩いた in fewer letters. One verb is irregular: する becomes **せず**, never しず.

You will meet ず in news, reports and written stories. It is not usual in speech, where friends use ないで or なくて. It lets you read a whole chain of "did not... did not..." as one sentence.`,
      nuance: 'ず joins clauses, so a sentence cannot end on it in normal writing. When a sentence stops, it uses ない, なかった or ませんでした.',
      buildsOn: 'n4:zuni',
      bridge: 'You know ずに, "without doing". Drop the に and ず links a negative to whatever comes next. You will meet it in writing.',
      before: { t: '彼は何も言わずに帰った。', r: 'かれ わ なにも いわずに かえった。', e: 'He went home without saying anything.' },
      after: { t: '彼は何も言わず、何も食べなかった。', r: 'かれ わ なにも いわず、 なにも たべなかった。', e: 'He said nothing and ate nothing.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'ない-stem + ず', example: '言わず' },
        { attachesTo: 'verb-nai-stem', rule: 'する → せず', example: '連絡せず' }
      ],
      examples: [
        { t: '朝は何も食べず、何も飲まず、会社へ行った。', r: 'あさ わ なにも たべず、 なにも のまず、 かいしゃ え いった。', e: 'He ate nothing and drank nothing in the morning, and went to work.' },
        { t: '雨が降っているのに、傘を持たず歩いた。', r: 'あめ が ふっている のに、 かさ お もたず あるいた。', e: 'Though it was raining, he walked without an umbrella.' },
        { t: '彼は連絡もせず、来なかった。', r: 'かれ わ れんらく も せず、 こなかった。', e: 'He did not even get in touch, and he did not come.' },
        { t: '切符を買わず、電車に乗ってしまった。', r: 'きっぷ お かわず、 でんしゃ に のってしまった。', e: 'I got on the train without buying a ticket.' }
      ],
      mistakes: [
        { wrong: '昨日は何も食べず。(you want to end the sentence)', right: '昨日は何も食べなかった。', why: 'ず links to what comes next. A sentence that ends needs ない, なかった or ませんでした.' },
        { wrong: '彼は連絡もしず、来なかった。', right: '彼は連絡もせず、来なかった。', why: 'する is the one irregular verb: the negative stem is せ, so it becomes せず.' }
      ],
      patterns: ['ず、', 'せず']
    },
    {
      slug: 'kawari-ni',
      title: '〜かわりに (instead of)',
      pattern: 'Verb plain form / Noun の + かわりに',
      category: 'construction',
      meaningShort: '"Instead of": doing one thing in place of another.',
      explanation: `The bus is full, so you walk to the station. You want to say you walked in place of taking the bus. You can already say 乗らずに歩いた, but that only tells your listener what you skipped.

You know ずに from N4: バスに乗らずに歩いた, "I walked without taking the bus". It says what was left undone.

**かわりに** puts the swap in front. バスに乗るかわりに歩いた, "instead of taking the bus I walked". The skipped thing comes first, in plain form, and then かわりに, and then what you did in its place. The weight changes, because the new action is now the point.

With a noun, add の: 肉のかわりに魚を使った, "I used fish in place of meat". The new thing replaces the old one. The word is written かわり or 代わり.

Now you can talk about substitutes: a plan changed, a dish swapped, a person sent in place of another.`,
      nuance: 'かわりに can also mean "in exchange", as in the next lesson. Here, something is skipped and something else takes its place.',
      buildsOn: 'n4:zuni',
      bridge: 'ずに tells us what you skipped. かわりに tells us you did something else in its place.',
      before: { t: 'バスに乗らずに歩いた。', r: 'バス に のらず に あるいた。', e: 'I walked without taking the bus.' },
      after: { t: 'バスに乗るかわりに歩いた。', r: 'バス に のる かわり に あるいた。', e: 'Instead of taking the bus, I walked.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かわりに', example: '乗るかわりに歩いた' },
        { attachesTo: 'noun', rule: 'Noun + のかわりに', example: '肉のかわりに' }
      ],
      examples: [
        { t: 'ケンのかわりに、私が会議に出た。', r: 'ケン の かわり に、 わたし が かいぎ に でた。', e: 'I went to the meeting in Ken\'s place.' },
        { t: '料理をするかわりに、外で食べた。', r: 'りょうり お する かわり に、 そと で たべた。', e: 'Instead of cooking, I ate out.' },
        { t: '昼ご飯を食べるかわりに、コーヒーだけ飲んだ。', r: 'ひるごはん お たべる かわり に、 コーヒー だけ のんだ。', e: 'Instead of eating lunch, I had only coffee.' },
        { t: '肉のかわりに、魚を使った。', r: 'にく の かわり に、 さかな お つかった。', e: 'I used fish in place of meat.' },
        { t: '今年の夏は、旅行に行くかわりに、家で休んだ。', r: 'ことし の なつ わ、 りょこう に いく かわり に、 いえ で やすんだ。', e: 'This summer, instead of going on a trip, I rested at home.' }
      ],
      mistakes: [
        { wrong: '何も言わないかわりに帰った。(he left without saying a word)', right: '何も言わずに帰った。', why: 'かわりに needs a swap, one thing done in place of another. Plain "without" is ずに.' }
      ],
      patterns: ['かわりに']
    },
    {
      slug: 'kawari-ni-exchange',
      title: '〜かわりに (in exchange)',
      pattern: 'Verb plain form / Adjective + かわりに',
      category: 'construction',
      meaningShort: '"In exchange": both things happen, one as payment for the other.',
      explanation: `You offer Anna a deal. You will cook tonight, and you want her to wash the dishes. Nothing is being skipped. Two things happen, and they are meant to balance.

You know かわりに from the last lesson. 料理をするかわりに、外で食べた means "instead of cooking, I ate out". One action pushes the other out.

Same word, a different job. Now both actions stay: 私が料理をするかわりに、アンナは皿を洗ってください. "I will cook, so in exchange, Anna, please wash the dishes." The first half is the thing given and the second is the thing asked for.

It also weighs a good point against a bad one: この店は高いかわりに、サービスがいい. "It is expensive, but in exchange the service is good". An い-adjective or a verb sits before かわりに in plain form.

The context decides which meaning you have. If the first part is skipped, it is "instead of". If both happen, it is "in exchange".`,
      nuance: 'The exchange sense balances a drawback against a benefit, which is why it often reads as a concession rather than a substitution.',
      buildsOn: 'kawari-ni',
      bridge: 'Here nothing is skipped. Both things happen, one as payment for the other.',
      before: { t: '料理をするかわりに、外で食べた。', r: 'りょうり お する かわり に、 そと で たべた。', e: 'Instead of cooking, I ate out.' },
      after: { t: '私が料理をするかわりに、アンナは皿を洗ってください。', r: 'わたし が りょうり お する かわり に、 アンナ わ さら お あらって ください。', e: 'I will cook, so in exchange, Anna, please wash the dishes.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かわりに', example: '教えてもらうかわりに' },
        { attachesTo: 'i-adj', rule: 'い-adjective + かわりに', example: '高いかわりに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + かわりに', example: '便利なかわりに' }
      ],
      examples: [
        { t: 'この店は高いかわりに、サービスがいい。', r: 'この みせ わ たかい かわり に、 サービス が いい。', e: 'This place is expensive, but in exchange the service is good.' },
        { t: '今日は私が払うかわりに、次はケンが払ってね。', r: 'きょう わ わたし が はらう かわり に、 つぎ わ ケン が はらって ね。', e: 'I\'ll pay today, and in return you pay next time, Ken.' },
        { t: '仕事が忙しいかわりに、休みが多い。', r: 'しごと が いそがしい かわり に、 やすみ が おおい。', e: 'The work is busy, but in exchange there are many days off.' },
        { t: '英語を教えてもらうかわりに、日本語を教えるよ。', r: 'えいご お おしえて もらう かわり に、 にほんご お おしえる よ。', e: 'In exchange for you teaching me English, I will teach you Japanese.' }
      ],
      mistakes: [
        { wrong: '私が料理をせずに、ケンが皿を洗う。(you will cook, and Ken washes up in return)', right: '私が料理をするかわりに、ケンが皿を洗う。', why: 'ずに says your cooking does not happen. In an exchange both things happen, so use かわりに.' },
        { wrong: '仕事が忙しいかわりに、給料も安い。', right: '仕事が忙しいかわりに、給料がいい。', why: 'The exchange sets a good point against a bad one. Two bad points are joined with し, not かわりに.' }
      ],
      patterns: []
    },
    {
      slug: 'kiru',
      title: '〜きる',
      pattern: 'Verb ます-stem + きる',
      category: 'construction',
      meaningShort: '"Do it all the way": nothing is left over.',
      explanation: `You have just finished a very long book. You want to say more than 読み終わった. You want to say you took it all the way to the last page, with effort, and nothing is left.

You know 〜終わる from N4. It rides on the ます-stem, and 読み終わった says the reading reached its end. That is a plain fact.

**きる** rides on the same stem, but it says you went all the way. 読み + きる is 読みきる, "read it right through". The sense is that the thing is used up, or that you finished in full, often with some effort. It works at the table too: 大きいケーキを食べきった, "I ate the big cake right up".

It goes with verbs that have a clear end: 読む, 食べる, 飲む, 走る, 書く. Not every verb works, and きる prefers some more than others. A few common ones are 使いきる (use up), 売りきれる (sell out) and 読みきる. Learn them as they come.

You can now say you went all the way, and the listener will hear the effort.`,
      nuance: 'You will often see it written 切る: 使い切る, 売り切れ. With a few verbs of feeling it means "utterly": 疲れきった, "completely worn out".',
      buildsOn: 'n4:owaru',
      bridge: '終わる reaches the end. きる goes all the way and leaves nothing over.',
      before: { t: '大きいケーキを食べ終わった。', r: 'おおきい ケーキ お たべおわった。', e: 'I finished eating the big cake.' },
      after: { t: '大きいケーキを食べきった。', r: 'おおきい ケーキ お たべきった。', e: 'I ate the big cake right up.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + きる', example: '食べきる' }
      ],
      examples: [
        { t: '料理を全部食べきった。', r: 'りょうり お ぜんぶ たべきった。', e: 'I ate all the food.' },
        { t: 'ジュースを飲みきった。', r: 'ジュース お のみきった。', e: 'I drank all the juice.' },
        { t: 'レポートを一晩で書ききった。', r: 'レポート お ひとばん で かききった。', e: 'I wrote the whole report in one night.' },
        { t: 'ケンは最後まで走りきった。', r: 'ケン わ さいご まで はしりきった。', e: 'Ken ran right to the end.' }
      ],
      mistakes: [
        { wrong: '小さいパンを食べきった。(it was one small bite, no effort at all)', right: '小さいパンを食べ終わった。', why: '終わる only says you reached the end. きる adds the sense of going all the way, so it suits something that took effort.' },
        { wrong: '長い本を読むきった。', right: '長い本を読みきった。', why: 'きる joins onto the ます-stem, like 終わる.' }
      ],
      patterns: ['きった']
    },
    {
      slug: 'kirenai',
      title: '〜きれない',
      pattern: 'Verb ます-stem + きれない',
      category: 'construction',
      meaningShort: '"Cannot do it all": too much to finish.',
      explanation: `The restaurant brought a huge plate, and Maria looks at it. She wants to say that it is too much for one person. 食べきった would mean she finished it. She needs the opposite.

You have きる from the last lesson. 食べきる means "eat all of it". And you know the potential from N4, which turns a verb into "can do". きる is a verb, so it has a potential form: きれる, "can finish all".

Put it in the negative and you get **きれない**. 食べきれない means "cannot eat it all". The reason is that there is too much, or not enough time, room or strength. 料理が多くて、食べきれない.

The past is きれなかった, and in writing it takes the ず from the start of this chapter: きれず. It is often used with a limit: 一人では持ちきれない. Two you will hear every week: 待ちきれない, "I can't wait", and 数えきれない, "too many to count". Now you can say that the amount defeats you.`,
      nuance: 'きれない does not mean you cannot start. It means you cannot get to the end.',
      buildsOn: 'kiru',
      bridge: 'Make きる potential, then negative: there is too much to finish.',
      before: { t: '料理を全部食べきった。', r: 'りょうり お ぜんぶ たべきった。', e: 'I ate all the food.' },
      after: { t: '料理が多くて、食べきれない。', r: 'りょうり が おおくて、 たべきれない。', e: 'There is so much food that I cannot eat it all.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + きれない', example: '食べきれない' },
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + きれなかった', example: '食べきれなかった' }
      ],
      examples: [
        { t: '一人では、この量は食べきれない。', r: 'ひとり で わ、 この りょう わ たべきれない。', e: 'I cannot eat this much on my own.' },
        { t: '荷物が多くて、一度には持ちきれない。', r: 'にもつ が おおくて、 いちど に わ もちきれない。', e: 'There is so much luggage that I cannot carry it all at once.' },
        { t: 'こんなにたくさんの本は、一日では読みきれない。', r: 'こんな に たくさん の ほん わ、 いちにち で わ よみきれない。', e: 'I cannot read this many books in one day.' },
        { t: '言いたいことが多くて、手紙には書ききれなかった。', r: 'いいたい こと が おおくて、 てがみ に わ かききれなかった。', e: 'I had so much to say that I could not fit it all in the letter.' }
      ],
      mistakes: [
        { wrong: '料理が多くて、食べきった。(you could not eat it all)', right: '料理が多くて、食べきれない。', why: '食べきった says you did finish it. To say the amount beat you, use the negative potential きれない.' },
        { wrong: '料理が多くて、食べきられない。', right: '料理が多くて、食べきれない。', why: 'Use the potential きれる, not the passive られる.' }
      ],
      patterns: ['きれない', 'きれなかった']
    },
    {
      slug: 'kake',
      title: '〜かけ',
      pattern: 'Verb ます-stem + かけ',
      category: 'construction',
      meaningShort: '"Half done": started and left.',
      explanation: `There is a glass of juice on the table with a little left in it. It is not finished and it is not empty. You want to call it "the half-drunk juice".

You have きる, the whole way through. 飲みきった means the juice is gone.

**かけ** is the other end of the same stem. 飲み + かけ is 飲みかけ, "begun and left". It describes something that was started and then stopped, with the rest still waiting. To use it before a noun, add の: 飲みかけのジュース.

かけ comes from the verb かける, and it works as a verb too: 言いかけてやめた is "he began to say something and stopped". Often there is a sense of interruption or regret, because the thing was meant to be finished.

Now you can describe a book left open, a dish half-eaten or a sentence that broke off.`,
      nuance: 'As a verb it can also mean "nearly": 忘れかけていた, "I had almost forgotten".',
      buildsOn: 'kiru',
      bridge: 'きる is all the way. かけ is partway, started and left. With の it describes a noun.',
      before: { t: 'ジュースを飲みきった。', r: 'ジュース お のみきった。', e: 'I drank all the juice.' },
      after: { t: '飲みかけのジュースがある。', r: 'のみかけ の ジュース が ある。', e: 'There is some half-drunk juice.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + かけの + noun', example: '飲みかけのジュース' },
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + かけて', example: '言いかけてやめた' }
      ],
      examples: [
        { t: '読みかけの本が、たくさんある。', r: 'よみかけ の ほん が、 たくさん ある。', e: 'I have many half-read books.' },
        { t: '飲みかけのお茶が、机の上にある。', r: 'のみかけ の おちゃ が、 つくえ の うえ に ある。', e: 'There is half-drunk tea on the desk.' },
        { t: 'アンナは何か言いかけて、やめた。', r: 'アンナ わ なにか いいかけて、 やめた。', e: 'Anna started to say something and stopped.' },
        { t: '作りかけの料理を、そのままにして出かけた。', r: 'つくりかけ の りょうり お、 その まま に して でかけた。', e: 'I left the half-made dish as it was and went out.' }
      ],
      mistakes: [
        { wrong: 'ジュースを飲みきった。(there is still some left in the glass)', right: '飲みかけのジュースがある。', why: '飲みきった says it is all gone. For what is started and left, use かけ.' },
        { wrong: '読みかけ本がある。', right: '読みかけの本がある。', why: 'Before a noun, かけ needs の.' }
      ],
      patterns: ['かけの', 'いかけ']
    },
    {
      slug: 'naosu',
      title: '〜直す',
      pattern: 'Verb ます-stem + 直す',
      category: 'construction',
      meaningShort: '"Do it over": again, to get it right.',
      explanation: `Your essay has a mistake in the first paragraph, and your teacher tells you to write it again. You want to say you will do the whole thing over.

You know 〜終わる from N4. 作文を書き終わった means the essay is finished. The same stem takes more endings.

**直す** is a verb on its own meaning "to fix". Put it on the stem and you get "do it again to put it right". 書き + 直す is 書き直す, "write it over". 作文を書き直した. It is not "do it again" in the plain sense of repeating. It means that the first try was not good enough.

It goes with verbs that can be redone: 書き直す, やり直す, 言い直す, 作り直す, 立て直す. Learn it as a set of useful compounds, not as a rule for any verb.

Now you can describe a second try with a purpose, which is something people do all the time at work and at school.`,
      nuance: 'Not every verb takes 直す. It is for things you can redo: write, make, say, send, do. For doing something one more time with no sense of a fix, you say もう一度.',
      buildsOn: 'n4:owaru',
      bridge: 'One more verb that rides on the same stem. 直す means "fix", so here it means doing it again to get it right.',
      before: { t: '作文を書き終わった。', r: 'さくぶん お かきおわった。', e: 'I finished writing the essay.' },
      after: { t: '作文を書き直した。', r: 'さくぶん お かきなおした。', e: 'I rewrote the essay.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 直す', example: '書き直す' }
      ],
      examples: [
        { t: '間違えたので、レポートを最初から書き直した。', r: 'まちがえた ので、 レポート お さいしょ から かきなおした。', e: 'I had made a mistake, so I rewrote the report from the start.' },
        { t: 'この文は、もう一度書き直してください。', r: 'この ぶん わ、 もう いちど かきなおして ください。', e: 'Please rewrite this sentence once more.' },
        { t: 'アンナは、うまく言えなかったので、言い直した。', r: 'アンナ わ、 うまく いえなかった ので、 いいなおした。', e: 'Anna could not say it well, so she said it again.' },
        { t: 'ケンは、計画を立て直した。', r: 'ケン わ、 けいかく お たてなおした。', e: 'Ken drew up his plan again.' }
      ],
      mistakes: [
        { wrong: '作文を書き終わった。(you wrote it again to correct the mistake)', right: '作文を書き直した。', why: '書き終わる says the essay is finished. 書き直す says you did it over because the first try was wrong.' },
        { wrong: '作文を書く直した。', right: '作文を書き直した。', why: '直す joins onto the ます-stem.' }
      ],
      patterns: ['直す', '直した', '直して']
    },
    {
      slug: 'au',
      title: '〜合う',
      pattern: 'Verb ます-stem + 合う',
      category: 'construction',
      meaningShort: '"Do it to each other": both sides act.',
      explanation: `Your family is planning a trip, and everybody has an idea. You want to say that you talked it over, each side saying their part. 家族と話した only says you talked with them.

You know と from N5: 友だちと話した, "I talked with a friend". と tells us who the other person is.

**合う** is a verb meaning "to fit" or "to come together". Put it on the stem and it shows that the action goes both ways. 話し + 合う is 話し合う, "talk it over". 友だちと話し合った. Each person acts on the other, or both act together.

助け合う is the plainest case: "help each other". 話し合う has drifted a little further, towards "discuss", so 助け合う shows the basic idea better. Others are 教え合う, 分け合う and 愛し合う.

With it you can say what two or more people did together, in both directions.`,
      nuance: 'The other side takes と, not に: 友だちと話し合う. With a group as the subject, use で: 家族で話し合う.',
      buildsOn: 'n5:to-together',
      bridge: 'と tells us who you did it with. 合う tells us you did it to each other.',
      before: { t: '友だちと話した。', r: 'ともだち と はなした。', e: 'I talked with a friend.' },
      after: { t: '友だちと話し合った。', r: 'ともだち と はなしあった。', e: 'I talked it over with a friend.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + 合う', example: '助け合う' }
      ],
      examples: [
        { t: '家族で旅行のことを話し合った。', r: 'かぞく で りょこう の こと お はなしあった。', e: 'The family talked over the trip.' },
        { t: '困ったときは、助け合うことが大切だ。', r: 'こまった とき わ、 たすけあう こと が たいせつ だ。', e: 'When in trouble, it is important to help each other.' },
        { t: 'ケンとマリアは、おたがいに教え合って勉強している。', r: 'ケン と マリア わ、 おたがい に おしえあって べんきょう している。', e: 'Ken and Maria study by teaching each other.' },
        { t: 'すずきさんときむらさんは、助け合って働いている。', r: 'すずき さん と きむら さん わ、 たすけあって はたらいている。', e: 'Mr Suzuki and Ms Kimura work by helping each other.' }
      ],
      mistakes: [
        { wrong: '友だちと話した。(you and your friend talked things through, each giving a view)', right: '友だちと話し合った。', why: '話した only says you spoke with someone. 話し合う adds that both sides took part.' }
      ],
      patterns: ['し合', '合って', '合った']
    }
  ]
}

export default chapter
