import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 13,
  title: 'Even if, even though',
  arc: 'You can say "if". You can\'t yet say that it makes no difference.',
  lessons: [
    {
      slug: 'temo',
      title: '〜ても',
      pattern: 'Verb-て / い-adjective くて / Noun で + も',
      category: 'conjunction',
      meaningShort: '"Even if": the condition that does not matter.',
      explanation: `It might rain on Saturday. You are going to the match anyway, and you want to say that the weather makes no difference.

You have been saying this since N5, in 行ってもいいです. You learnt it as one chunk, "you may go". Open it up and it was "even if you go, it is fine" all along. Add **も** to the て-form and you have the idea on its own: 雨が降っても、行きます. "Even if it rains, I will go." Take いい away, and ても can lead to any ending you like. The same goes for なくてもいい, "even if you do not do it, it is fine": that was ても after the negative.

い-adjectives swap い for くても (高くても), and nouns and な-adjectives take でも (学生でも, きらいでも). Compare たら: 雨が降ったら、行きません makes the rain decide. ても says it decides nothing.

Now you can say that a condition does not change anything.`,
      nuance: 'ても is about a condition that may or may not hold. For something that has really happened and surprises you, use のに, which comes shortly.',
      buildsOn: 'n5:te-mo-ii',
      bridge: '〜てもいい was "even if you do, it\'s fine" all along. Take いい away and ても can lead to any ending: "even if".',
      before: { t: '高くてもいいです。', r: 'たかく て も いい です。', e: 'It is fine even if it is expensive.' },
      after: { t: '高くても、買います。', r: 'たかく て も、 かいます。', e: 'Even if it is expensive, I will buy it.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て-form + も', example: '降っても' },
        { attachesTo: 'i-adjective', rule: 'い-adjective: い → くても', example: '高くても' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + でも', example: '学生でも' }
      ],
      examples: [
        { t: '雨が降っても、行きます。', r: 'あめ が ふって も、 いきます。', e: 'Even if it rains, I will go.' },
        { t: '高くても、わたしは買います。', r: 'たかく て も、 わたし わ かいます。', e: 'Even if it is expensive, I will buy it.' },
        { t: 'きらいでも、食べなければなりません。', r: 'きらい で も、 たべなければ なりません。', e: 'Even if you dislike it, you must eat it.' },
        { t: 'あした休みでも、早く起きます。', r: 'あした やすみ で も、 はやく おきます。', e: 'Even if tomorrow is a day off, I will get up early.' }
      ],
      mistakes: [
        { wrong: '雨が降ったら、行きます。(you will go rain or shine)', right: '雨が降っても、行きます。', why: 'たら makes rain the condition for going. If the rain makes no difference, say ても.' },
        { wrong: '高いても、買います。', right: '高くても、買います。', why: 'An い-adjective swaps い for く before ても.' }
      ],
      patterns: []
    },
    {
      slug: 'gimonshi-temo',
      title: '疑問詞 + ても',
      pattern: 'Question word + て-form + も',
      category: 'conjunction',
      meaningShort: '"No matter what, who, where, how": every case at once.',
      explanation: `You have a cough. You have tried this medicine and that one, and none of it works. You want to say that it makes no difference which one you take.

You know 薬を飲んでも、治りません. "Even if I take the medicine, I do not get well." One condition, and it does not matter. But the problem is bigger: no condition matters. Put a question word where the thing was, and you cover them all. 何を飲んでも、治りません. "No matter what I take, I do not get well." 何, だれ, どこ, いつ, どれ and いくら all work like this.

The question word does not ask a question here. It stands for "any one you could name", and ても says none of them matters. The second half is usually negative, or an unwelcome fact: 何度聞いても、分かりません. "However many times I ask, I do not understand."

Now you can say that no choice and no number changes the result.`,
      nuance: '何度 is "however many times". いくら and どんなに are "however much". The second half is often negative, because the point is usually that effort fails to change things.',
      buildsOn: 'temo',
      bridge: 'Add a question word and ても covers every case: "no matter what, who, where, how many".',
      before: { t: '薬を飲んでも、治りません。', r: 'くすり お のんで も、 なおりません。', e: 'Even if I take medicine, I do not get well.' },
      after: { t: '何を飲んでも、治りません。', r: 'なに お のんで も、 なおりません。', e: 'No matter what I take, I do not get well.' },
      formations: [
        { attachesTo: 'question-word', rule: 'Question word + (particle) + て-form + も', example: '何を飲んでも' }
      ],
      examples: [
        { t: '何を飲んでも、治りません。', r: 'なに お のんで も、 なおりません。', e: 'No matter what I take, I do not get well.' },
        { t: 'どこへ行っても、人が多いです。', r: 'どこ え いって も、 ひと が おおい です。', e: 'Wherever I go, there are lots of people.' },
        { t: 'だれに聞いても、分かりません。', r: 'だれ に きいて も、 わかりません。', e: 'No matter who I ask, I cannot find out.' },
        { t: 'いくら練習しても、上手になりません。', r: 'いくら れんしゅうして も、 じょうず に なりません。', e: 'However much I practise, I do not get good.' }
      ],
      mistakes: [
        { wrong: '何を飲んで、治りません。(no matter what you take)', right: '何を飲んでも、治りません。', why: 'The question word on its own does not make "no matter". You still need ても after the て-form.' },
        { wrong: 'いくら高いても、買います。', right: 'いくら高くても、買います。', why: 'The い-adjective is still 高くても, with a question word in front.' }
      ],
      patterns: []
    },
    {
      slug: 'noni-although',
      title: '〜のに (although)',
      pattern: 'Plain form + のに',
      category: 'conjunction',
      meaningShort: '"Although": a known fact, and a surprising result.',
      explanation: `You took the medicine, on time, every day. It has not worked, and you want to say how unfair that is.

You know 薬を飲んでも、治りません. ても imagines a condition. You do not know yet whether you will take the medicine or not, and you are saying the result will be the same either way. But now you did take it, and the result is the one you did not want. That is a real, known fact, and the next fact surprises or disappoints you. That is **のに**: 薬を飲んだのに、治りません. "Although I took the medicine, I have not got better."

のに follows the plain form. A noun or a な-adjective takes な before it: 春なのに、さむいです, "although it is spring, it is cold". The feeling is part of the word. It carries surprise, disappointment or a complaint.

Now you can say that something happened and the result went the wrong way. Because the second half is a result you did not want, it cannot be a request, an invitation or a plan of your own.`,
      nuance: 'のに always has a little feeling in it. For a plain contrast with no surprise, the next lesson gives you けれど. Do not use のに when the second half is a request, an invitation or a decision of yours.',
      buildsOn: 'temo',
      bridge: 'ても is imagined or general. のに is a real, known fact, and the result surprises or disappoints you. Nouns and な-adjectives take な before it. No request can follow.',
      before: { t: '薬を飲んでも、治りません。', r: 'くすり お のんで も、 なおりません。', e: 'Even if I take medicine, I do not get well.' },
      after: { t: '薬を飲んだのに、治りません。', r: 'くすり お のんだ のに、 なおりません。', e: 'Although I took medicine, I have not got well.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + のに', example: '飲んだのに' },
        { attachesTo: 'i-adjective', rule: 'い-adjective + のに', example: '高いのに' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + な + のに', example: '春なのに' }
      ],
      examples: [
        { t: 'たくさん練習したのに、まだ上手じゃありません。', r: 'たくさん れんしゅう した のに、 まだ じょうず じゃ ありません。', e: 'Although I practised a lot, I am still not good.' },
        { t: '春なのに、さむいです。', r: 'はる な のに、 さむい です。', e: 'Although it is spring, it is cold.' },
        { t: 'ケンさんは元気なのに、休みました。', r: 'けん さん わ げんき な のに、 やすみました。', e: 'Although Ken is well, he took a day off.' },
        { t: '高かったのに、あまりおいしくありませんでした。', r: 'たかかった のに、 あまり おいしく ありませんでした。', e: 'Although it was expensive, it was not very good.' }
      ],
      mistakes: [
        { wrong: 'あした雨が降るのに、行きます。(you only think it may rain)', right: 'あした雨が降っても、行きます。', why: 'のに needs a fact that is already real. For something you only imagine, use ても.' },
        { wrong: '春のに、さむいです。', right: '春なのに、さむいです。', why: 'A noun or a な-adjective takes な before のに.' }
      ],
      patterns: ['のに']
    },
    {
      slug: 'keredo',
      title: '〜けれど / 〜けれども',
      pattern: 'Sentence + けれど / けれども',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"But": けど said in full, a little more careful.',
      explanation: `You are writing a short message to your teacher. The first half says something good, the second says something that has to be raised, and you want to join them with "but". けど feels too casual for the page.

You know 高いけど、買います. けど is the worn-down form of a longer word. Say the word in full and you have **けれど**, and its longest form **けれども**. They are the same word, in the same place, straight after the first half: 高いけれど、買います. Nothing else changes. けれど and けれども sound careful, so they suit a letter, a talk to someone senior, or a polite request.

Compare のに from the last lesson. のに carries a complaint, because the fact surprised you. けれど carries no complaint at all. It sets two facts side by side, and you can go on to decide or ask: 高いけれど、買います.

Now you have the whole ladder from けど to けれども, and a plain "but" for any register.`,
      nuance: 'けれど is the middle step. けれども is the fullest. All three often soften a sentence instead of contrasting: すみませんけれども opens a request and trails off.',
      buildsOn: 'n5:kedo',
      bridge: 'けど is the worn-down form. けれど and けれども are the same word said in full, and sound more careful. Unlike のに, they carry no complaint.',
      before: { t: '高いけど、買います。', r: 'たかい けど、 かいます。', e: 'It is expensive, but I will buy it.' },
      after: { t: '高いけれども、買います。', r: 'たかい けれども、 かいます。', e: 'It is expensive, but I will buy it.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Plain or polite sentence + けれど / けれども', example: '高いけれど' }
      ],
      examples: [
        { t: '日本語はむずかしいけれど、おもしろいです。', r: 'にほんご わ むずかしい けれど、 おもしろい です。', e: 'Japanese is difficult, but it is interesting.' },
        { t: '天気はよくなかったけれど、旅行は楽しかったです。', r: 'てんき わ よく なかった けれど、 りょこう わ たのしかった です。', e: 'The weather was not good, but the trip was fun.' },
        { t: 'マリアさんは来ましたけれど、ケンさんは来ませんでした。', r: 'まりあ さん わ きました けれど、 けん さん わ きませんでした。', e: 'Maria came, but Ken did not.' },
        { t: 'すみませんけれども、ちょっと手伝ってください。', r: 'すみません けれども、 ちょっと てつだって ください。', e: 'Sorry to bother you, but could you give me a hand?' }
      ],
      mistakes: [
        { wrong: '日本語はむずかしいですけど、楽しいです。(in a letter to your teacher)', right: '日本語はむずかしいですけれども、楽しいです。', why: 'けど is the spoken form. In a letter or to someone senior, say the word in full.' },
        { wrong: '高いのに、買います。(a plain "but", nothing surprising)', right: '高いけれど、買います。', why: 'のに carries surprise or a complaint, and cannot lead to your own decision. けれど sets the two facts side by side.' }
      ],
      patterns: ['けれど']
    }
  ]
}

export default chapter
