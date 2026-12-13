import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 3,
  title: 'The old "should": べし',
  arc: 'You know べき, but you can\'t yet read the rest of its family: the sign on the wall, the purpose clause, the thing that was bound to happen.',
  lessons: [
    {
      slug: 'bekarazu',
      title: '〜べからず',
      pattern: 'Verb dictionary form + べからず',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Must not": the old prohibition, as written on signs.',
      explanation: `You walk past a park and see a wooden board: 芝生に入るべからず. You know 入るべきではない, "one ought not to go in", but this board does not offer a view. It forbids, and it does so in a voice that looks as old as the park.

You know **べき** from N3: 約束は守るべきだ. べき is one shape of an older word, **べし**, which meant "should" and "must". The old word has its own negative, and you already know the piece it is made from: **ず**, the old negative, from N3. べし with ず is **べからず**. "Must not." The verb stays in the dictionary form, and べからず closes the sentence.

You meet it on signs and notices (立ち入るべからず, 落書きするべからず), and in the "べからず集", the little lists of rules that clubs and schools write. する can be するべからず or すべからず.

In modern Japanese, a sign that wants to be friendly says ないでください. べからず is chosen when someone wants a stern, old-fashioned tone, or a smile at that tone.

Now you can read the board at the park gate, and the old rules of a village or a school.`,
      nuance: 'べからず is a deliberate archaism. It survives on signs, in mottoes and in humorous "do not" lists. In speech it sounds like a joke. It never takes a polite ending, and it does not change for tense. A rule you actually want to enforce today is てはいけない or ないでください.',
      buildsOn: 'n3:beki',
      bridge: 'べき is one shape of an old word, べし. Its negative, with the ず you now know, is べからず: "must not", as written on signs.',
      before: { t: 'ここに入るべきではない。', r: 'ここ に はいる べき で わ ない。', e: 'One ought not to go in here.' },
      after: { t: 'ここに入るべからず。', r: 'ここ に はいる べからず。', e: 'Do not enter here.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + べからず', example: '入るべからず' },
        { attachesTo: 'verb-irregular', rule: 'する → するべからず or すべからず', example: 'すべからず' }
      ],
      examples: [
        { t: '公園の入口に「芝生に入るべからず」と書いてあった。', r: 'こうえん の いりぐち に 「 しばふ に はいる べからず 」 と かいて あった。', e: 'At the park entrance it said: "Keep off the grass".' },
        { t: '新聞は、この行為を許すべからずと書いた。', r: 'しんぶん わ、 この こうい お ゆるす べからず と かいた。', e: 'The newspaper wrote that this act must not be forgiven.' },
        { t: '父の部屋には、「廊下を走るべからず」と書かれた古い札がかかっている。', r: 'ちち の へや に わ、 「 ろうか お はしる べからず 」 と かかれた ふるい ふだ が かかって いる。', e: 'In my father\'s room hangs an old plaque that says: "No running in the corridor".' },
        { t: 'この寮には、「夜十時以降に大声を出すべからず」という決まりがある。', r: 'この りょう に わ、 「 よる じゅうじ いこう に おおごえ お だす べからず 」 と いう きまり が ある。', e: 'This dormitory has a rule: "No shouting after ten at night".' }
      ],
      mistakes: [
        { wrong: '人の悪口を言うべからずだと思う。(giving your opinion in an essay)', right: '人の悪口を言うべきではないと思う。', why: 'べからず is the ban itself, written on a board. To give your view of what one ought not to do, keep べきではない.' },
        { wrong: 'ケン、ここで走るべからず。(telling a friend, in conversation)', right: 'ケン、ここで走らないで。', why: 'べからず is a board or a rule list. Spoken to a friend, it is a joke. Use ないで or てはいけない.' },
        { wrong: 'ここに入らないべからず。', right: 'ここに入るべからず。', why: 'べからず already holds the negative. The verb in front stays in the dictionary form.' }
      ],
      patterns: ['べからず']
    },
    {
      slug: 'bekarazaru',
      title: '〜べからざる',
      pattern: 'Verb dictionary form + べからざる + Noun',
      category: 'auxiliary',
      register: 'written',
      meaningShort: 'The ban before a noun: an act that must not be done, or a thing one cannot do without.',
      explanation: `A newspaper calls a company's cover-up 許すべからざる行為, and a textbook calls water 生活に欠くべからざるもの. The first says "an act that must not be forgiven", and the second says "a thing that must not be lacking", meaning something you cannot do without.

You know **べからず** from the last lesson: この行為を許すべからず. It ends a sentence. But a ban often has to describe a noun, "an act that must not be forgiven". Swap ず for **ざる**, the form you met at the start of this chapter, and the same ban can sit in front of a noun: 許すべからざる行為だ. "An unforgivable act."

The second sense comes from the verb. 欠く means "to lack", so 欠くべからざる is "must not be lacking": essential. This is the most common use today: 欠くべからざる存在, 欠くべからざる条件.

You will find a handful of these, and they are fixed: 許すべからざる, 欠くべからざる, 侵すべからざる (inviolable), 動かすべからざる (unshakeable: 動かすべからざる証拠, 動かすべからざる事実).

Now you can read the leading article in a newspaper, and say that something is both forbidden and indispensable.`,
      nuance: 'This is a set of phrases, not a free pattern. Learn 許すべからざる, 欠くべからざる, 侵すべからざる and 動かすべからざる, and be careful about coining new ones. 欠く is the usual verb: 欠かせない is the everyday word for "indispensable".',
      buildsOn: 'bekarazu',
      bridge: 'べからず ends a sentence. Swap ず for ざる and the same ban can sit before a noun: a thing that must not be done.',
      before: { t: 'この行為を許すべからず。', r: 'この こうい お ゆるす べからず。', e: 'This act must not be forgiven.' },
      after: { t: '許すべからざる行為だ。', r: 'ゆるす べからざる こうい だ。', e: 'It is an act that must not be forgiven.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + べからざる + noun', example: '許すべからざる行為' }
      ],
      examples: [
        { t: '約束を破ることは、許すべからざる裏切りだ。', r: 'やくそく お やぶる こと わ、 ゆるす べからざる うらぎり だ。', e: 'Breaking a promise is an unforgivable betrayal.' },
        { t: '水は、人間の生活に欠くべからざるものである。', r: 'みず わ、 にんげん の せいかつ に かく べからざる もの で ある。', e: 'Water is something human life cannot do without.' },
        { t: '言論の自由は、侵すべからざる権利だ。', r: 'げんろん の じゆう わ、 おかす べからざる けんり だ。', e: 'Freedom of speech is an inviolable right.' },
        { t: 'すずき先生は、このチームに欠くべからざる存在だ。', r: 'すずき せんせい わ、 この ちーむ に かく べからざる そんざい だ。', e: 'Professor Suzuki is someone this team cannot do without.' }
      ],
      mistakes: [
        { wrong: 'ここに入るべからざる。', right: 'ここに入るべからず。', why: 'ざる sits before a noun. A sentence that ends on the ban takes ず.' },
        { wrong: '水は生活に欠くべからざるのものだ。', right: '水は生活に欠くべからざるものだ。', why: 'べからざる joins a noun directly, with no の.' }
      ],
      patterns: ['べからざる']
    },
    {
      slug: 'majiki',
      title: '〜まじき',
      pattern: 'Noun + にあるまじき + Noun',
      category: 'expression',
      register: 'written',
      meaningShort: '"Unworthy of": the conduct a person in this role must never show.',
      explanation: `A teacher shouts at a pupil in front of the class, and the next day the paper calls it 教師にあるまじき行為. The point is not that nobody should ever do this. The point is that it is wrong for someone who is a teacher.

You know **べからざる** from the last lesson: 許すべからざる行為だ. It names an act that nobody may do. **まじき** is cousin to it, and it names an act that is unworthy of one particular role. The old word まじ is the negative twin of べし: "should not", "is not fitting". まじき is its form before a noun. Put it after ある with に, and you get the fixed phrase **にあるまじき**: 教師にあるまじき行為, "conduct unbecoming a teacher".

The role goes in front: 教師, 医者, 政治家, 公務員, 親. After it come the nouns for conduct: 行為, 発言, 態度, 姿. You will also see として in place of に, with the same meaning: 教師としてあるまじき行為.

This is almost the only way まじき appears. 許すまじき (許すまじ) and あるまじき are the old survivors; do not make up more.

Now you can say what is wrong for a person of a given role, with a sharp edge.`,
      nuance: 'The role is a role that carries a duty. にあるまじき is a strong criticism, so it suits an editorial or a formal complaint. A person is not judged on a whim: the role is named, and the standard comes with it. You cannot say this about yourself or a friend without a very formal tone.',
      buildsOn: 'bekarazaru',
      bridge: 'べからざる names an act nobody may do. まじき names an act unworthy of one role. It almost always appears as 〜にあるまじき.',
      before: { t: '許すべからざる行為だ。', r: 'ゆるす べからざる こうい だ。', e: 'It is an act that must not be forgiven.' },
      after: { t: '教師にあるまじき行為だ。', r: 'きょうし に あるまじき こうい だ。', e: 'It is conduct unworthy of a teacher.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a role) + にあるまじき + noun', example: '教師にあるまじき行為' }
      ],
      examples: [
        { t: '生徒を殴るなんて、教師にあるまじき行為だ。', r: 'せいと お なぐる なんて、 きょうし に あるまじき こうい だ。', e: 'Striking a pupil is conduct unworthy of a teacher.' },
        { t: '患者に冷たく当たるのは、医者にあるまじき態度だ。', r: 'かんじゃ に つめたく あたる の わ、 いしゃ に あるまじき たいど だ。', e: 'Treating a patient coldly is an attitude unworthy of a doctor.' },
        { t: '大臣は、政治家にあるまじき発言をして辞任した。', r: 'だいじん わ、 せいじか に あるまじき はつげん お して じにん した。', e: 'The minister resigned after making a remark unworthy of a politician.' },
        { t: '子どもを放っておくのは、親にあるまじき姿だと言われた。', r: 'こども お ほうって おく の わ、 おや に あるまじき すがた だ と いわれた。', e: 'I was told that leaving a child alone is conduct unworthy of a parent.' }
      ],
      mistakes: [
        { wrong: '教師に許すべからざる行為だ。', right: '教師にあるまじき行為だ。', why: 'べからざる names an act nobody may do. For an act unworthy of a role, use にあるまじき.' },
        { wrong: '教師であるまじき行為だ。', right: '教師にあるまじき行為だ。', why: 'The role takes に: にあるまじき. で would make it a different word.' }
      ],
      patterns: ['あるまじき']
    },
    {
      slug: 'beku',
      title: '〜べく',
      pattern: 'Verb dictionary form + べく',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"In order to": the formal, written purpose clause.',
      explanation: `A news report says that a young man moved to Tokyo to become a doctor. You know ために, and the sentence works with it. But a report or a speech reaches for something more formal: a news story about an inquiry writes 真相を明らかにすべく.

You know **ために** from N4: 医者になるために、東京へ行った. **べく** does the same job in writing. It is the joining shape of べし, the word behind べき and べからず in this chapter. べし said "should", so べく carries "it should be done", and a purpose is exactly that: what one is aiming to do. 医者になるべく、東京へ行った. "He went to Tokyo in order to become a doctor." The verb is in the dictionary form, and する can be すべく or するべく.

The second half must be something you do on purpose: went, started, worked, trained. A command or a wish does not suit it, and neither does a plain event.

Now you can write the purpose of an action in the voice of a news report, a speech or a formal notice.`,
      nuance: 'べく is written Japanese. In speech it sounds stiff or comic. It cannot be negated, so ないべく does not exist: use ないように. The action that follows must be a deliberate one. For a request or a wish, keep ために or ように.',
      buildsOn: 'bekarazu',
      bridge: 'べく is べし in its joining shape. "So that it should happen" becomes a formal "in order to".',
      before: { t: '医者になるために、東京へ行った。', r: 'いしゃ に なる ため に、 とうきょう え いった。', e: 'He went to Tokyo in order to become a doctor.' },
      after: { t: '医者になるべく、東京へ行った。', r: 'いしゃ に なる べく、 とうきょう え いった。', e: 'He went to Tokyo with the aim of becoming a doctor.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + べく', example: '明らかにすべく' },
        { attachesTo: 'verb-irregular', rule: 'する → するべく or すべく', example: 'すべく' }
      ],
      examples: [
        { t: '真相を明らかにすべく、警察は調査を始めた。', r: 'しんそう お あきらか に す べく、 けいさつ わ ちょうさ お はじめた。', e: 'The police began an investigation to establish the truth.' },
        { t: 'マリアは全国大会で優勝すべく、毎日練習を重ねた。', r: 'まりあ わ ぜんこく たいかい で ゆうしょう す べく、 まいにち れんしゅう お かさねた。', e: 'Maria practised every day with the aim of winning the national tournament.' },
        { t: '期待に応えるべく、会社は新しい制度を作った。', r: 'きたい に こたえる べく、 かいしゃ わ あたらしい せいど お つくった。', e: 'The company created a new system in order to meet expectations.' },
        { t: '彼の無実を証明すべく、弁護士は証拠を集めた。', r: 'かれ の むじつ お しょうめい す べく、 べんごし わ しょうこ お あつめた。', e: 'The lawyer gathered evidence to prove his innocence.' }
      ],
      mistakes: [
        { wrong: '合格するべく、勉強してください。', right: '合格するために、勉強してください。', why: 'The clause after べく reports a deliberate action. A request, such as ください, keeps ために.' },
        { wrong: '失敗しないべく、確認した。', right: '失敗しないように、確認した。', why: 'べく does not take the negative. To aim at "not happening", use ように.' }
      ],
      patterns: ['べく']
    },
    {
      slug: 'beku-mo-nai',
      title: '〜べくもない',
      pattern: 'Verb dictionary form + べくもない',
      category: 'expression',
      register: 'written',
      meaningShort: '"There is no way to": the goal is out of reach.',
      explanation: `A small team has trained hard for years, but a champion side has just beaten them by a big margin. You want to say that winning the title is not just unlikely. It is out of the question. 優勝は望めない is true, but it sounds like a calm report.

You know **べく** from the last lesson: 優勝すべく練習した. べく reaches towards a goal. Add **もない**, and the reach fails: there is not even the chance of it. 今の力では、優勝は望むべくもない. "With our present strength, there is no hope of winning." もない is the negative "not even", and べく is the aim. So the phrase says that nobody could aim at it.

It follows the dictionary form of a small set of verbs: 望む, 知る, 疑う, 比べる, 期待する. する can be するべくもない or すべくもない.

It is a grave and rather sad phrase, used about things that cannot be had or known.

Now you can say that something is out of reach in the voice of a newspaper column, and with a sigh.`,
      nuance: 'べくもない is a set phrase with a short list of verbs: 望む, 知る, 疑う, 比べる, 期待する. It attaches to a plain verb in the dictionary form, so the potential form (望める) does not appear in front. It is written, serious and usually about something you wish for, or something you cannot find out.',
      buildsOn: 'beku',
      bridge: 'べく reaches towards a goal. べくもない says the goal is out of reach: there is no way one could.',
      before: { t: '今の力では、優勝は望めない。', r: 'いま の ちから で わ、 ゆうしょう わ のぞめない。', e: 'With our present strength, we cannot hope to win.' },
      after: { t: '今の力では、優勝は望むべくもない。', r: 'いま の ちから で わ、 ゆうしょう わ のぞむ べくも ない。', e: 'With our present strength, there is no hope of winning.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + べくもない', example: '望むべくもない' },
        { attachesTo: 'verb-irregular', rule: 'する → するべくもない or すべくもない', example: '期待すべくもない' }
      ],
      examples: [
        { t: '以前のような賑わいは、もう望むべくもない。', r: 'いぜん の ような にぎわい わ、 もう のぞむ べくも ない。', e: 'The bustle there used to be cannot be hoped for any longer.' },
        { t: '当時の私には、彼の本当の気持ちなど知るべくもなかった。', r: 'とうじ の わたし に わ、 かれ の ほんとう の きもち など しる べくも なかった。', e: 'In those days, I had no way of knowing how he really felt.' },
        { t: 'これほどの借金では、返済など期待すべくもない。', r: 'これ ほど の しゃっきん で わ、 へんさい など きたい す べくも ない。', e: 'With a debt this large, there is no hope of repayment.' },
        { t: '彼の才能は、疑うべくもない。', r: 'かれ の さいのう わ、 うたがう べくも ない。', e: 'There is no doubting his talent.' }
      ],
      mistakes: [
        { wrong: '優勝すべくもなく、毎日練習を重ねた。(you trained in order to win)', right: '優勝すべく、毎日練習を重ねた。', why: 'べく is the goal you reach for. べくもない says it is out of reach.' },
        { wrong: '今の力では、優勝は望めるべくもない。', right: '今の力では、優勝は望むべくもない。', why: 'べくもない follows the dictionary form of the verb. The potential 望める does not go in front.' }
      ],
      patterns: ['べくもない', 'べくもなかった']
    },
    {
      slug: 'beku-shite',
      title: '〜べくして',
      pattern: 'Verb dictionary form + べくして + same verb (past)',
      category: 'expression',
      register: 'written',
      meaningShort: '"Just as it was bound to": it happened because it had to.',
      explanation: `After an accident, an inquiry says that the signs had been there for years. It did not happen by chance. It happened because the conditions were all in place. A plain 事故は起こった tells you the fact, and it says nothing about the inevitability.

You know **べく** from this chapter: 医者になるべく、東京へ行った. There it pointed at an aim. Repeat the verb on both sides of べくして, and the same word now points at fate: 事故は起こるべくして起こった. "The accident happened because it was always going to." The first verb is in the dictionary form with べくして, and the second is the same verb, usually in the past.

The sense is "as it should", or "as it was bound to". It comes after an event and looks back with a shrug or a sigh: 勝つべくして勝った, 負けるべくして負けた.

It reads like a verdict, and it often appears in analysis, history and sport reports.

Now you can say that an outcome was not an accident, in the voice of someone who saw it coming.`,
      nuance: 'The two verbs must be the same. The pattern is nearly always past, because it looks back on what happened. It is a judgement, so it says something about the causes: the event was the natural result of the situation.',
      buildsOn: 'beku',
      bridge: 'Repeat the verb around べくして and the meaning turns to fate: it happened because it was always going to.',
      before: { t: '事故は起こった。', r: 'じこ わ おこった。', e: 'The accident happened.' },
      after: { t: '事故は起こるべくして起こった。', r: 'じこ わ おこる べくして おこった。', e: 'The accident happened because it was bound to.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb dictionary form + べくして + same verb (past)', example: '起こるべくして起こった' },
        { attachesTo: 'verb-irregular', rule: 'する → するべくして / すべくして', example: '失敗すべくして失敗した' }
      ],
      examples: [
        { t: '十分な準備をしたので、彼女は勝つべくして勝った。', r: 'じゅうぶんな じゅんび お した ので、 かのじょ わ かつ べくして かった。', e: 'She had prepared fully, so she won because she was bound to.' },
        { t: '安全の確認を怠ったので、あの失敗は起こるべくして起こった。', r: 'あんぜん の かくにん お おこたった ので、 あの しっぱい わ おこる べくして おこった。', e: 'They had neglected safety checks, so that failure was bound to happen.' },
        { t: 'ケンは負けるべくして負けた。練習を一度もしていなかった。', r: 'けん わ まける べくして まけた。 れんしゅう お いちど も して いなかった。', e: 'Ken lost because he was bound to lose. He had not practised once.' },
        { t: 'この町の変化は、起こるべくして起こったものだ。', r: 'この まち の へんか わ、 おこる べくして おこった もの だ。', e: 'The change in this town was bound to happen.' }
      ],
      mistakes: [
        { wrong: '大会に出るべくして、毎日練習した。', right: '大会に出るべく、毎日練習した。', why: 'For a purpose, use べく alone. べくして needs the same verb again and says it was bound to happen.' },
        { wrong: '負けるべくして終わった。', right: '負けるべくして負けた。', why: 'The verb after べくして repeats the verb before it.' }
      ],
      patterns: ['べくして']
    },
    {
      slug: 'te-shikarubeki',
      title: '〜てしかるべきだ',
      pattern: 'Verb て + しかるべきだ',
      category: 'expression',
      register: 'formal',
      meaningShort: '"It would only be proper that": a measured way to say someone should.',
      explanation: `A colleague has worked late for months, and nobody has praised her. You think she ought to be rewarded, but 彼女は評価されるべきだ is a verdict from a judge. What you mean is gentler: it would only be fitting.

You know **べき** from N3: 彼は謝るべきだ. It tells someone what is right. **てしかるべきだ** steps back. 彼は謝ってしかるべきだ. "It would be only proper for him to apologise." しかる comes from an old word, しかり, "to be so". So しかるべき is "as it should be", and it is the old べき with room to stand back.

The verb takes て, and the sentence usually ends with だ or です: これだけ働いたので、もっと認められてしかるべきだ. "After working this hard, she should be given more credit."

Separately, しかるべき stands alone before a noun, meaning "proper" or "appropriate": しかるべき手続き, しかるべき処置.

Now you can say what would only be right, without pointing a finger.`,
      nuance: 'てしかるべきだ is calmer than べきだ. It states what would be natural and proper, and it fits a formal, reasoned argument. It is a judgement about what would be fitting, not a rule. For a rule, use なければならない. しかるべき before a noun is a common formal word in business and law.',
      buildsOn: 'n3:beki',
      bridge: 'べきだ tells someone what to do. てしかるべきだ steps back and says what would only be proper.',
      before: { t: '彼は謝るべきだ。', r: 'かれ わ あやまる べき だ。', e: 'He ought to apologise.' },
      after: { t: '彼は謝ってしかるべきだ。', r: 'かれ わ あやまって しかるべき だ。', e: 'It would only be proper for him to apologise.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + しかるべきだ', example: '評価されてしかるべきだ' },
        { attachesTo: 'noun', rule: 'しかるべき + noun', example: 'しかるべき手続き' }
      ],
      examples: [
        { t: 'これだけ働いたので、マリアはもっと認められてしかるべきだ。', r: 'これ だけ はたらいた ので、 まりあ わ もっと みとめられて しかるべき だ。', e: 'After working this hard, Maria should be given more credit.' },
        { t: '事故が起きたので、会社から説明があってしかるべきです。', r: 'じこ が おきた ので、 かいしゃ から せつめい が あって しかるべき です。', e: 'An accident has happened, so it would only be proper for the company to explain.' },
        { t: 'あれだけ失礼なことを言われたら、怒ってしかるべきだ。', r: 'あれ だけ しつれいな こと お いわれたら、 おこって しかるべき だ。', e: 'After being told such rude things, it is only right to be angry.' },
        { t: 'この件は、しかるべき手続きを経て、決まった。', r: 'この けん わ、 しかるべき てつづき お へて、 きまった。', e: 'This matter was settled through the proper procedure.' }
      ],
      mistakes: [
        { wrong: '試験が近いので、私はもっと勉強してしかるべきだ。(you are telling yourself)', right: '試験が近いので、私はもっと勉強するべきだ。', why: 'べきだ can push you yourself. てしかるべきだ judges what others or the world ought to do or give, so about your own duty it sounds odd.' },
        { wrong: '会議は八時に始まってしかるべきだ。(it is a company rule)', right: '会議は八時に始まらなければならない。', why: 'てしかるべきだ is a judgement of what would be fitting. A rule that forces it is なければならない.' },
        { wrong: '彼は謝るてしかるべきだ。', right: '彼は謝ってしかるべきだ。', why: 'てしかるべき follows the て-form of the verb, so 謝る becomes 謝って.' }
      ],
      patterns: ['てしかるべき', 'しかるべき']
    }
  ]
}

export default chapter
