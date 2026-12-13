import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 18,
  title: 'In, through and in step with',
  arc: 'You can place things with で and に, but you can\'t yet write "in this era", "right down to", "in keeping with" or "in defiance of" as a report does.',
  lessons: [
    {
      slug: 'ni-atte',
      title: '〜にあって',
      pattern: 'Noun + にあって',
      category: 'expression',
      register: 'written',
      meaningShort: '"In a situation like this": the position you are inside.',
      explanation: `You are writing a report on a crisis. You want to say that in a time like this, information is worth more than money. 現代において names the era as a place on a map. It does not say that the era presses on the people living in it.

You have **において** from N3: it marks the place or field where something happens, as in 現代において、情報は力だ. **にあって** keeps the same shape, a noun and then a frozen verb, but it changes the job. The あって is ある, "to be", so にあって means "being in". The noun is not a place on a map. It is a situation, a position or a period you are inside, and what follows says what that situation brings or demands: この非常時にあって、情報は命だ.

The noun is usually a state: 非常時, 不況, 病床, 困難な状況. When the situation is hard, writers add も and say にあっても, "even in". It lives in news reports, speeches and essays. In speech it sounds heavy.

You can now say what a situation does to the people inside it, in the voice of a report.`,
      nuance: 'にあって is not for events in a place. A meeting is held in Tokyo にて or において, never にあって. Use it only for a situation or position that shapes what follows.',
      buildsOn: 'n3:ni-oite',
      bridge: 'において names a place or field. にあって names a situation you are inside, and says what that situation brings or demands.',
      before: { t: '現代において、情報は力だ。', r: 'げんだい に おいて、 じょうほう わ ちから だ。', e: 'In the modern age, information is power.' },
      after: { t: 'この非常時にあって、情報は命だ。', r: 'この ひじょうじ に あって、 じょうほう わ いのち だ。', e: 'In this emergency, information is life.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a situation or position) + にあって', example: '非常時にあって' },
        { attachesTo: 'noun', rule: 'Noun + にあっても: "even in"', example: '困難な状況にあっても' }
      ],
      examples: [
        { t: '厳しい状況にあっても、ケンは笑顔を忘れなかった。', r: 'きびしい じょうきょう に あって も、 けん わ えがお お わすれ なかった。', e: 'Even in a harsh situation, Ken did not forget to smile.' },
        { t: 'この不況の中にあって、その会社は利益を伸ばした。', r: 'この ふきょう の なか に あって、 その かいしゃ わ りえき お のばした。', e: 'Amid this recession, that company increased its profit.' },
        { t: '病床にあっても、マリアは仕事を続けた。', r: 'びょうしょう に あって も、 まりあ わ しごと お つづけた。', e: 'Even on her sickbed, Maria carried on working.' },
        { t: 'この非常時にあって、冷静な判断が求められている。', r: 'この ひじょうじ に あって、 れいせい な はんだん が もとめられて いる。', e: 'In this emergency, a calm judgement is what is called for.' }
      ],
      mistakes: [
        { wrong: 'この会議は東京にあって行われた。(you are saying where the meeting was held)', right: 'この会議は東京において行われた。', why: 'にあって needs a situation you are inside. For the place where an event happens, において is the word.' },
        { wrong: '小学生にあって、毎日学校へ行く。(a plain fact, nothing more)', right: '小学生は、毎日学校へ行く。', why: 'にあって says what the position brings or demands. A plain fact needs no frame.' }
      ],
      patterns: ['にあって']
    },
    {
      slug: 'ni-itaru-made',
      title: '〜に至るまで',
      pattern: 'Noun + に至るまで',
      category: 'expression',
      register: 'written',
      meaningShort: '"Right down to": the far end of a range, stretched to a surprise.',
      explanation: `The rain came down so hard that your jacket was soaked through. That is easy to say with から and まで, and the sentence gives only the range. You want the reader to feel how complete it was: even the underwear.

You have **から〜まで** from N5: 上着から靴まで、ぬれた. **に至るまで** swaps the まで for a longer walk. 至る is "to reach", so に至るまで means "reaching all the way to". The end of the range is a point you would not expect to be included: 上着から下着に至るまで、ぬれた. Everything up to that unlikely last point was soaked.

The noun in front is the far end, and it is often small or detailed: 細部, 下着, 客の好み. You can drop the から part and give the far end alone: 細部に至るまで、よく考えられている. It is written Japanese. In speech people say まで, or まで全部.

You can now say "down to the last detail" and mean that nothing was left out.`,
      nuance: 'に至るまで is for a surprising or thorough end point, not for a plain limit. A deadline or the end of a route uses まで. It is also not a place word: you do not walk "up to" a station with it.',
      buildsOn: 'n5:kara-made',
      bridge: 'から〜まで gives a range. に至るまで stretches the end of the range to a surprising extreme.',
      before: { t: '上着から靴まで、ぬれた。', r: 'うわぎ から くつ まで、 ぬれた。', e: 'I got wet from my jacket to my shoes.' },
      after: { t: '上着から下着に至るまで、ぬれた。', r: 'うわぎ から したぎ に いたる まで、 ぬれた。', e: 'I got wet from my jacket right through to my underwear.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (the far end) + に至るまで', example: '細部に至るまで' },
        { attachesTo: 'noun', rule: 'Noun から Noun に至るまで', example: '子どもからお年寄りに至るまで' }
      ],
      examples: [
        { t: '計画は細部に至るまで、よく考えられている。', r: 'けいかく わ さいぶ に いたる まで、 よく かんがえられて いる。', e: 'The plan has been thought through right down to the details.' },
        { t: 'この店の主人は、客の好みに至るまで覚えている。', r: 'この みせ の しゅじん わ、 きゃく の このみ に いたる まで おぼえて いる。', e: 'The owner of this shop remembers his customers\' tastes, right down to the smallest.' },
        { t: '子どもからお年寄りに至るまで、この歌を知っている。', r: 'こども から おとしより に いたる まで、 この うた お しって いる。', e: 'From children to the elderly, everyone knows this song.' },
        { t: 'アンナは、部屋の隅々に至るまで掃除した。', r: 'あんな わ、 へや の すみずみ に いたる まで そうじ した。', e: 'Anna cleaned the room right into every corner.' }
      ],
      mistakes: [
        { wrong: '九時に至るまで、ここで待ちます。(a plain deadline)', right: '九時まで、ここで待ちます。', why: 'に至るまで stretches to a surprising extreme. A plain limit in time or place is まで alone.' },
        { wrong: '駅に至るまで、歩いて十分です。(how far the station is)', right: '駅まで、歩いて十分です。', why: 'に至るまで is not for a route or a distance. It stretches a range to a surprising last point. To say how far a place is, まで is enough.' }
      ],
      patterns: ['に至るまで']
    },
    {
      slug: 'ni-itatte',
      title: '〜に至って',
      pattern: 'Noun / Plain verb + に至って',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only when it came to this": the point that finally set things moving.',
      explanation: `A factory ignored the warning signs for years. Then someone died, and only then did the company begin to do something. You want to say that it took a death to get them moving, and the sentence needs a word for "only when it reached that point".

You have **に至るまで** from the last lesson: 至る is "to reach", and に至るまで says how far a range reached. The first sentence is a stepping stone and not one you would write: 小さな事故に至るまで、調べた. Now move the reaching to a point in time and drop まで. **に至って** says "having reached this point". It marks the extreme stage a thing had to arrive at before something finally followed: 大きな事故が起きるに至って、やっと調べた.

What follows is nearly always late, and often a reaction: やっと, ようやく, 初めて. A verb stands in front in its plain present form: 起きるに至って. A noun stands there too: この事態に至って. It lives in writing about failures and the people who woke up late.

You can now say "it took this much before they moved" in one clause.`,
      nuance: 'The first sentence in the pair is a stepping stone, made only to show the contrast. It is grammatical but stiff, so do not take it as a model. In the real pattern the point reached is an extreme stage, and the main clause arrives late, with やっと or 初めて.',
      buildsOn: 'ni-itaru-made',
      bridge: 'に至るまで measures how far a range goes. に至って marks how far things had to go before something finally followed.',
      before: { t: '小さな事故に至るまで、調べた。', r: 'ちいさな じこ に いたる まで、 しらべた。', e: 'We investigated, down to the smallest accidents.' },
      after: { t: '大きな事故が起きるに至って、やっと調べた。', r: 'おおきな じこ が おきる に いたって、 やっと しらべた。', e: 'Only when a major accident happened did they finally investigate.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain present verb + に至って', example: '死者が出るに至って' },
        { attachesTo: 'noun', rule: 'Noun + に至って', example: 'この事態に至って' }
      ],
      examples: [
        { t: '工場で死者が出るに至って、会社はやっと対策を考え始めた。', r: 'こうじょう で ししゃ が でる に いたって、 かいしゃ わ やっと たいさく お かんがえ はじめた。', e: 'Only when someone died at the factory did the company begin to think about countermeasures.' },
        { t: '問題が大きくなるに至って、ようやく市長は謝罪した。', r: 'もんだい が おおきく なる に いたって、 ようやく しちょう わ しゃざい した。', e: 'Only when the problem grew large did the mayor finally apologise.' },
        { t: '病気が重くなるに至って、ケンは初めて医者に行った。', r: 'びょうき が おもく なる に いたって、 けん わ はじめて いしゃ に いった。', e: 'Only when his illness became serious did Ken go to a doctor for the first time.' },
        { t: '倒産するに至って、社長は初めて自分の誤りを認めた。', r: 'とうさん する に いたって、 しゃちょう わ はじめて じぶん の あやまり お みとめた。', e: 'Only when the firm went bankrupt did the president admit his own mistake.' }
      ],
      mistakes: [
        { wrong: '大きな事故が起きるに至るまで、やっと調べた。', right: '大きな事故が起きるに至って、やっと調べた。', why: 'に至るまで marks the far end of a range. For the stage that finally set things moving, use に至って.' }
      ],
      patterns: ['に至って']
    },
    {
      slug: 'ni-itatte-wa',
      title: '〜に至っては',
      pattern: 'Noun + に至っては',
      category: 'expression',
      register: 'written',
      meaningShort: '"As for X": the most extreme case of all, after milder ones.',
      explanation: `You are describing a family that does not read. The brother reads little. The younger one reads nothing at all, not one book. You want to point at that last case and say that it is the worst of the lot.

You have **に至って** from the last lesson, which marks the point things finally reached. Add **は** and the phrase becomes a topic, the way は raises a topic anywhere: に至っては, "as for the case that has reached this point". The sentence now needs company. You first give a milder case, then step to the extreme: 兄はあまり本を読まない。弟に至っては、一冊も読まない。

This is the one place where the pair cannot be a single sentence, because the pattern has no meaning without the milder case before it. The noun is the person or thing at the far end. What follows is a strong statement: nothing at all, even this, the worst. It is a written and critical voice.

You can now build a list that climbs, and end it on the extreme.`,
      nuance: 'The extreme can be good or bad, but it is nearly always bad or surprising. Always give the milder case first. With nothing before it, 〜に至っては sounds as if a sentence has been lost.',
      buildsOn: 'ni-itatte',
      bridge: 'Add は and it becomes a topic: after milder cases, "and as for X", the most extreme of all.',
      before: { t: '弟は、一冊も読まない。', r: 'おとうと わ、 いっさつ も よまない。', e: 'My younger brother does not read a single book.' },
      after: { t: '兄はあまり本を読まない。弟に至っては、一冊も読まない。', r: 'あに わ あまり ほん お よまない。 おとうと に いたって わ、 いっさつ も よまない。', e: 'My older brother hardly reads. As for my younger brother, he does not read a single book.' },
      formations: [
        { attachesTo: 'noun', rule: 'Milder case。Noun (the extreme) + に至っては、strong statement', example: '弟に至っては' }
      ],
      examples: [
        { t: 'うちの家族はみんな朝が弱い。父は起きるのが遅く、弟に至っては、昼まで寝ている。', r: 'うち の かぞく わ みんな あさ が よわい。 ちち わ おきる の が おそく、 おとうと に いたって わ、 ひる まで ねて いる。', e: 'Everyone in my family is bad in the mornings. My father gets up late, and as for my brother, he sleeps until noon.' },
        { t: '最近は遅刻する人が多く、課長に至っては、出社しない日もある。', r: 'さいきん わ ちこく する ひと が おおく、 かちょう に いたって わ、 しゅっしゃ しない ひ も ある。', e: 'Lately many people come in late, and as for the section chief, there are days when he does not come in at all.' },
        { t: '駅前の店は次々に閉まり、映画館に至っては、建物まで壊された。', r: 'えきまえ の みせ わ つぎつぎ に しまり、 えいがかん に いたって わ、 たてもの まで こわされた。', e: 'The shops by the station closed one after another, and as for the cinema, even the building was pulled down.' },
        { t: '今年の夏は暑く、七月に至っては、一日も雨が降らなかった。', r: 'ことし の なつ わ あつく、 しちがつ に いたって わ、 いちにち も あめ が ふらなかった。', e: 'This summer was hot, and as for July, there was not one day of rain.' }
      ],
      mistakes: [
        { wrong: '先生は忙しく、校長に至って、一日中会議だ。(the most extreme of a list)', right: '先生は忙しく、校長に至っては、一日中会議だ。', why: 'Without は the phrase means "only when it came to this". To point at the extreme case as a topic, it needs は.' },
        { wrong: '弟に至っては、一冊も読まない。(said with no milder case before it)', right: '兄はあまり本を読まない。弟に至っては、一冊も読まない。', why: 'に至っては needs a milder case before it to climb from.' }
      ],
      patterns: ['に至っては']
    },
    {
      slug: 'to-aimatte',
      title: '〜と相まって',
      pattern: 'Noun + と相まって',
      category: 'expression',
      register: 'written',
      meaningShort: '"Together with": two things working together, the effect greater.',
      explanation: `The restaurant was full on Saturday. The weather was lovely, and the new menu had just become popular. You want to say that the two causes did not only sit side by side. They fed each other.

You have **に伴って** from N2: one thing changes as another does, as in 人気の上昇に伴って、客が増えた. It says things move together, one after the other. **と相まって** says that two things act on each other, and the result is larger than either could give alone. 相 is "mutually", and 相まって is the old verb 相まつ in its て-form. いい天気と相まって、客が増えた.

The noun before it is the second force, added to the first one already in the sentence or in the context. Both are usually good for the result, or both are bad. Often both forces are named, AとBが相まって, and in news the first is left to the context and the second takes も: 好天も相まって. It is a written pattern for reports, reviews and travel writing.

You can now say that two causes combine, which a plain と or and cannot do.`,
      nuance: 'The pair is not minimal: に伴って takes a change, and と相まって needs two forces that act on each other, so the after-sentence changes shape. と相まって attaches to a noun. The effect must be bigger than either cause alone.',
      buildsOn: 'n2:ni-tomonatte',
      bridge: 'に伴って: one thing follows another. と相まって: two things work together and the effect is greater.',
      before: { t: '人気の上昇に伴って、客が増えた。', r: 'にんき の じょうしょう に ともなって、 きゃく が ふえた。', e: 'As its popularity rose, the customers increased.' },
      after: { t: 'いい天気と相まって、客が増えた。', r: 'いい てんき と あいまって、 きゃく が ふえた。', e: 'Together with the good weather, the number of customers grew.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + と相まって', example: '好天と相まって' },
        { attachesTo: 'noun', rule: 'Noun A + と + Noun B + が相まって', example: '才能と努力が相まって' },
        { attachesTo: 'noun', rule: 'Noun + も相まって (the other force is understood)', example: '好天も相まって' }
      ],
      examples: [
        { t: '連休と好天が相まって、祭りは大変な人出だった。', r: 'れんきゅう と こうてん が あいまって、 まつり わ たいへん な ひとで だった。', e: 'The long weekend and the fine weather worked together, and the festival drew a huge crowd.' },
        { t: 'マリアの努力は、生まれ持った才能と相まって、大きな成果を生んだ。', r: 'まりあ の どりょく わ、 うまれ もった さいのう と あいまって、 おおきな せいか お うんだ。', e: 'Maria\'s effort, together with her natural talent, produced great results.' },
        { t: '長引く不況と相まって、物価の上昇が家計を圧迫している。', r: 'ながびく ふきょう と あいまって、 ぶっか の じょうしょう が かけい お あっぱく して いる。', e: 'Together with the long recession, rising prices are squeezing household budgets.' },
        { t: '景色の美しさは、静けさと相まって、訪れる人の心を落ち着かせる。', r: 'けしき の うつくしさ わ、 しずけさ と あいまって、 おとずれる ひと の こころ お おちつかせる。', e: 'The beauty of the view, together with the quiet, calms the people who visit.' }
      ],
      mistakes: [
        { wrong: '人口の増加と相まって、町の店が増えた。(one change follows the other, and no more)', right: '人口の増加に伴って、町の店が増えた。', why: 'More shops follow from more people. That is one change following another, so に伴って. と相まって needs two forces that strengthen each other.' },
        { wrong: '天気がよいと相まって、客が増えた。', right: '好天と相まって、客が増えた。', why: 'と相まって follows a noun. A clause needs の first (天気がよいのと相まって), but the noun 好天 is the natural choice.' }
      ],
      patterns: ['と相まって', 'が相まって']
    },
    {
      slug: 'wo-mono-tomo-sezu',
      title: '〜をものともせず',
      pattern: 'Noun + をものともせず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Making nothing of it": pushing on through a real hardship.',
      explanation: `A runner has a knee in terrible pain, and still finishes the race. You want to say it with admiration. ひざの痛みもかまわず走った tells you he did not care, and that can sound like a man who was careless, not brave.

You have **もかまわず** from N2: not minding, not paying attention, often for selfish reasons. **をものともせず** is for a different mood. もの is "a thing", and ともせず is "not even treating it as". The phrase lives only in the negative. So をものともせず is "not even counting it as anything": ケンはひざの痛みをものともせず走った. The hardship is real, and the person pushes through as if it were nothing.

The noun in front is the obstacle: 雨, 批判, 高い熱, 不況. It is said about someone else, with respect. It lives in news, profiles and sports reports.

You can now praise someone for not being stopped, in a single phrase.`,
      nuance: 'This is admiring, and only about someone else. About yourself it sounds like boasting, so do not use it for your own cold or tiredness. It is also reserved for a real hardship, not for rain that a person chose to ignore. もかまわず can be careless. をものともせず is brave.',
      buildsOn: 'n2:mo-kamawazu',
      bridge: 'もかまわず: not caring, often selfishly. をものともせず: treating a real hardship as nothing, said in admiration of someone else. せず is する in the ず form.',
      before: { t: 'ケンはひざの痛みもかまわず走った。', r: 'けん わ ひざ の いたみ も かまわず はしった。', e: 'Ken ran, paying no mind to his knee pain.' },
      after: { t: 'ケンはひざの痛みをものともせず走った。', r: 'けん わ ひざ の いたみ お ものともせず はしった。', e: 'Ken ran, making nothing of his knee pain.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (the hardship) + をものともせず', example: '高い熱をものともせず' }
      ],
      examples: [
        { t: 'ケンたちは、猛吹雪をものともせず、山頂を目指した。', r: 'けん たち わ、 もうふぶき お ものともせず、 さんちょう お めざした。', e: 'Ken and the others headed for the summit, making nothing of the blizzard.' },
        { t: '親の反対をものともせず、留学した。', r: 'おや の はんたい お ものともせず、 りゅうがく した。', e: 'He went abroad to study, making nothing of his parents\' opposition.' },
        { t: 'アンナは、高い熱をものともせず、舞台に立った。', r: 'あんな わ、 たかい ねつ お ものともせず、 ぶたい に たった。', e: 'Anna stood on the stage, making nothing of her high fever.' },
        { t: 'その店は、不況をものともせず、売り上げを伸ばし続けている。', r: 'その みせ わ、 ふきょう お ものともせず、 うりあげ お のばし つづけて いる。', e: 'That shop keeps raising its sales, making nothing of the recession.' }
      ],
      mistakes: [
        { wrong: 'ケンはひざの痛みもかまわず走り、見事に優勝した。(you want to admire his courage)', right: 'ケンはひざの痛みをものともせず走り、見事に優勝した。', why: 'もかまわず says he did not care, which can sound careless. To admire someone for pushing through hardship, use をものともせず.' },
        { wrong: '私は風邪をものともせず、学校を休まなかった。(you are talking about yourself)', right: '私は風邪をひいたが、学校を休まなかった。', why: 'をものともせず is a compliment for someone else. About yourself it sounds like boasting.' }
      ],
      patterns: ['をものともせず']
    },
    {
      slug: 'ni-sokushite',
      title: '〜に即して',
      pattern: 'Noun + に即して',
      category: 'expression',
      register: 'written',
      meaningShort: '"In keeping with": staying close to the facts or the rule.',
      explanation: `A committee must plan the next year. One member says the plan has to match the world as it is, not as people hope it will be. You want a phrase that says "keep close to the facts, and do not drift".

You have **に基づいて** from N2: something stands on a basis, as in 資料に基づいて、考える. A basis is a place to start from. After that, the thinking may go anywhere. **に即して** is stricter. 即 means "right up against", and に即して means "sticking close to it": 現実に即して、考える. The facts or the rule stay beside you the whole way.

The noun in front is something real or fixed: 現実, 事実, 実態, 法律, 規則. It is a written pattern for policy, law and reports.

You can now ask that a plan or a decision stay faithful to what is real.`,
      nuance: 'に即して suits facts, rules and realities, things you can stay close to. For an idea or a guess, に基づいて is the better word.',
      buildsOn: 'n2:ni-motozuite',
      bridge: 'に基づいて stands on a basis. に即して stays close to the facts or the rule, never drifting from them.',
      before: { t: '資料に基づいて、考える。', r: 'しりょう に もとづいて、 かんがえる。', e: 'I think on the basis of the materials.' },
      after: { t: '現実に即して、考える。', r: 'げんじつ に そくして、 かんがえる。', e: 'I think in keeping with reality.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に即して', example: '現実に即して' },
        { attachesTo: 'noun', rule: 'Noun + に即した + Noun', example: '実態に即した対策' }
      ],
      examples: [
        { t: '事実に即して、報告書を書いてください。', r: 'じじつ に そくして、 ほうこくしょ お かいて ください。', e: 'Please write the report in keeping with the facts.' },
        { t: '学校は、子どもの実態に即して、授業の進め方を決めている。', r: 'がっこう わ、 こども の じったい に そくして、 じゅぎょう の すすめかた お きめて いる。', e: 'The school decides how to run its lessons in keeping with the real state of its children.' },
        { t: '現実に即して、計画を作る。', r: 'げんじつ に そくして、 けいかく お つくる。', e: 'I make the plan in keeping with reality.' },
        { t: '法律に即して、行動する。', r: 'ほうりつ に そくして、 こうどう する。', e: 'I act in keeping with the law.' }
      ],
      mistakes: [
        { wrong: 'アンケートの結果に即して、新しい商品を考えた。(the survey was a starting point for new ideas)', right: 'アンケートの結果に基づいて、新しい商品を考えた。', why: 'The survey is a basis to start from, and the new product goes beyond it. に即して would mean keeping close to it all the way, which leaves no room for a new idea.' }
      ],
      patterns: ['に即して']
    },
    {
      slug: 'wo-fumaete',
      title: '〜を踏まえて',
      pattern: 'Noun + を踏まえて',
      category: 'expression',
      register: 'written',
      meaningShort: '"Taking into account": standing on it, then stepping forward.',
      explanation: `The trial run is over. The results are in. Now the team must change its plan. You do not want to say "keep to the results", because the plan is going to move. You want to say "take the results as your footing and go on".

You have **に即して** from the last lesson: stay close to the facts or the rule, as in 現実に即して、計画を作る. The plan sits beside the facts. **を踏まえて** uses 踏む, "to step on". The thing in front is the ground under your foot, and the next step goes from there: 結果を踏まえて、計画を直す. You take the result into account, and then you move on.

The noun is something that has already happened or been said: 結果, 反省, 意見, 質問. The main clause then does something new. It is a written phrase, common in announcements and meetings.

You can now say "in the light of what we learned" in a single phrase.`,
      nuance: 'を踏まえて expects a next step. It does not mean you must follow the thing. It means you must not ignore it. Notice the particle: it is を, not に.',
      buildsOn: 'ni-sokushite',
      bridge: 'に即して keeps to something. を踏まえて stands on it and then steps forward: taking it into account, move on.',
      before: { t: '現実に即して、計画を作る。', r: 'げんじつ に そくして、 けいかく お つくる。', e: 'I make the plan in keeping with reality.' },
      after: { t: '結果を踏まえて、計画を直す。', r: 'けっか お ふまえて、 けいかく お なおす。', e: 'I revise the plan in light of the results.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を踏まえて', example: '結果を踏まえて' },
        { attachesTo: 'noun', rule: 'Noun + を踏まえた + Noun', example: '反省を踏まえた対策' }
      ],
      examples: [
        { t: '去年の反省を踏まえて、今年は準備を早めた。', r: 'きょねん の はんせい お ふまえて、 ことし わ じゅんび お はやめた。', e: 'Taking last year\'s lessons into account, we started preparing earlier this year.' },
        { t: '調査の結果を踏まえて、市は新しい方針を発表した。', r: 'ちょうさ の けっか お ふまえて、 し わ あたらしい ほうしん お はっぴょう した。', e: 'In light of the survey results, the city announced a new policy.' },
        { t: '皆さんの意見を踏まえて、計画を見直しました。', r: 'みなさん の いけん お ふまえて、 けいかく お みなおしました。', e: 'Taking everyone\'s views into account, we reviewed the plan.' },
        { t: '先生は、マリアの質問を踏まえて、説明を付け加えた。', r: 'せんせい わ、 まりあ の しつもん お ふまえて、 せつめい お つけくわえた。', e: 'Taking Maria\'s question into account, the teacher added to the explanation.' }
      ],
      mistakes: [
        { wrong: '結果に即して、計画を直す。(you want to move forward from what happened)', right: '結果を踏まえて、計画を直す。', why: 'に即して only keeps close to something. を踏まえて takes it as the ground and moves on.' },
        { wrong: '結果に踏まえて、計画を直す。', right: '結果を踏まえて、計画を直す。', why: '踏む is a verb that takes を, not に.' }
      ],
      patterns: ['を踏まえて']
    },
    {
      slug: 'ni-terashite',
      title: '〜に照らして',
      pattern: 'Noun + に照らして',
      category: 'expression',
      register: 'written',
      meaningShort: '"In light of": holding a case up against a standard to judge it.',
      explanation: `A court has a case before it. A manager has a report of bad behaviour. Neither is asked to follow a rule while acting. Each is asked to decide whether something fits a rule that already exists.

You have **に即して** from this chapter: stay close to the standard as you act, as in 法律に即して、行動する. **に照らして** is for judging. 照らす is "to shine a light on", and に照らして means "holding the case up in the light of the standard": 法律に照らして、判断する. The standard is the light, and the case is what you hold up.

The noun in front is a standard: 法律, 規則, 過去の例, 経験. What follows is a verb of judging: 判断する, 問題がある, 許されない. It lives in rulings, rules and reports.

You can now judge a thing against a standard, in the formal voice a decision is written in.`,
      nuance: 'に照らして comes with verbs of judging and evaluating. For acting by a rule, に即して is the word. Keep the particle に.',
      buildsOn: 'ni-sokushite',
      bridge: 'に即して follows the standard as you act. に照らして holds a case up against the standard to judge it.',
      before: { t: '法律に即して、行動する。', r: 'ほうりつ に そくして、 こうどう する。', e: 'I act in keeping with the law.' },
      after: { t: '法律に照らして、判断する。', r: 'ほうりつ に てらして、 はんだん する。', e: 'I judge it in light of the law.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a standard) + に照らして', example: '規則に照らして' }
      ],
      examples: [
        { t: '過去の例に照らして、今回の処分は重すぎる。', r: 'かこ の れい に てらして、 こんかい の しょぶん わ おもすぎる。', e: 'In light of past cases, this punishment is too heavy.' },
        { t: '会社の規則に照らして、この行為は許されない。', r: 'かいしゃ の きそく に てらして、 この こうい わ ゆるされない。', e: 'In light of company rules, this act cannot be allowed.' },
        { t: '自分の経験に照らして、ケンはこの話を信じられないと思った。', r: 'じぶん の けいけん に てらして、 けん わ この はなし お しんじられない と おもった。', e: 'In light of his own experience, Ken thought he could not believe this story.' },
        { t: '憲法に照らして、この法律には問題がある。', r: 'けんぽう に てらして、 この ほうりつ に わ もんだい が ある。', e: 'In light of the constitution, this law has problems.' }
      ],
      mistakes: [
        { wrong: '法律に照らして、毎日行動している。(you live by the law every day)', right: '法律に即して、毎日行動している。', why: 'に照らして is for judging a case against a standard. For acting by the standard, に即して is the word.' },
        { wrong: '規則を照らして、判断する。', right: '規則に照らして、判断する。', why: 'The standard takes に: 照らす shines light on the case, and に marks the standard it is held against.' }
      ],
      patterns: ['に照らして']
    },
    {
      slug: 'ni-kakawaru',
      title: '〜にかかわる',
      pattern: 'Noun + に関わる',
      category: 'expression',
      register: 'written',
      meaningShort: '"Touching on": bearing on something vital, and able to harm it.',
      explanation: `The doctor says that sleeping too little is a problem. A talk about sleep is only a talk. But if it touches your health, it can hurt you. You want a phrase that says the matter reaches something vital.

You have **に関して** from N2: the plain "about", as in 命に関する話だ. It tells you the topic and no more. **にかかわる**, written 関わる, has a stronger sense. かかわる means "to be connected", and に関わる says the matter reaches into something that matters a great deal, and might damage it: 命に関わる問題だ. A mistake here would cost a life.

The noun in front is something valuable: 命, 健康, 信用, 名誉, 評判. What follows is a noun such as 問題, 仕事 or こと. It is written and serious.

You can now say that a matter is high stakes in a single phrase.`,
      nuance: 'As an ordinary verb, 関わる also means "to be involved in": 教育に関わる仕事, work in education. The N1 pattern is the narrower use after a vital noun such as 命, 健康, 信用 or 名誉, where it warns that the matter could harm it. A book about history is still 歴史に関する本.',
      buildsOn: 'n2:ni-kanshite',
      bridge: 'に関する only says "about". にかかわる says it touches something vital, and may damage it.',
      before: { t: 'これは命に関する話だ。', r: 'これ わ いのち に かんする はなし だ。', e: 'This is a talk about life.' },
      after: { t: 'これは命に関わる問題だ。', r: 'これ わ いのち に かかわる もんだい だ。', e: 'This is a matter that bears on life itself.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (something vital) + に関わる + Noun', example: '命に関わる問題' },
        { attachesTo: 'noun', rule: 'Noun + に関わる + こと / 問題', example: '信用に関わること' }
      ],
      examples: [
        { t: '睡眠不足は、健康に関わる問題だ。', r: 'すいみん ぶそく わ、 けんこう に かかわる もんだい だ。', e: 'Lack of sleep is a problem that bears on your health.' },
        { t: '一度の失敗が、会社の信用に関わることもある。', r: 'いちど の しっぱい が、 かいしゃ の しんよう に かかわる こと も ある。', e: 'A single failure can sometimes harm a company\'s credit.' },
        { t: '小さなミスが命に関わることもある。', r: 'ちいさな みす が いのち に かかわる こと も ある。', e: 'Even a small mistake can sometimes cost a life.' },
        { t: '名誉に関わる問題だから、すずきさんは簡単には謝らなかった。', r: 'めいよ に かかわる もんだい だから、 すずき さん わ かんたん に わ あやまらなかった。', e: 'Because it was a matter of honour, Mr Suzuki did not apologise easily.' }
      ],
      mistakes: [
        { wrong: 'この本は、日本の歴史に関わる。(a book that is only about history)', right: 'この本は、日本の歴史に関する本だ。', why: 'に関わる warns that something vital is at stake. For a plain topic, use に関する.' }
      ],
      patterns: ['に関わる']
    },
    {
      slug: 'wo-yoso-ni',
      title: '〜をよそに',
      pattern: 'Noun / Plain form + の + をよそに',
      category: 'expression',
      register: 'written',
      meaningShort: '"Paying no heed": acting as if others\' worry were none of one\'s business.',
      explanation: `A mother is worried sick. Her son, meanwhile, plays all day and does not seem to notice. You want to say that he goes on as if the worry did not exist, and you want the sentence to carry a sigh.

You have **をものともせず** from earlier in this chapter: making nothing of a hardship, and admiring the person for it, as in 親の反対をものともせず、留学した. **をよそに** also treats something as nothing, but the mood turns over. よそ is "somewhere else", and をよそに says the person acts as if the matter were somewhere else, none of their business: 親の心配をよそに、遊んでばかりいる.

The noun in front is what they ignored, and it is usually someone's worry, opposition or expectation. When a clause comes first, add の: 心配しているのをよそに. The speaker often disapproves. It lives in news, essays and columns.

You can now report that someone went on regardless of other people's feelings.`,
      nuance: 'The pair is not minimal, because をものともせず is about hardship and をよそに is about other people\'s feelings. Both pass over something, but the speaker admires in one and disapproves in the other. をよそに is also used neutrally in news when a project goes ahead against opposition.',
      buildsOn: 'wo-mono-tomo-sezu',
      bridge: 'をものともせず admires someone for pushing past an obstacle. をよそに often disapproves: they act as if others\' worry were no business of theirs.',
      before: { t: '親の反対をものともせず、留学した。', r: 'おや の はんたい お ものともせず、 りゅうがく した。', e: 'He went abroad to study, making nothing of his parents\' opposition.' },
      after: { t: '親の心配をよそに、遊んでばかりいる。', r: 'おや の しんぱい お よそ に、 あそんで ばかり いる。', e: 'Paying no heed to his parents\' worry, he does nothing but play.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をよそに', example: '住民の反対をよそに' },
        { attachesTo: 'verb-plain', rule: 'Plain form + のをよそに', example: '試験が近いのをよそに' }
      ],
      examples: [
        { t: '住民の反対をよそに、工事は予定どおり始まった。', r: 'じゅうみん の はんたい お よそ に、 こうじ わ よてい どおり はじまった。', e: 'Paying no heed to the residents\' opposition, the work began as planned.' },
        { t: '親の心配をよそに、旅行した。', r: 'おや の しんぱい お よそ に、 りょこう した。', e: 'Paying no heed to his parents\' worry, he went on a trip.' },
        { t: '家計が苦しいのをよそに、父は新しい車を買った。', r: 'かけい が くるしい の お よそ に、 ちち わ あたらしい くるま お かった。', e: 'Paying no heed to the family\'s tight budget, my father bought a new car.' },
        { t: '試験が近いのをよそに、マリアは毎晩友だちと遊んでいる。', r: 'しけん が ちかい の お よそ に、 まりあ わ まいばん ともだち と あそんで いる。', e: 'Paying no heed to the exam being near, Maria goes out with her friends every night.' }
      ],
      mistakes: [
        { wrong: '親の反対をよそに、ケンは留学を成功させた。(you want to admire his courage)', right: '親の反対をものともせず、ケンは留学を成功させた。', why: 'をよそに often disapproves. To admire someone for pushing past an obstacle, をものともせず is the word.' },
        { wrong: '心配しているよそに、遊んでいる。', right: '心配しているのをよそに、遊んでいる。', why: 'After a clause, よそに needs のを. Only a noun can take をよそに directly.' }
      ],
      patterns: ['をよそに']
    },
    {
      slug: 'ni-kakotsukete',
      title: '〜にかこつけて',
      pattern: 'Noun + にかこつけて',
      category: 'expression',
      register: 'written',
      meaningShort: '"Using as a pretext": a cover for what one really wanted to do.',
      explanation: `A man tells his wife he has a business trip. In fact he spends three days at a hot spring. You want to say that the trip was a cover, a reason made to order, for what he wanted to do anyway.

You have **をよそに** from the last lesson: ignoring something others care about, as in 親の心配をよそに、旅行した. The trip happens against the worry. **にかこつけて** is more sly. かこつける is "to use as an excuse". The noun in front is the excuse, and the main clause is the real aim: 出張にかこつけて、旅行した.

The noun is a duty or a reason that sounds proper: 出張, 仕事, 勉強, 病気, 接待. The speaker does not believe it, so the sentence is critical. It is mostly written, and it is the word for gossip about people who use a pretext.

You can now say that the stated reason is not the real one.`,
      nuance: 'にかこつけて always suggests that the reason is a cover, so use it of someone else, or of yourself with a rueful smile. It is not neutral. For a sincere reason, use で or のために.',
      buildsOn: 'wo-yoso-ni',
      bridge: 'をよそに ignores something. にかこつけて uses something as a cover for what you really wanted to do. Also critical.',
      before: { t: '親の心配をよそに、旅行した。', r: 'おや の しんぱい お よそ に、 りょこう した。', e: 'Paying no heed to his parents\' worry, he went on a trip.' },
      after: { t: '出張にかこつけて、旅行した。', r: 'しゅっちょう に かこつけて、 りょこう した。', e: 'Using a business trip as a pretext, he went travelling.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (the cover) + にかこつけて', example: '仕事にかこつけて' }
      ],
      examples: [
        { t: 'ケンは、仕事にかこつけて、また一人で旅に出た。', r: 'けん わ、 しごと に かこつけて、 また ひとり で たび に でた。', e: 'Ken used work as a pretext and went off on a trip by himself again.' },
        { t: '弟は、勉強にかこつけて、一日中部屋に閉じこもっている。', r: 'おとうと わ、 べんきょう に かこつけて、 いちにち じゅう へや に とじこもって いる。', e: 'My brother uses studying as a cover and shuts himself in his room all day.' },
        { t: '部長は、接待にかこつけて、毎週のように飲みに行く。', r: 'ぶちょう わ、 せったい に かこつけて、 まいしゅう の よう に のみ に いく。', e: 'The department head uses entertaining clients as a pretext and goes drinking nearly every week.' },
        { t: '病気にかこつけて、マリアは会議を欠席した。', r: 'びょうき に かこつけて、 まりあ わ かいぎ お けっせき した。', e: 'Using illness as an excuse, Maria skipped the meeting.' }
      ],
      mistakes: [
        { wrong: '出張をよそに、旅行した。(you want to say the trip was a cover)', right: '出張にかこつけて、旅行した。', why: 'をよそに ignores what is there. にかこつけて uses something as a pretext for what you really wanted.' },
        { wrong: '友人の結婚式にかこつけて、心から喜んだ。(sincere joy)', right: '友人の結婚式で、心から喜んだ。', why: 'にかこつけて always suggests a cover. For a sincere reason, use a plain particle.' }
      ],
      patterns: ['にかこつけて']
    }
  ]
}

export default chapter
