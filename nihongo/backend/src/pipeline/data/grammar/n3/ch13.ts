import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 13,
  title: 'Seeming and pretending',
  arc: 'You can say "it seems". You can\'t yet say what you sense, how something looks to the eye, or that someone is faking it.',
  lessons: [
    {
      slug: 'ki-ga-suru',
      title: '〜気がする',
      pattern: 'Plain form + 気がする',
      category: 'expression',
      meaningShort: 'I have a feeling that...',
      explanation: `You step off the train in a town you have never visited, and something tells you it will rain tonight. There is no cloud, no forecast, no proof. You only have a feeling. What do you say?

You have been saying がする since N4, for what reaches your senses: 変なにおいがする, "there is a strange smell". The verb する there means "to be felt". You even met 気 in that seat once: いやな気がします, "I have a bad feeling". 気 is the mind, the sense of something, and a feeling in the mind is felt in the same way a smell is. Now put a whole plain sentence in front of it: 今日は雨が降る気がする. "I have a feeling it will rain today."

The sentence in front can be present, past or negative. 会った気がする is "I feel I have met (them)". 会わない気がする is "I feel we will not meet". The feeling belongs to the speaker, so the sentence is mostly about yourself and is spoken more than it is written.

You can now report a hunch without claiming to know.`,
      nuance: 'The feeling rests on little or nothing you could point to, which separates it from ようだ and らしい, where something you saw or heard lies behind the guess. In the past tense, 〜た気がする often means "I feel as though I did, but I am not sure": 見た気がする.',
      buildsOn: 'n4:ga-suru',
      bridge: 'Put 気, a feeling, where the sound or smell was, and put a sentence in front of it.',
      before: { t: '変なにおいがする。', r: 'へん な におい が する。', e: 'There is a strange smell.' },
      after: { t: '今日は雨が降る気がする。', r: 'きょう わ あめ が ふる き が する。', e: 'I have a feeling it will rain today.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 気がする', example: '降る気がする' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + 気がする', example: '高い気がする' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + 気がする', example: '変な気がする' },
        { attachesTo: 'noun', rule: 'Noun + の + ような気がする', example: '夢のような気がする' }
      ],
      examples: [
        { t: 'この道で合っている気がします。', r: 'この みち で あっている き が します。', e: 'I have a feeling this is the right road.' },
        { t: '彼とはどこかで会った気がします。', r: 'かれ と わ どこ か で あった き が します。', e: 'I feel as if I have met him somewhere.' },
        { t: '今回の試験は落ちた気がする。', r: 'こんかい の しけん わ おちた き が する。', e: 'I feel I failed this exam.' },
        { t: 'ケンは、何か忘れている気がして、かばんの中を見た。', r: 'けん わ、 なにか わすれている き が して、 かばん の なか お みた。', e: 'Ken had a feeling he was forgetting something, and looked in his bag.' }
      ],
      mistakes: [
        { wrong: 'この部屋は変な気がする。(you notice a smell of gas)', right: 'この部屋は変なにおいがする。', why: 'The smell reaches your nose, so it is がする with においが. 気がする is for a feeling in the mind, with no sense behind it.' },
        { wrong: '雨が降る気をする。', right: '雨が降る気がする。', why: 'The feeling is what is felt, so it takes が, as the smell does.' }
      ],
      patterns: ['降る気が', '合っている気が', '会った気が', '落ちた気が', '忘れている気が']
    },
    {
      slug: 'you-ni-mieru',
      title: '〜ように見える',
      pattern: 'Plain form + ように見える',
      category: 'expression',
      meaningShort: 'It looks as if... (by appearance only).',
      explanation: `Your colleague comes in with grey skin and slow steps. You want to say how he looks, but you do not know whether he is tired. He may be fine, and may only look bad in this light.

You know the ようだ of conclusion from N4: 彼は疲れているようだ, "he seems to be tired". That is your judgement, put together from what you saw. Now change the end. ように is the same よう that you know, in the form that goes before a verb. Put 見える, "to be visible", after it. 彼は疲れているように見える. "He looks as if he is tired."

The verb 見える says that the eye gives you this much and nothing more. Whether it is true, the sentence does not say. You can add the other half yourself: 疲れているように見えるが、元気だ. "He looks tired, but he is well."

You can now describe an appearance, and leave room for the truth to be different.`,
      nuance: 'ようだ is your own conclusion from any kind of evidence. ように見える is limited to what you can see, and it carries less weight. With a noun or a な-adjective, the の or な comes before よう: 学生のように見える, 元気なように見える. With a noun you will also hear に見える with no よう: 二十歳に見える, "looks twenty".',
      buildsOn: 'n4:you-da',
      bridge: 'ようだ is my conclusion. ように見える is only how it looks, and looks can mislead.',
      before: { t: '彼は疲れているようだ。', r: 'かれ わ つかれている よう だ。', e: 'He seems to be tired.' },
      after: { t: '彼は疲れているように見える。', r: 'かれ わ つかれている よう に みえる。', e: 'He looks as if he is tired.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ように見える', example: '疲れているように見える' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + ように見える', example: '高いように見える' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + ように見える', example: '元気なように見える' },
        { attachesTo: 'noun', rule: 'Noun + の + ように見える', example: '学生のように見える' }
      ],
      examples: [
        { t: 'ケンは、何も心配していないように見える。', r: 'けん わ、 なにも しんぱい して いない よう に みえる。', e: 'Ken looks as if he is not worried about anything.' },
        { t: 'あの店は、外から見ると小さいように見える。', r: 'あの みせ わ、 そと から みる と ちいさい よう に みえる。', e: 'That shop looks small when you see it from outside.' },
        { t: 'アンナさんは二十歳のように見えるが、もう三十歳だ。', r: 'あんな さん わ はたち の よう に みえる が、 もう さんじっさい だ。', e: 'Anna looks twenty, but she is already thirty.' },
        { t: '先生は、元気なように見えたが、本当は熱があった。', r: 'せんせい わ、 げんき な よう に みえた が、 ほんとう わ ねつ が あった。', e: 'The teacher looked well, but actually he had a fever.' }
      ],
      mistakes: [
        { wrong: '彼は疲れているようだが、本当は元気だ。', right: '彼は疲れているように見えるが、本当は元気だ。', why: 'ようだ is your own conclusion, so you cannot take it back in the same breath. ように見える is only how it looks, so the truth can be different.' },
        { wrong: '彼は学生ように見える。', right: '彼は学生のように見える。', why: 'A noun needs の before よう, as in 学生のようだ.' }
      ],
      patterns: ['ように見える', 'ように見えた', 'ように見えます']
    },
    {
      slug: 'marude-you',
      title: 'まるで〜よう',
      pattern: 'まるで + Noun の / plain form + よう',
      category: 'adverb',
      meaningShort: 'Just like... (a comparison, not a guess).',
      explanation: `Your friend Maria has lived in Japan for a short time, and her Japanese is so smooth that you want to praise it. You say 彼女の日本語は日本人のようだ. It is praise, but it comes out flat, and it could even be heard as a guess.

You know that ようだ can do two jobs, a guess and a comparison. The sentence alone does not say which one you mean. まるで is a small word that removes the doubt. まるで means "just like" or "as if", and when it is at the front of the sentence, the listener knows what is coming: a comparison. 彼女の日本語は、まるで日本人のようだ. "Her Japanese is just like a Japanese person's."

まるで often goes with a picture that is plainly not true, and the sentence is stronger for it. まるで夢のようだ, "it is like a dream". It is not a dream and the speaker knows it.

You can now praise, complain and exaggerate with a comparison that cannot be mistaken for a guess.`,
      nuance: 'まるで is almost always paired with よう, and the pair works as a frame around the picture. Before a verb, よう turns into ように: まるで子どものように笑う.',
      buildsOn: 'n4:you-da',
      bridge: 'まるで warns the listener: this ようだ is a comparison, not a guess.',
      before: { t: '彼女の日本語は日本人のようだ。', r: 'かのじょ の にほんご わ にほんじん の よう だ。', e: 'Her Japanese is like a Japanese person\'s.' },
      after: { t: '彼女の日本語は、まるで日本人のようだ。', r: 'かのじょ の にほんご わ、 まるで にほんじん の よう だ。', e: 'Her Japanese is just like a Japanese person\'s.' },
      formations: [
        { attachesTo: 'noun', rule: 'まるで + Noun + の + よう', example: 'まるで夢のようだ' },
        { attachesTo: 'verb-plain', rule: 'まるで + plain verb + よう', example: 'まるで見ているようだ' }
      ],
      examples: [
        { t: 'ここは、まるで夢のようだ。', r: 'ここ わ、 まるで ゆめ の よう だ。', e: 'This place is just like a dream.' },
        { t: '今日は、まるで夏のように暑い。', r: 'きょう わ、 まるで なつ の よう に あつい。', e: 'Today is as hot as summer.' },
        { t: 'ケンの部屋は、まるで図書館のようだ。', r: 'けん の へや わ、 まるで としょかん の よう だ。', e: 'Ken\'s room is just like a library.' },
        { t: 'マリアは、まるで知っていたように話した。', r: 'まりあ わ、 まるで しっていた よう に はなした。', e: 'Maria spoke as if she had known all along.' }
      ],
      mistakes: [
        { wrong: '彼女は、まるで来るようだ。(you only think she will probably come)', right: '彼女は、来るようだ。', why: 'まるで makes ようだ a comparison. A guess about what is probably true does not take まるで.' },
        { wrong: 'まるで夢ようだ。', right: 'まるで夢のようだ。', why: 'A noun needs の before よう, with まるで or without.' }
      ],
      patterns: ['まるで']
    },
    {
      slug: 'furi-wo-suru',
      title: '〜ふりをする',
      pattern: 'Plain form + ふりをする',
      category: 'expression',
      meaningShort: 'To pretend to, to act as if.',
      explanation: `Your little brother is lying with his eyes shut. Mother calls him for dinner and he does not move. You know he is awake, because you saw one eye open. What he is doing is not accidental. He is acting.

The last lesson gave you ように見える: it looks that way. Looking that way can happen to anyone. Someone's face can look tired without the person trying at all. Now someone is making it look that way on purpose. Japanese uses a different noun for it. ふり is "a pretence", and you do it: ふりをする. 弟は寝ているふりをしている. "My brother is pretending to be asleep."

The sentence in front is in plain form: 寝ている, 知らない, 忙しい. After a noun, put の between: 病気のふりをする, "to pretend to be ill". The one who pretends is the subject, and the pretence is the picture they give out.

You can now tell the difference between how something looks and what someone is making it look like.`,
      nuance: 'ふりをする suggests the person knows the truth and hides it. 知らないふりをする is "to act as if I do not know" and it is often a polite way of leaving a thing alone. It does not have to be bad: 聞こえないふりをする can be kind.',
      buildsOn: 'you-ni-mieru',
      bridge: 'ように見える: it looks that way. ふりをする: someone is making it look that way on purpose.',
      before: { t: '弟は寝ているように見える。', r: 'おとうと わ ねている よう に みえる。', e: 'My brother looks as if he is asleep.' },
      after: { t: '弟は寝ているふりをしている。', r: 'おとうと わ ねている ふり お して いる。', e: 'My brother is pretending to be asleep.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ふりをする', example: '知らないふりをする' },
        { attachesTo: 'i-adj', rule: 'Plain i-adjective + ふりをする', example: '忙しいふりをする' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + ふりをする', example: '元気なふりをする' },
        { attachesTo: 'noun', rule: 'Noun + の + ふりをする', example: '病気のふりをする' }
      ],
      examples: [
        { t: 'すずきさんは、知っているのに知らないふりをした。', r: 'すずき さん わ、 しっている のに しらない ふり お した。', e: 'Mr Suzuki pretended not to know, even though he did.' },
        { t: 'ケンは、忙しいふりをして手伝わなかった。', r: 'けん わ、 いそがしい ふり お して てつだわ なかった。', e: 'Ken pretended to be busy and did not help.' },
        { t: 'アンナは、聞こえないふりをして歩いていった。', r: 'あんな わ、 きこえない ふり お して あるいて いった。', e: 'Anna pretended not to hear and walked on.' },
        { t: 'マリアは病気のふりをして、会社を休んだ。', r: 'まりあ わ びょうき の ふり お して、 かいしゃ お やすんだ。', e: 'Maria pretended to be ill and took the day off work.' }
      ],
      mistakes: [
        { wrong: '弟は寝ているように見える。(you saw him open one eye; he is faking it)', right: '弟は寝ているふりをしている。', why: 'ように見える only says how it looks. When someone is doing it on purpose, say ふりをする.' },
        { wrong: '彼は病気ふりをした。', right: '彼は病気のふりをした。', why: 'A noun needs の before ふり.' }
      ],
      patterns: ['ふり']
    }
  ]
}

export default chapter
