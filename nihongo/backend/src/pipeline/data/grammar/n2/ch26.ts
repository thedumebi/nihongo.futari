import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 26,
  title: 'こと at the end of a sentence',
  arc: 'You know こと as "fact" or "matter", and ことだ as advice. At the edges of a sentence it also sighs, announces a feeling and says "without ever".',
  lessons: [
    {
      slug: 'koto-ka',
      title: '〜ことか',
      pattern: 'どんなに / どれだけ / 何度 + plain form + ことか',
      category: 'expression',
      register: 'written',
      meaningShort: '"How very much!": a sigh that shows how great a feeling or a number was.',
      explanation: `You are writing in your diary about the day you heard that you had passed. You want to say that you were happy. うれしかった is true, but it is thin. The happiness was much bigger than the word.

You know **ことだ** from N3, where こと names a matter and ことだ gives a word of advice. Here こと does a different job at the end of a sentence. Add か after it, with a word of degree in front, and the sentence is not a question but a sigh: how very much! どんなにうれしかったことか, "how happy I was!". The speaker does not give an answer, because the feeling is too big to count.

You need a word of measure before it: どんなに, どれだけ, なんと, 何度 or 何回. Without it the sentence has nothing to be big about. The verb or adjective in front is in the plain form, usually the past. It is a sentence for a diary, a memoir, a speech or a letter, and in speech it sounds a little theatrical.

You can now say how much you felt, and leave the answer to the reader.`,
      nuance: 'ことか is for strong feeling: relief, joy, worry, gratitude, longing. It is not a question. The word of degree (どんなに, どれだけ, 何度) must be there. In a plain sentence, the tense is usually the past, but a present feeling is also possible: どんなにうれしいことか.',
      buildsOn: 'n3:koto-da',
      bridge: 'You know ことだ as a word of advice. Here こと ends a sigh instead: how very much! It needs a word like どんなに or 何度 before it.',
      before: { t: '合格の知らせを聞いて、とてもうれしかった。', r: 'ごうかく の しらせ お きいて、 とても うれしかった。', e: 'When I heard that I had passed, I was very happy.' },
      after: { t: '合格の知らせを聞いて、どんなにうれしかったことか。', r: 'ごうかく の しらせ お きいて、 どんなに うれしかった こと か。', e: 'When I heard that I had passed, how happy I was!' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'どんなに / どれだけ + plain verb (past) + ことか', example: 'どんなに待ったことか' },
        { attachesTo: 'i-adj', rule: 'どんなに + い-adjective (past) + ことか', example: 'どんなにうれしかったことか' },
        { attachesTo: 'na-adj', rule: 'どんなに + な-adjective + だった + ことか', example: 'どんなに不安だったことか' }
      ],
      examples: [
        { t: 'あの日、どんなに心配したことか。', r: 'あの ひ、 どんなに しんぱい した こと か。', e: 'That day, how worried I was!' },
        { t: 'この日を、どんなに待っていたことか。', r: 'この ひ お、 どんなに まって いた こと か。', e: 'How long I had waited for this day!' },
        { t: '母には、何度助けられたことか。', r: 'はは に わ、 なんど たすけられた こと か。', e: 'How many times my mother has helped me!' },
        { t: '一人で暮らし始めたころは、どんなに不安だったことか。', r: 'ひとり で くらし はじめた ころ わ、 どんなに ふあん だった こと か。', e: 'When I first started living alone, how anxious I was!' }
      ],
      mistakes: [
        { wrong: 'どんなに待ったことだ。(you are sighing about how long you waited)', right: 'どんなに待ったことか。', why: 'ことだ gives advice. For a sigh about degree, end with ことか.' },
        { wrong: '合格してうれしかったことか。', right: '合格して、どんなにうれしかったことか。', why: 'ことか needs a word of degree like どんなに or どれだけ in front of it.' }
      ],
      patterns: ['ことか']
    },
    {
      slug: 'koto-ni',
      title: '〜ことに',
      pattern: 'Verb / い-adjective / な-adjective + ことに',
      category: 'construction',
      register: 'written',
      meaningShort: '"To my joy, to my surprise": the feeling first, then the fact.',
      explanation: `You are writing to a friend about last week's exam. The result was good, and what you want to say first is how you felt, before the news. 全員が合格した, and then うれしかった, is the order of a report. What you want is the order of a story: the feeling, then the news.

You know ことか from the last lesson: どんなにうれしかったことか, the feeling at the end of a sentence. **ことに** moves the feeling to the front and announces it before the fact: うれしいことに、全員が合格した, "to my joy, everyone passed". Here the pair shows a shift of job, not a swap of form. こと still turns the feeling into a thing, and に points at where the fact will land.

The feeling word comes first: うれしい, 残念な, 驚いた, 困った. い-adjectives and verbs take their plain form (驚いたことに), and な-adjectives take な: 残念なことに. The fact comes after the comma, and the sentence is in a written, storytelling voice.

You can now open with how you feel, and let the reader wait for the news.`,
      nuance: 'ことに follows words of feeling: うれしい, 悲しい, 残念な, ありがたい, 驚いた, 困った. The fact that follows is true and has already happened or is happening. The commonest in writing are 驚いたことに and 残念なことに.',
      buildsOn: 'koto-ka',
      bridge: 'Move the feeling to the front and announce it before the fact: "to my joy", "to my surprise".',
      before: { t: '合格の知らせを聞いて、どんなにうれしかったことか。', r: 'ごうかく の しらせ お きいて、 どんなに うれしかった こと か。', e: 'When I heard that I had passed, how happy I was!' },
      after: { t: 'うれしいことに、全員が合格した。', r: 'うれしい こと に、 ぜんいん が ごうかく した。', e: 'To my joy, everyone passed.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective + ことに', example: 'うれしいことに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なことに', example: '残念なことに' },
        { attachesTo: 'verb-ta', rule: 'Verb た + ことに', example: '驚いたことに' }
      ],
      examples: [
        { t: '残念なことに、雨で試合が中止になった。', r: 'ざんねん な こと に、 あめ で しあい が ちゅうし に なった。', e: 'Unfortunately, the match was cancelled because of the rain.' },
        { t: '驚いたことに、ケンさんは十か国語が話せる。', r: 'おどろいた こと に、 けん さん わ じゅっ かこくご が はなせる。', e: 'To my surprise, Ken can speak ten languages.' },
        { t: '困ったことに、財布を家に忘れてきた。', r: 'こまった こと に、 さいふ お いえ に わすれて きた。', e: 'Annoyingly, I have left my wallet at home.' },
        { t: 'ありがたいことに、近所の人が荷物を運んでくれた。', r: 'ありがたい こと に、 きんじょ の ひと が にもつ お はこんで くれた。', e: 'Thankfully, a neighbour carried the luggage for me.' }
      ],
      mistakes: [
        { wrong: 'どんなにうれしいことに、全員が合格した。', right: 'うれしいことに、全員が合格した。', why: 'ことに announces a feeling in front of a fact. どんなに belongs to the sigh ことか, not here.' },
        { wrong: '全員が合格したことにうれしい。', right: 'うれしいことに、全員が合格した。', why: 'In this pattern the feeling comes first and the fact comes after the comma.' }
      ],
      patterns: ['ことに、']
    },
    {
      slug: 'koto-naku',
      title: '〜ことなく',
      pattern: 'Plain verb (dictionary form) + ことなく',
      category: 'construction',
      register: 'written',
      meaningShort: '"Without ever": ずに in the written voice, often with "not even once".',
      explanation: `You are writing about a colleague who worked every day for ten years. In the report you want to say that he did not take a single day off. You know how to say it: 一日も休まずに働いた. In a company newsletter or a speech, that sounds a little plain.

You have **ずに** from N4: "without doing". You have been saying 食べずに出かけた since then. **ことなく** says it in a written voice: 一日も休むことなく働いた. The verb is in the dictionary form, and こと turns it into a thing: "the act of resting". なく is the い-adjective ない, in its adverb form: "without that thing". So 休むことなく is "without resting".

It often means more than ずに. It leans on "never, not even once, not for a moment", and is used for effort that went on and on. 休むことなく, 迷うことなく, 変わることなく. The rest of the sentence stays plain.

You can now say "without ever" in the voice of a report, a speech or a tribute.`,
      nuance: 'ことなく is a formal, written word, and it suits steady, long effort. The same subject must do both actions. Do not use it in casual chat, where ずに or ないで is natural.',
      buildsOn: 'n4:zuni',
      bridge: 'ずに is everyday "without doing". ことなく is formal, and often means "without ever, not even once".',
      before: { t: '彼は一日も休まずに働いた。', r: 'かれ わ いちにち も やすまず に はたらいた。', e: 'He worked without taking a single day off.' },
      after: { t: '彼は一日も休むことなく働いた。', r: 'かれ わ いちにち も やすむ こと なく はたらいた。', e: 'He worked without ever taking a single day off.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ことなく', example: '休むことなく' }
      ],
      examples: [
        { t: '彼女は一度も文句を言うことなく、最後まで働いた。', r: 'かのじょ わ いちど も もんく お いう こと なく、 さいご まで はたらいた。', e: 'She worked until the end without once complaining.' },
        { t: '彼は人に頼ることなく、一人で会社を作った。', r: 'かれ わ ひと に たよる こと なく、 ひとり で かいしゃ お つくった。', e: 'He built the company alone, without relying on anyone.' },
        { t: 'その店は、六十年間、変わることなく続いている。', r: 'その みせ わ、 ろくじゅうねんかん、 かわる こと なく つづいて いる。', e: 'The shop has gone on for sixty years without changing.' },
        { t: '彼は、一度も国に帰ることなく、この町で亡くなった。', r: 'かれ わ、 いちど も くに に かえる こと なく、 この まち で なくなった。', e: 'He died in this town without ever going back to his own country.' }
      ],
      mistakes: [
        { wrong: 'ごめん、朝ご飯を食べることなく来ちゃった。(to a friend, casual chat)', right: 'ごめん、朝ご飯を食べずに来ちゃった。', why: 'ことなく is a written word. In casual talk, ずに or ないで is the natural one.' },
        { wrong: '一日も休んだことなく働いた。', right: '一日も休むことなく働いた。', why: 'ことなく follows the dictionary form. It does not take た.' }
      ],
      patterns: ['ことなく']
    },
    {
      slug: 'you-dewa-nai-ka',
      title: '〜(よ)うではないか',
      pattern: 'Volitional + ではないか',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Let us, shall we not": an appeal to a group, in a speech.',
      explanation: `You stand up at a town meeting. The river has been dirty for years, and you want everyone to join you. 「町をきれいにしよう」 is how you would say it to a friend. In front of a hall of people, it is too light for the moment.

You know the volitional from N4: しよう, "let's". みんなで町をきれいにしよう. Add **ではないか** and the same invitation becomes a speech to a crowd: みんなで町をきれいにしようではないか, "let us make the town clean, shall we not?". ではないか is a rhetorical question: "isn't it so?". It is not asking for an answer. It calls on the audience to agree.

The form is the volitional of the verb (行こう, 食べよう, しよう), then ではないか. The polite version is ではありませんか. It is the voice of speeches, meetings, campaign calls and newspaper columns.

Now you can rouse a room, and understand the leaders who rouse it.`,
      nuance: 'The tone is firm and a little old-fashioned, and it is more common in men\'s speech. Use it for a call to a group, not to a friend. It is not used with a single person, for whom the volitional or ましょう is natural.',
      buildsOn: 'n4:volitional',
      bridge: 'The volitional is "let\'s". Add ではないか and it becomes a speech to a crowd: "let us, shall we not".',
      before: { t: 'みんなで町をきれいにしよう。', r: 'みんな で まち お きれい に しよう。', e: 'Let\'s make the town clean together.' },
      after: { t: 'みんなで町をきれいにしようではないか。', r: 'みんな で まち お きれい に しよう で わ ない か。', e: 'Let us make the town clean together, shall we not?' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional + ではないか', example: 'しようではないか' },
        { attachesTo: 'verb-volitional', rule: 'Volitional + ではありませんか (polite)', example: '助けようではありませんか' }
      ],
      examples: [
        { t: '今こそ、力を合わせて問題に取り組もうではないか。', r: 'いま こそ、 ちから お あわせて もんだい に とりくもう で わ ない か。', e: 'Now is the time. Let us join forces and tackle the problem.' },
        { t: '困っている人を、みんなで助けようではないか。', r: 'こまって いる ひと お、 みんな で たすけよう で わ ない か。', e: 'Let us all help the people in need.' },
        { t: '最後まで、みんなで戦おうではありませんか。', r: 'さいご まで、 みんな で たたかおう で わ ありません か。', e: 'Let us all fight on, to the very end.' },
        { t: 'この機会に、環境について考えてみようではないか。', r: 'この きかい に、 かんきょう に ついて かんがえて みよう で わ ない か。', e: 'Let us use this chance to think about the environment.' }
      ],
      mistakes: [
        { wrong: 'ねえ、ケンさん、昼ご飯を食べようではないか。(to a friend, casual lunch)', right: 'ねえ、ケンさん、昼ご飯を食べようよ。', why: 'ようではないか is a call to a crowd, a speech. To one friend, use the volitional with よ.' },
        { wrong: '町をきれいにするではないか。', right: '町をきれいにしようではないか。', why: 'ではないか follows the volitional form (しよう), not the dictionary form.' }
      ],
      patterns: ['ようではないか', 'ようではありませんか']
    }
  ]
}

export default chapter
