import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 15,
  title: 'How much',
  arc: 'You can say "about an hour" and "not as big as". You can\'t yet say "so tired I could cry", "nothing is as big as" or "the more, the more".',
  lessons: [
    {
      slug: 'kurai',
      title: '〜くらい (to the point of)',
      pattern: 'Plain form + くらい',
      category: 'particle',
      meaningShort: 'So much that, to the point of.',
      explanation: `You have had a headache all day. You could say 頭がとても痛い, but that is only a word. You want to say how much it hurts, and a number will not help.

You know ぐらい from N5. 一時間ぐらい歩いた is "I walked for about an hour": a rough size, put next to a number. くらい is the same word, and it is spelt both ways. After a number it means "about". Now put a whole sentence before it, and it gives a rough measure by example. 泣きたいくらい頭が痛い. "My head hurts so much that I could cry." Nobody is crying. The speaker holds up a picture and says that the pain is about as bad as that.

The sentence in front is in the plain form: 泣きたい, 歩けない, 驚く. The sentence after it is the thing being measured: the pain, the tiredness, the joy.

You can now measure a feeling against a picture of something extreme.`,
      nuance: 'くらい and ぐらい are the same word, and ぐらい is the more usual with numbers. With a measure by example, either is natural, but くらい is more common in writing. The example is an exaggeration, and it is not meant as a fact.',
      buildsOn: 'n5:gurai',
      bridge: 'With numbers, くらい means "about". After a sentence it gives a rough measure by example: "so much that".',
      before: { t: '一時間ぐらい歩いた。', r: 'いちじかん ぐらい あるいた。', e: 'I walked for about an hour.' },
      after: { t: '泣きたいくらい頭が痛い。', r: 'なきたい くらい あたま が いたい。', e: 'My head hurts so much I could cry.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + くらい + sentence', example: '泣きたいくらい痛い' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + くらい', example: '怖いくらい静かだ' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + くらい', example: 'ふしぎなくらい元気だ' }
      ],
      examples: [
        { t: '昨日は、歩けないくらい疲れた。', r: 'きのう わ、 あるけない くらい つかれた。', e: 'Yesterday I was so tired I could not walk.' },
        { t: '合格して、涙が出るくらいうれしかった。', r: 'ごうかく して、 なみだ が でる くらい うれしかった。', e: 'I passed, and I was so glad I could have cried.' },
        { t: 'マリアは、驚くくらい日本語が上手になった。', r: 'まりあ わ、 おどろく くらい にほんご が じょうず に なった。', e: 'Maria has become so good at Japanese that it is surprising.' },
        { t: 'ケンの部屋は、どこに何があるか分からないくらい散らかっている。', r: 'けん の へや わ、 どこ に なに が ある か わからない くらい ちらかっている。', e: 'Ken\'s room is so messy that you cannot tell where anything is.' }
      ],
      mistakes: [
        { wrong: '頭が痛くて、一時間ぐらい泣いた。(you mean the pain is so bad you could cry)', right: '泣きたいくらい頭が痛い。', why: 'With a number, ぐらい is "about". Here you want a picture of how bad it is, so a sentence comes before くらい.' },
        { wrong: '頭が痛いくらい泣きたい。', right: '泣きたいくらい頭が痛い。', why: 'The picture goes in front of くらい, and the thing being measured comes after.' }
      ],
      patterns: ['たいくらい', 'ないくらい', 'るくらい']
    },
    {
      slug: 'kurai-light',
      title: '〜くらい (at least)',
      pattern: 'Noun + くらい',
      category: 'particle',
      meaningShort: 'A small thing like, at least.',
      explanation: `Your friend has been too busy to answer your messages for a week. You are not asking for a visit or a long letter. You only want a short call. How do you say how small the request is?

The last lesson gave you くらい as a measure of how big: 泣きたいくらい痛い, an extreme picture. Now turn the picture the other way and make it small. 電話くらい is "something as small as a call". 忙しくても、電話くらいしてください. "Even if you are busy, please at least call." The speaker is saying that this is the smallest thing one can ask for, and so it should be easy.

The word before くらい is a noun, or a short action, and it is small on purpose. The listener understands that you are asking for a very little thing and that it is unreasonable to refuse. It can also be a mild scolding: それくらい自分でできる, "You can do that much yourself".

You can now ask for the minimum, or say that something is hardly worth fussing over.`,
      nuance: 'The small くらい often carries a touch of reproach or of pride, according to who is speaking. A request with it is gentle in form, but it implies that the listener has not done even this. If you use it about your own action, it plays it down: 日本語くらい話せる, "I can at least speak Japanese".',
      buildsOn: 'kurai',
      bridge: 'The measure can also be a small one: "a little thing like this, at least".',
      before: { t: '泣きたいくらい忙しい。', r: 'なきたい くらい いそがしい。', e: 'I am so busy I could cry.' },
      after: { t: '忙しくても、電話くらいしてください。', r: 'いそがしくても、 でんわ くらい して ください。', e: 'Even if you are busy, please at least call.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + くらい', example: '電話くらい' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + くらい', example: '話すくらい' }
      ],
      examples: [
        { t: '朝ご飯くらい、ちゃんと食べなさい。', r: 'あさごはん くらい、 ちゃんと たべなさい。', e: 'At least eat a proper breakfast.' },
        { t: 'ありがとうくらい言いなさい。', r: 'ありがとう くらい いいなさい。', e: 'You could at least say thank you.' },
        { t: '簡単な漢字くらい、ケンにも読める。', r: 'かんたんな かんじ くらい、 けん に も よめる。', e: 'Even Ken can read easy kanji.' },
        { t: 'それくらいのことで、泣かないでください。', r: 'それ くらい の こと で、 なかないで ください。', e: 'Please do not cry over a thing as small as that.' }
      ],
      mistakes: [
        { wrong: '忙しくても、電話だけしてください。(you mean a call is the least they could do)', right: '忙しくても、電話くらいしてください。', why: 'だけ asks for a call and nothing else. くらい says a call is the smallest thing, so they could at least do that.' },
        { wrong: '忙しくても、電話をくらいしてください。', right: '忙しくても、電話くらいしてください。', why: 'くらい stands in place of を. It does not come after it.' }
      ],
      patterns: ['電話くらい', 'ご飯くらい', 'それくらい', '漢字くらい']
    },
    {
      slug: 'hodo',
      title: '〜ほど (to the extent)',
      pattern: 'Plain form + ほど',
      category: 'particle',
      meaningShort: 'To the extent that, so much that.',
      explanation: `Your head hurts, and 泣きたいくらい痛い is not enough. It is much worse. You want a stronger picture, and a stranger one.

The last lesson gave you くらい: 泣きたいくらい痛い. This does the job. Change くらい to **ほど** and the sentence keeps its shape: 死ぬほど痛い. "It hurts so much that I could die." A plain form comes first, and the thing measured comes after.

You know ほど from N4, in 〜ほど〜ない, "not as much as". Now it follows a verb, and it says "to the extent of". 死ぬほど, 驚くほど, 眠れないほど. Many speakers use ほど and くらい alike. ほど sounds a little more formal and leans to the high end. The real difference is the other end: くらい can also point at a small thing, as in the last lesson, and ほど cannot. 電話ほどしてください is not Japanese.

You can now say that something is extreme, and give a picture of it.`,
      nuance: 'In everyday use くらい and ほど overlap heavily. ほど is the more written one, and is used when the extreme is meant to impress: 驚くほど安い. 死ぬほど is a stock phrase and nobody takes it literally.',
      buildsOn: 'kurai',
      bridge: 'The same job as くらい, a little more formal, and it only ever measures upward.',
      before: { t: '泣きたいくらい頭が痛い。', r: 'なきたい くらい あたま が いたい。', e: 'My head hurts so much I could cry.' },
      after: { t: '死ぬほど頭が痛い。', r: 'しぬ ほど あたま が いたい。', e: 'My head hurts so much I could die.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ほど', example: '死ぬほど' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + ほど', example: '悲しいほど' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + ほど', example: 'ふしぎなほど' }
      ],
      examples: [
        { t: '昨日は、死ぬほど疲れた。', r: 'きのう わ、 しぬ ほど つかれた。', e: 'Yesterday I was dead tired.' },
        { t: 'このかばんは、驚くほど安かった。', r: 'この かばん わ、 おどろく ほど やすかった。', e: 'This bag was astonishingly cheap.' },
        { t: '心配で、夜眠れないほどだった。', r: 'しんぱい で、 よる ねむれない ほど だった。', e: 'I was so worried that I could not sleep at night.' },
        { t: 'アンナは、人が変わったと思うほど明るくなった。', r: 'あんな わ、 ひと が かわった と おもう ほど あかるく なった。', e: 'Anna has become so cheerful that you would think she was another person.' }
      ],
      mistakes: [
        { wrong: '忙しくても、電話ほどしてください。', right: '忙しくても、電話くらいしてください。', why: 'ほど only measures upward. For "at least this small thing", only くらい works.' }
      ],
      patterns: ['死ぬほど', '驚くほど', 'ないほど', 'ほどだった']
    },
    {
      slug: 'hodo-wa-nai',
      title: '〜ほど〜はない',
      pattern: 'Noun + ほど + adjective + noun + はない',
      category: 'construction',
      meaningShort: 'There is nothing as ... as.',
      explanation: `You are in Tokyo, and someone asks what you think of it. You want to say that no town is as big, and that nothing else even comes close.

You know 〜ほど〜ない from N4: 京都は東京ほど大きくない. "Kyoto is not as big as Tokyo." It puts Kyoto below Tokyo, and nothing more. The sentence is about two towns. Now take that thought further. If nothing comes up to Tokyo, then Tokyo is at the top. 東京ほど大きい町はない. "There is no town as big as Tokyo." You have found the top of the scale.

The new shape is Noun + ほど + adjective + noun + はない. 母ほど優しい人はいない, "there is no one as kind as my mother". For a person, the last word is いない, and for a thing it is ない. The first noun is the top, and it is what the sentence praises.

You can now say that something is the best, the biggest or the worst, by saying that nothing else matches it.`,
      nuance: 'The sentence is a way of praising by comparison and it is heard in speech and in writing. It sounds firm, and the speaker believes it. For a milder sentence, you can end on と思う.',
      buildsOn: 'n4:hodo-nai',
      bridge: 'If nothing reaches that extent, you have found the top of the scale.',
      before: { t: '京都は東京ほど大きくない。', r: 'きょうと わ とうきょう ほど おおきくない。', e: 'Kyoto is not as big as Tokyo.' },
      after: { t: '東京ほど大きい町はない。', r: 'とうきょう ほど おおきい まち わ ない。', e: 'There is no town as big as Tokyo.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ほど + adjective + thing + はない', example: '東京ほど大きい町はない' },
        { attachesTo: 'noun', rule: 'Noun + ほど + adjective + person + はいない', example: '母ほど優しい人はいない' }
      ],
      examples: [
        { t: '家ほど落ち着く所はない。', r: 'いえ ほど おちつく ところ わ ない。', e: 'There is no place as relaxing as home.' },
        { t: '健康ほど大切なものはない。', r: 'けんこう ほど たいせつな もの わ ない。', e: 'There is nothing as important as health.' },
        { t: '母ほど優しい人はいない。', r: 'はは ほど やさしい ひと わ いない。', e: 'There is no one as kind as my mother.' },
        { t: 'すずきさんほど努力した人はいないと思う。', r: 'すずき さん ほど どりょく した ひと わ いない と おもう。', e: 'I think nobody has worked as hard as Mr Suzuki.' }
      ],
      mistakes: [
        { wrong: '京都は東京ほど大きくない。(you mean that Tokyo is the biggest town, and nothing equals it)', right: '東京ほど大きい町はない。', why: 'The N4 pattern only says Kyoto is below Tokyo. To say that nothing at all matches Tokyo, state it as "there is no town".' },
        { wrong: '母ほど優しい人はない。', right: '母ほど優しい人はいない。', why: 'For a person, the verb of existence is いない, not ない.' }
      ],
      patterns: ['ほど大きい町は', 'ほど優しい人は', 'ほど大切なものは', 'ほど落ち着く所は']
    },
    {
      slug: 'ba-hodo',
      title: '〜ば〜ほど',
      pattern: 'Verb ば-form + same verb dictionary form + ほど',
      category: 'construction',
      meaningShort: 'The more... the more...',
      explanation: `You are learning to cook, and the more you practise, the better you get. You want to say that one grows as the other does.

You have just met ほど as the extent: 死ぬほど練習した, "I practised to death". The extent is fixed. Now let it move. Write the verb twice, first in the ば-form that you know from N4 and then in the dictionary form, and put ほど after the second. 練習すれば**する**ほど、上手になる. "The more you practise, the better you get."

The first half sets the amount (練習すれば), and the second half says that the extent follows it (するほど). The same verb appears twice, and that is what makes the pattern easy to spot. The result comes after the comma: 上手になる.

The pattern works with adjectives too: 安ければ安いほどいい, "the cheaper, the better". With a な-adjective, use なら and な: 静かなら静かなほど.

You can now say that two things rise together.`,
      nuance: 'The result can be good or bad. 考えれば考えるほど不安になる is "the more I think, the more anxious I get". The two halves can have different subjects: 人が増えれば増えるほど、町はにぎやかになる, "the more people come, the livelier the town gets". In writing the ば half can drop: 練習するほど上手になる means the same.',
      buildsOn: 'hodo',
      bridge: 'Now the extent moves. As one side grows, so does the other.',
      before: { t: '死ぬほど練習した。', r: 'しぬ ほど れんしゅう した。', e: 'I practised until I nearly died.' },
      after: { t: '練習すればするほど、上手になる。', r: 'れんしゅう すれば する ほど、 じょうず に なる。', e: 'The more you practise, the better you get.' },
      formations: [
        { attachesTo: 'verb-ba', rule: 'Verb ば-form + dictionary form + ほど', example: '読めば読むほど' },
        { attachesTo: 'i-adj', rule: 'い-adjective ければ + plain form + ほど', example: '安ければ安いほど' },
        { attachesTo: 'na-adj', rule: 'na-adjective なら + な + ほど', example: '静かなら静かなほど' }
      ],
      examples: [
        { t: 'この本は、読めば読むほど面白くなる。', r: 'この ほん わ、 よめば よむ ほど おもしろく なる。', e: 'The more you read this book, the more interesting it gets.' },
        { t: '考えれば考えるほど、不安になる。', r: 'かんがえれば かんがえる ほど、 ふあん に なる。', e: 'The more I think, the more anxious I get.' },
        { t: '部屋は、広ければ広いほどいい。', r: 'へや わ、 ひろければ ひろい ほど いい。', e: 'The bigger the room, the better.' },
        { t: 'マリアは、日本語を勉強すればするほど、日本が好きになった。', r: 'まりあ わ、 にほんご お べんきょう すれば する ほど、 にほん が すき に なった。', e: 'The more Maria studied Japanese, the more she came to like Japan.' }
      ],
      mistakes: [
        { wrong: '練習すればするくらい、上手になる。', right: '練習すればするほど、上手になる。', why: 'Only ほど moves with the amount. くらい gives a fixed measure.' },
        { wrong: '練習すればほど、上手になる。', right: '練習すればするほど、上手になる。', why: 'The verb must come twice: the ば-form and then the dictionary form, and ほど follows the second.' }
      ],
      patterns: ['ばするほど', 'ば読むほど', 'ば考えるほど', 'ければ広いほど']
    },
    {
      slug: 'dake-max',
      title: '〜だけ (as much as)',
      pattern: 'Plain form / na-adj な + だけ',
      category: 'particle',
      meaningShort: 'As much as, all that.',
      explanation: `Friends come to dinner, and you have cooked far too much. You want them to eat until they are full, with no limit. What do you say?

You know だけ from N5: 一つだけ食べた. "I ate only one." だけ draws a limit, and "only" stops at it. Now notice that the limit can be set by something other than a number. If the limit is your own wish, then だけ fills right up to it. 好きなだけ食べてください. "Eat as much as you like." The limit is "what you like", and it is the whole of it.

The word before だけ is a verb or an adjective in the plain form, or a な-adjective with な: 好きなだけ, 食べたいだけ, 必要なだけ, 持てるだけ. After it comes the action. The sentence gives permission up to the edge of your own limit.

You can now offer as much as someone wants, or take as much as you need.`,
      nuance: 'Only the context tells apart "only" from "as much as". 一つだけ is a number, so it is "only". 好きなだけ is a wish, so it is "as much as". Both are limits, and the difference is whether the limit is small or the limit is yours.',
      buildsOn: 'n5:dake',
      bridge: 'だけ draws a limit. "Only" stops at the limit. "As much as" fills right up to it.',
      before: { t: '一つだけ食べた。', r: 'ひとつ だけ たべた。', e: 'I ate only one.' },
      after: { t: '好きなだけ食べてください。', r: 'すきな だけ たべて ください。', e: 'Eat as much as you like.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'na-adjective な + だけ', example: '好きなだけ' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + だけ', example: '食べたいだけ' }
      ],
      examples: [
        { t: '必要なだけ、持っていってください。', r: 'ひつような だけ、 もって いって ください。', e: 'Please take as much as you need.' },
        { t: '言いたいだけ言って、ケンは帰っていった。', r: 'いいたい だけ いって、 けん わ かえって いった。', e: 'Ken said all he wanted to say, and went home.' },
        { t: '時間がある日は、眠れるだけ眠る。', r: 'じかん が ある ひ わ、 ねむれる だけ ねむる。', e: 'On days when I have time, I sleep as much as I can.' },
        { t: '荷物を持てるだけ持って、駅まで歩いた。', r: 'にもつ お もてる だけ もって、 えき まで あるいた。', e: 'I carried as much luggage as I could and walked to the station.' }
      ],
      mistakes: [
        { wrong: '好きなだけ食べた。(you mean you ate only the one thing you like)', right: '好きなものだけ食べた。', why: 'When だけ follows 好きな directly, it sets the limit at your wish: "as much as you like". To mean "only the things I like", put の or もの in between.' },
        { wrong: '好きだけ食べてください。', right: '好きなだけ食べてください。', why: 'A な-adjective needs な before だけ in this use.' }
      ],
      patterns: ['好きなだけ', '必要なだけ', 'たいだけ', 'れるだけ']
    },
    {
      slug: 'wari-ni',
      title: '〜わりに',
      pattern: 'Plain form / Noun + の + わりに',
      category: 'particle',
      meaningShort: 'Considering, in spite of being.',
      explanation: `You find a restaurant that is cheap, and the food is good. You wonder why you are pleased. It is because cheap food usually tastes cheap, and this one does not.

You know のに from N4, as in この店は高いのに、おいしくない. "Although this shop is expensive, it is not good." のに goes against what you expect: high price, so it should be good. わりに is related, but it measures against a scale. この店は安いわりに、おいしい. "For a cheap shop, it is good." The price is a size, and the quality is out of proportion to it.

わりに follows a plain form, or a noun with の. 年のわりに元気だ, "lively for his age". 勉強しないわりに、成績がいい, "good marks, considering how little he studies". The sentence after it is the surprise: it does not match the size.

You can now say that something is better, or worse, than its price, age or effort would suggest.`,
      nuance: 'わりに is usually a mild remark, and it can be warm or sour. It names the scale that one expects, such as price, age, size or effort, and the result is out of step. On its own, わりに or わりと is an adverb meaning "fairly": わりと安い. That is the same word with no scale in front.',
      buildsOn: 'n4:noni-although',
      bridge: 'のに: against what you would expect. わりに: out of proportion to what you would expect.',
      before: { t: 'この店は高いのに、おいしくない。', r: 'この みせ わ たかい のに、 おいしくない。', e: 'This shop is expensive, but the food is not good.' },
      after: { t: 'この店は安いわりに、おいしい。', r: 'この みせ わ やすい わりに、 おいしい。', e: 'For a cheap shop, the food is good.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + わりに', example: '勉強しないわりに' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + わりに', example: '安いわりに' },
        { attachesTo: 'noun', rule: 'Noun + の + わりに', example: '年のわりに' }
      ],
      examples: [
        { t: '祖父は、年のわりに元気だ。', r: 'そふ わ、 とし の わりに げんき だ。', e: 'My grandfather is lively for his age.' },
        { t: 'このアパートは、駅に近いわりに家賃が安い。', r: 'この あぱーと わ、 えき に ちかい わりに やちん が やすい。', e: 'This flat has low rent considering how close it is to the station.' },
        { t: 'ケンは、勉強しないわりに、成績がいい。', r: 'けん わ、 べんきょう しない わりに、 せいせき が いい。', e: 'Ken gets good marks for someone who hardly studies.' },
        { t: 'アンナは、よく食べるわりに、太らない。', r: 'あんな わ、 よく たべる わりに、 ふとらない。', e: 'Anna does not put on weight, considering how much she eats.' }
      ],
      mistakes: [
        { wrong: '雨が降っているわりに、ケンは出かけた。', right: '雨が降っているのに、ケンは出かけた。', why: 'Rain is a fact, not an amount on a scale, so there is nothing to be out of proportion to. Against a plain expectation, use のに.' },
        { wrong: '年わりに元気だ。', right: '年のわりに元気だ。', why: 'A noun needs の before わりに.' }
      ],
      patterns: ['わりに、', 'わりに元気', 'わりに家賃']
    },
    {
      slug: 'ni-shite-wa',
      title: '〜にしては',
      pattern: 'Noun / plain verb + にしては',
      category: 'expression',
      meaningShort: 'For (someone or something that is...).',
      explanation: `Your grandfather is eighty, and he walked up the mountain faster than you. You want to say how surprising that is, and you have the exact fact: he is eighty.

The last lesson gave you わりに. 祖父は年のわりに元気だ. It measures against a scale, which here is age in general. The standard is loose: "for his age". Now you want to measure against one stated fact, the number itself. 祖父は八十歳にしては元気だ. "For someone who is eighty, he is lively." The fact is named, and it is the yardstick.

にしては goes after a noun, or after a plain verb: 初めてにしては上手だ, "good for a first time". 日本に十年住んでいるにしては、日本語が下手だ, "poor Japanese for someone who has lived here ten years". 外国人にしては、漢字がよく書ける, "writes kanji well for a foreigner". The speaker has an expectation from the fact, and the result is not what that fact would lead one to expect.

You can now say "considering that it is...", and give the fact you are measuring by.`,
      nuance: 'にしては cannot follow an adjective directly, but わりに can. 高いわりにおいしい is fine, and 高いにしてはおいしい is not. It is a surprised remark, and it can sound a little sharp if the fact is about the listener.',
      buildsOn: 'wari-ni',
      bridge: 'わりに measures against a scale, like age or price. にしては measures against one stated fact.',
      before: { t: '祖父は年のわりに元気だ。', r: 'そふ わ とし の わりに げんき だ。', e: 'My grandfather is lively for his age.' },
      after: { t: '祖父は八十歳にしては元気だ。', r: 'そふ わ はちじっさい に して わ げんき だ。', e: 'My grandfather is lively for someone who is eighty.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にしては', example: '八十歳にしては' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + にしては', example: '十年住んでいるにしては' }
      ],
      examples: [
        { t: '初めてにしては、うまくできた。', r: 'はじめて に して わ、 うまく できた。', e: 'It went well for a first time.' },
        { t: 'マリアは、外国人にしては、漢字がよく書ける。', r: 'まりあ わ、 がいこくじん に して わ、 かんじ が よく かける。', e: 'Maria writes kanji well for a foreigner.' },
        { t: '休みにしては、道がすいている。', r: 'やすみ に して わ、 みち が すいて いる。', e: 'The road is empty for a holiday.' },
        { t: 'すずきさんは、先生にしては若く見える。', r: 'すずき さん わ、 せんせい に して わ わかく みえる。', e: 'Mr Suzuki looks young for a teacher.' }
      ],
      mistakes: [
        { wrong: 'この店は安いにしては、おいしい。', right: 'この店は安いわりに、おいしい。', why: 'にしては cannot follow an adjective directly. For an adjective, use わりに.' },
        { wrong: '祖父は年にしては元気だ。(you are comparing with the usual idea of age, not one fact)', right: '祖父は年のわりに元気だ。', why: 'わりに measures against a scale such as age. にしては names one fact, such as 八十歳.' }
      ],
      patterns: ['にしては']
    }
  ]
}

export default chapter
