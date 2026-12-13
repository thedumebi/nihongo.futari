import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 4,
  title: 'The old "like": ごとし',
  arc: 'You can compare with ように and ような, but you can\'t yet read the literary comparison, or the sneer hidden in it.',
  lessons: [
    {
      slug: 'gotoku',
      title: '〜ごとく',
      pattern: 'Noun + の + ごとく',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Like": the old ように, in a literary voice.',
      explanation: `You are writing a eulogy for a runner. 彼は風のように走った is clear and warm, but it is the voice of a conversation, and a eulogy wants something grander. You want the same picture in a more solemn dress.

You know **ように** from N4: 彼は風のように走った. **ごとく** is the old word for the same job. It sits in the same place in the sentence, and it means the same thing: "like", "as". 彼は風のごとく走った. The old word underneath is **ごとし**, "is like", and ごとく is its adverb form, the one that describes a verb.

It follows a noun with の: 矢のごとく. After a verb it comes straight on (前に述べたごとく), or with が in a few old phrases (眠るがごとく). It is common in speeches, in set sayings (光陰矢のごとし: time flies like an arrow) and in carefully written prose.

You will not use it for a friend's running. You will meet it in the closing line of a speech, in a classic quotation, and in the formal phrases of a report: ご存じのごとく, "as you know".

Now you can read the literary "like", and match the voice of a eulogy.`,
      nuance: 'ごとく is a shift of voice, not of meaning. ように and ごとく both say "like". ごとく is old, formal and a little proud. In casual speech it sounds like a joke or an actor. The same word also forms fixed phrases: 前述のごとく, ご存じのごとく.',
      buildsOn: 'n4:you-da',
      bridge: 'ごとく is the old ように. Same meaning, same place in the sentence, a literary voice.',
      before: { t: '彼は風のように走った。', r: 'かれ わ かぜ の よう に はしった。', e: 'He ran like the wind.' },
      after: { t: '彼は風のごとく走った。', r: 'かれ わ かぜ の ごとく はしった。', e: 'He ran like the wind.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + ごとく', example: '風のごとく' },
        { attachesTo: 'verb-plain', rule: 'Verb plain + ごとく (が in a few old phrases)', example: '前に述べたごとく' }
      ],
      examples: [
        { t: 'その男は、風のごとく現れ、風のごとく去っていった。', r: 'その おとこ わ、 かぜ の ごとく あらわれ、 かぜ の ごとく さって いった。', e: 'The man appeared like the wind and left like the wind.' },
        { t: '光陰矢のごとしと言うが、この一年も瞬く間に過ぎた。', r: 'こういん や の ごとし と いう が、 この いちねん も またたく ま に すぎた。', e: 'They say time flies like an arrow, and this year too passed in a flash.' },
        { t: '彼は子供のごとく泣いた。', r: 'かれ わ こども の ごとく ないた。', e: 'He wept like a child.' },
        { t: 'ケンは水を得た魚のごとく、生き生きと話し始めた。', r: 'けん わ みず お えた さかな の ごとく、 いきいき と はなしはじめた。', e: 'Ken began to speak with vigour, like a fish that has found water.' }
      ],
      mistakes: [
        { wrong: 'ケン、君は風のごとく走るね。(chatting to a friend)', right: 'ケン、君は風のように走るね。', why: 'ごとく is for speeches and written prose. In a chat with a friend, use ように.' },
        { wrong: '彼は風にごとく走った。', right: '彼は風のごとく走った。', why: 'ごとく follows a noun with の, as ように does.' }
      ],
      patterns: ['ごとく', 'ごとし']
    },
    {
      slug: 'gotoki',
      title: '〜ごとき',
      pattern: 'Noun + の + ごとき + Noun',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Like": the old ような, before a noun.',
      explanation: `You are describing a runner's speed in a eulogy. 風のごとく走った worked, but now you want to hang the comparison on a noun: the speed itself. 風のごとく速さ is wrong, because ごとく describes a verb and cannot sit before a noun.

You know **ごとく** from the last lesson: 風のごとく走った. Change the ending to **ごとき**, and the same comparison sits in front of a noun: 風のごとき速さで走った. "He ran with a speed like the wind." ごとき is the old ような, the same way ごとく is the old ように: same word, one ending for the verb, another for the noun.

The shape is the one you know from ような: noun の ごとき noun. 夢のごとき時間, 矢のごとき鋭さ. Like ような, it can also give an example: 前述のごとき問題, "problems such as those described above".

You still keep the grand, stiff voice. Nobody says 夢のごとき時間 in a shop.

Now you can describe a noun with the literary "like", and read "such as" in a formal report.`,
      nuance: 'ごとき before a noun is the written ような. Its three shapes are ごとく (verb), ごとき (noun) and ごとし (end of a sentence, mostly in proverbs). The dictionary lists ごとし as an old auxiliary and the others as its forms.',
      buildsOn: 'gotoku',
      bridge: 'ごとく describes a verb. ごとき is the same word before a noun, the old ような.',
      before: { t: '彼は風のごとく走った。', r: 'かれ わ かぜ の ごとく はしった。', e: 'He ran like the wind.' },
      after: { t: '彼は風のごとき速さで走った。', r: 'かれ わ かぜ の ごとき はやさ で はしった。', e: 'He ran with a speed like the wind.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + ごとき + noun', example: '風のごとき速さ' }
      ],
      examples: [
        { t: '彼女の言葉は、矢のごとき鋭さで胸に刺さった。', r: 'かのじょ の ことば わ、 や の ごとき するどさ で むね に ささった。', e: 'Her words pierced my chest with a sharpness like an arrow.' },
        { t: 'あの島で過ごした日々は、夢のごとき時間だった。', r: 'あの しま で すごした ひび わ、 ゆめ の ごとき じかん だった。', e: 'The days I spent on that island were a time like a dream.' },
        { t: 'この問題は、前述のごとき事情から生じたものである。', r: 'この もんだい わ、 ぜんじゅつ の ごとき じじょう から しょうじた もの で ある。', e: 'This problem arose from circumstances such as those described above.' },
        { t: 'やまだ先生は、嵐のごとき拍手で迎えられた。', r: 'やまだ せんせい わ、 あらし の ごとき はくしゅ で むかえられた。', e: 'Professor Yamada was greeted with a storm of applause.' }
      ],
      mistakes: [
        { wrong: '彼は風のごとき走った。', right: '彼は風のごとく走った。', why: 'ごとき sits before a noun. In front of a verb, use ごとく.' },
        { wrong: '風のごとくの速さで走った。', right: '風のごとき速さで走った。', why: 'Before a noun, the word is ごとき, not ごとく plus の.' }
      ],
      patterns: ['ごとき']
    },
    {
      slug: 'gotoki-belittling',
      title: '〜ごとき (belittling)',
      pattern: 'Noun + ごとき',
      category: 'expression',
      meaningShort: '"The likes of": ごとき straight after a person belittles, others or oneself.',
      explanation: `Ken has lost three matches in a row, and a rival sneers that he could never beat him. Or a young colleague is asked to give advice to the director and bows: it is not a thing for someone like me. The same little word can carry both feelings.

You know **ごとき** from the last lesson: 風のごとき速さ. There, の came before it and it compared. Now take the の away and put ごとき straight after a person or a thing: **ケンごとき**, **私ごとき**. It no longer compares. It says "the likes of", with a low opinion of whoever comes before it.

About another person, it is a sneer: ケンごときに負けるはずがない, "there is no way I would lose to the likes of Ken". About yourself, it is humble, almost to the point of bowing: 私ごときが口を出すことではございませんが. "It is not for the likes of me to speak, but ..."

Because it can wound, use it with care. Aim it at yourself in a formal speech, or put it in the mouth of a fictional character. Never aim it at a person you respect.

Now you can read the sneer in a novel, and say a humble line with proper grace.`,
      nuance: 'The same ごとき has a comparing job (風のごとき) and a belittling job (私ごとき). You tell them apart by the の. Belittling is only natural in two settings: running yourself down in a formal or polite register, and sneering in a rude one. If the person is someone you respect, do not use it.',
      buildsOn: 'gotoki',
      bridge: 'Put ごとき straight after a person and it stops comparing and starts belittling: "the likes of". About yourself, it is humble.',
      before: { t: '私にはできません。', r: 'わたし に わ できません。', e: 'I cannot do it.' },
      after: { t: '私ごときにはできません。', r: 'わたし ごとき に わ できません。', e: 'The likes of me cannot do it.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ごとき(+ particle)', example: '私ごときが' }
      ],
      examples: [
        { t: '私ごときが口を出すのは失礼ですが、一言言わせてください。', r: 'わたし ごとき が くち お だす の わ しつれい です が、 ひとこと いわせて ください。', e: 'It is rude for the likes of me to speak up, but please let me say one word.' },
        { t: 'ケンごときに負けるはずがない。', r: 'けん ごとき に まける はず が ない。', e: 'There is no way I would lose to the likes of Ken.' },
        { t: '政治家ごときに、市民の生活が分かるはずもない。', r: 'せいじか ごとき に、 しみん の せいかつ が わかる はず も ない。', e: 'The likes of politicians cannot possibly understand how the people live.' },
        { t: '私ごときの意見を聞いてくださって、ありがとうございます。', r: 'わたし ごとき の いけん お きいて くださって、 ありがとう ございます。', e: 'Thank you for hearing out the views of the likes of me.' }
      ],
      mistakes: [
        { wrong: '私のごときにはできません。', right: '私ごときにはできません。', why: 'To belittle, ごとき attaches straight to the noun. With の it is the comparing ごとき.' },
        { wrong: 'すずき先生ごときが、私を助けてくださった。(you are grateful)', right: 'すずき先生が、私を助けてくださった。', why: 'ごとき after another person belittles them. Never use it about someone you respect.' }
      ],
      patterns: []
    },
    {
      slug: 'ka-no-gotoku',
      title: '〜かのごとく',
      pattern: 'Plain form + かのごとく',
      category: 'expression',
      register: 'written',
      meaningShort: '"As though": comparing an act with a whole imagined situation.',
      explanation: `After a meeting that went badly, a man walks in the next morning and sits down as if nothing had happened. A writer wants to capture that coolness in one line. 子供のごとく works for a noun, but here the comparison is a whole situation: as if nothing had happened.

You know **ごとく** from this chapter: 彼は子供のごとく泣いた. There it follows a noun with の. To compare with a full imagined situation, close the clause with **か** first, then add の and ごとく: 何も知らないかのごとく話した. "He spoke as though he knew nothing." It is the old dress of かのように, which you met at N2. The pair has to change more than one word, because the thing compared has grown from a noun into a whole situation.

The clause before か takes the plain form: 何も知らない, 何もなかった, 夢を見ている. A noun takes である: 自分が被害者であるかのごとく. Before a noun, change ごとく to ごとき: 何もなかったかのごとき顔.

It is common in news features, essays and novels, to describe someone who behaves as if the facts were different.

Now you can describe a man acting as if something were true, in the voice of a novel.`,
      nuance: 'かのごとく says the behaviour looks as if something were true, whether or not it is. It often carries a hint that it is not. Before a noun, it is かのごとき. かのように is the plainer, spoken partner.',
      buildsOn: 'gotoku',
      bridge: 'ごとく follows a noun with の. To compare with a whole imagined situation, close the clause with か first: "as though". It is かのように in its old dress.',
      before: { t: '彼は子供のごとく泣いた。', r: 'かれ わ こども の ごとく ないた。', e: 'He wept like a child.' },
      after: { t: '彼は何も知らないかのごとく話した。', r: 'かれ わ なにも しらない か の ごとく はなした。', e: 'He spoke as though he knew nothing.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain form + かのごとく', example: '知らないかのごとく' },
        { attachesTo: 'noun', rule: 'Noun + である + かのごとく', example: '被害者であるかのごとく' }
      ],
      examples: [
        { t: '翌朝、部長は何事もなかったかのごとく、席に着いた。', r: 'よくあさ、 ぶちょう わ なにごと も なかった か の ごとく、 せき に ついた。', e: 'The next morning, the manager took his seat as though nothing had happened.' },
        { t: 'マリアは長い夢から覚めたかのごとく、ゆっくりと目を開けた。', r: 'まりあ わ ながい ゆめ から さめた か の ごとく、 ゆっくり と め お あけた。', e: 'Maria slowly opened her eyes, as though waking from a long dream.' },
        { t: '彼はすべてを知っているかのごとく語ったが、実は何も知らなかった。', r: 'かれ わ すべて お しって いる か の ごとく かたった が、 じつ わ なにも しらなかった。', e: 'He spoke as though he knew everything, but in fact he knew nothing.' },
        { t: 'その男は、まるで自分が被害者であるかのごとく振る舞った。', r: 'その おとこ わ、 まるで じぶん が ひがいしゃ で ある か の ごとく ふるまった。', e: 'The man behaved as though he himself were the victim.' }
      ],
      mistakes: [
        { wrong: '何も知らないのごとく話した。', right: '何も知らないかのごとく話した。', why: 'To compare with a whole clause, put か before のごとく. ない cannot take の directly.' },
        { wrong: '何もなかったかのごとく顔で席に着いた。', right: '何もなかったかのごとき顔で席に着いた。', why: 'Before a noun, ごとく becomes ごとき.' }
      ],
      patterns: ['かのごとく', 'かのごとき']
    }
  ]
}

export default chapter
