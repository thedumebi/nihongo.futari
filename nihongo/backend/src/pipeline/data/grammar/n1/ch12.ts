import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 12,
  title: 'In the extreme',
  arc: 'You can say とても and たまらない, but you can\'t yet say "utterly", "the height of" or "I cannot hold back my tears" in formal Japanese.',
  lessons: [
    {
      slug: 'kiwamarinai',
      title: '〜極まりない / 〜極まる',
      pattern: 'な-adjective stem / Noun + 極まりない, 極まる',
      category: 'expression',
      register: 'written',
      meaningShort: '"Utterly, beyond measure": there is no further to go.',
      explanation: `A guest phoned the office at midnight to ask a small question. You want to write in the complaints log that this was rude, and that it was as rude as it could be. あの人はとても失礼だ is correct, but とても is a plain boost. In a report, it sounds thin.

You know **とても** from N5: あの人はとても失礼だ. It turns the volume up. **極まりない** says that the volume is already at the top. 極まる means "to reach the limit", and 極まりない means "there is no limit left to reach". あの人は失礼極まりない. "He is utterly rude." The stem of the な-adjective goes straight in front: 失礼, 危険, 迷惑, 不愉快.

The shorter 極まる says the same and sounds a little harder: 失礼極まる態度. You also have it in the set phrase 感極まる, "to be overcome with feeling": 感極まって泣き出した.

It sits in news, reports and formal complaints. It is almost always about something bad, and it follows formal words of two or more kanji.

Now you can say "utterly" in the voice of a written judgement.`,
      nuance: 'The word before 極まりない is a な-adjective stem or a noun, and it is nearly always a formal word of two or three kanji: 失礼, 危険, 迷惑, 無礼, 不愉快, 退屈, 贅沢. It does not combine with とても or with な. The ない does not turn it into its opposite: 極まりない and 極まる mean the same.',
      buildsOn: 'n5:totemo',
      bridge: 'とても turns the volume up. 極まりない says there is no further to go. It follows formal な-adjectives, mostly bad ones. 極まる means the same.',
      before: { t: 'あの人はとても失礼だ。', r: 'あの ひと わ とても しつれい だ。', e: 'That person is very rude.' },
      after: { t: 'あの人は失礼極まりない。', r: 'あの ひと わ しつれい きわまりない。', e: 'That person is utterly rude.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective stem + 極まりない', example: '失礼極まりない' },
        { attachesTo: 'noun', rule: 'Noun + 極まりない', example: '迷惑極まりない' },
        { attachesTo: 'na-adj', rule: 'Stem + 極まる (before a noun or to end)', example: '失礼極まる態度' }
      ],
      examples: [
        { t: '夜中に大声で騒ぐのは、迷惑極まりない行為だ。', r: 'よなか に おおごえ で さわぐ の わ、 めいわく きわまりない こうい だ。', e: 'Making a loud noise in the middle of the night is utterly inconsiderate.' },
        { t: '山道は危険極まりないので、一人では歩かないでください。', r: 'やまみち わ きけん きわまりない ので、 ひとり で わ あるかない で ください。', e: 'The mountain path is extremely dangerous, so please do not walk it alone.' },
        { t: '贅沢極まりない生活だ。', r: 'ぜいたく きわまりない せいかつ だ。', e: 'It is an utterly luxurious way of life.' },
        { t: '失礼極まる態度に、すずきさんは何も言えなかった。', r: 'しつれい きわまる たいど に、 すずき さん わ なにも いえなかった。', e: 'Mr Suzuki could say nothing in the face of such utterly rude behaviour.' },
        { t: '試合に勝った瞬間、ケンは感極まって泣き出した。', r: 'しあい に かった しゅんかん、 けん わ かんきわまって なきだした。', e: 'The moment he won the match, Ken was overcome with feeling and burst into tears.' }
      ],
      mistakes: [
        { wrong: 'あの人はとても失礼極まりない。', right: 'あの人は失礼極まりない。', why: '極まりない already stands at the top. Adding とても is like turning up a volume that is at full.' },
        { wrong: 'あの人は失礼な極まりない。', right: 'あの人は失礼極まりない。', why: 'The stem goes straight in front of 極まりない, with no な.' }
      ],
      patterns: ['極まりない', '極まる']
    },
    {
      slug: 'no-kiwami',
      title: '〜の極み',
      pattern: 'Noun + の極み',
      category: 'expression',
      register: 'written',
      meaningShort: '"The very peak of": the noun for the top of a state.',
      explanation: `You are describing an afternoon in a hot spring: no phone, no plans, nothing to do. You want to say that this is luxury at its very peak. 贅沢極まりない生活だ describes a way of life, with an adjective ending. Now you want a noun, so that the peak is the thing you name.

You know **極まりない** from the last lesson: 贅沢極まりない生活だ. **極み** is the noun from the same root, "the peak". 贅沢の極みだ. "It is the height of luxury." In front of 極み, the noun takes の. The peak can be good or bad: 贅沢の極み, 感激の極み, 無責任の極み.

It is a literary noun, and you will see it in essays, reviews and ceremonial speech. It makes a strong, balanced end to a sentence: the thing, and then の極み.

Now you can name the extreme of a state in one short, firm phrase.`,
      nuance: 'の極み takes a noun of a state or a feeling: 贅沢, 無責任, 痛恨, 感激, 痛快. It is used of things as well as of feelings. In a speech, 感激の極みです is a set ending of thanks. The same ending is formal and a little old-fashioned in a casual chat.',
      buildsOn: 'kiwamarinai',
      bridge: '極まりない is an adjective ending. 極み is the noun: the very peak of a state, good or bad.',
      before: { t: '贅沢極まりない生活だ。', r: 'ぜいたく きわまりない せいかつ だ。', e: 'It is an utterly luxurious way of life.' },
      after: { t: '贅沢の極みだ。', r: 'ぜいたく の きわみ だ。', e: 'It is the height of luxury.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の極み', example: '贅沢の極み' },
        { attachesTo: 'noun', rule: 'Noun + の極みだ / の極みです', example: '感激の極みです' }
      ],
      examples: [
        { t: '一日中ゆっくり温泉に入っているのは、贅沢の極みだ。', r: 'いちにちじゅう ゆっくり おんせん に はいって いる の わ、 ぜいたく の きわみ だ。', e: 'Soaking in a hot spring all day long is the height of luxury.' },
        { t: '約束を三回も忘れるなんて、無責任の極みだ。', r: 'やくそく お さんかい も わすれる なんて、 むせきにん の きわみ だ。', e: 'Forgetting a promise three times is the height of irresponsibility.' },
        { t: '山の上から見る朝日は、美しさの極みだった。', r: 'やま の うえ から みる あさひ わ、 うつくしさ の きわみ だった。', e: 'The sunrise seen from the mountain top was beauty at its peak.' },
        { t: 'みんなに祝われて、感激の極みです。', r: 'みんな に いわわれて、 かんげき の きわみ です。', e: 'To be celebrated by everyone is the height of joy for me.' }
      ],
      mistakes: [
        { wrong: '彼の態度は無責任極みだ。', right: '彼の態度は無責任の極みだ。', why: '極まりない sits straight after the word. 極み is a noun, so the word in front takes の.' },
        { wrong: '彼は失礼の極まりだ。', right: '彼は失礼の極みだ。', why: 'The noun is 極み. 極まり belongs to 極まりない.' }
      ],
      patterns: ['の極み']
    },
    {
      slug: 'no-itari',
      title: '〜の至り',
      pattern: 'Noun + の至り (a small fixed set)',
      category: 'expression',
      register: 'formal',
      meaningShort: '"The height of": a ceremonial phrase for your own feeling.',
      explanation: `You are standing at a ceremony. Someone has just given you a prize, and you have to speak. You want to say that you are honoured to the highest degree. 光栄です is correct, but it is plain. You want the kind of ending that a speech uses.

You know **の極み** from the last lesson: 贅沢の極みだ. **至り** also means "the furthest point", from 至る, "to reach". 光栄の至りです. "It is the height of honour." But 至り is not free. It lives in a small set of ceremonial phrases about your own feelings and your own faults: 光栄の至り, 感激の至り, 恐縮の至り, 赤面の至り, 若気の至り.

Use it for yourself. 光栄の至りです says that you are honoured, and it fits a speech, a letter or a toast. 赤面の至りです says that you are blushing for shame. 若気の至り is "the rashness of youth": the excuse for something foolish that you did when young.

Now you can speak in the set phrases of a ceremony. Do not invent new ones: the set is closed.`,
      nuance: 'の至り belongs to a short list: 光栄, 感激, 恐縮, 赤面, 若気. Each phrase is a fixed unit. You cannot put any noun in front of 至り the way you can with の極み. It describes your own state of mind, so you do not use it for a view or a thing.',
      buildsOn: 'no-kiwami',
      bridge: '至り also means the furthest point, but it lives in a few ceremonial phrases about your own feelings.',
      before: { t: '贅沢の極みだ。', r: 'ぜいたく の きわみ だ。', e: 'It is the height of luxury.' },
      after: { t: '光栄の至りです。', r: 'こうえい の いたり です。', e: 'I am honoured beyond words.' },
      formations: [
        { attachesTo: 'noun', rule: 'Fixed noun + の至り', example: '光栄の至り、感激の至り、赤面の至り' }
      ],
      examples: [
        { t: 'このような賞を受け、光栄の至りです。', r: 'この ような しょう お うけ、 こうえい の いたり です。', e: 'To receive an award like this is the height of honour for me.' },
        { t: 'このように皆様に祝われ、感激の至りです。', r: 'この よう に みなさま に いわわれ、 かんげき の いたり です。', e: 'To be celebrated like this by everyone moves me beyond words.' },
        { t: '人前で転んでしまい、赤面の至りです。', r: 'ひとまえ で ころんで しまい、 せきめん の いたり です。', e: 'I fell in front of everyone, and I blush with shame.' },
        { t: 'あのころの無茶は、若気の至りでした。', r: 'あの ころ の むちゃ わ、 わかげ の いたり でした。', e: 'The recklessness of those days was the rashness of youth.' }
      ],
      mistakes: [
        { wrong: 'この眺めは、美しさの至りだ。(describing a view)', right: 'この眺めは、美しさの極みだ。', why: 'の至り is limited to a few phrases about your own feelings. For a view, use の極み.' },
        { wrong: 'うれしさの至りです。', right: '感激の至りです。', why: 'Do not invent new combinations. 至り takes only a small set: 光栄, 感激, 恐縮, 赤面, 若気.' }
      ],
      patterns: ['の至り']
    },
    {
      slug: 'kagiri-da',
      title: '〜限りだ',
      pattern: 'い-adjective / な-adjective + な + 限りだ',
      category: 'expression',
      register: 'formal',
      meaningShort: '"I feel it to the full": a feeling at its limit.',
      explanation: `Your grandchild has just passed an important exam, and a friend asks how you feel. You could say とてもうれしいです, but that is a plain answer for a moment that matters. You want to say that you cannot feel more, and you want to say it in a calm, formal voice.

You know **かぎり** from N2: 日本にいるかぎり、日本語を使う, "as long as I am in Japan". At heart 限り is a limit: the condition holds right up to its edge. When the limit is the extent of a feeling, 限りだ closes the sentence. うれしい限りだ. "I am as glad as I could be." Your feeling has reached its limit, and there is no room for more. After an い-adjective, use the plain form. After a な-adjective, add な: 残念な限り.

The feeling words are the ones that name an emotion: うれしい, 心強い, 頼もしい, 残念な, 恥ずかしい, 情けない. It is used in speeches, in a letter, and by older people.

Now you can state your feeling at its full strength, in a calm and formal voice.`,
      nuance: 'The adjectives before 限りだ are words of feeling: うれしい, 頼もしい, 恥ずかしい, 情けない, 心細い, 残念な. It is calm and composed. The speaker is sure of the feeling and describes it. It does not work for a fact (高い限りだ is wrong), only for a feeling.',
      buildsOn: 'n2:kagiri',
      bridge: '限り is a limit. As a sentence ending after a feeling, it says your feeling has reached that limit.',
      before: { t: 'とてもうれしい。', r: 'とても うれしい。', e: 'I am very glad.' },
      after: { t: 'うれしい限りだ。', r: 'うれしい かぎり だ。', e: 'I am as glad as I could be.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + 限りだ', example: 'うれしい限りだ' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + 限りだ', example: '残念な限りだ' }
      ],
      examples: [
        { t: '孫の成長を見られるのは、うれしい限りです。', r: 'まご の せいちょう お みられる の わ、 うれしい かぎり です。', e: 'To be able to see my grandchild grow is a joy beyond words.' },
        { t: '友達が近くにいないのは、心細い限りだ。', r: 'ともだち が ちかく に いない の わ、 こころぼそい かぎり だ。', e: 'Having no friends nearby is as lonely as can be.' },
        { t: '若い人が国の未来を考えているのは、頼もしい限りだ。', r: 'わかい ひと が くに の みらい お かんがえて いる の わ、 たのもしい かぎり だ。', e: 'It is most reassuring that young people are thinking about the nation\'s future.' },
        { t: '自分の不注意で友達を傷つけてしまい、恥ずかしい限りです。', r: 'じぶん の ふちゅうい で ともだち お きずつけて しまい、 はずかしい かぎり です。', e: 'I hurt a friend through my carelessness, and I am ashamed beyond words.' }
      ],
      mistakes: [
        { wrong: 'ケンはうれしい限りだ。', right: 'ケンはとてもうれしそうだ。', why: '限りだ states your own feeling. For someone else\'s, use とても with そうだ.' },
        { wrong: 'この本は高い限りだ。(a fact about the price)', right: 'この本は高い。', why: '限りだ closes a word of feeling. A fact like a price does not take it.' },
        { wrong: '残念限りだ。', right: '残念な限りだ。', why: 'A な-adjective keeps な before 限りだ.' }
      ],
      patterns: ['限りだ', '限りです']
    },
    {
      slug: 'to-ittara-nai',
      title: '〜といったらない',
      pattern: 'Adjective plain form + といったらない',
      category: 'expression',
      meaningShort: '"There is no saying how": a feeling too big for words.',
      explanation: `You failed to turn up for a promise, and now you remember it in front of the friend you promised. You cannot find the words: you are ashamed, and far more than a little. うれしい限りだ is calm. You are not calm.

You know **限りだ** from the last lesson: うれしい限りだ. It is composed and a little formal. **といったらない** gives up on words. 言ったら is the conditional "if one were to say", and ない is "there is none": there is no way to say how much. うれしいといったらない. "I cannot tell you how glad I am." It is lively, in speech and in personal writing.

It follows the plain form of an い-adjective, and the stem of a な-adjective: うれしい, 恥ずかしい, 静かといったらない. It can end in なかった, because the speaker is looking back: 寒いといったらなかった. It often follows a noun of quality: 悔しさといったらない. The feeling can be good or bad: it is the size that matters.

Now you can say that something was beyond words in a way that sounds like real speech.`,
      nuance: 'といったらない is an emotional pattern, lively in speech and in personal writing. A speaker uses it when telling a story. At a ceremony, the calm 限りだ is better. The adjective before it may name a feeling (うれしい) or a quality (寒い, 静か, 恥ずかしい).',
      buildsOn: 'kagiri-da',
      bridge: '限りだ is composed. といったらない gives up on words: there is no saying how much.',
      before: { t: 'うれしい限りだ。', r: 'うれしい かぎり だ。', e: 'I am as glad as I could be.' },
      after: { t: 'うれしいといったらない。', r: 'うれしい と いったら ない。', e: 'I cannot tell you how glad I am.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + といったらない', example: 'うれしいといったらない' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + といったらない', example: '静かといったらない' },
        { attachesTo: 'noun', rule: 'Noun + といったらない', example: '悔しさといったらない' }
      ],
      examples: [
        { t: '昨日の試験は、難しいといったらなかった。', r: 'きのう の しけん わ、 むずかしい と いったら なかった。', e: 'You would not believe how hard yesterday\'s exam was.' },
        { t: '約束を忘れて、恥ずかしいといったらない。', r: 'やくそく お わすれて、 はずかしい と いったら ない。', e: 'I forgot the promise, and I cannot tell you how ashamed I am.' },
        { t: '子供のころ、ケンの家の犬が怖いといったらなかった。', r: 'こども の ころ、 けん の いえ の いぬ が こわい と いったら なかった。', e: 'When we were children, Ken\'s dog was so scary you would not believe it.' },
        { t: '夜の海は、静かといったらありません。', r: 'よる の うみ わ、 しずか と いったら ありません。', e: 'The sea at night is quiet beyond words.' }
      ],
      mistakes: [
        { wrong: '本日は、うれしいといったらありません。(a formal speech at a ceremony)', right: '本日は、うれしい限りです。', why: 'といったらない is lively speech. At a ceremony, use the calm 限りだ.' },
        { wrong: 'とても恥ずかしいといったらない。', right: '恥ずかしいといったらない。', why: 'といったらない already says the feeling is beyond words. とても has nothing left to add.' }
      ],
      patterns: ['といったらない', 'といったらなかった', 'といったらありません']
    },
    {
      slug: 'te-yamanai',
      title: '〜てやまない',
      pattern: 'Verb て + やまない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Never stop": a wish or a belief that does not end.',
      explanation: `You are writing a farewell message to a friend who is leaving for a new country. You want to say that you hope for her success, and that you will keep hoping. 成功を願っている is correct, but it sounds like a feeling you have at the moment. You want it to sound like a feeling that does not end.

You know **てたまらない** from N2: it is a feeling you cannot bear, as in 会いたくてたまらない. **てやまない** is also a feeling, but it is quieter and longer: a wish or a belief that does not stop. やむ is "to cease", and やまない is "does not cease". 成功を願ってやまない. "I never stop hoping for your success."

It follows a few verbs of wish, love, hope and belief: 願う, 祈る, 期待する, 信じる, 愛する, 思う. It sits in letters, speeches and writing about people. The feeling is warm and steady.

Now you can say a feeling that stays, in the voice of a letter.`,
      nuance: 'てやまない follows only verbs of long-lasting feeling: 願う, 祈る, 期待する, 信じる, 愛する, 尊敬する, 思う. It does not follow a verb of action (走る, 食べる) or a body feeling (痛い). The subject is the speaker, or a person the writer admires.',
      buildsOn: 'n2:te-tamaranai',
      bridge: 'てたまらない is a feeling you cannot bear. てやまない is a wish or belief that never stops. やむ is "to cease".',
      before: { t: '成功を願っている。', r: 'せいこう お ねがって いる。', e: 'I hope for your success.' },
      after: { t: '成功を願ってやまない。', r: 'せいこう お ねがって やまない。', e: 'I never stop hoping for your success.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + やまない', example: '願ってやまない' },
        { attachesTo: 'verb-te', rule: 'Verb て + やみません (polite)', example: '祈ってやみません' }
      ],
      examples: [
        { t: '皆様の健康を祈ってやみません。', r: 'みなさま の けんこう お いのって やみません。', e: 'I never stop praying for everyone\'s health.' },
        { t: 'ケンは、遠く離れた故郷の家族を思ってやまなかった。', r: 'けん わ、 とおく はなれた こきょう の かぞく お おもって やまなかった。', e: 'Ken never stopped thinking of his family in his far-off home town.' },
        { t: 'この本を愛してやまない読者は、世界中にいる。', r: 'この ほん お あいして やまない どくしゃ わ、 せかいじゅう に いる。', e: 'There are readers all over the world who never stop loving this book.' },
        { t: 'マリアは、弟の無事を信じてやまなかった。', r: 'まりあ わ、 おとうと の ぶじ お しんじて やまなかった。', e: 'Maria never stopped believing that her brother was safe.' }
      ],
      mistakes: [
        { wrong: '暑くてやまない。(the room is hot)', right: '暑くてたまらない。', why: 'てたまらない is a feeling you cannot bear, in the body or the mind. てやまない is a wish or a belief that goes on.' },
        { wrong: 'ケンは毎日走ってやまない。', right: 'ケンは毎日走っている。', why: 'てやまない follows a verb of feeling, such as 願う or 信じる, not a verb of action.' }
      ],
      patterns: ['てやまない', 'てやみません', 'てやまなかった']
    },
    {
      slug: 'wo-kinjienai',
      title: '〜を禁じ得ない',
      pattern: 'Noun of feeling + を禁じ得ない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Cannot hold back": a feeling that breaks out in spite of you.',
      explanation: `You read a news story about a girl who raised money for her sick friend. Your eyes fill with tears. You want to write that you could not hold them back, in the voice of a newspaper column. 泣かずにはいられない is natural, but it uses a verb, and a column prefers a noun of feeling.

You know **ずにはいられない** from N2: 泣かずにはいられない. It follows a verb. **を禁じ得ない** says the same thing about a noun of feeling. 禁じる is "to forbid", and 得ない is "cannot": you cannot forbid it to yourself. 涙を禁じ得ない. "I cannot hold back my tears." The noun is the feeling: 涙, 驚き, 怒り, 感動, 同情.

It is a written, serious ending. It belongs in columns, editorials and reports of events that move or anger people. It is almost always in the negative, and it often ends in なかった when the writer looks back.

Now you can write about a feeling that rises in spite of the writer, in the voice of a column.`,
      nuance: 'The noun before を禁じ得ない is a feeling: 涙, 驚き, 怒り, 感動, 同情, 憤り, 笑い. It takes を, not が. It is almost always negative in form, so 禁じ得る is not used. It is stiff, and it does not belong in a chat.',
      buildsOn: 'n2:zu-ni-wa-irarenai',
      bridge: 'ずにはいられない follows a verb. を禁じ得ない says the same about a noun of feeling: you cannot forbid it to yourself.',
      before: { t: '泣かずにはいられない。', r: 'なかず には いられない。', e: 'I cannot help crying.' },
      after: { t: '涙を禁じ得ない。', r: 'なみだ お きんじ えない。', e: 'I cannot hold back my tears.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun of feeling + を禁じ得ない', example: '涙を禁じ得ない' },
        { attachesTo: 'noun', rule: 'Noun of feeling + を禁じ得なかった', example: '驚きを禁じ得なかった' }
      ],
      examples: [
        { t: '事故のニュースを聞いて、驚きを禁じ得なかった。', r: 'じこ の にゅーす お きいて、 おどろき お きんじ えなかった。', e: 'On hearing the news of the accident, I could not hold back my astonishment.' },
        { t: '彼女の努力には、感動を禁じ得ない。', r: 'かのじょ の どりょく に わ、 かんどう お きんじ えない。', e: 'I cannot help being moved by her efforts.' },
        { t: '政府の対応の遅さに、怒りを禁じ得ない。', r: 'せいふ の たいおう の おそさ に、 いかり お きんじ えない。', e: 'At how slowly the government responded, I cannot hold back my anger.' },
        { t: '一人で戦う選手の姿に、同情を禁じ得なかった。', r: 'ひとり で たたかう せんしゅ の すがた に、 どうじょう お きんじ えなかった。', e: 'At the sight of the player fighting alone, I could not hold back my sympathy.' }
      ],
      mistakes: [
        { wrong: '食べるのを禁じ得ない。(you mean you cannot stop eating)', right: '食べずにはいられない。', why: 'を禁じ得ない takes a noun of feeling. After a verb, use ずにはいられない.' },
        { wrong: '怒りが禁じ得ない。', right: '怒りを禁じ得ない。', why: 'The feeling is the object of 禁じる, so it takes を.' }
      ],
      patterns: ['禁じ得ない', '禁じ得なかった']
    }
  ]
}

export default chapter
