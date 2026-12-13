import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 28,
  title: 'Small endings',
  arc: 'N3 gave you がち, っぽい, 気味 and だらけ. Two more word endings say how something looks and how it is done.',
  lessons: [
    {
      slug: 'ge',
      title: '〜げ',
      pattern: 'い-adjective stem / な-adjective + げ',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"With an air of": a feeling you can see on a person.',
      explanation: `You are writing a story. A woman sits alone at the window, and you want the reader to see that she is sad. 悲しそうに笑った is right, but it is the voice of a spoken report: she looked sad, as far as one can tell. A story wants something softer.

You know **そう** from N4: it says how something looks. 彼女は悲しそうに笑った. **げ** does the same job for a feeling, with the colour of writing. 彼女は悲しげに笑った, "she smiled with an air of sadness". げ is an old word for "appearance". It joins to the stem of the adjective: 悲しい becomes 悲し, then げ. A な-adjective keeps its stem: 不安, then げ.

Then げ behaves like a な-adjective itself. 悲しげな顔 before a noun, 悲しげに as an adverb. It is for people, and for feelings you can read on a face or in a voice. It is the language of novels, essays and news features.

You can now describe the feeling that someone's face gives off, in the voice of a writer.`,
      nuance: 'げ is mostly about people and their feelings: 悲しげ, 得意げ, 不安げ, さびしげ. It is literary where そう is ordinary. For the look of things or food, そう is the word: おいしそう, not おいしげ. たい also takes げ: 言いたげ, "as if wanting to say".',
      buildsOn: 'n4:sou-appearance',
      bridge: 'そう: it looks that way. げ on a feeling word: the person has an air of it. More literary, and mostly about people.',
      before: { t: '彼女は悲しそうに笑った。', r: 'かのじょ わ かなしそう に わらった。', e: 'She smiled, looking sad.' },
      after: { t: '彼女は悲しげに笑った。', r: 'かのじょ わ かなしげ に わらった。', e: 'She smiled with an air of sadness.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective stem + げ', example: '悲しげ' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + げ', example: '不安げ' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + たげ', example: '言いたげ' }
      ],
      examples: [
        { t: '彼は悲しげな顔で、窓の外を見ていた。', r: 'かれ わ かなしげ な かお で、 まど の そと お みて いた。', e: 'He was looking out of the window with a sad face.' },
        { t: '彼は得意げに、自分の作品を見せた。', r: 'かれ わ とくいげ に、 じぶん の さくひん お みせた。', e: 'He showed off his work with a proud air.' },
        { t: '彼女は何か言いたげに、こちらを見た。', r: 'かのじょ わ なにか いいたげ に、 こちら お みた。', e: 'She looked at me as if she wanted to say something.' },
        { t: '老人は不安げに、周りを見回した。', r: 'ろうじん わ ふあんげ に、 まわり お みまわした。', e: 'The old man looked around uneasily.' }
      ],
      mistakes: [
        { wrong: 'この料理はおいしげだ。(you can see that the dish looks delicious)', right: 'この料理はおいしそうだ。', why: 'げ is for a feeling on a person. For how a thing looks, そう is the word.' },
        { wrong: '彼女は悲しいげに笑った。', right: '彼女は悲しげに笑った。', why: 'げ joins to the stem. Drop the い of the adjective before it.' }
      ],
      patterns: ['げに', 'げな']
    },
    {
      slug: 'buri-manner',
      title: '〜ぶり / 〜っぷり (manner)',
      pattern: 'Verb ます-stem / Noun + ぶり / っぷり',
      category: 'auxiliary',
      meaningShort: '"The way someone does it": a manner others can see.',
      explanation: `You watch your colleague handle a difficult customer. She is calm and patient. You want to praise how she works, and not the work itself. 彼女の仕事は上手だ is about the result. What you saw was a manner.

You know **方** from N4, which turns a verb into its method: 話し方, "how to speak". It is the way of doing it, a thing you can teach. **ぶり** is the manner as others see it: 話しぶり, "the way someone speaks, as it shows". 彼の話しぶりから、怒っていることがわかった, "from the way he spoke, I could tell he was angry".

This is a shift of job, not a swap of form: 方 was a method, ぶり is a manner seen from outside. It is also not the ぶり you met at N3 in 三年ぶり, which measures a gap in time: same sound, different word. It joins the ます-stem of a verb, or a noun: 働きぶり, 仕事ぶり, 生活ぶり. When the feeling is warm and lively, it becomes っぷり: 食べっぷり, 飲みっぷり, "the way he eats, with gusto".

You can now speak about how a person acts, and what the way they act tells you.`,
      nuance: 'ぶり describes how someone does something, as seen from outside: 働きぶり, 仕事ぶり, 話しぶり. っぷり is lively, and it follows a few verbs, like 食べっぷり and 飲みっぷり. It is usually used for praise or for drawing a conclusion. 方 is the method you could learn. ぶり is the manner you observe.',
      buildsOn: 'n4:kata',
      bridge: '〜方 is the method of doing. 〜ぶり is the manner as others see it. This is not the ぶり of 三年ぶり, which measures a gap in time.',
      before: { t: '彼の話し方はおもしろい。', r: 'かれ の はなしかた わ おもしろい。', e: 'The way he talks is interesting.' },
      after: { t: '彼の話しぶりから、怒っていることがわかった。', r: 'かれ の はなしぶり から、 おこって いる こと が わかった。', e: 'From the way he spoke, I could tell he was angry.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ぶり', example: '働きぶり' },
        { attachesTo: 'noun', rule: 'Noun + ぶり', example: '仕事ぶり、生活ぶり' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + っぷり (lively)', example: '食べっぷり' }
      ],
      examples: [
        { t: 'マリアさんの働きぶりは、会社でも評判だ。', r: 'まりあ さん の はたらきぶり わ、 かいしゃ で も ひょうばん だ。', e: 'Maria\'s way of working has a good name in the company.' },
        { t: '彼の飲みっぷりに、みんなが驚いた。', r: 'かれ の のみっぷり に、 みんな が おどろいた。', e: 'Everyone was amazed at the way he drank.' },
        { t: '先生の話しぶりから、生徒を大切に思っていることがわかる。', r: 'せんせい の はなしぶり から、 せいと お たいせつ に おもって いる こと が わかる。', e: 'From the way the teacher speaks, you can tell they care about the students.' },
        { t: 'すずきさんの仕事ぶりには、だれもが感心している。', r: 'すずき さん の しごとぶり に わ、 だれ も が かんしん して いる。', e: 'Everyone is impressed by Suzuki\'s way of working.' }
      ],
      mistakes: [
        { wrong: 'この漢字の書きぶりを教えてください。(you are asking how to write it, the method)', right: 'この漢字の書き方を教えてください。', why: '方 is the method you can learn and teach. ぶり is the manner you observe in a person.' },
        { wrong: '彼の話すぶりから、怒っていることがわかった。', right: '彼の話しぶりから、怒っていることがわかった。', why: 'ぶり joins to the ます-stem (話し), not the dictionary form.' }
      ],
      patterns: ['っぷり']
    }
  ]
}

export default chapter
