import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 17,
  title: 'Only this, and it all depends',
  arc: 'You can say だけ and 次第, but you can\'t yet say "only Kyoto could", "nobody but her", or "whatever the reason may be".',
  lessons: [
    {
      slug: 'nara-de-wa',
      title: '〜ならでは',
      pattern: 'Noun + ならではの + Noun',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only X can offer this": praise for what belongs to one source alone.',
      explanation: `You are writing a guidebook. A view, a taste or a craft belongs to one place or one person, and you want to say so as praise. だけの is correct, but it only counts. You want a word that admires.

You know **なら** from N4: "if it is". **ならでは** is built from it. In old Japanese it meant "if it is not X, then no": without X, this could not be. That one line of history is all you need. Today it works as one block of praise. これは京都ならではの景色だ. "This is a view that only Kyoto can give."

Put a noun in front, then の and the noun you are praising: 職人ならではの技, 手作りならではの温かさ. It is a favourite of guidebooks, advertisements and reviews. It is almost always praise, and it almost always sits before a noun. It can also close a sentence: この味は老舗ならではだ.

Now you can say that something is special to one place or person, and make the reader want to see it.`,
      nuance: 'ならでは praises. It does not suit a bad thing: do not say 彼ならではの失敗 unless you are being playful. It is written Japanese, or the speech of a presenter or a critic. In everyday talk, だけの is the plain word.',
      buildsOn: 'n4:nara-conditional',
      bridge: 'なら is "if it is". ならでは is old Japanese for "if it is not": if it were not X, this could not be. So it is praise: only X offers this.',
      before: { t: 'これは京都だけの景色だ。', r: 'これ わ きょうと だけ の けしき だ。', e: 'This is a view found only in Kyoto.' },
      after: { t: 'これは京都ならではの景色だ。', r: 'これ わ きょうと ならでは の けしき だ。', e: 'This is a view that only Kyoto can give.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ならではの + Noun', example: '京都ならではの景色' },
        { attachesTo: 'noun', rule: 'Noun + ならでは (closing a sentence)', example: 'この味は老舗ならではだ' }
      ],
      examples: [
        { t: '長年の経験を持つ職人ならではの技だ。', r: 'ながねん の けいけん お もつ しょくにん ならでは の わざ だ。', e: 'It is a skill that only a craftsman of long experience has.' },
        { t: '雪国ならではの冬の楽しみがある。', r: 'ゆきぐに ならでは の ふゆ の たのしみ が ある。', e: 'There are winter pleasures that only snow country offers.' },
        { t: '手作りならではの温かさがある。', r: 'てづくり ならでは の あたたかさ が ある。', e: 'It has a warmth that only handmade things have.' },
        { t: '子供ならではの考えだ。', r: 'こども ならでは の かんがえ だ。', e: 'It is a way of thinking that only a child has.' },
        { t: 'これは彼ならではの仕事だ。', r: 'これ わ かれ ならでは の しごと だ。', e: 'This is work that only he can do.' }
      ],
      mistakes: [
        { wrong: 'これは京都ならの景色だ。(you praise a view only Kyoto can give)', right: 'これは京都ならではの景色だ。', why: 'なら alone is "if it is". The praise is ならでは, and it takes の before the noun.' }
      ],
      patterns: ['ならでは']
    },
    {
      slug: 'nari-ni',
      title: '〜なりに / 〜なりの',
      pattern: 'Noun / adjective + なりに / なりの',
      category: 'expression',
      meaningShort: '"In its own way": what X can manage within its limits.',
      explanation: `A child draws a house badly, and you do not want to say it is wrong. You want to say that she tried in her own way, and that it counts.

You know **ならでは** from the last lesson: 子供ならではの考えだ praises what only a child can think. **なり** is modest. It gives credit within limits: what X can manage, in its own way, at its own level. 子供なりの考えだ. "It is a child's way of thinking, and it has its own sense." The word before なり sets the level, and what follows is what that level can do.

Used before a verb or an adjective, it is なりに: 私は私なりに、精一杯やりました. Before a noun, it is なりの: 小さい会社なりの工夫がある. The word in front may be a noun or an adjective: 下手なりに, 狭いなりの工夫. それなりに, "in its own way, reasonably", is the form you will hear every day.

Now you can praise effort without comparing it to a standard that it was never going to meet.`,
      nuance: 'なりに gives credit and also admits the limit. 子供なりに頑張った means "she did well for a child", and it is not a high compliment. It is gentle, but it sounds patronising said of someone above you.',
      buildsOn: 'nara-de-wa',
      bridge: 'ならでは praises what only X can do. なりに is modest: what X can manage in its own way, within its limits.',
      before: { t: '子供ならではの考えだ。', r: 'こども ならでは の かんがえ だ。', e: 'It is a way of thinking that only a child has.' },
      after: { t: '子供なりの考えだ。', r: 'こども なり の かんがえ だ。', e: 'It is a child\'s way of thinking, with its own sense.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なりに + verb / adjective', example: '私なりに考えた' },
        { attachesTo: 'noun', rule: 'Noun + なりの + noun', example: '子供なりの考え' },
        { attachesTo: 'i-adj', rule: 'い-adjective + なりに / なりの', example: '狭いなりに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なりに', example: '下手なりに' }
      ],
      examples: [
        { t: '私は私なりに、精一杯やりました。', r: 'わたし わ わたし なり に、 せいいっぱい やりました。', e: 'I did my best, in my own way.' },
        { t: '子供には、子供なりの悩みがある。', r: 'こども に わ、 こども なり の なやみ が ある。', e: 'Children have worries of their own.' },
        { t: '新人なりに、よく頑張っている。', r: 'しんじん なり に、 よく がんばって いる。', e: 'For a newcomer, she is doing well.' },
        { t: '小さい会社なりの工夫がある。', r: 'ちいさい かいしゃ なり の くふう が ある。', e: 'A small company has its own ways of managing.' }
      ],
      mistakes: [
        { wrong: 'この店は、東京なりの味が楽しめる。(you praise something only Tokyo can offer)', right: 'この店は、東京ならではの味が楽しめる。', why: 'なり gives modest credit within a limit. For a taste that belongs to one place alone, use ならでは.' }
      ],
      patterns: ['なりに', 'なりの']
    },
    {
      slug: 'wo-oite',
      title: '〜をおいて',
      pattern: 'Noun + をおいて + negative',
      category: 'expression',
      register: 'written',
      meaningShort: '"Apart from X, nobody": X is the only choice.',
      explanation: `A committee needs a leader for a hard year, and one person is clearly right. You want to say that there is nobody else, and you want the strength of that to show.

You know **ならでは** from the start of this chapter: it attaches to the thing praised, これは彼ならではの仕事だ. **をおいて** works the other way round. Take the person aside, "set X to one side", and see who is left. 彼をおいて、できる人はいない. "Apart from him, there is no one who can do it." The answer is always a negative: いない, ない, 考えられない.

It follows a noun and is nearly always followed by ほかに or 他に and a negative: この仕事を任せられるのは、すずきさんをおいてほかにいない. The word おいて is the て-form of おく, "to put aside", and is usually written in kana.

Now you can name the one person, place or thing that fits, and say it with the weight of "there is no other".`,
      nuance: 'Do not mix it up with において (N3), which marks a place or a time. をおいて is "putting X aside". It sounds firm, and is common in speeches, recommendations and the news.',
      buildsOn: 'nara-de-wa',
      bridge: 'ならでは attaches to the thing praised. をおいて sets the person aside and finds nobody left: apart from X, there is no one.',
      before: { t: 'これは彼ならではの仕事だ。', r: 'これ わ かれ ならでは の しごと だ。', e: 'This is work that only he can do.' },
      after: { t: '彼をおいて、できる人はいない。', r: 'かれ お おいて、 できる ひと わ いない。', e: 'Apart from him, there is nobody who can do it.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をおいて + (ほかに) + negative', example: '彼をおいてほかにいない' }
      ],
      examples: [
        { t: 'この仕事を任せられるのは、すずきさんをおいてほかにいない。', r: 'この しごと お まかせられる の わ、 すずき さん お おいて ほか に いない。', e: 'Apart from Mr Suzuki, there is nobody to whom we can entrust this job.' },
        { t: 'この役を務められるのは、マリアをおいて他にいない。', r: 'この やく お つとめられる の わ、 まりあ お おいて ほか に いない。', e: 'Nobody but Maria suits this role.' },
        { t: 'この難局を乗り切れるのは、ケンをおいてほかにない。', r: 'この なんきょく お のりきれる の わ、 けん お おいて ほか に ない。', e: 'Ken is the only one who can get us through this crisis.' },
        { t: '学長になる人は、あの先生をおいて考えられない。', r: 'がくちょう に なる ひと わ、 あの せんせい お おいて かんがえられない。', e: 'I cannot think of anyone but that professor as president.' }
      ],
      mistakes: [
        { wrong: '彼ならでは、できる人はいない。(there is nobody else)', right: '彼をおいて、できる人はいない。', why: 'ならでは praises what belongs to X. To say nobody else is left, put X aside with をおいて.' }
      ],
      patterns: ['をおいて']
    },
    {
      slug: 'ni-shite',
      title: '〜にして (only at)',
      pattern: 'Noun (age, number, stage) + にして',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only at this point": it finally happened at this stage.',
      explanation: `A man passes an exam on his third try. You want to say more than that he passed: that it took three tries, and that the third one was the one that worked.

The last lesson found one person out of many with をおいて. **にして** finds a stage out of many. 彼は三度目にして、ようやく合格した. "He passed at last, on the third try." The noun in front is a number, an age or a step: 三度目, 五十歳, 十年目. にして says that the thing happened only at this point, and it is usually joined to 初めて or ようやく.

The pair here changes more than one thing. The before-sentence has a person and the after-sentence has a stage, because the pattern only makes sense when the sentence is about a point in time. The pairing shows the job of にして, and not a tidy substitution.

Now you can mark the moment when something finally came true, and let the number carry the long wait.`,
      nuance: 'The noun is always a stage: an age, a count or a step. にして is written Japanese, or a speech. It often has 初めて, ようやく or やっと before the verb. When a stage is tied to something unexpected in the negative, see the next lesson.',
      buildsOn: 'wo-oite',
      bridge: 'をおいて says only this person. にして says only at this stage or level did it finally happen. Often with 初めて or ようやく.',
      before: { t: '彼をおいて、できる人はいない。', r: 'かれ お おいて、 できる ひと わ いない。', e: 'Apart from him, nobody can do it.' },
      after: { t: '彼は三度目にして、ようやく合格した。', r: 'かれ わ さんどめ に して、 ようやく ごうかく した。', e: 'He passed at last, on the third try.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (age / count / stage) + にして + 初めて / ようやく', example: '三度目にして、ようやく' }
      ],
      examples: [
        { t: '五十歳にして、初めて自分の道が見えた。', r: 'ごじっさい に して、 はじめて じぶん の みち が みえた。', e: 'Only at fifty did I see my own path.' },
        { t: '三年目にして、ようやく結果が出た。', r: 'さんねんめ に して、 ようやく けっか が でた。', e: 'Only in the third year did results come.' },
        { t: 'ケンは六十歳にして、初めて海外へ行った。', r: 'けん わ ろくじっさい に して、 はじめて かいがい え いった。', e: 'Ken went abroad for the first time at sixty.' },
        { t: '二度目の挑戦にして、ついに頂上に立った。', r: 'にどめ の ちょうせん に して、 ついに ちょうじょう に たった。', e: 'On the second attempt, she finally stood on the summit.' }
      ],
      mistakes: [
        { wrong: '三度目をおいて、ようやく合格した。(the number three was the stage that worked)', right: '三度目にして、ようやく合格した。', why: 'をおいて puts a person aside. To mark the stage at which it finally happened, use にして.' }
      ],
      patterns: ['にして、初めて', 'にして、ようやく']
    },
    {
      slug: 'ni-shite-even',
      title: '〜にして (even at)',
      pattern: 'Noun (person, level) + にして + negative / unexpected',
      category: 'expression',
      register: 'written',
      meaningShort: '"Even at this level": it could not be done.',
      explanation: `A problem is so hard that even the best teacher in the school could not solve it. You want to say that the level itself could not manage it.

You have just seen **にして** mark the stage at which something finally happened. Reverse the result and the same にして says the opposite. あの先生にして、解けない問題だ. "Even a teacher like that cannot solve this problem." The noun in front is now a person or a level that you would expect to succeed, and the sentence says that even there, it fails. In the first lesson the result was good and the stage was late. Here the result is bad and the level is high.

This is the same word, and the same grammar. Only the direction of the result has changed. It is often read as a mild surprise: if even this person fails, who can do it?

Now you can say "even at this level" in one word, and let the reader feel the difficulty.`,
      nuance: 'The before-sentence is the "only at" use with 初めて: only a teacher like that could solve it. It shows how close the two uses sit. Do not attach 初めて when you mean "even at". The pair shifts the job: the before-sentence shows only at, the after-sentence shows even at. In speech, でさえ says the same thing.',
      buildsOn: 'ni-shite',
      bridge: 'The same にして, with the result reversed: even at this level, it could not be done.',
      before: { t: 'あの先生にして、初めて解ける問題だ。', r: 'あの せんせい に して、 はじめて とける もんだい だ。', e: 'Only a teacher like that could solve this problem.' },
      after: { t: 'あの先生にして、解けない問題だ。', r: 'あの せんせい に して、 とけない もんだい だ。', e: 'Even a teacher like that cannot solve this problem.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (person / level) + にして + negative or unexpected result', example: '専門家にして、予想していなかった' }
      ],
      examples: [
        { t: '専門家にして、この結果は予想していなかった。', r: 'せんもんか に して、 この けっか わ よそう して いなかった。', e: 'Even an expert had not predicted this result.' },
        { t: 'ケンにして、この失敗だ。', r: 'けん に して、 この しっぱい だ。', e: 'Even Ken made this mistake.' },
        { t: '経験豊かな医師にして、診断に迷った。', r: 'けいけん ゆたかな いし に して、 しんだん に まよった。', e: 'Even an experienced doctor hesitated over the diagnosis.' },
        { t: '名人にして、こんな間違いをするのだから、驚きだ。', r: 'めいじん に して、 こんな まちがい お する の だから、 おどろき だ。', e: 'That even a master makes such a mistake is a surprise.' }
      ],
      mistakes: [
        { wrong: 'あの先生にして、初めて解けない問題だ。(even the teacher cannot solve it)', right: 'あの先生にして、解けない問題だ。', why: '初めて goes with "only at this stage". For "even at this level", leave it out.' }
      ],
      patterns: []
    },
    {
      slug: 'hitotsu-de',
      title: '〜ひとつで',
      pattern: 'Noun + ひとつで',
      category: 'expression',
      meaningShort: '"Hangs on this one thing": the result depends on that alone.',
      explanation: `A project might succeed or fail, and you think the whole thing rests on one factor. 次第 says it depends. You want to say that it depends on that and nothing else.

You know **次第で** from N2: 気持ち次第で、結果は変わる. The result depends on the feeling. **ひとつで** puts a number on it: one. 気持ちひとつで、結果は変わる. "The result changes on the feeling alone." The noun in front is the one factor, and the speaker leaves out every other.

It follows a noun: 考え方ひとつで, 言葉ひとつで, 努力ひとつで. It often sits before a result that seems out of proportion to the cause: 言葉ひとつで、人は傷つく. In the other direction you will also see ひとつにかかっている: 決断ひとつにかかっている.

Now you can pick the one thing that matters and say the rest does not count.`,
      nuance: 'It sounds as if the cause is small and the effect is large. Do not use it when several things matter: then 次第 is right. In speech it is often a quiet note of warning or hope.',
      buildsOn: 'n2:shidai-de',
      bridge: '次第 says the result depends on something. ひとつで says it hangs on that one thing alone.',
      before: { t: '気持ち次第で、結果は変わる。', r: 'きもち しだい で、 けっか わ かわる。', e: 'The result changes depending on your feelings.' },
      after: { t: '気持ちひとつで、結果は変わる。', r: 'きもち ひとつ で、 けっか わ かわる。', e: 'The result changes on your feelings alone.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ひとつで', example: '気持ちひとつで' },
        { attachesTo: 'noun', rule: 'Noun + ひとつにかかっている', example: '決断ひとつにかかっている' }
      ],
      examples: [
        { t: '考え方ひとつで、人生は変わる。', r: 'かんがえかた ひとつ で、 じんせい わ かわる。', e: 'Your way of thinking alone can change your life.' },
        { t: '言葉ひとつで、人は傷つく。', r: 'ことば ひとつ で、 ひと わ きずつく。', e: 'A single word can hurt a person.' },
        { t: '努力ひとつで、道は開ける。', r: 'どりょく ひとつ で、 みち わ ひらける。', e: 'The way opens through effort alone.' },
        { t: '会社の将来は、社長の決断ひとつにかかっている。', r: 'かいしゃ の しょうらい わ、 しゃちょう の けつだん ひとつ に かかって いる。', e: 'The future of the company hangs on the president\'s decision alone.' }
      ],
      mistakes: [
        { wrong: '成功は、努力ひとつで決まる。(effort is one of several factors)', right: '成功は、努力次第で決まる。', why: 'ひとつ says this one thing alone. When effort is one factor among several, use 次第.' }
      ],
      patterns: ['ひとつで', 'ひとつにかかって']
    },
    {
      slug: 'ikan',
      title: '〜いかん',
      pattern: 'Noun + いかん (で / では / だ)',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Depending on how it turns out": 次第 in official writing.',
      explanation: `You are writing a notice for a company, and you want to say that the plan depends on the result. 次第 is correct, but in an official paper it sounds a little light. You want the voice of a notice.

You know **次第で** from N2: 結果次第で、計画を変える. **いかん** is an old word for "how", and after a noun it says the same: how it turns out. 結果いかんで、計画を変える. "Depending on the result, we will change the plan." Nothing in the meaning is new. Only the voice has changed, from light to official.

It follows a noun, and it usually ends in で, では or だ: 結果いかんでは, 天候いかんで, 君の返事いかんだ. It is the voice of a notice, a rule book or a formal letter.

Now you can write that something depends on something else, in the style an office would use.`,
      nuance: 'いかん is written Japanese, or a formal speech. It sounds strange in friendly talk, so keep 次第 there. In writing it is usually in kana. Do not confuse it with the いかん of older or western speech, as in 行ってはいかん, "you must not go". That is いけない, a different word.',
      buildsOn: 'n2:shidai-de',
      bridge: 'いかん is an old word for "how". After a noun it means 次第 in official writing: depending on how it turns out.',
      before: { t: '結果次第で、計画を変える。', r: 'けっか しだい で、 けいかく お かえる。', e: 'Depending on the result, we will change the plan.' },
      after: { t: '結果いかんで、計画を変える。', r: 'けっか いかん で、 けいかく お かえる。', e: 'Depending on how the result turns out, we will change the plan.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + いかん + で / では / だ', example: '結果いかんで' }
      ],
      examples: [
        { t: '試験の結果いかんで、進学先を決める。', r: 'しけん の けっか いかん で、 しんがくさき お きめる。', e: 'We will decide the next school depending on the exam result.' },
        { t: '天候いかんでは、大会を中止することがある。', r: 'てんこう いかん で わ、 たいかい お ちゅうし する こと が ある。', e: 'Depending on the weather, the tournament may be cancelled.' },
        { t: '理由いかんでは、欠席を認める。', r: 'りゆう いかん で わ、 けっせき お みとめる。', e: 'Depending on the reason, absence may be allowed.' },
        { t: '交渉の成否いかんで、会社の将来が決まる。', r: 'こうしょう の せいひ いかん で、 かいしゃ の しょうらい が きまる。', e: 'The company\'s future depends on whether the talks succeed.' }
      ],
      mistakes: [
        { wrong: '明日行くかどうかは、天気いかんだね。(chatting with a friend)', right: '明日行くかどうかは、天気次第だね。', why: 'いかん is the voice of a notice. In chat, 次第 is the natural word.' }
      ],
      patterns: ['いかんで', 'いかんでは', 'いかんだ']
    },
    {
      slug: 'ikan-ni-yorazu',
      title: '〜いかんによらず',
      pattern: 'Noun + のいかんによらず / いかんにかかわらず',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Whatever it may be": nothing depends on it.',
      explanation: `A school sets a rule, and the rule has no exceptions. The reason for being absent does not matter. You want to say that in the language of a notice.

The last lesson made things depend: 理由いかんでは、欠席を認める. "Depending on the reason, absence may be allowed." Now add **によらず**. You know ず from N3, the old negative that means "not". によらず is "not depending on", so いかんによらず says that nothing depends on it. 理由のいかんによらず、欠席は認めない. "Whatever the reason may be, absence is not allowed." The noun usually takes の before いかん.

The pattern has a partner with the same meaning: いかんにかかわらず. 結果のいかんにかかわらず、全力を尽くす. A third partner is equally common in notices: 理由のいかんを問わず. All three close a clause, and the main sentence says what holds in every case.

Now you can write a rule that has no exceptions, and sound like a rule book.`,
      nuance: 'Both forms are formal. They are used in rules, notices and contracts. In a plain sentence, either one can be replaced with にかかわらず or を問わず, but the いかん forms sound more official. いかんを問わず is the same again.',
      buildsOn: 'ikan',
      bridge: 'いかん made things depend. Add によらず, with the old negative ず, and nothing depends: whatever it may be. いかんにかかわらず is the same.',
      before: { t: '理由いかんでは、欠席を認める。', r: 'りゆう いかん で わ、 けっせき お みとめる。', e: 'Depending on the reason, absence may be allowed.' },
      after: { t: '理由のいかんによらず、欠席は認めない。', r: 'りゆう の いかん に よらず、 けっせき わ みとめない。', e: 'Whatever the reason, absence is not allowed.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + いかんによらず', example: '理由のいかんによらず' },
        { attachesTo: 'noun', rule: 'Noun + の + いかんにかかわらず', example: '結果のいかんにかかわらず' }
      ],
      examples: [
        { t: '理由のいかんによらず、遅刻は認めない。', r: 'りゆう の いかん に よらず、 ちこく わ みとめない。', e: 'Whatever the reason, lateness is not allowed.' },
        { t: '国籍のいかんによらず、誰でも参加できる。', r: 'こくせき の いかん に よらず、 だれ でも さんか できる。', e: 'Anyone can take part, whatever their nationality.' },
        { t: '結果のいかんにかかわらず、全力を尽くす。', r: 'けっか の いかん に かかわらず、 ぜんりょく お つくす。', e: 'Whatever the result, we will do our best.' },
        { t: '年齢のいかんによらず、応募できる。', r: 'ねんれい の いかん に よらず、 おうぼ できる。', e: 'Anyone may apply, whatever their age.' }
      ],
      mistakes: [
        { wrong: '結果のいかんによって、全力を尽くす。(whatever the result, you will do your best)', right: '結果のいかんによらず、全力を尽くす。', why: 'によって makes things depend. To say nothing depends on it, use によらず.' }
      ],
      patterns: ['いかんによらず', 'いかんにかかわらず']
    },
    {
      slug: 'you-ni-yotte-wa',
      title: '〜ようによっては',
      pattern: 'Verb ます-stem + ようによっては',
      category: 'expression',
      meaningShort: '"Depending on how you do it": the way of doing changes the result.',
      explanation: `A job looks dull, and a friend complains. You want to say that it is not dull if you look at it a certain way. The result changes with the way you do it.

You know **によって** from N3: 人によっては、楽しい仕事だ. It says that the result varies with the person. Now change what varies. **よう** after a verb stem means "the way of doing it": 考えよう, 使いよう, 言いよう. Put によっては after it, and the sentence says: depending on how you do it. 考えようによっては、楽しい仕事だ. "Depending on how you look at it, it is a pleasant job."

Take the ます-stem of the verb and add ようによっては: 見ようによっては, 使いようによっては, 直しようによっては. The main clause says what the result can be, and it is often a surprise or a hopeful turn.

Now you can say that a thing is not fixed, and that the way of doing it can change its nature.`,
      nuance: 'You can drop the は and say ようによって. It is natural in speech and in writing. Do not confuse よう here with ように, "so that": here よう follows the ます-stem and makes a noun, "the way of doing".',
      buildsOn: 'n3:ni-yotte-depending',
      bridge: 'によって says the result varies with something. よう after a verb stem is "the way of doing it". Together: depending on how you do it.',
      before: { t: '人によっては、楽しい仕事だ。', r: 'ひと に よって わ、 たのしい しごと だ。', e: 'Depending on the person, it is a pleasant job.' },
      after: { t: '考えようによっては、楽しい仕事だ。', r: 'かんがえよう に よって わ、 たのしい しごと だ。', e: 'Depending on how you look at it, it is a pleasant job.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + ようによっては', example: '考えようによっては' }
      ],
      examples: [
        { t: '考えようによっては、失敗も大切な経験だ。', r: 'かんがえよう に よって わ、 しっぱい も たいせつな けいけん だ。', e: 'Depending on how you look at it, failure too is a valuable experience.' },
        { t: '使いようによっては、この道具は便利だ。', r: 'つかいよう に よって わ、 この どうぐ わ べんり だ。', e: 'Depending on how you use it, this tool is handy.' },
        { t: '言いようによっては、相手を傷つけずに済む。', r: 'いいよう に よって わ、 あいて お きずつけず に すむ。', e: 'Depending on how you say it, you can avoid hurting the other person.' },
        { t: '直しようによっては、まだ使える。', r: 'なおしよう に よって わ、 まだ つかえる。', e: 'Depending on how you mend it, it may still be usable.' }
      ],
      mistakes: [
        { wrong: '考えによっては、楽しい仕事だ。', right: '考えようによっては、楽しい仕事だ。', why: 'によっては needs the thing that varies. Here it is the way you look at it, so turn the verb into a way with よう: 考えよう.' },
        { wrong: '考えるようによっては、楽しい仕事だ。(taking the verb as it is)', right: '考えようによっては、楽しい仕事だ。', why: 'The verb goes in the ます-stem form, and よう is a noun: 考えよう, "the way of thinking".' }
      ],
      patterns: ['ようによっては', 'ようによって']
    },
    {
      slug: 'bun-ni-wa',
      title: '〜分には',
      pattern: 'Plain verb + 分には',
      category: 'expression',
      meaningShort: '"As far as that much goes": fine within a limit.',
      explanation: `A friend asks whether a sport is good fun. You can say that it is, but only as a spectator. If you were to play it, it would be hard. You want to name the limit, and say that inside it everything is fine.

You know **限り** from N2: 見ている限り、問題はない. "As far as I can see, there is no problem." It sets a condition. **分には** sets a portion instead: as far as that much goes. 見ている分には、楽しい. "As far as watching goes, it is fun." The speaker has measured out a share, and has said nothing about the rest.

It follows a plain verb or an い-adjective: 見る分には, 食べる分には, 多い分には困らない. What follows says that all is well, and there is often a quiet "but" in the air: 見ている分には楽しいが、やるのは大変だ.

Now you can accept something within a limit, and let the listener hear that the limit is the point.`,
      nuance: '分には implies a limit that is not stated. The sentence that follows is often a plain positive, such as 問題ない or 十分だ, and the real warning is hidden in what was left out. It is a spoken pattern, but it also appears in written essays.',
      buildsOn: 'n2:kagiri',
      bridge: '限り sets a condition: as long as. 分には sets a portion: as far as that much goes, there is no problem.',
      before: { t: '見ている限り、問題はない。', r: 'みて いる かぎり、 もんだい わ ない。', e: 'As far as I can see, there is no problem.' },
      after: { t: '見ている分には、楽しい。', r: 'みて いる ぶん に わ、 たのしい。', e: 'As far as watching goes, it is fun.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 分には', example: '見ている分には' },
        { attachesTo: 'i-adj', rule: 'い-adjective + 分には', example: '多い分には' }
      ],
      examples: [
        { t: '見ている分には、楽しいスポーツだ。', r: 'みて いる ぶん に わ、 たのしい すぽーつ だ。', e: 'As far as watching goes, it is a fun sport.' },
        { t: '食べる分には、問題ない。', r: 'たべる ぶん に わ、 もんだい ない。', e: 'There is no problem as far as eating it goes.' },
        { t: '読む分には、辞書なしでもだいじょうぶだ。', r: 'よむ ぶん に わ、 じしょ なし でも だいじょうぶ だ。', e: 'For reading, you can manage without a dictionary.' },
        { t: '少し歩く分には、ひざは痛くない。', r: 'すこし あるく ぶん に わ、 ひざ わ いたく ない。', e: 'My knee does not hurt as long as I only walk a little.' }
      ],
      mistakes: [
        { wrong: '見ている限り、楽しいスポーツだ。(you are only a spectator, and playing it is another matter)', right: '見ている分には、楽しいスポーツだ。', why: '限り sets a condition. 分には marks a portion and hints that the rest is a different story.' }
      ],
      patterns: ['分には']
    }
  ]
}

export default chapter
