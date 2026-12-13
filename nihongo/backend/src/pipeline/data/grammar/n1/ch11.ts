import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 11,
  title: 'Because, in writing',
  arc: 'You can give a reason with から, ので and ために, but you can\'t yet give one that sounds like an essay, an apology or an obligation.',
  lessons: [
    {
      slug: 'yue-ni',
      title: '〜ゆえに',
      pattern: 'Noun + ゆえに',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Because of": a heavy reason, in the voice of an essay.',
      explanation: `You are writing an essay on why some children in the past could not go to school. 貧しさのために works, but in an essay, a speech or a judgement, ために can sound light, as if you were explaining a late train.

You know **のために** from N4: 貧しさのために、学校に行けなかった. **ゆえ** is an old noun meaning "reason". Today it is usually written in kana, and it sits straight after a noun, with no の: 貧しさゆえに. "Because of poverty." The sentence and the reason are the same, but the voice changes. It sounds like an essay, a proof or a line from a novel.

You can also hang a noun on it with の: 若さゆえの過ち, "a mistake that comes of youth". The reason is heavy and usually inevitable: something the person could not help.

You will meet ゆえに in essays, in law, in philosophy and in the news. Now you can give a reason the way a writer does, when the reason is the point of the sentence.`,
      nuance: 'ゆえに is not for small matters. A late train, a cold, a forgotten umbrella: use ので or から. It also does not take requests, questions or invitations after it. Because it is a written voice, it sounds stiff or theatrical in a casual chat.',
      buildsOn: 'n4:tame-ni-cause',
      bridge: 'のために gives a cause in any voice. ゆえに gives it in the voice of an essay or a proof, straight after the noun.',
      before: { t: '貧しさのために、学校に行けなかった。', r: 'まずしさ の ため に、 がっこう に いけなかった。', e: 'Because of poverty, I could not go to school.' },
      after: { t: '貧しさゆえに、学校に行けなかった。', r: 'まずしさ ゆえ に、 がっこう に いけなかった。', e: 'Because of poverty, I could not go to school.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ゆえに', example: '貧しさゆえに' },
        { attachesTo: 'noun', rule: 'Noun + ゆえの + noun', example: '若さゆえの過ち' }
      ],
      examples: [
        { t: 'ケンは若さゆえに、危険を恐れなかった。', r: 'けん わ わかさ ゆえ に、 きけん お おそれなかった。', e: 'Because of his youth, Ken did not fear danger.' },
        { t: '小さな村ゆえに、住民はみな知り合いだ。', r: 'ちいさな むら ゆえ に、 じゅうみん わ みな しりあい だ。', e: 'Being a small village, everyone knows everyone.' },
        { t: '豊かさゆえの悩みを抱える人も多い。', r: 'ゆたかさ ゆえ の なやみ お かかえる ひと も おおい。', e: 'Many people also carry worries that come with wealth.' },
        { t: 'アンナは優しさゆえに、人に頼まれると断れなかった。', r: 'あんな わ やさしさ ゆえ に、 ひと に たのまれる と ことわれなかった。', e: 'Because of her kindness, Anna could not refuse when people asked her.' }
      ],
      mistakes: [
        { wrong: '健康ゆえに、毎朝走っている。(you mean "for my health")', right: '健康のために、毎朝走っている。', why: 'のために can mean "for the sake of". ゆえに only gives a cause.' },
        { wrong: '今日は雨ゆえに、傘を持って行きましょう。(you are chatting about the weather)', right: '今日は雨なので、傘を持って行きましょう。', why: 'ゆえに is a heavy written reason. For an everyday reason, and for an invitation after it, use ので.' }
      ],
      patterns: ['ゆえに', 'ゆえの']
    },
    {
      slug: 'ga-yue-ni',
      title: '〜がゆえに',
      pattern: 'Plain clause + がゆえに',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Precisely because": a whole clause as the heavy reason.',
      explanation: `You want to write that a boy could not go to school because he was poor, and you want the reason as a clause: he was poor. 貧しさゆえに fits a noun, but now the reason is "he was poor", not "poverty".

You know **ゆえに** from the last lesson: 貧しさゆえに、学校に行けなかった. To give a whole clause as the reason, join it with **が**: 貧しいがゆえに、学校に行けなかった. This が is not the が that marks a subject. It is an old が that does the job of の, and it survives only in a few set phrases like this one. You do not need to analyse it. Learn the whole chunk, がゆえに, and put it after the plain form.

After a verb or an い-adjective, use the plain form: 若いがゆえに, 知っているがゆえに. After a noun or a な-adjective, add である: 有名であるがゆえに. You will often see it in essays that explain why something happens as it does.

Now you can give a full clause as the cause, with the weight of an argument.`,
      nuance: 'がゆえに often stresses "precisely because", and the result may be a surprise or a burden. 知っているがゆえに話せない: "because I know, I cannot speak". The reason is usually the very thing that causes the trouble.',
      buildsOn: 'yue-ni',
      bridge: 'ゆえに follows a noun. To give a whole clause as the reason, join it with が, the old の.',
      before: { t: '貧しさゆえに、学校に行けなかった。', r: 'まずしさ ゆえ に、 がっこう に いけなかった。', e: 'Because of poverty, I could not go to school.' },
      after: { t: '貧しいがゆえに、学校に行けなかった。', r: 'まずしい が ゆえ に、 がっこう に いけなかった。', e: 'Precisely because I was poor, I could not go to school.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + がゆえに', example: '知っているがゆえに' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + がゆえに', example: '若いがゆえに' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + である + がゆえに', example: '有名であるがゆえに' }
      ],
      examples: [
        { t: '若いがゆえに、失敗を恐れなかった。', r: 'わかい が ゆえ に、 しっぱい お おそれなかった。', e: 'Precisely because I was young, I did not fear failure.' },
        { t: 'ケンは顔を知られているがゆえに、自由に街を歩けない。', r: 'けん わ かお お しられて いる が ゆえ に、 じゆう に まち お あるけない。', e: 'Precisely because his face is known, Ken cannot walk freely in town.' },
        { t: '真実を知っているがゆえに、彼女は何も言えなかった。', r: 'しんじつ お しって いる が ゆえ に、 かのじょ わ なにも いえなかった。', e: 'Precisely because she knew the truth, she could say nothing.' },
        { t: 'この制度は複雑すぎるがゆえに、誰も全体を理解していない。', r: 'この せいど わ ふくざつ すぎる が ゆえ に、 だれ も ぜんたい お りかい して いない。', e: 'Precisely because this system is too complex, nobody understands the whole of it.' }
      ],
      mistakes: [
        { wrong: '貧しいゆえに、学校に行けなかった。(you want the clause form)', right: '貧しいがゆえに、学校に行けなかった。', why: 'After a clause, the standard written form puts が in between: がゆえに. Without が, ゆえに is best kept for a bare noun, as in 貧しさゆえに.' },
        { wrong: '有名がゆえに、自由に歩けない。', right: '有名であるがゆえに、自由に歩けない。', why: 'After a noun or a な-adjective, write である before がゆえに.' }
      ],
      patterns: ['がゆえに']
    },
    {
      slug: 'ba-koso',
      title: '〜ばこそ',
      pattern: 'Verb / adjective ば-form + こそ',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Precisely because": the one true reason, against a misreading.',
      explanation: `You have just spoken sharply to a friend, and she is upset. You want to say: I said it because I care about you, and for no other reason. あなたを思うから、言うのです is a plain reason, and it does not push back against what she may think.

You know the **ば** form from N4: 思えば means "if I think". Here it is joined to **こそ**, which stresses the word before it. あなたを思えばこそ、言うのです. The meaning is not "if". It is "precisely because": this is the real reason, and it is the only one. The pattern keeps this old meaning of "because", and you do not need to explain it. Learn the chunk.

It often answers a misreading. Someone thinks you are cold, so you say that the coldness comes from care: 愛すればこそ、厳しく言うのだ. It is the voice of a speech, a letter or a novel.

Now you can defend an act that looked unkind, by naming the one reason that makes it kind.`,
      nuance: 'ばこそ uses the ば form of the verb or adjective: 思えばこそ, 大切であればこそ. The sentence usually ends with だ, のだ or のである, because it is a claim. It defends something that could be misread. It is not for a plain, neutral cause: use ので or から for that.',
      buildsOn: 'n4:ba-conditional',
      bridge: 'ば usually means "if". With こそ it keeps an older meaning, "because", and insists on it: for this reason and no other.',
      before: { t: 'あなたを思うから、言うのです。', r: 'あなた お おもう から、 いう の です。', e: 'I say it because I care about you.' },
      after: { t: 'あなたを思えばこそ、言うのです。', r: 'あなた お おもえば こそ、 いう の です。', e: 'It is precisely because I care about you that I say it.' },
      formations: [
        { attachesTo: 'verb-ba', rule: 'Verb ば-form + こそ', example: '思えばこそ' },
        { attachesTo: 'i-adj', rule: 'い-adjective: ければ + こそ', example: '若ければこそ' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + であればこそ', example: '健康であればこそ' }
      ],
      examples: [
        { t: '家族を愛すればこそ、ケンは遠い町で働いている。', r: 'かぞく お あいすれば こそ、 けん わ とおい まち で はたらいて いる。', e: 'It is precisely because he loves his family that Ken works in a distant town.' },
        { t: 'みんなが支えてくれればこそ、今の私がある。', r: 'みんな が ささえて くれれば こそ、 いま の わたし が ある。', e: 'It is because everyone supports me that I am where I am today.' },
        { t: '健康であればこそ、仕事も楽しめる。', r: 'けんこう で あれば こそ、 しごと も たのしめる。', e: 'Only when you are healthy can you enjoy your work too.' },
        { t: '心配すればこそ、毎日電話をかけるのです。', r: 'しんぱい すれば こそ、 まいにち でんわ お かける の です。', e: 'It is precisely because I worry that I call every day.' }
      ],
      mistakes: [
        { wrong: '時間があればこそ、行きます。(you mean "if I have time")', right: '時間があれば、行きます。', why: 'ばこそ is not "if". It insists on a reason. For a plain condition, use ば alone.' },
        { wrong: '雨が降ればこそ、試合は中止になった。', right: '雨が降ったので、試合は中止になった。', why: 'ばこそ insists that this is the true reason, usually against a misreading. A plain cause like rain is ので.' },
        { wrong: '思ったばこそ、言うのだ。', right: '思えばこそ、言うのだ。', why: 'こそ follows the ば form, 思えば. The past た does not fit before ばこそ.' }
      ],
      patterns: ['ばこそ']
    },
    {
      slug: 'to-atte',
      title: '〜とあって',
      pattern: 'Plain form / Noun + とあって',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Given that it is a special case": the reason that explains what you see.',
      explanation: `You are writing a news report. On a long weekend the roads are full, the shops are busy and the trains are crowded. You want to say that this is only natural, given the special day. 連休なので、道が混んでいる is correct, but ので is plain: it gives any reason, as in everyday talk.

You know **ので** from N5: 連休なので、道が混んでいる. **とあって** gives a reason of a particular kind: the situation is special, and anyone would agree that it explains what you can now see. 連休とあって、道が混んでいる. "It being a long weekend, the roads are crowded." The writer stands back and describes a scene.

The first half names the special circumstance: a holiday, a big event, a famous guest. The second half reports what followed, as a fact. You will see it in news and in reports all the time.

Now you can write the kind of sentence a reporter writes, where the situation explains the scene.`,
      nuance: 'とあって reports what is happening, so the second half is a fact, not a request, a wish or an order. It also does not suit a private reason. 頭が痛いとあって does not work: a headache is not a situation that everyone would agree explains the scene.',
      buildsOn: 'n5:node',
      bridge: 'ので gives any reason. とあって gives a special circumstance that anyone would agree explains what you see.',
      before: { t: '連休なので、道が混んでいる。', r: 'れんきゅう な ので、 みち が こんで いる。', e: 'It is a long weekend, so the roads are crowded.' },
      after: { t: '連休とあって、道が混んでいる。', r: 'れんきゅう と あって、 みち が こんで いる。', e: 'It being a long weekend, the roads are crowded.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + とあって', example: '連休とあって' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + とあって', example: '人気の歌手が来るとあって' }
      ],
      examples: [
        { t: '日曜日とあって、公園は家族連れでいっぱいだった。', r: 'にちようび と あって、 こうえん わ かぞくづれ で いっぱい だった。', e: 'It being Sunday, the park was full of families.' },
        { t: '人気歌手の初来日とあって、空港には大勢のファンが集まった。', r: 'にんき かしゅ の はつらいにち と あって、 くうこう に わ おおぜい の ふぁん が あつまった。', e: 'It being the popular singer\'s first visit to Japan, a crowd of fans gathered at the airport.' },
        { t: '冬休み最後の週末とあって、駅は帰省客で混雑していた。', r: 'ふゆやすみ さいご の しゅうまつ と あって、 えき わ きせいきゃく で こんざつ して いた。', e: 'It being the last weekend of the winter holiday, the station was packed with people returning from home.' },
        { t: '子供のためとあって、ケンはよく働く。', r: 'こども の ため と あって、 けん わ よく はたらく。', e: 'Since it is for his child, Ken works hard.' }
      ],
      mistakes: [
        { wrong: '頭が痛いとあって、今日は休みます。(a private reason)', right: '頭が痛いので、今日は休みます。', why: 'とあって needs a special situation that everyone would agree explains the scene. A headache is a private reason: ので.' },
        { wrong: '連休とあって、早く出かけましょう。', right: '連休なので、早く出かけましょう。', why: 'After とあって, the writer reports a fact. An invitation, a wish or an order cannot follow.' }
      ],
      patterns: ['とあって']
    },
    {
      slug: 'to-areba',
      title: '〜とあれば',
      pattern: 'Plain form / Noun + とあれば',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"If that is the situation, then of course": a special case taken as given.',
      explanation: `A friend asks for a big favour. It is for her child, and she is nervous about asking. You want to say that for such a reason, you would do anything. That is not a report of what is happening. It is a promise about what you will do if the case arises.

You know **とあって** from the last lesson: 子供のためとあって、ケンはよく働く. It reports a scene: because it is for the child, he works hard. Change the end to **あれば**, and the situation becomes a supposition: 子供のためとあれば、何でもする. "If it is for the child, I will do anything." The writer or speaker takes the situation as given and says what follows naturally.

The second half is where you stand: a promise, a decision, a rule, sometimes a limit. 社長の命令とあれば、従うしかない. Because the case is special, the answer is easy. The phrase you will meet most is 必要とあれば, "if need be".

Now you can say what you would do for a special case, in a voice that sounds committed.`,
      nuance: 'とあって reports a fact, and the second half is a description. とあれば supposes a fact, and the second half is a promise, a choice or a judgement. 友達の頼みとあれば is the kind of phrase a person says to show loyalty.',
      buildsOn: 'to-atte',
      bridge: 'とあって reports a fact. とあれば supposes it: if that is the situation, then of course.',
      before: { t: '子供のためとあって、ケンはよく働く。', r: 'こども の ため と あって、 けん わ よく はたらく。', e: 'Since it is for his child, Ken works hard.' },
      after: { t: '子供のためとあれば、何でもする。', r: 'こども の ため と あれば、 なんでも する。', e: 'If it is for the child, I will do anything.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + とあれば', example: '子供のためとあれば' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + とあれば', example: '必要とあれば' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + とあれば', example: '客が来るとあれば' }
      ],
      examples: [
        { t: '大切な友達の頼みとあれば、断るわけにはいかない。', r: 'たいせつな ともだち の たのみ と あれば、 ことわる わけ に わ いかない。', e: 'If it is a request from a dear friend, I cannot refuse.' },
        { t: '家族のためとあれば、マリアはどんな苦労も惜しまない。', r: 'かぞく の ため と あれば、 まりあ わ どんな くろう も おしまない。', e: 'If it is for her family, Maria spares no effort.' },
        { t: '社長の命令とあれば、従うしかありません。', r: 'しゃちょう の めいれい と あれば、 したがう しか ありません。', e: 'If it is the president\'s order, we have no choice but to obey.' },
        { t: '必要とあれば、夜中でも駆けつけます。', r: 'ひつよう と あれば、 よなか でも かけつけます。', e: 'If need be, I will come running even in the middle of the night.' }
      ],
      mistakes: [
        { wrong: '連休とあれば、道が混んでいる。(you see the crowded road now)', right: '連休とあって、道が混んでいる。', why: 'とあれば supposes the situation. To report a scene you are looking at, use とあって.' }
      ],
      patterns: ['とあれば']
    },
    {
      slug: 'koto-tote',
      title: '〜こととて',
      pattern: 'Plain clause + こととて',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"Since it was so": a reason offered to ask pardon.',
      explanation: `You are a host, and a guest has arrived without warning. You have little to offer, and you want to ask her pardon. 急なことなので、何のおもてなしもできませんでした is correct, but it can sound as if you were only giving the facts.

You know **ので** from N5, and you know **ぬ**, the old negative, from N2. **こととて** takes a clause that ends in こと, a thing that could not be helped, and it turns that into an apology: 慣れぬこととて、失礼いたしました. "Since I am not used to it, I beg your pardon." The とて is an old particle that carries the meaning "given that". You do not need to break it down.

Where とあって explains what you observe, こととて explains in order to ask for pardon. The reason is something that was not your fault: 急な, 慣れぬ, 知らぬ. It belongs to formal letters, speeches and the careful speech of a host or a shopkeeper.

Now you can ask for pardon in a way that makes the reason sound like a gentle excuse.`,
      nuance: 'こととて is used with a few reasons that excuse you: 急なこと, 初めてのこと, 慣れぬこと, 知らぬこと. The second half is an apology or a request for patience. It sounds old and formal, and a young person in a casual chat does not use it.',
      buildsOn: 'to-atte',
      bridge: 'とあって explains what you observe. こととて explains in order to ask pardon.',
      before: { t: '慣れないことなので、失礼しました。', r: 'なれない こと な ので、 しつれい しました。', e: 'I am not used to it, so I was rude.' },
      after: { t: '慣れぬこととて、失礼いたしました。', r: 'なれぬ こと とて、 しつれい いたしました。', e: 'Since I am not used to it, I beg your pardon.' },
      formations: [
        { attachesTo: 'verb-nu', rule: 'Verb ぬ + こととて', example: '慣れぬこととて' },
        { attachesTo: 'noun', rule: 'Noun + の + こととて, na-adj + な + こととて', example: '初めてのこととて、急なこととて' }
      ],
      examples: [
        { t: '初めてのこととて、行き届かない点があれば、お許しください。', r: 'はじめて の こと とて、 ゆきとどかない てん が あれば、 おゆるし ください。', e: 'Since this is the first time, please forgive us if anything was not attended to.' },
        { t: '急なこととて、お茶も出せず、失礼いたしました。', r: 'きゅうな こと とて、 おちゃ も だせず、 しつれい いたしました。', e: 'Since it was so sudden, I could not even offer you tea, and I beg your pardon.' },
        { t: '不慣れなこととて、ご迷惑をかけてしまいました。', r: 'ふなれな こと とて、 ごめいわく お かけて しまいました。', e: 'Since I was new to it, I have caused you trouble.' },
        { t: '知らぬこととて、とんだ失礼をいたしました。', r: 'しらぬ こと とて、 とんだ しつれい お いたしました。', e: 'Since I did not know, I committed a terrible discourtesy.' }
      ],
      mistakes: [
        { wrong: '急な来客とあって、お茶も出せず、失礼いたしました。(you are apologising to the guest)', right: '急なこととて、お茶も出せず、失礼いたしました。', why: 'とあって describes a scene. To apologise for it, name the reason as こと and add とて.' }
      ],
      patterns: ['こととて']
    },
    {
      slug: 'temae',
      title: '〜手前',
      pattern: 'Plain verb (past / dictionary) + 手前, Noun + の手前',
      category: 'conjunction',
      meaningShort: '"Having said or done so in front of others": a reason of face.',
      explanation: `You promised a friend that you would join his team. Now you would rather not. But you promised in front of the others, and to break it now would be embarrassing. It is more than a promise now. It is about how you look to them.

You know **から** from N5: 約束したから、断れない. It gives a plain reason. **手前** is a noun that means "in front of oneself", and so "in the presence of others". It says that you did or said something in front of people, and now you cannot do otherwise without losing face. 約束した手前、断れない. "Having promised, I cannot refuse."

It also takes a noun with の: 部長の手前、何も言えなかった. "With the manager there, I could say nothing." The reason is not your wish. It is the eyes of other people, and your own word.

Now you can explain why you went along with something, when the real reason is the face you would lose.`,
      nuance: '手前 is used with a past act or statement (言った手前, 約束した手前) or a person (部長の手前). It often explains why a person does not do what they would like to. It is at home in speech and writing alike, and sounds a little defensive. Do not use it for a neutral cause such as the weather.',
      buildsOn: 'n5:kara-reason',
      bridge: 'から is any reason. 手前 is a reason of face: having said or done this in front of others, you cannot now do otherwise.',
      before: { t: '約束したから、断れない。', r: 'やくそく した から、 ことわれない。', e: 'I promised, so I cannot refuse.' },
      after: { t: '約束した手前、断れない。', r: 'やくそく した てまえ、 ことわれない。', e: 'Having made the promise, I cannot refuse.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + 手前', example: '約束した手前' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + 手前', example: '教える手前' },
        { attachesTo: 'noun', rule: 'Noun + の + 手前', example: '部長の手前' }
      ],
      examples: [
        { t: 'みんなの前で宣言した手前、今さらやめるとは言えない。', r: 'みんな の まえ で せんげん した てまえ、 いまさら やめる と わ いえない。', e: 'Having declared it in front of everyone, I cannot say now that I will stop.' },
        { t: '先輩に誘われた手前、ケンは断りにくかった。', r: 'せんぱい に さそわれた てまえ、 けん わ ことわりにくかった。', e: 'Having been invited by his senior, Ken found it hard to refuse.' },
        { t: '部長の手前、ここでは何も言えなかった。', r: 'ぶちょう の てまえ、 ここ で わ なにも いえなかった。', e: 'With the manager there, I could say nothing here.' },
        { t: '大きなことを言った手前、失敗するわけにはいかない。', r: 'おおきな こと お いった てまえ、 しっぱい する わけ に わ いかない。', e: 'Having talked big, I cannot afford to fail.' }
      ],
      mistakes: [
        { wrong: '雨が降った手前、試合は中止になった。', right: '雨が降ったから、試合は中止になった。', why: '手前 is about face in front of others. A plain cause like rain is から.' }
      ],
      patterns: ['手前']
    }
  ]
}

export default chapter
