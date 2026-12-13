import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 9,
  title: 'Only then, and on that basis',
  arc: 'You have "ever since" and "only after". You can\'t yet state it as a principle, or say one step rests on another.',
  lessons: [
    {
      slug: 'te-koso',
      title: '〜てこそ',
      pattern: 'Verb て + こそ',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only by doing that does it count": a principle, not a story.',
      explanation: `You are giving a short speech to new colleagues, and you want to say something you believe: nobody understands what their parents went through until they have children of their own. You can already say it as a story. 親になってはじめて、親の苦労がわかった. That tells what happened to one person, and it ends in the past.

You know **てはじめて** from N3: "only after doing A did I realise B". It looks back at a moment. And you know こそ from N3, the word that picks something out and says "this one, truly". Put こそ straight after the て-form and the two ideas join: **てこそ**. 親になってこそ、親の苦労がわかる. "Only by becoming a parent do you truly understand a parent's hard work."

The sentence has moved from a story to a principle. The ending is usually the plain present, because it is true in general, not once. What follows てこそ is something good, something that has value or meaning: わかる, 意味がある, 身につく. This is the language of speeches, essays and advice, so it lives in writing and in firm, formal speech.

Now you can state what you believe about how things come to be worth something.`,
      nuance: 'てこそ is about worth and truth, so the second half is a positive result. You do not say 「失敗してこそ、会社がつぶれる」. A good result that depends on A is the whole idea. It is written, serious and a little speech-like, so it is rare in casual chat.',
      buildsOn: 'n3:te-hajimete',
      bridge: 'てはじめて tells a story about when it happened. てこそ, with the こそ you know, states a principle: only by doing A does B have meaning.',
      before: { t: '親になってはじめて、親の苦労がわかった。', r: 'おや に なって はじめて、 おや の くろう が わかった。', e: 'Only after I became a parent did I understand a parent\'s hard work.' },
      after: { t: '親になってこそ、親の苦労がわかる。', r: 'おや に なって こそ、 おや の くろう が わかる。', e: 'Only by becoming a parent do you truly understand a parent\'s hard work.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + こそ', example: '経験してこそ' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + であってこそ', example: '健康であってこそ' }
      ],
      examples: [
        { t: '自分で経験してこそ、本当の勉強になる。', r: 'じぶん で けいけん して こそ、 ほんとう の べんきょう に なる。', e: 'Only by experiencing it yourself does it become real learning.' },
        { t: '努力してこそ、夢は実現する。', r: 'どりょく して こそ、 ゆめ わ じつげん する。', e: 'Only through effort do dreams become real.' },
        { t: '使ってこそ、言葉は上達する。', r: 'つかって こそ、 ことば わ じょうたつ する。', e: 'Only by using it does your language improve.' },
        { t: '体が丈夫であってこそ、仕事が続けられる。', r: 'からだ が じょうぶ であって こそ、 しごと が つづけられる。', e: 'Only with a strong body can you keep working.' }
      ],
      mistakes: [
        { wrong: '去年、親になってこそ、親の苦労がわかった。(you are telling what happened to you last year)', right: '去年、親になってはじめて、親の苦労がわかった。', why: 'てはじめて tells a one-time story and can end in the past. てこそ states a general truth.' },
        { wrong: '飲みすぎてこそ、体をこわす。', right: '飲みすぎると、体をこわす。', why: 'てこそ leads to something of value. A bad result is not "only by doing A", so use と.' }
      ],
      // でこそ is kept for the voiced て-forms only (読んでこそ)
      patterns: ['てこそ', 'でこそ']
    },
    {
      slug: 'ue-de',
      title: '〜た上で (after, and on that basis)',
      pattern: 'Verb た + 上で',
      category: 'expression',
      register: 'formal',
      meaningShort: '"After doing A, and based on it": a second step that rests on the first.',
      explanation: `Your manager asks whether you will take a posting abroad. You have not said yes, and you have not said no. You want to say that you will talk it over with your family first, and then give your answer, in the voice of the office.

You know **上に** from earlier in N2: it piles one fact on another. 資料を読んだ上に、話も聞いた. Both things were done, and neither depends on the other. Change the に to で and the same 上 now carries a different job. **た上で** links two actions in order, and the second rests on the first. 資料を読んだ上で、決めた. "I read the material, and on that basis I decided."

This is a shift of job, not a swap of form: the two sentences in the pair are not the same sentence with one word changed. 上に adds. た上で builds. The verb in front is in the た-form, and what follows is usually a decision, a reply or an action that you could not take without the first step. It is the voice of offices, contracts and careful advice.

Now you can say "I will answer once I have looked into it", and sound like someone who does.`,
      nuance: 'た上で is not a bare "after". It says the second step depends on the first, so you cannot use it for two unrelated actions, such as 「食べた上で、寝た」. For a plain "after", use てから or たあとで. A noun can come before it too: 検討の上で, "after consideration".',
      buildsOn: 'ue-ni',
      bridge: '上に piled fact on fact. た上で piles action on action: do A first, then do B standing on its result.',
      before: { t: '資料を読んだ上に、話も聞いた。', r: 'しりょう お よんだ うえ に、 はなし も きいた。', e: 'On top of reading the material, I also listened to the talk.' },
      after: { t: '資料を読んだ上で、決めた。', r: 'しりょう お よんだ うえ で、 きめた。', e: 'I read the material, and on that basis I decided.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + 上で', example: '相談した上で' },
        { attachesTo: 'noun', rule: 'Noun + の + 上で', example: '検討の上で' }
      ],
      examples: [
        { t: '家族と相談した上で、返事をします。', r: 'かぞく と そうだん した うえ で、 へんじ お します。', e: 'I will give my answer after talking it over with my family.' },
        { t: '内容をよく確認した上で、サインしてください。', r: 'ないよう お よく かくにん した うえ で、 さいん して ください。', e: 'Please sign after checking the contents carefully.' },
        { t: 'よく考えた上で、留学を決めた。', r: 'よく かんがえた うえ で、 りゅうがく お きめた。', e: 'I thought it over carefully, and on that basis I decided to study abroad.' },
        { t: '実際に使った上で、買うかどうか決めたい。', r: 'じっさい に つかった うえ で、 かう か どうか きめたい。', e: 'I want to decide whether to buy it after actually using it.' }
      ],
      mistakes: [
        { wrong: '資料を読んだ上で、話も聞いた。(you mean you did both)', right: '資料を読んだ上に、話も聞いた。', why: 'た上で makes the second step rest on the first. To add one more thing and no more, use 上に.' },
        { wrong: '家族と相談する上で、返事をします。(you mean after talking)', right: '家族と相談した上で、返事をします。', why: 'For "after", the verb takes た. With the dictionary form, 上で means something else.' }
      ],
      patterns: ['た上で', 'だ上で']
    },
    {
      slug: 'ue-de-in-doing',
      title: '〜る上で (in doing)',
      pattern: 'Verb (dictionary form) + 上で',
      category: 'expression',
      register: 'formal',
      meaningShort: '"In the course of doing, for the purpose of doing": a condition or a concern.',
      explanation: `You are advising a friend who wants to work in Japan. You want to tell her what matters on the way: she will need to learn polite language. This is not about what comes after one step. It is about the whole stretch of doing it.

You know **た上で** from the last lesson: 相談した上で, "after talking, and on that basis". Take the た off and put the dictionary form in front, and 上で changes its job again. 日本で働く上で、敬語は大切だ. "In working in Japan, polite language matters." Here 上 is a point of view, "in the matter of", and the verb names the activity you are looking at.

The pair is, again, a shift of job and not a swap of form. た上で is a sequence of two actions. る上で frames an activity and says what is important, difficult or necessary in it. What follows is almost always a comment: 大切だ, 必要だ, 難しい, 参考になる. It is rarely an action. It is the voice of guides, essays and advice.

Now you can say what counts in doing something, and the sentence will sound like a careful adult wrote it.`,
      nuance: 'The sentence ends in a judgement, not in an event. 「留学する上で、お金を払った」 does not work, because paying is an act. The usual endings are 大切だ, 必要だ, 重要だ, 難しい and 役に立つ. A noun can also come before it: 仕事の上で, "in matters of work".',
      buildsOn: 'ue-de',
      bridge: 'With the dictionary form, 上で is not "after". It means "in the course of doing, for the purpose of doing".',
      before: { t: 'よく考えた上で、留学を決めた。', r: 'よく かんがえた うえ で、 りゅうがく お きめた。', e: 'I thought it over carefully, and on that basis I decided to study abroad.' },
      after: { t: '留学する上で、お金は大切だ。', r: 'りゅうがく する うえ で、 おかね わ たいせつ だ。', e: 'In studying abroad, money matters.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + 上で', example: '働く上で' },
        { attachesTo: 'noun', rule: 'Noun + の + 上で', example: '仕事の上で' }
      ],
      examples: [
        { t: '日本で働く上で、敬語は大切だ。', r: 'にほん で はたらく うえ で、 けいご わ たいせつ だ。', e: 'In working in Japan, polite language matters.' },
        { t: '健康を保つ上で、睡眠は欠かせない。', r: 'けんこう お たもつ うえ で、 すいみん わ かかせない。', e: 'In keeping healthy, sleep is indispensable.' },
        { t: '家を買う上で、気をつけることは何ですか。', r: 'いえ お かう うえ で、 きを つける こと わ なん です か。', e: 'What should one be careful about in buying a house?' },
        { t: '文章を書く上で、読む人のことを考えるのは大事だ。', r: 'ぶんしょう お かく うえ で、 よむ ひと の こと お かんがえる の わ だいじ だ。', e: 'In writing, it is important to think of the reader.' }
      ],
      mistakes: [
        { wrong: '日本で働いた上で、敬語は大切だ。(you mean that in the course of working in Japan, polite language matters)', right: '日本で働く上で、敬語は大切だ。', why: 'た上で is "after A, on that basis". To frame an activity, use the dictionary form.' },
        { wrong: '留学する上で、友だちに手紙を書いた。', right: '留学する上で、情報を集めることは大切だ。', why: 'る上で leads to a comment on what matters, not to an act that happened once.' }
      ],
      patterns: ['る上で']
    }
  ]
}

export default chapter
