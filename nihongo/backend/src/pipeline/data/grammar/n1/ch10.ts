import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 10,
  title: 'Even so',
  arc: 'You can say ても and といっても, but you can\'t yet concede a point the way an essay, a judge or a disappointed friend does.',
  lessons: [
    {
      slug: 'towa-ie',
      title: '〜とはいえ',
      pattern: 'Noun / Plain form + とはいえ',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Even so": grants the fact, then says it does not settle things.',
      explanation: `You are writing a short note about the weather. The calendar says spring, and the new leaves are out. But the morning air still bites. You want to give spring its due, and then say that it has not really arrived.

You have been saying **といっても** since N2: 春だといっても、まだ寒い. It grants a point, and then adds that things are not as the word suggests. **とはいえ** does the same job and is its written cousin. 春とはいえ、まだ寒い. "Spring it may be, but it is still cold." The sentence before とはいえ states a fact the writer accepts. The sentence after says that it does not decide the matter.

After a noun or a な-adjective, add とはいえ directly. After a verb or an い-adjective, use the plain form. You will find it in essays, news and speeches, where it sounds measured and a little more weighty than といっても.

Now you can make a concession in writing, in a voice that reads as fair and careful.`,
      nuance: 'The first half is a fact the speaker really grants. The second half says that something unexpected, or less than expected, still holds. とはいえ can also stand alone at the head of a sentence, as a link to the previous one: とはいえ、現実は厳しい. In casual talk, use といっても.',
      buildsOn: 'n2:to-ittemo',
      bridge: 'The written cousin of といっても. とはいえ grants the fact, then says it does not settle things.',
      before: { t: '春だといっても、まだ寒い。', r: 'はる だ と いっても、 まだ さむい。', e: 'Even if you call it spring, it is still cold.' },
      after: { t: '春とはいえ、まだ寒い。', r: 'はる とはいえ、 まだ さむい。', e: 'Spring it may be, but it is still cold.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + とはいえ', example: '春とはいえ' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + とはいえ', example: '上手とはいえ' },
        { attachesTo: 'plain-form', rule: 'Plain verb / い-adjective + とはいえ', example: '高いとはいえ' }
      ],
      examples: [
        { t: '四月とはいえ、朝晩はまだ冷える。', r: 'しがつ とはいえ、 あさばん わ まだ ひえる。', e: 'It is April, but mornings and evenings are still chilly.' },
        { t: 'マリアは日本語が上手とはいえ、まだ間違いは多い。', r: 'まりあ わ にほんご が じょうず とはいえ、 まだ まちがい わ おおい。', e: 'Maria is good at Japanese, but she still makes many mistakes.' },
        { t: '休日とはいえ、仕事の連絡には返事をしなければならない。', r: 'きゅうじつ とはいえ、 しごと の れんらく に わ へんじ お しなければ ならない。', e: 'It is a holiday, but I still have to answer work messages.' },
        { t: '子供とはいえ、許されない。', r: 'こども とはいえ、 ゆるされない。', e: 'He may be a child, but it is not to be forgiven.' }
      ],
      mistakes: [
        { wrong: '友だちと電話で「春とはいえ、まだ寒いね」と言った。(a casual chat)', right: '友だちと電話で「春といっても、まだ寒いね」と言った。', why: 'とはいえ sounds like a writer. In a casual chat, といっても is more natural.' }
      ],
      patterns: ['とはいえ']
    },
    {
      slug: 'to-iedomo',
      title: '〜といえども',
      pattern: 'Noun / Plain form + といえども',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Even granting it is X": the rule still holds.',
      explanation: `A judge reads a verdict on a young offender. He wants to say that the age of the boy is a fact. And still the law applies to him as it does to anyone. He needs a concession that is stern, and that closes the door on excuses.

You have just met **とはいえ**: 子供とはいえ、許されない. It grants a fact and says it does not settle things. **といえども** is its elder, and it is stronger. 子供といえども、許されない. "Even a child may not be forgiven." いえども is the old form of 言う with ども, "even though one says". The effect is "granting that it is X, still".

After a noun, add といえども. After a verb or an い-adjective, use the plain form. The second half states a rule or a firm fact, and it is often negative or a ban. It is solemn and fits a ruling, a speech, a proverb.

Now you can say that no rank, age or merit excuses a person from the rule.`,
      nuance: 'といえども is more severe than とはいえ. The first half is often a high rank or a skill: 社長, 専門家, 天才. The second half says the rule still holds. Use it in writing, in speeches and in formal judgements. In everyday talk it is stiff.',
      buildsOn: 'towa-ie',
      bridge: 'とはいえ concedes a fact. といえども is its elder: "even granting that it is X", the rule still holds.',
      before: { t: '子供とはいえ、許されない。', r: 'こども とはいえ、 ゆるされない。', e: 'He may be a child, but it is not to be forgiven.' },
      after: { t: '子供といえども、許されない。', r: 'こども といえども、 ゆるされない。', e: 'Even a child may not be forgiven.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + といえども', example: '社長といえども' },
        { attachesTo: 'plain-form', rule: 'Plain form + といえども', example: '才能があるといえども' }
      ],
      examples: [
        { t: '社長といえども、法律を守らなければならない。', r: 'しゃちょう といえども、 ほうりつ お まもらなければ ならない。', e: 'Even a company president must obey the law.' },
        { t: 'どんな名人といえども、失敗することはある。', r: 'どんな めいじん といえども、 しっぱい する こと わ ある。', e: 'Even the greatest master sometimes fails.' },
        { t: '親子といえども、礼儀は大切だ。', r: 'おやこ といえども、 れいぎ わ たいせつ だ。', e: 'Even between parent and child, manners matter.' },
        { t: 'どんなに才能があるといえども、努力なしには成功できない。', r: 'どんなに さいのう が ある といえども、 どりょく なし に わ せいこう できない。', e: 'No matter how gifted one is, one cannot succeed without effort.' }
      ],
      mistakes: [
        { wrong: '四月といえども、朝晩はまだ冷える。(a line in a weather column)', right: '四月とはいえ、朝晩はまだ冷える。', why: 'といえども is stern: it says a rule holds even for X. For a mild remark about the weather, use とはいえ.' }
      ],
      patterns: ['といえども']
    },
    {
      slug: 'tote',
      title: '〜とて',
      pattern: 'Noun + とて',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Even X is no exception": といえども in fewer words.',
      explanation: `A teacher tells a class that one must keep promises. A boy says that he is only a child. She answers that a child must keep promises too. She wants a short, firm way to say that he is no exception.

You have just met **といえども**: 子供といえども、許されない. **とて** does the same job in fewer words. 子供とて、許されない. "Even a child is no exception." After a person or a thing, it means "this one too, no exception". The tone is old and a little proud.

とて follows a person or a thing you might expect to be the exception: 私とて, 彼とて, 先生とて, 子供とて. It is not used after a whole clause in modern writing. You will meet こととて in the next chapter: that is an older とて that gives a reason, and it lives only in that phrase.

Now you can read this short word in an old speech or a novel, and use it when you want to sound firm and a little proud.`,
      nuance: 'とて belongs to writing and to formal speech. It follows a person or a thing. If you are unsure, use といえども or でも.',
      buildsOn: 'to-iedomo',
      bridge: 'とて does といえども\'s job in fewer words: even X is no exception.',
      before: { t: '子供といえども、許されない。', r: 'こども といえども、 ゆるされない。', e: 'Even a child may not be forgiven.' },
      after: { t: '子供とて、許されない。', r: 'こども とて、 ゆるされない。', e: 'Even a child is no exception: it is not forgiven.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person or thing + とて', example: '子供とて' }
      ],
      examples: [
        { t: '私とて、できることならやめたい。', r: 'わたし とて、 できる こと なら やめたい。', e: 'I too would give it up, if I could.' },
        { t: '先生とて、間違えることはある。', r: 'せんせい とて、 まちがえる こと わ ある。', e: 'Even a teacher makes mistakes.' },
        { t: '負けて悔しいのは、ケンとて同じだ。', r: 'まけて くやしい の わ、 けん とて おなじ だ。', e: 'Ken feels just as frustrated to have lost.' },
        { t: 'すずき部長とて人間だ。疲れることもある。', r: 'すずき ぶちょう とて にんげん だ。 つかれる こと も ある。', e: 'Even Mr Suzuki, the department head, is human. He gets tired too.' }
      ],
      mistakes: [
        { wrong: '私といえども、できることならやめたい。(you mean "I am only human too")', right: '私とて、できることならやめたい。', why: 'といえども grants a status and says a rule still holds for it. とて says "this one too", and it is the one used for "I have feelings too".' }
      ],
      patterns: ['とて']
    },
    {
      slug: 'de-are',
      title: '〜であれ',
      pattern: 'Noun / Question word + であれ',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"Whatever it may be": a formal でも, from である as a command.',
      explanation: `A rule at work says that lying is not allowed. An employee says he lied because of a good reason. You want to write that the reason does not matter, whatever it is.

You know **ても** from N4: 理由が何でも、うそはいけない. It says "even if". **であれ** does the same job in formal writing. 理由が何であれ、うそはいけない. "Whatever the reason, lying is wrong." であれ is the command form of である, the formal "to be" you learned at N2, so it means "let it be X". A rule says: let it be anything you like, and my answer is the same.

It usually follows a question word: 何であれ, 誰であれ, どうであれ, どこであれ. It also follows an ordinary noun: たとえ冗談であれ, "even as a joke". The second half states what holds in every case.

Now you can write a rule that does not bend, and a stance that does not depend on the details.`,
      nuance: 'であれ is a formal "whatever X may be". It is common in rules, news and speeches. In ordinary speech, でも is more natural. The second half is a statement or a rule, not a question or an invitation.',
      buildsOn: 'n4:temo',
      bridge: 'であれ is である as a command: "let it be X". Used as "whatever it may be", it is a formal でも.',
      before: { t: '理由が何でも、うそはいけない。', r: 'りゆう が なん でも、 うそ わ いけない。', e: 'Whatever the reason, lying is wrong.' },
      after: { t: '理由が何であれ、うそはいけない。', r: 'りゆう が なん であれ、 うそ わ いけない。', e: 'Whatever the reason may be, lying is wrong.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + であれ', example: '冗談であれ' },
        { attachesTo: 'question-word', rule: 'Question word + であれ', example: '何であれ' }
      ],
      examples: [
        { t: '相手が誰であれ、約束は守るべきだ。', r: 'あいて が だれ であれ、 やくそく わ まもる べき だ。', e: 'Whoever the other party is, one ought to keep a promise.' },
        { t: '結果がどうであれ、最後まで頑張ったことは立派だ。', r: 'けっか が どう であれ、 さいご まで がんばった こと わ りっぱ だ。', e: 'Whatever the result, it is admirable that you gave it your all to the end.' },
        { t: '理由が何であれ、暴力は許されない。', r: 'りゆう が なん であれ、 ぼうりょく わ ゆるされない。', e: 'Whatever the reason, violence is not allowed.' },
        { t: '年齢がいくつであれ、応募できる。', r: 'ねんれい が いくつ であれ、 おうぼ できる。', e: 'Whatever your age, you can apply.' },
        { t: '誰であれ、ルールは同じだ。', r: 'だれ であれ、 るーる わ おなじ だ。', e: 'Whoever it is, the rule is the same.' }
      ],
      mistakes: [
        { wrong: '雨が降るであれ、試合は行う。', right: '雨が降っても、試合は行う。', why: 'であれ follows a noun or a question word. After a verb, use ても.' }
      ],
      patterns: ['であれ']
    },
    {
      slug: 'de-are-de-are',
      title: '〜であれ〜であれ',
      pattern: 'Noun + であれ + Noun + であれ',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"Be it A or B": two named cases, the same result.',
      explanation: `A school has one rule. It applies to adults and to children alike, and you want to name both. 誰であれ covers everyone at once, but the rule is clearer if you name the cases.

You have just met **であれ**: 誰であれ、ルールは同じだ. One であれ covers anything at all. **Two** of them name the cases. 大人であれ子供であれ、ルールは同じだ. "Be it adult or child, the rule is the same." The two nouns are examples that mark the edges, and the result holds for both and for all between.

The nouns are usually opposites or a pair of kinds: 大人と子供, 男と女, 国内と海外, 晴れと雨. Put であれ after each. The second half is the claim that does not change.

Now you can name the cases you mean, and show that the rule does not care which one it is.`,
      nuance: 'The two nouns can be opposites (大人, 子供) or just two examples of a wider group. The meaning is "A or B, and anything else like them". It is formal. You can also meet にしろ〜にしろ, which you learned at N2, doing the same job.',
      buildsOn: 'de-are',
      bridge: 'One であれ covers anything at all. Two of them name the cases: be it A, be it B, the result is the same.',
      before: { t: '誰であれ、ルールは同じだ。', r: 'だれ であれ、 るーる わ おなじ だ。', e: 'Whoever it is, the rule is the same.' },
      after: { t: '大人であれ子供であれ、ルールは同じだ。', r: 'おとな であれ こども であれ、 るーる わ おなじ だ。', e: 'Be it adult or child, the rule is the same.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun A + であれ + Noun B + であれ', example: '大人であれ子供であれ' }
      ],
      examples: [
        { t: '晴れであれ雨であれ、試合は行われる。', r: 'はれ であれ あめ であれ、 しあい わ おこなわれる。', e: 'Rain or shine, the match will be held.' },
        { t: '国内であれ海外であれ、出張には事前の申請が必要だ。', r: 'こくない であれ かいがい であれ、 しゅっちょう に わ じぜん の しんせい が ひつよう だ。', e: 'Whether at home or abroad, a business trip needs prior approval.' },
        { t: '男であれ女であれ、能力のある人が評価されるべきだ。', r: 'おとこ であれ おんな であれ、 のうりょく の ある ひと が ひょうか される べき だ。', e: 'Man or woman, a person with ability ought to be valued.' },
        { t: '社長であれ新入社員であれ、会議では同じ一票を持つ。', r: 'しゃちょう であれ しんにゅうしゃいん であれ、 かいぎ で わ おなじ いっぴょう お もつ。', e: 'Whether president or new employee, each has one vote at the meeting.' }
      ],
      mistakes: [
        { wrong: '大人であれ、ルールは同じだ。(you mean adults and children alike)', right: '大人であれ子供であれ、ルールは同じだ。', why: 'One であれ after an ordinary noun leaves the other case unsaid. Name both, or use 誰であれ.' },
        { wrong: '大人であれ子供、ルールは同じだ。', right: '大人であれ子供であれ、ルールは同じだ。', why: 'Each noun takes its own であれ. Leaving one off breaks the pair.' }
      ],
      patterns: []
    },
    {
      slug: 'ta-tokoro-de',
      title: '〜たところで',
      pattern: 'Verb た-form + ところで',
      category: 'conjunction',
      meaningShort: '"Even if you do": it has already given up, and the result is no good.',
      explanation: `The last train has gone, and you are running down the road. A friend watches and says that running is pointless. He does not say it might not work. He says that it will not.

You know **ても** from N4: 今から走っても、間に合わない. It leaves the result open. **たところで** has already given up. 今から走ったところで、間に合わない. "Even if you run now, you will not make it." The verb is in the た form, and ところで closes it off: you can go ahead and do it, and it will do no good.

The second half is always negative or futile: 間に合わない, 無駄だ, 変わらない. It is spoken as well as written, and it has a weary or resigned tone. You may meet ところで elsewhere, as a change of subject. That is a different word.

Now you can say that an effort is pointless before anyone makes it.`,
      nuance: 'The result clause is a judgement that nothing will change. It cannot be a hope or a request. Speakers use it for others and for themselves: 後悔したところで, 今さら謝ったところで. 今さら, 何度, いくら are common with it. Do not confuse it with the たところ you know from N4: 家に着いたところで、雨が降り出した means "just as I got home". Tell them apart by the second half: here it is futile.',
      buildsOn: 'n4:temo',
      bridge: 'ても leaves the result open. たところで has already given up: even if you did, it would do no good.',
      before: { t: '今から走っても、間に合わない。', r: 'いま から はしって も、 まにあわない。', e: 'Even if I run from now, I will not make it.' },
      after: { t: '今から走ったところで、間に合わない。', r: 'いま から はしった ところで、 まにあわない。', e: 'Even if I ran from now, it would do no good: I will not make it.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ところで + negative or futile result', example: '走ったところで' }
      ],
      examples: [
        { t: '今さら謝ったところで、彼は許してくれないだろう。', r: 'いまさら あやまった ところで、 かれ わ ゆるして くれない だろう。', e: 'Even if you apologise now, he will probably not forgive you.' },
        { t: '急いだところで、電車にはもう間に合わない。', r: 'いそいだ ところで、 でんしゃ に わ もう まにあわない。', e: 'Even if we hurry, we will not make the train now.' },
        { t: '何度聞いたところで、答えは同じだ。', r: 'なんど きいた ところで、 こたえ わ おなじ だ。', e: 'However many times you ask, the answer is the same.' },
        { t: '後悔したところで、失ったものは戻らない。', r: 'こうかい した ところで、 うしなった もの わ もどらない。', e: 'Even if you regret it, what is lost will not come back.' },
        { t: '先生に聞いたところで、わからない。', r: 'せんせい に きいた ところで、 わからない。', e: 'Even if you ask the teacher, you will not find out.' }
      ],
      mistakes: [
        { wrong: '今から走ったところで、間に合うかもしれない。(you are hopeful)', right: '今から走れば、間に合うかもしれない。', why: 'たところで has given up. If you still hope, use ば or ても, not たところで.' },
        { wrong: '走るところで、間に合わない。', right: '走ったところで、間に合わない。', why: 'The verb in front of ところで is in the た form.' }
      ],
      patterns: ['たところで']
    },
    {
      slug: 'ni-shita-tokoro-de',
      title: '〜にしたところで',
      pattern: 'Noun + にしたところで',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Even for X": the same shrug, turned on a person or a view.',
      explanation: `A student asks you why an old rule exists. You do not know. You doubt that the teacher knows either. You want to say that even from the teacher's side, things are no clearer.

You have just met **たところで**: 今から走ったところで、間に合わない. It gives up on a result. **にしたところで** turns the same shrug on a person or a view. 先生にしたところで、わからない. "Even the teacher does not know." The noun is a person, a group or a position. The meaning is "even from that side, things are no different".

The noun in front is a person or a standpoint: 先生, 社長, 専門家, 私. The second half is negative, or it points out that the person is in the same boat. In speech, you will hear にしたって, a looser form with the same sense. The written form is にしたところで.

Now you can say that even the one you would expect to know, or to escape, is in the same position.`,
      nuance: 'The noun is often the one from whom you would expect more. The second half is usually negative: わからない, 難しい, 例外ではない. It is more written than にしたって. にしても, which you know from N2, is close: 先生にしても、わからない. にしたところで adds the shrug that nothing would change.',
      buildsOn: 'ta-tokoro-de',
      bridge: 'The same shrug, turned on a person or a view: even from that side, things are no different. にしたって in speech.',
      before: { t: '先生に聞いたところで、わからない。', r: 'せんせい に きいた ところで、 わからない。', e: 'Even if you ask the teacher, you will not find out.' },
      after: { t: '先生にしたところで、わからない。', r: 'せんせい に したところで、 わからない。', e: 'Even the teacher does not know.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person / position + にしたところで', example: '先生にしたところで' }
      ],
      examples: [
        { t: '社長にしたところで、この問題を解決する方法はないだろう。', r: 'しゃちょう に したところで、 この もんだい お かいけつ する ほうほう わ ない だろう。', e: 'Even the president probably has no way to solve this problem.' },
        { t: '私にしたところで、本当のことはよく知らない。', r: 'わたし に したところで、 ほんとう の こと わ よく しらない。', e: 'Even I do not know the real story well.' },
        { t: '専門家にしたところで、将来のことは予想できない。', r: 'せんもんか に したところで、 しょうらい の こと わ よそう できない。', e: 'Even the experts cannot predict the future.' },
        { t: '日本人にしたところで、この漢字を正しく書ける人は多くない。', r: 'にほんじん に したところで、 この かんじ お ただしく かける ひと わ おおく ない。', e: 'Even among Japanese people, not many can write this kanji correctly.' }
      ],
      mistakes: [
        { wrong: '先生に聞いたところで、わからない。(you mean that the teacher does not know either)', right: '先生にしたところで、わからない。', why: 'に聞いたところで is "even if you ask". To say that the teacher too is in the same position, use にしたところで.' }
      ],
      patterns: ['にしたところで']
    },
    {
      slug: 'to-shitatte',
      title: '〜としたって',
      pattern: 'Plain form + としたって',
      category: 'conjunction',
      register: 'casual',
      meaningShort: '"Even supposing": the casual form of としても, with a shrug.',
      explanation: `A friend suggests catching the next train and rushing to the party. You doubt it will help. You do not want to give a lecture. You want to say, with a shrug, that even if you went, it would be too late.

You know **としても** from N3: 今から行くとしても、間に合わない. It says "even supposing". In speech, ても becomes たって, and **としたって** is the same thought said casually. 今から行くとしたって、間に合わないよ. "Even if we went now, we would not make it." It has a shrug in it, a little irritation, and it is not for writing.

Attach it to a plain form: 行くとしたって, 謝るとしたって, 高いとしたって. The second half is what remains true in spite of the supposition. It often ends with よ, ね, or の.

Now you can wave a plan away in a conversation, in the voice of a friend.`,
      nuance: 'としたって is a spoken pattern. It is looser than としても, and it can sound blunt. Do not use it in an essay or to a superior. In those cases, としても, or the written たところで, is the safer choice.',
      buildsOn: 'n3:to-shitemo',
      bridge: 'としても is "even supposing". In speech ても becomes たって, so としたって is the same thought said casually, with a shrug.',
      before: { t: '今から行くとしても、間に合わない。', r: 'いま から いく として も、 まにあわない。', e: 'Even supposing we go now, we will not make it.' },
      after: { t: '今から行くとしたって、間に合わないよ。', r: 'いま から いく としたって、 まにあわない よ。', e: 'Even if we went now, we would not make it.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain form + としたって', example: '行くとしたって' }
      ],
      examples: [
        { t: '旅行に行くとしたって、お金がないよ。', r: 'りょこう に いく としたって、 おかね が ない よ。', e: 'Even if we did go on a trip, we have no money for it.' },
        { t: '謝るとしたって、何て言えばいいの。', r: 'あやまる としたって、 なんて いえば いい の。', e: 'Even if I apologise, what am I supposed to say?' },
        { t: '逃げるとしたって、どこへ逃げるの。', r: 'にげる としたって、 どこ え にげる の。', e: 'Even if we ran away, where would we run?' },
        { t: '安いとしたって、これは買わないよ。', r: 'やすい としたって、 これ わ かわない よ。', e: 'Even if it were cheap, I would not buy this.' }
      ],
      mistakes: [
        { wrong: '社長への報告書に「今から行くとしたって、間に合いません」と書いた。(a report to the president)', right: '社長への報告書に「今から行くとしても、間に合いません」と書いた。', why: 'としたって is casual. In a report, use としても.' }
      ],
      patterns: ['としたって']
    },
    {
      slug: 'nai-made-mo',
      title: '〜ないまでも',
      pattern: 'Verb ない-form + までも',
      category: 'conjunction',
      meaningShort: '"If not X, at least Y": lets the big thing go, and asks for the smaller one.',
      explanation: `You run a small class. You would love every student to come each day, but you know that is too much to ask. You want to say that daily is not needed, and then ask for something smaller that you really do need.

You know **なくてもいい** from N5: 毎日来なくてもいい. It lets the big thing go, and stops there. **ないまでも** lets it go and then asks for the smaller thing instead. 毎日来ないまでも、週に一度は来てほしい. "If not every day, at least once a week, I would like you to come." The first half is the top of a scale that you do not insist on. The second half names a lower step that you do.

It follows the ない form of a verb: 来ないまでも, 勝てないまでも, 全部できないまでも. The second half is a wish, a request or a piece of advice at a lower level than the first. Very often the first half is とは言わないまでも, "I won't go as far as saying": 完璧とは言わないまでも.

The pair here is not minimal. なくてもいい only grants permission, and ないまでも must go on to a second, smaller demand, so the after-sentence has more in it. Now you can lower a demand in steps, without dropping it.`,
      nuance: 'The first half is an ideal that the speaker will not insist on. The second is the lower bar that the speaker does want. The second half often carries せめて or 少なくとも: せめて週に一度は. It is written and spoken.',
      buildsOn: 'n5:nakutemo-ii-n5',
      bridge: 'なくてもいい lets the big thing go. ないまでも lets it go and then asks for the smaller thing instead.',
      before: { t: '毎日来なくてもいい。', r: 'まいにち こなくて も いい。', e: 'You need not come every day.' },
      after: { t: '毎日来ないまでも、週に一度は来てほしい。', r: 'まいにち こない までも、 しゅう に いちど わ きて ほしい。', e: 'If not every day, I would like you to come at least once a week.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + までも', example: '来ないまでも' }
      ],
      examples: [
        { t: '全部できないまでも、せめて半分はやりたい。', r: 'ぜんぶ できない までも、 せめて はんぶん わ やりたい。', e: 'If I cannot do all of it, I want to do at least half.' },
        { t: '優勝はできないまでも、決勝には残りたい。', r: 'ゆうしょう わ できない までも、 けっしょう に わ のこりたい。', e: 'If we cannot win, I want us to reach the final at least.' },
        { t: '完璧とは言わないまでも、十分に使える。', r: 'かんぺき とは いわない までも、 じゅうぶん に つかえる。', e: 'It may not be perfect, but it is good enough to use.' },
        { t: 'お礼を言わないまでも、せめて挨拶くらいはするべきだ。', r: 'おれい お いわない までも、 せめて あいさつ くらい わ する べき だ。', e: 'If you will not thank him, you ought at least to greet him.' }
      ],
      mistakes: [
        { wrong: '毎日来ないまでもいい。', right: '毎日来なくてもいい。', why: 'ないまでも does not grant permission on its own: it must go on to a smaller demand. To say "you need not", use なくてもいい.' }
      ],
      patterns: ['ないまでも']
    },
    {
      slug: 'mono-wo',
      title: '〜ものを',
      pattern: 'Plain form + ものを',
      category: 'conjunction',
      meaningShort: '"If only you had": regret with reproach.',
      explanation: `A friend struggled alone with a problem for a week. You could have fixed it in ten minutes, and you are a little hurt that he never asked. You want to say so, gently and with a sting.

You know **のに** from N4: 言ってくれれば、手伝ったのに. It regrets that something did not happen. **ものを** regrets it with reproach. 言ってくれれば、手伝ったものを. "If you had told me, I would have helped, and yet you did not." It points to a better road not taken, and someone, or the way things went, is to blame.

ものを follows a plain form, and often ends the sentence. The sentence may trail off and leave the reproach hanging in the air. It also joins two clauses: 素直に謝れば許したものを、彼は認めなかった. Here ものを is "although it would have gone well".

Now you can say what could have been, and let the other person feel the loss.`,
      nuance: 'ものを is not neutral. It complains: about the listener, a third person, or the way things turned out. A sentence that ends with ものを leaves the rest unsaid, and the tone is sharp and personal. It is at home in novels and a little old-fashioned in speech, where のに is usual. For a plain regret with no blame, のに is safer.',
      buildsOn: 'n4:noni-although',
      bridge: 'のに regrets something. ものを regrets it with reproach: it would have gone well, if only you had.',
      before: { t: '言ってくれれば、手伝ったのに。', r: 'いって くれれば、 てつだった のに。', e: 'If you had told me, I would have helped.' },
      after: { t: '言ってくれれば、手伝ったものを。', r: 'いって くれれば、 てつだった ものを。', e: 'If you had told me, I would have helped, and yet you did not.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain form + ものを', example: '手伝ったものを' }
      ],
      examples: [
        { t: '一言相談してくれれば、助けてあげたものを。', r: 'ひとこと そうだん して くれれば、 たすけて あげた ものを。', e: 'If you had only said a word, I would have helped you.' },
        { t: '素直に謝れば許したものを、彼は最後まで認めなかった。', r: 'すなお に あやまれば ゆるした ものを、 かれ わ さいご まで みとめなかった。', e: 'If he had apologised honestly I would have forgiven him, but he never admitted it.' },
        { t: '黙っていれば誰にもわからなかったものを。', r: 'だまって いれば だれ に も わからなかった ものを。', e: 'If you had kept quiet, nobody would have known.' },
        { t: '言ってくれれば、車で送ったものを。', r: 'いって くれれば、 くるま で おくった ものを。', e: 'If you had told me, I would have driven you.' }
      ],
      mistakes: [
        { wrong: '高いものを、買った。(you mean "although it was expensive")', right: '高いのに、買った。', why: 'のに is any "although". ものを regrets what would have happened if things had gone otherwise, usually after a ば clause.' }
      ],
      patterns: ['ものを。', 'ものを、']
    },
    {
      slug: 'to-omoikiya',
      title: '〜と思いきや',
      pattern: 'Plain form + と思いきや',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"I thought so, but": a small twist in the story.',
      explanation: `You are telling a story. The rain stopped, and you went out feeling pleased. Two steps later, the rain started again. You want to tell it as a small twist, the way a narrator would.

You know **と思う** from N4, and the past 思ったが: 雨がやんだと思ったが、また降ってきた. It reports a wrong guess. **と思いきや** tells the same thing as a twist in a story. 雨がやんだと思いきや、また降ってきた. "I thought the rain had stopped, but it came down again." きや is old Japanese for "I thought so, didn't I?", and the answer is no.

After a plain form, add と思いきや. What follows is the opposite of what was guessed. It is usually light, even humorous: a pleasant surprise or a small letdown. It is common in magazines, blogs and storytelling. It is not used for a serious or tragic turn.

Now you can narrate a reversal in a way that makes the listener smile.`,
      nuance: 'The first half is a guess, and the second is what really happened. The twist is usually small and amusing, not grave. The guess often ends with か: 怒るかと思いきや. It is a written or storytelling phrase.',
      buildsOn: 'n4:to-omou',
      bridge: 'と思ったが tells of a wrong guess. と思いきや tells it as a small twist in the story: you would think so, but no.',
      before: { t: '雨がやんだと思ったが、また降ってきた。', r: 'あめ が やんだ と おもった が、 また ふって きた。', e: 'I thought the rain had stopped, but it started again.' },
      after: { t: '雨がやんだと思いきや、また降ってきた。', r: 'あめ が やんだ と おもいきや、 また ふって きた。', e: 'I thought the rain had stopped, but it came down again.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain form + と思いきや + the opposite', example: 'やんだと思いきや' }
      ],
      examples: [
        { t: '簡単な問題だと思いきや、意外に難しかった。', r: 'かんたんな もんだい だ と おもいきや、 いがい に むずかしかった。', e: 'I thought it was an easy problem, but it was unexpectedly hard.' },
        { t: '試験に落ちたと思いきや、補欠で合格した。', r: 'しけん に おちた と おもいきや、 ほけつ で ごうかく した。', e: 'I thought I had failed the exam, but I passed as a reserve.' },
        { t: 'やっと終わったと思いきや、また仕事が増えた。', r: 'やっと おわった と おもいきや、 また しごと が ふえた。', e: 'I thought it was finally over, but more work turned up.' },
        { t: '部長は怒るかと思いきや、笑って許してくれた。', r: 'ぶちょう わ おこる か と おもいきや、 わらって ゆるして くれた。', e: 'I thought the department head would be angry, but he laughed and forgave me.' }
      ],
      mistakes: [
        { wrong: '手伝おうと思いきや、時間がなかった。', right: '手伝おうと思ったが、時間がなかった。', why: 'と思いきや is a guess about how things are or will turn out. For your own plan that fell through, use と思ったが.' },
        { wrong: '雨がやんだと思いきや、傘を持たずに出かけた。(what follows is no twist)', right: '雨がやんだと思いきや、また降ってきた。', why: 'と思いきや needs a second half that overturns the guess. If nothing is overturned, use と思って.' }
      ],
      patterns: ['思いきや']
    },
    {
      slug: 'towa',
      title: '〜とは',
      pattern: 'Plain form + とは',
      category: 'particle',
      meaningShort: '"To think that": quotes a fact and then stops, lost for words.',
      explanation: `You hear that a friend has passed a very hard exam. You are amazed. You do not want to say the whole sentence. You want to say the surprising fact and stop, because there are no words for the rest.

You know **と** from N5, which quotes a thought: 彼が合格したと聞いて、驚いた. The sentence carries the surprise in the verb. **とは** quotes the fact and then stops, lost for words. 彼が合格するとは。 "To think that he passed." The surprise, or the anger, or the joy, is left unsaid, and it is the silence that carries it.

You have also met とは at N2, opening a definition. This とは closes the sentence instead, and it is a different job. After a plain form, add とは and stop. The sentence is not finished, and it does not need to be. Tone and context fill the rest. It can show surprise, admiration, disbelief and disappointment. You can add 思わなかった after it to complete the thought: 彼が合格するとは思わなかった.

Now you can show a feeling by leaving it unspoken, as a native speaker does.`,
      nuance: 'The sentence ends at とは and is spoken with a fall of the voice. The unsaid part is a feeling: 驚いた, 信じられない, 残念だ. In writing it ends with a full stop, and the silence does the rest. It is common in conversation, novels and comics.',
      buildsOn: 'n5:to-quotation',
      bridge: 'と quotes a thought. とは quotes a fact and then stops, lost for words. The surprise or anger is often left unsaid.',
      before: { t: '彼が合格したと聞いて、驚いた。', r: 'かれ が ごうかく した と きいて、 おどろいた。', e: 'I was surprised to hear that he passed.' },
      after: { t: '彼が合格するとは。', r: 'かれ が ごうかく する とは。', e: 'To think that he passed.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain form + とは。', example: '合格するとは。' }
      ],
      examples: [
        { t: 'あの二人が結婚するとは。', r: 'あの ふたり が けっこん する とは。', e: 'To think that those two would marry.' },
        { t: 'とても元気だった先生が、亡くなるとは。', r: 'とても げんき だった せんせい が、 なくなる とは。', e: 'To think that the teacher, who was so full of life, has died.' },
        { t: 'ここでマリアに会うとは。', r: 'ここ で まりあ に あう とは。', e: 'To think that I would meet Maria here.' },
        { t: '十年ぶりに会ったのが、こんな場所だったとは。', r: 'じゅうねん ぶり に あった の が、 こんな ばしょ だった とは。', e: 'To think that we met again after ten years in a place like this.' }
      ],
      mistakes: [
        { wrong: '彼が合格すると。(you are lost for words)', right: '彼が合格するとは。', why: 'と alone needs its verb: 聞いた, 思った. とは can stand at the end and leave the feeling unsaid.' }
      ],
      patterns: ['とは。']
    }
  ]
}

export default chapter
