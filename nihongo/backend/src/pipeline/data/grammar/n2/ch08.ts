import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 8,
  title: 'The formal occasion and the split second',
  arc: 'You have とき and 前に. You can\'t yet mark a ceremonial occasion, or say one thing happened the very instant another did.',
  lessons: [
    {
      slug: 'sai',
      title: '〜際(に)',
      pattern: 'Plain verb (dictionary or ta form) / Noun の + 際(に)',
      category: 'expression',
      register: 'formal',
      meaningShort: '"On the occasion of": とき in a uniform.',
      explanation: `You are writing the instructions for a form at a city office. You want to say "when you apply, a photograph is needed". The word とき is right, but it sounds like something one says over tea. A form wants a firmer word.

You know **とき** from N5: 受付で申し込むとき、写真が必要です. **際** is とき in a uniform: 受付で申し込む際、写真が必要です. "When you apply at reception, a photograph is needed." 際 means "the occasion", and the grammar is the same as とき: a plain verb or a noun with の goes in front, and に may follow.

You will see 際 on announcements, notices, instructions and forms. 利用の際は, 降りる際には, お出かけの際は. The verb can take the dictionary form, for an act yet to come, or the た form, for one that is done: 使った際には.

You can now read the voice of announcements, and write one. In speech, とき is still the everyday word.`,
      nuance: '際 is written and formal: it sits on signs, forms and in business talk. It suits occasions that call for some care, such as using a service, applying or getting off a train, even when they come round every day. It does not suit your own ordinary routine, so 毎朝起きる際 sounds odd. In friendly talk use とき.',
      buildsOn: 'n5:toki',
      bridge: '際 is とき in a uniform: announcements, instructions, forms.',
      before: { t: '受付で申し込むとき、写真が必要です。', r: 'うけつけ で もうしこむ とき、 しゃしん が ひつよう です。', e: 'When you apply at reception, a photograph is needed.' },
      after: { t: '受付で申し込む際、写真が必要です。', r: 'うけつけ で もうしこむ さい、 しゃしん が ひつよう です。', e: 'On applying at reception, a photograph is needed.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary / た form + 際(に)', example: '申し込む際' },
        { attachesTo: 'noun', rule: 'Noun + の + 際(に)', example: '利用の際' }
      ],
      examples: [
        { t: '電車から降りる際は、足元にご注意ください。', r: 'でんしゃ から おりる さい わ、 あしもと に ごちゅうい ください。', e: 'When getting off the train, please watch your step.' },
        { t: 'お出かけの際は、かぎをお忘れなく。', r: 'おでかけ の さい わ、 かぎ お おわすれ なく。', e: 'When you go out, do not forget your key.' },
        { t: '先日お会いした際に、お話ししたとおりです。', r: 'せんじつ おあい した さい に、 おはなし した とおり です。', e: 'It is as I told you when we met the other day.' },
        { t: '出発の際、パスポートを確認した。', r: 'しゅっぱつ の さい、 ぱすぽーと お かくにん した。', e: 'When I set out, I checked my passport.' }
      ],
      mistakes: [
        { wrong: '友だちと話す際、笑いました。(chatting with a friend)', right: '友だちと話すとき、笑いました。', why: 'In casual speech とき is the natural word. 際 belongs in notices and formal talk.' },
        { wrong: '毎朝起きる際、水を飲みます。(a daily habit)', right: '毎朝起きるとき、水を飲みます。', why: '際 is for occasions that call for care or formality. Your own daily routine, like getting up, takes とき.' }
      ],
      patterns: ['際']
    },
    {
      slug: 'ni-saishite',
      title: '〜に際して',
      pattern: 'Noun / Plain verb + に際して',
      category: 'expression',
      register: 'formal',
      meaningShort: '"On the occasion of": one notable event, at the point it takes place.',
      explanation: `Maria is leaving for a year abroad. Before a journey like this there is one check that matters, and you want to write it up as a moment, not as any old time. 際 says "on the occasion", but it fits any occasion at all, even getting off a bus.

You know **際** from the last lesson: 出発の際、パスポートを確認した. It is とき in a uniform, a plain "occasion". **に際して** turns the word into a particle phrase: 出発に際して、パスポートを確認した. "On setting out, I checked my passport." It narrows to one notable event, such as a departure, a contract or a graduation, at the point it takes place.

It follows a noun that names the event, such as 開店, 出発, 契約, or a verb in the dictionary form: 店を開くに際して. In writing you also meet に際し and に際しての. What follows is the thing done at that moment, often a greeting, a check or a thank-you.

You can now mark the threshold of an important event.`,
      nuance: 'に際して is for one notable event: an opening, a departure, a graduation (卒業に際して). 際 also covers occasions that come round again and again. に際して is formal and a bit heavy, and sits in speeches, notices and ceremonial writing. It is rare in casual talk.',
      buildsOn: 'sai',
      bridge: '際 turned into a particle phrase. It narrows to one notable event, at the point it takes place.',
      before: { t: '出発の際、パスポートを確認した。', r: 'しゅっぱつ の さい、 ぱすぽーと お かくにん した。', e: 'When I set out, I checked my passport.' },
      after: { t: '出発に際して、パスポートを確認した。', r: 'しゅっぱつ に さいして、 ぱすぽーと お かくにん した。', e: 'On setting out, I checked my passport.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に際して', example: '出発に際して' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に際して', example: '店を開くに際して' },
        { attachesTo: 'noun', rule: 'Noun + に際し / に際しての + noun', example: '契約に際しての注意' }
      ],
      examples: [
        { t: '新しい店を開くに際して、計画を立てた。', r: 'あたらしい みせ お ひらく に さいして、 けいかく お たてた。', e: 'On opening a new shop, I made a plan.' },
        { t: '契約に際して、書類をよく読んでください。', r: 'けいやく に さいして、 しょるい お よく よんで ください。', e: 'On signing the contract, please read the papers well.' },
        { t: '大学に入学するに際して、アンナは一人暮らしを始めた。', r: 'だいがく に にゅうがく する に さいして、 あんな わ ひとりぐらし お はじめた。', e: 'On entering university, Anna began living on her own.' },
        { t: '開会に際し、社長からあいさつがあります。', r: 'かいかい に さいし、 しゃちょう から あいさつ が あります。', e: 'On the opening of the meeting, the president will give a greeting.' }
      ],
      mistakes: [
        { wrong: '電車から降りるに際して、足元にご注意ください。(a notice by the train door)', right: '電車から降りる際は、足元にご注意ください。', why: 'Getting off a train happens all day long, and a notice for any such occasion uses 際. に際して marks one notable event: a departure, a contract, an opening.' },
        { wrong: '出発の際して、パスポートを確認した。', right: '出発に際して、パスポートを確認した。', why: 'に際して follows the noun directly. The の belongs to 際 alone: 出発の際, 出発に際して.' }
      ],
      patterns: ['に際して', 'に際し']
    },
    {
      slug: 'ni-atatte',
      title: '〜に当たって',
      pattern: 'Noun / Plain verb + に当たって',
      category: 'expression',
      register: 'formal',
      meaningShort: '"On the occasion of": facing a big step, with preparation or resolve.',
      explanation: `You are starting a new shop, and you have a lot to do before the doors open. You want to say what you did in preparation, with the weight of a big step in front of you. The word for the moment is に際して, but the focus is different now: you are looking ahead.

You know **に際して** from the last lesson: 新しい店を開くに際して、計画を立てた. It marks one notable event at the point it takes place. **に当たって** is nearly the same: 新しい店を開くに当たって、計画を立てた. "In opening a new shop, I made a plan." 当たる is "to face". It looks forward to the big step, so what follows is a preparation, a resolution or a request: how we get ready, what we promise.

It follows the same words as に際して: a noun that names the event, or a verb in the dictionary form. In writing you see に当たり and に当たっての. 開店に当たって, 就任に当たって. In most sentences either word works, and the difference is a lean, not a rule. The one place they part is an event nobody chose: 災害に際して is fine, 災害に当たって sounds wrong.

You can now speak at the threshold of a big step, looking ahead. Where に際して is the moment itself, に当たって is the step you are about to take.`,
      nuance: 'に際して and に当たって are close, and both are formal. に当たって leans on what you do or decide to get ready, and goes well with thanks and resolve. It is usual in speeches, notices and in writing, and it does not fit a casual occasion.',
      buildsOn: 'ni-saishite',
      bridge: 'Nearly the same. に当たって looks forward: facing a big step, here is how we prepare or what we resolve.',
      before: { t: '新しい店を開くに際して、計画を立てた。', r: 'あたらしい みせ お ひらく に さいして、 けいかく お たてた。', e: 'On opening a new shop, I made a plan.' },
      after: { t: '新しい店を開くに当たって、計画を立てた。', r: 'あたらしい みせ お ひらく に あたって、 けいかく お たてた。', e: 'In opening a new shop, I made a plan.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に当たって', example: '開店に当たって' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に当たって', example: '店を開くに当たって' },
        { attachesTo: 'noun', rule: 'Noun + に当たり / に当たっての + noun', example: '就任に当たっての決意' }
      ],
      examples: [
        { t: '留学するに当たって、マリアはお金を貯めた。', r: 'りゅうがく する に あたって、 まりあ わ おかね お ためた。', e: 'In preparing to study abroad, Maria saved up money.' },
        { t: '社長に就任するに当たって、一言あいさつをします。', r: 'しゃちょう に しゅうにん する に あたって、 ひとこと あいさつ お します。', e: 'On taking up the post of president, I will say a few words.' },
        { t: '新しい仕事を始めるに当たって、家族とよく話し合った。', r: 'あたらしい しごと お はじめる に あたって、 かぞく と よく はなしあった。', e: 'On starting a new job, I talked it over well with my family.' },
        { t: '計画を進めるに当たり、皆さんの協力をお願いします。', r: 'けいかく お すすめる に あたり、 みなさん の きょうりょく お おねがい します。', e: 'In carrying the plan forward, I ask for everyone\'s cooperation.' }
      ],
      mistakes: [
        { wrong: '災害に当たって、市は住民に水を配った。', right: '災害に際して、市は住民に水を配った。', why: 'に当たって is for a step someone takes on and prepares for. A disaster is not a step you take: it happens, so に際して.' },
        { wrong: '朝ごはんを食べるに当たって、手を洗う。', right: '朝ごはんを食べる前に、手を洗う。', why: 'に当たって is for a big step. A small everyday act takes 前に.' }
      ],
      patterns: ['に当たって', 'に当たり', 'にあたって']
    },
    {
      slug: 'ni-sakidatte',
      title: '〜に先立って',
      pattern: 'Noun / Plain verb + に先立って',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Prior to": the formal step that comes first, to prepare for a main event.',
      explanation: `A big football match is about to begin. Before the first kick, the two captains shake hands and the band plays. That part is not the match, but it belongs to the match, and you want to say that it came first.

You know **前に** from N5: 試合の前に、あいさつがあった. It names any "before". **に先立って** is the formal step that comes first, to prepare for a main event: 試合に先立って、あいさつがあった. "Prior to the match, there was a greeting." 先立つ is "to go ahead of", so the thing in front is the main event, and what follows is the preliminary that went in advance of it.

It follows a noun that names the main event, or a verb in the dictionary form: 発表に先立って, 会議を始めるに先立って. In writing you also see に先立ち and に先立つ. What comes after is an act that prepares, such as a greeting, a check or a notice.

You can now say what had to happen first, with the formality of an announcement.`,
      nuance: 'に先立って puts the preliminary after it and the main event before it. The preliminary is usually a ceremony, a check or a notice. 前に is still the everyday way to say "before". に先立って is formal and written.',
      buildsOn: 'n5:mae-ni',
      bridge: '前に is any "before". に先立って is the formal step that comes first, to prepare for a main event.',
      before: { t: '試合の前に、あいさつがあった。', r: 'しあい の まえ に、 あいさつ が あった。', e: 'There was a greeting before the match.' },
      after: { t: '試合に先立って、あいさつがあった。', r: 'しあい に さきだって、 あいさつ が あった。', e: 'Prior to the match, there was a greeting.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (main event) + に先立って', example: '試合に先立って' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に先立って', example: '会議を始めるに先立って' },
        { attachesTo: 'noun', rule: 'Noun + に先立ち / に先立つ + noun', example: '発表に先立ち' }
      ],
      examples: [
        { t: '新商品の発売に先立って、記者会見が開かれた。', r: 'しんしょうひん の はつばい に さきだって、 きしゃかいけん が ひらかれた。', e: 'Prior to the launch of the new product, a press conference was held.' },
        { t: '会議を始めるに先立って、資料が配られた。', r: 'かいぎ お はじめる に さきだって、 しりょう が くばられた。', e: 'Prior to the start of the meeting, the papers were handed out.' },
        { t: '式に先立ち、各国の代表が紹介される。', r: 'しき に さきだち、 かっこく の だいひょう が しょうかい される。', e: 'Ahead of the ceremony, the representatives of each country will be introduced.' },
        { t: '工事に先立って、近所の人たちに説明をした。', r: 'こうじ に さきだって、 きんじょ の ひとたち に せつめい お した。', e: 'Prior to the work, we gave an explanation to the neighbours.' }
      ],
      mistakes: [
        { wrong: '朝ごはんに先立って、手を洗った。(an everyday act)', right: '朝ごはんの前に、手を洗った。', why: 'に先立って is for a formal step before a main event. For a small everyday "before", 前に is right.' },
        { wrong: 'あいさつに先立って、試合があった。(the greeting came first)', right: '試合に先立って、あいさつがあった。', why: 'The noun in front of に先立って is the main event, which comes later. What was done first goes after it.' }
      ],
      patterns: ['に先立って', 'に先立ち', 'に先立つ']
    },
    {
      slug: 'ka-to-omou-to',
      title: '〜かと思うと / 〜かと思ったら',
      pattern: 'Plain verb (ta form) + かと思うと / かと思ったら',
      category: 'expression',
      meaningShort: '"No sooner had I thought A than B": a surprising change you watch.',
      explanation: `You watch the sky from a café window. It turns dark, and then, before you can pick up your umbrella, the rain begins. You want to say how quickly one thing gave way to the other.

You know **たとたん** from N3: 空が暗くなったとたん、雨が降ってきた. B came the instant A happened. **かと思うと** is a different kind of "instant". It is for surprising changes you watch in others: 空が暗くなったかと思うと、雨が降ってきた. "No sooner had the sky turned dark than the rain came." The speaker had barely taken in A when B arrived.

The verb before it is in the た form. かと思ったら is the same pattern, a little more spoken, and it often carries more of the watcher's surprise. The two sides often show a sharp swing: 泣いていたかと思うと、もう笑っている. The speaker is the watcher, so it is not for the speaker's own acts.

You can now describe fast changes you see, in people, in weather and in crowds.`,
      nuance: 'かと思うと is about something the speaker watched happen, so the subject is a third person or the weather, not the speaker. It cannot be followed by a will, a request or a command. かと思ったら is the same, a little more casual.',
      buildsOn: 'n3:ta-totan',
      bridge: 'たとたん: B the instant A happened. かと思うと: "no sooner had I thought A happened than B". It is for surprising changes you watch in others.',
      before: { t: '空が暗くなったとたん、雨が降ってきた。', r: 'そら が くらく なった とたん、 あめ が ふって きた。', e: 'The instant the sky grew dark, the rain began.' },
      after: { t: '空が暗くなったかと思うと、雨が降ってきた。', r: 'そら が くらく なった か と おもう と、 あめ が ふって きた。', e: 'No sooner had the sky turned dark than the rain began.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た form + かと思うと', example: '暗くなったかと思うと' },
        { attachesTo: 'verb-ta', rule: 'た form + かと思ったら', example: '暗くなったかと思ったら' }
      ],
      examples: [
        { t: '弟は泣いていたかと思うと、もう笑っている。', r: 'おとうと わ ないて いた か と おもう と、 もう わらって いる。', e: 'My little brother was crying a moment ago, and now he is laughing.' },
        { t: '彼は部屋に入ってきたかと思うと、何も言わずに出ていった。', r: 'かれ わ へや に はいって きた か と おもう と、 なにも いわず に でて いった。', e: 'No sooner had he come into the room than he went out without a word.' },
        { t: '雨がやんだかと思ったら、また降り出した。', r: 'あめ が やんだ か と おもったら、 また ふりだした。', e: 'The rain had barely stopped when it started again.' },
        { t: 'ケンは帰ってきたかと思うと、すぐ寝てしまった。', r: 'けん わ かえって きた か と おもう と、 すぐ ねて しまった。', e: 'No sooner had Ken come home than he fell asleep.' }
      ],
      mistakes: [
        { wrong: '泣いていたとたん、もう笑っている。(a child switching moods)', right: '泣いていたかと思うと、もう笑っている。', why: 'とたん needs A to be a sudden point, a trigger. かと思うと can set two quick states side by side, as the watcher sees them.' },
        { wrong: '家に着いたかと思うと、電話します。', right: '家に着いたら、電話します。', why: 'かと思うと is for something you watched, not for your own plans. A will or a request cannot follow it.' }
      ],
      patterns: ['かと思うと', 'かと思ったら']
    },
    {
      slug: 'ka-nai-ka-no-uchi-ni',
      title: '〜か〜ないかのうちに',
      pattern: 'Verb dictionary / ta form + か + same verb ない + かのうちに',
      category: 'expression',
      meaningShort: '"Almost at the same time as": so fast that A had hardly even finished.',
      explanation: `The school bell rings at the end of the day. A student is out of the door so fast that you cannot tell whether the bell had even finished. You want to say it was that quick.

You know **たとたん** from N3: ベルが鳴ったとたん、学生は教室を出た. B follows the instant after A. Here it is faster still. **か〜ないかのうちに** repeats the same verb twice, with ない the second time, and squeezes the whole thing between "did" and "did not": ベルが鳴るか鳴らないかのうちに、学生は教室を出た. "Almost before the bell had rung, the students left the classroom."

It is the うちに you know, caught between the two. The verb can take the dictionary or the た form, and you say it twice: 鳴るか鳴らないか, or 鳴ったか鳴らないか. The result is a picture of two things that happen at nearly the same time.

You can now say that one thing followed another so quickly that the first had hardly finished.`,
      nuance: 'The speaker cannot tell whether A was finished when B began. たとたん is a clear "after". か〜ないかのうちに blurs the two. It is used for something that really happened, and not for a will or a request.',
      buildsOn: 'n3:ta-totan',
      bridge: 'たとたん is the instant after. Here it is so fast you cannot tell whether A had even finished. It is the うちに you know, squeezed between "did" and "didn\'t".',
      before: { t: 'ベルが鳴ったとたん、学生は教室を出た。', r: 'べる が なった とたん、 がくせい わ きょうしつ お でた。', e: 'The instant the bell rang, the students left the classroom.' },
      after: { t: 'ベルが鳴るか鳴らないかのうちに、学生は教室を出た。', r: 'べる が なる か ならない か の うち に、 がくせい わ きょうしつ お でた。', e: 'Almost before the bell had rung, the students left the classroom.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + か + verb ない + かのうちに', example: '鳴るか鳴らないかのうちに' },
        { attachesTo: 'verb-ta', rule: 'た form + か + verb ない + かのうちに', example: '鳴ったか鳴らないかのうちに' }
      ],
      examples: [
        { t: '電車のドアが開くか開かないかのうちに、人が降りてきた。', r: 'でんしゃ の どあ が あく か あかない か の うち に、 ひと が おりて きた。', e: 'Almost before the train doors had opened, people got off.' },
        { t: '先生が話し終わるか終わらないかのうちに、質問の手が上がった。', r: 'せんせい が はなしおわる か おわらない か の うち に、 しつもん の て が あがった。', e: 'Almost before the teacher had finished talking, a hand went up with a question.' },
        { t: '横になるかならないかのうちに、ケンは眠ってしまった。', r: 'よこ に なる か ならない か の うち に、 けん わ ねむって しまった。', e: 'Almost before he lay down, Ken fell asleep.' },
        { t: '朝、目が覚めたか覚めないかのうちに、電話が鳴った。', r: 'あさ、 め が さめた か さめない か の うち に、 でんわ が なった。', e: 'This morning the phone rang almost before I was awake.' }
      ],
      mistakes: [
        { wrong: 'ベルが鳴るか鳴らないかのうちに、学生は教室を出た。(you saw clearly that the bell had finished before they moved)', right: 'ベルが鳴ったとたん、学生は教室を出た。', why: 'か〜ないかのうちに blurs whether A was done. When A was clearly over first, たとたん is right.' },
        { wrong: 'ベルが鳴るか止まらないかのうちに、学生は教室を出た。', right: 'ベルが鳴るか鳴らないかのうちに、学生は教室を出た。', why: 'Repeat the same verb, and put ない on the second one.' }
      ],
      patterns: ['かのうちに']
    },
    {
      slug: 'shidai',
      title: '〜次第 (as soon as)',
      pattern: 'Verb ます-stem + 次第',
      category: 'expression',
      register: 'formal',
      meaningShort: '"As soon as": a businesslike promise, once A is done.',
      explanation: `You work at a hotel front desk. A guest asks when she will hear about a lost umbrella. You cannot say a time, but you can promise to act the moment you know. たら is friendly, but a guest at a desk wants something more businesslike.

You know **たら** from N5: 駅に着いたら、電話します. Once A happens, I will do B. **次第** on the ます-stem says the same, in a businesslike way: 駅に着き次第、電話します. "As soon as I arrive at the station, I will call." 着く becomes the stem 着き, and 次第 follows it.

次第 only looks forward. B is a promise, a request or a plan, and never something that has already happened: 分かり次第、連絡します. 届き次第、送ります. It sits in service language, offices and announcements.

You can now promise to act at the earliest moment, in a voice a customer will trust.`,
      nuance: 'The sentence ends in a will, a request or an order, never in a past fact. 家に帰り次第、寝た is wrong. After a noun, 次第 means "depending on", as in 天気次第, and is a different word.',
      buildsOn: 'n5:tara',
      bridge: 'たら can mean "once A happens, I will". 次第 on the ます-stem is the businesslike version. It only looks forward: a promise or a request.',
      before: { t: '駅に着いたら、電話します。', r: 'えき に ついたら、 でんわ します。', e: 'When I arrive at the station, I will call.' },
      after: { t: '駅に着き次第、電話します。', r: 'えき に つき しだい、 でんわ します。', e: 'As soon as I arrive at the station, I will call.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + 次第', example: '着き次第' }
      ],
      examples: [
        { t: '荷物が届き次第、すぐに連絡します。', r: 'にもつ が とどき しだい、 すぐ に れんらく します。', e: 'As soon as the luggage arrives, I will contact you at once.' },
        { t: '会議が終わり次第、資料を送ってください。', r: 'かいぎ が おわり しだい、 しりょう お おくって ください。', e: 'Please send the papers as soon as the meeting ends.' },
        { t: '日程が決まり次第、お知らせします。', r: 'にってい が きまり しだい、 おしらせ します。', e: 'As soon as the schedule is settled, I will let you know.' },
        { t: '全員が集まり次第、始めましょう。', r: 'ぜんいん が あつまり しだい、 はじめましょう。', e: 'Let\'s start as soon as everyone is here.' }
      ],
      mistakes: [
        { wrong: '駅に着き次第、雨が降っていた。(you found it raining when you got there)', right: '駅に着いたら、雨が降っていた。', why: 'たら can tell what you found when you arrived. 次第 only leads to a promise, a request or a plan.' },
        { wrong: '家に帰り次第、寝た。(it happened yesterday)', right: '家に帰ってすぐ寝た。', why: '次第 only looks forward, to a promise or a request. A past fact takes てすぐ.' }
      ],
      patterns: ['次第']
    }
  ]
}

export default chapter
