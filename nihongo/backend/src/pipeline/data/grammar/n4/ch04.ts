import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 4,
  title: 'Thoughts and questions inside sentences',
  arc: 'You can quote what someone said, but you can\'t yet say what you think, or tuck a question inside a sentence.',
  lessons: [
    {
      slug: 'to-omou',
      title: '〜と思う',
      pattern: 'Plain form + と思う',
      category: 'construction',
      register: 'polite',
      meaningShort: 'I think that: marks the content of a thought.',
      explanation: `A friend asks whether you think the book is expensive. You have an opinion, and you want to give it without stating it as a hard fact.

You know やまださんは高いと言いました. The と marks the words someone said. The same と can mark what is in your head. Put a plain form before it and use 思う instead of 言う: 私は高いと思います. "I think it is expensive." The thought sits in front of と, exactly where the quotation sat.

The part before と is always in the plain form, even when the sentence ends in ます. 高いと思います, never 高いですと思います. For a noun or a な-adjective, add だ: 先生だと思います, 上手だと思います. For a verb, use the dictionary form, or a past or negative one: 来ると思います, 来ないと思います.

Now you can soften an opinion and offer a guess, which is what most people want when they talk.`,
      nuance: 'Japanese is careful about whose mind it is. 思います reports your own thought. For someone else, you say 思っています, because you can only observe that another person is thinking.',
      buildsOn: 'n5:to-quotation',
      bridge: 'と marks the words someone said. The same と marks the content of a thought. Use the plain form before it.',
      before: { t: 'やまださんは「高い」と言いました。', r: 'やまだ さん わ 「 たかい 」 と いいました。', e: 'Ms Yamada said "it is expensive".' },
      after: { t: '私は高いと思います。', r: 'わたし わ たかい と おもいます。', e: 'I think it is expensive.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + と思う', example: '来ると思います' },
        { attachesTo: 'i-adj', rule: 'い-adjective + と思う', example: '高いと思います' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + と思う', example: '上手だと思います' }
      ],
      examples: [
        { t: 'この本はおもしろいと思います。', r: 'この ほん わ おもしろい と おもいます。', e: 'I think this book is interesting.' },
        { t: 'あしたは雨がふると思います。', r: 'あした わ あめ が ふる と おもいます。', e: 'I think it will rain tomorrow.' },
        { t: 'マリアさんは日本語が上手だと思います。', r: 'まりあ さん わ にほんご が じょうず だ と おもいます。', e: 'I think Maria is good at Japanese.' },
        { t: 'ケンさんは来ないと思います。', r: 'けん さん わ こ ない と おもいます。', e: 'I do not think Ken will come.' }
      ],
      mistakes: [
        { wrong: 'この本は高いですと思います。', right: 'この本は高いと思います。', why: 'The thought before と stays plain. です is left off, even when 思います is polite.' },
        { wrong: 'マリアさんは上手と思います。', right: 'マリアさんは上手だと思います。', why: 'After a noun or a な-adjective, だ stays before と.' }
      ],
      patterns: ['と思います', 'と思う']
    },
    {
      slug: 'tte',
      title: '〜って (casual と)',
      pattern: 'Plain form + って',
      category: 'particle',
      register: 'casual',
      meaningShort: 'The casual way to say the quoting と.',
      explanation: `You are telling a friend what Ms Yamada said, and you are speaking quickly. やまださんは来ると言いました sounds as if you are reading from a report.

You know the quoting と. Between friends the と often turns into **って**. Nothing else changes. The plain form stays before it, and 言う stays after: やまださんは来るって言いました. "Ms Yamada said she would come." Where the と was, って now stands.

って is only for talk. In writing, in a report or a formal speech, keep と. And って is not only a spoken version of と: it is also what people say for "I hear that", but you do not need that use yet.

Now you can pass on what someone said in the relaxed way that Japanese friends do.`,
      nuance: 'って is a speaking habit. Use it with friends, and keep と in anything written. The sentence around it can still be polite: やまださんは来るって言っていました is fine to a colleague.',
      buildsOn: 'n5:to-quotation',
      bridge: 'In conversation the quoting と is usually said って. Nothing else changes.',
      before: { t: 'やまださんは来ると言いました。', r: 'やまだ さん わ くる と いいました。', e: 'Ms Yamada said she would come.' },
      after: { t: 'やまださんは来るって言いました。', r: 'やまだ さん わ くる って いいました。', e: 'Ms Yamada said she would come.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + って + 言う', example: '来るって言った' }
      ],
      examples: [
        { t: 'ケンは、あした来るって言った。', r: 'けん わ、 あした くる って いった。', e: 'Ken said he would come tomorrow.' },
        { t: 'マリアは行かないって言った。', r: 'まりあ わ いか ない って いった。', e: 'Maria said she would not go.' },
        { t: 'すずきさんは、ここはしずかだって言いました。', r: 'すずき さん わ、 ここ わ しずか だ って いいました。', e: 'Mr Suzuki said it is quiet here.' },
        { t: 'アンナは、日本語はむずかしいって言った。', r: 'あんな わ、 にほんご わ むずかしい って いった。', e: 'Anna said Japanese is difficult.' }
      ],
      mistakes: [
        { wrong: 'レポートに、むずかしいって書きました。(in a school report)', right: 'レポートに、むずかしいと書きました。', why: 'って is the spoken と. In writing, keep と.' }
      ],
      patterns: ['って言いました', 'って言った']
    },
    {
      slug: 'to-iu',
      title: '〜という (called)',
      pattern: 'Name + という + Noun',
      category: 'construction',
      register: 'polite',
      meaningShort: 'A noun with a name: a food called おにぎり.',
      explanation: `You are telling a friend about a person you met, and you only know the name. You want to say "a man called Mr Suzuki", without a long sentence.

You know この食べ物は「おにぎり」と言います, which says what a food is called. The と is quoting the name, and 言う says it. Now put the quoted name straight before the noun it belongs to, with the plain **いう**: おにぎりという食べ物. "A food called おにぎり." The name has become a label that hangs on the noun.

It is the same と, with a bare いう in front of a noun. This is a plain verb before a noun, the way you learned in N5 for any modifying clause. In the sentence it sounds like ordinary description: これはおにぎりという食べ物です. "This is a food called onigiri."

Now you can introduce a person, a shop or a place by name, when the listener may not know it yet.`,
      nuance: 'という names something that the listener may not know yet. Using it about something obviously familiar sounds distancing, as if you doubt they have heard of it.',
      buildsOn: 'n5:to-quotation',
      bridge: 'と言います tells you what something is called. Put という in front of a noun and the name becomes a label for it.',
      before: { t: 'この食べ物は「おにぎり」と言います。', r: 'この たべもの わ 「 おにぎり 」 と いいます。', e: 'This food is called onigiri.' },
      after: { t: 'これはおにぎりという食べ物です。', r: 'これ わ おにぎり と いう たべもの です。', e: 'This is a food called onigiri.' },
      formations: [
        { attachesTo: 'noun', rule: 'Name + という + Noun', example: 'おにぎりという食べ物' }
      ],
      examples: [
        { t: 'きむらさんという人から電話がありました。', r: 'きむら さん と いう ひと から でんわ が ありました。', e: 'There was a phone call from a person called Ms Kimura.' },
        { t: 'ケンさんという人を知っていますか。', r: 'けん さん と いう ひと お しって います か。', e: 'Do you know a person called Ken?' },
        { t: 'すずきさんという先生が来ました。', r: 'すずき さん と いう せんせい が きました。', e: 'A teacher called Mr Suzuki came.' },
        { t: '「すみません」ということばは、よく使います。', r: '「 すみません 」 と いう ことば わ、 よく つかいます。', e: 'People use the word "sumimasen" a lot.' }
      ],
      mistakes: [
        { wrong: 'これはおにぎりと言います食べ物です。', right: 'これはおにぎりという食べ物です。', why: 'Before a noun the verb is the plain いう. 言います is for the end of a sentence.' }
      ],
      patterns: ['という']
    },
    {
      slug: 'gimonshi-ka',
      title: '疑問詞 + か (a question inside a sentence)',
      pattern: 'Question word + plain form + か',
      category: 'construction',
      register: 'polite',
      meaningShort: 'A question tucked inside a bigger sentence.',
      explanation: `A friend asks when Ms Yamada is coming. You do not know. You want to say "I don't know when she is coming", and the question has to go inside the sentence.

You know やまださんはいつ来ますか. The か makes it a question, and the question ends the sentence. To put it inside, the question loses ます and goes plain, and か stays on the end: やまださんがいつ来るか. This whole piece is now like a noun, and a bigger sentence can use it: やまださんがいつ来るか分かりません. "I don't know when Ms Yamada is coming." Inside a sentence, the は of the question becomes が, as in every clause you have put inside another since N5.

The question word stays where it was: いつ, どこ, だれ, 何. A verb goes into its plain form. In the past it is 食べたか, and in the negative 食べないか. A noun or a な-adjective drops the だ before か, so it is 駅がどこか分かりません, and that どこか looks exactly like the "somewhere" you know from N5. The words around it decide which one it is.

Now you can say what you know or do not know about a question: who, when, where, how much.`,
      nuance: 'The same pattern works with other verbs of knowing and asking: 知りません, 聞きます, 教えてください. After 分かる, 知る and 聞く, the inside question is the object.',
      buildsOn: 'n5:ka-question',
      bridge: 'A question keeps its か but goes into the plain form, and then it can sit inside a bigger sentence: "I don\'t know when ...".',
      before: { t: 'やまださんはいつ来ますか。', r: 'やまだ さん わ いつ きます か。', e: 'When is Ms Yamada coming?' },
      after: { t: 'やまださんがいつ来るか分かりません。', r: 'やまだ さん が いつ くる か わかりません。', e: 'I don\'t know when Ms Yamada is coming.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Question word + plain verb + か', example: 'いつ来るか' },
        { attachesTo: 'noun', rule: 'Question word + noun / な-adjective (no だ) + か', example: 'どこか' }
      ],
      examples: [
        { t: 'ケンさんがいつ来るか分かりません。', r: 'けん さん が いつ くる か わかりません。', e: 'I don\'t know when Ken is coming.' },
        { t: 'マリアさんが何を食べたか知りません。', r: 'まりあ さん が なに お たべた か しりません。', e: 'I don\'t know what Maria ate.' },
        { t: 'だれが来るか知っていますか。', r: 'だれ が くる か しって います か。', e: 'Do you know who is coming?' },
        { t: '駅がどこか分かりません。', r: 'えき が どこ か わかりません。', e: 'I don\'t know where the station is.' }
      ],
      mistakes: [
        { wrong: 'ケンさんがいつ来ますか分かりません。', right: 'ケンさんがいつ来るか分かりません。', why: 'Inside a sentence the question goes plain: 来る, not 来ます.' },
        { wrong: '駅がどこですか分かりません。', right: '駅がどこか分かりません。', why: 'Inside a sentence ですか drops to か, with no です or だ.' }
      ],
      patterns: ['るか分かりません', 'たか知りません', 'るか知って']
    },
    {
      slug: 'ka-dou-ka',
      title: '〜かどうか',
      pattern: 'Plain form + かどうか',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Whether or not: a yes or no question inside a sentence.',
      explanation: `You are not sure that Ken will come, and nobody else is sure either. There is no question word, because the question is only "yes or no". You still want to say "I don't know whether he is coming".

You know ケンさんがいつ来るか分かりません. The question word いつ gives the question its shape: the answer is a time. Take the word away and nothing is left to ask about except yes or no. Then the inside question needs a longer ending: **かどうか**. ケンさんが来るかどうか分かりません. "I don't know whether Ken will come (or not)."

かどうか works like "whether or not". You can learn it as one piece. The word before it stays plain, with だ dropped after a noun: あしたは雨かどうか.

A question word brings its own shape, so it does not need どうか: いつ来るか is complete. A yes or no question needs かどうか.

Now you can say whether something is true, and not only when, where and what.`,
      nuance: 'In relaxed speech the どうか is often left out: 来るか分かりません can also mean "I don\'t know whether he is coming". かどうか is the clear, complete form.',
      buildsOn: 'gimonshi-ka',
      bridge: 'An inside question with a question word ends in か. With no question word it ends in かどうか: "whether or not".',
      before: { t: 'ケンさんがいつ来るか分かりません。', r: 'けん さん が いつ くる か わかりません。', e: 'I don\'t know when Ken is coming.' },
      after: { t: 'ケンさんが来るかどうか分かりません。', r: 'けん さん が くる か どう か わかりません。', e: 'I don\'t know whether Ken is coming.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + かどうか', example: '来るかどうか' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective (no だ) + かどうか', example: '雨かどうか' }
      ],
      examples: [
        { t: 'マリアさんが来るかどうか分かりません。', r: 'まりあ さん が くる か どう か わかりません。', e: 'I don\'t know whether Maria is coming.' },
        { t: 'この本がおもしろいかどうか知りません。', r: 'この ほん が おもしろい か どう か しりません。', e: 'I don\'t know whether this book is interesting.' },
        { t: 'あしたは雨かどうか分かりません。', r: 'あした わ あめ か どう か わかりません。', e: 'I don\'t know whether it will rain tomorrow.' },
        { t: 'あした学校が休みかどうか、先生に聞きました。', r: 'あした がっこう が やすみ か どう か、 せんせい に ききました。', e: 'I asked the teacher whether school is closed tomorrow.' }
      ],
      mistakes: [
        { wrong: 'ケンさんがいつ来るかどうか分かりません。', right: 'ケンさんがいつ来るか分かりません。', why: 'いつ already supplies the question. かどうか is for yes or no, with no question word.' },
        { wrong: 'ケンさんが来るどうか分かりません。', right: 'ケンさんが来るかどうか分かりません。', why: 'The か comes first: か and どうか make かどうか.' }
      ],
      patterns: ['かどうか']
    }
  ]
}

export default chapter
