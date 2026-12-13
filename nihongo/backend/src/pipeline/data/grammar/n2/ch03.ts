import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 3,
  title: 'Based on, in line with, by way of',
  arc: 'You can say what you did, but not what you built it on, what you followed, what you went through to get it, or what you put into it.',
  lessons: [
    {
      slug: 'ni-motozuite',
      title: '〜に基づいて',
      pattern: 'Noun + に基づいて',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Based on": the foundation something stands on.',
      explanation: `You are writing the opening of a report. A reader will ask where your figures come from, and the honest answer is a survey, a law or a set of facts. You want to say that the whole thing stands on that, and that you did not make it up.

You know によって from N3, in its use for naming the means or the rule by which something is decided: 試合はルールによって進められる. "The match is run by the rules." **に基づいて** spells it out. 試合はルールに基づいて進められる. The verb is 基づく, to be grounded in, and the picture is of a building on its foundation. You are not only saying that the rule is the means. You are saying that it is the base.

What comes before に基づいて must be something firm: data, evidence, a law, a contract, a rule. The thing that follows is a decision, a report, an action that was built on it. The before-a-noun shape is に基づく: 事実に基づく報告.

Now you can say what a report, a judgement or a ruling rests on, and mean it as a promise that it rests on something real.`,
      nuance: 'The basis must be something solid: data, law, evidence. For a looser starting point you can bend, use をもとに, which is next. に基づいて is formal and common in reports, contracts and news. In front of a noun it becomes に基づく or に基づいた.',
      buildsOn: 'n3:ni-yotte-means',
      bridge: 'によって can name the rule something is decided by. に基づいて spells it out: this is the foundation you are standing on.',
      before: { t: '試合はルールによって進められる。', r: 'しあい わ るーる に よって すすめられる。', e: 'The match is run by the rules.' },
      after: { t: '試合はルールに基づいて進められる。', r: 'しあい わ るーる に もとづいて すすめられる。', e: 'The match is run on the basis of the rules.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に基づいて', example: '事実に基づいて' },
        { attachesTo: 'noun', rule: 'Noun + に基づく + noun', example: '事実に基づく報告' }
      ],
      examples: [
        { t: 'この報告は、調査の結果に基づいて書かれた。', r: 'この ほうこく わ、 ちょうさ の けっか に もとづいて かかれた。', e: 'This report was written on the basis of the survey results.' },
        { t: '会社は、法律に基づいて、税金を払わなければならない。', r: 'かいしゃ わ、 ほうりつ に もとづいて、 ぜいきん お はらわなければ ならない。', e: 'A company must pay tax on the basis of the law.' },
        { t: 'この記事は事実に基づいて書かれた。', r: 'この きじ わ じじつ に もとづいて かかれた。', e: 'This article was written on the basis of the facts.' },
        { t: '契約に基づいて、工事が始まった。', r: 'けいやく に もとづいて、 こうじ が はじまった。', e: 'The construction began on the basis of the contract.' },
        { t: '計画に基づいて工事を進める。', r: 'けいかく に もとづいて こうじ お すすめる。', e: 'We carry on the works on the basis of the plan.' }
      ],
      mistakes: [
        { wrong: '天気に基づいて、行く場所が変わる。(it depends on the weather)', right: '天気によって、行く場所が変わる。', why: 'に基づいて names the foundation of an action. "Depends on" is によって.' }
      ],
      patterns: ['に基づいて', '基づいて']
    },
    {
      slug: 'wo-moto-ni',
      title: '〜をもとに',
      pattern: 'Noun + をもとに',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Using as a base": raw material for something new.',
      explanation: `A friend writes novels. One is called a story "based on true events", and the events are real, but she has changed names, moved the town and made up half the dialogue. You want to say "based on", and に基づいて feels too stiff for a story that is free with its source.

You know に基づいて from the last lesson. It follows a standard faithfully: この記事は事実に基づいて書かれた. "This article was written on the basis of the facts." **をもとに** takes something as raw material and makes a new thing out of it. この小説は事実をもとに書かれた. "This novel was written using facts as its base." Now the facts are a starting point, and the result may leave them behind. The noun 元 is the origin, the place a thing began from.

The frame is X を Y に: take X as Y. もと is the base, so 事実をもとに is "taking the facts as the base". You will meet the same frame in the next lesson. The before-a-noun shape is をもとにした: 実話をもとにした映画.

Now you can say what a new thing grew from, without promising that it stayed true to it.`,
      nuance: 'をもとに lets the result depart from the source, which に基づいて does not allow. A film based on a true story, made with invented scenes, is をもとに for exactly that reason. A legal duty is に基づいて. In front of a noun it is をもとにした.',
      buildsOn: 'ni-motozuite',
      bridge: 'に基づいて follows a standard faithfully. をもとに takes something as raw material and makes a new thing out of it.',
      before: { t: 'この記事は事実に基づいて書かれた。', r: 'この きじ わ じじつ に もとづいて かかれた。', e: 'This article was written on the basis of the facts.' },
      after: { t: 'この小説は事実をもとに書かれた。', r: 'この しょうせつ わ じじつ お もとに かかれた。', e: 'This novel was written using facts as its base.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をもとに', example: '事実をもとに' },
        { attachesTo: 'noun', rule: 'Noun + をもとにした + noun', example: '実話をもとにした映画' }
      ],
      examples: [
        { t: 'この映画は実際の事件をもとに作られた。', r: 'この えいが わ じっさい の じけん お もとに つくられた。', e: 'This film was made on the basis of a real event.' },
        { t: 'この歌は、子どものころの思い出をもとに作った。', r: 'この うた わ、 こども の ころ の おもいで お もとに つくった。', e: 'I made this song from memories of my childhood.' },
        { t: 'アンケートの結果をもとに、新しい商品を考えた。', r: 'あんけーと の けっか お もとに、 あたらしい しょうひん お かんがえた。', e: 'We thought up a new product starting from the survey results.' },
        { t: '古い写真をもとに、昔の町の絵を描いた。', r: 'ふるい しゃしん お もとに、 むかし の まち の え お かいた。', e: 'I drew a picture of the town long ago from an old photograph.' }
      ],
      mistakes: [
        { wrong: '法律をもとに、会社は税金を払わなければならない。(a legal duty, standing on the law)', right: '法律に基づいて、会社は税金を払わなければならない。', why: 'A duty that stands on a law is に基づいて. をもとに is for raw material that may change.' }
      ],
      patterns: ['をもとに']
    },
    {
      slug: 'wo-chuushin-ni',
      title: '〜を中心に',
      pattern: 'Noun + を中心に',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Centring on": the middle that the rest gathers round.',
      explanation: `A newspaper reports that a typhoon did great damage. It did not hit the whole country. It hit one region hardest, and the damage spread out from there. You want to say that the region was the middle of it, and that the rest lay round it.

You know をもとに from the last lesson. It takes X and makes something new from it. The frame is the same here: を marks a thing and に leads on to the verb. With **を中心に**, the thing is the centre. 駅のまわりに店が集まっている. "Shops have gathered around the station." 駅を中心に店が集まっている. "Shops have gathered with the station as the centre." The word 中心 is "centre", and the shape is a circle with X in the middle.

What follows is something that spreads, gathers, develops or is carried out round that centre. The centre can be a place, a person or a group: 二十代の人を中心に行った調査. The before-a-noun shape is を中心にした, or を中心とした.

Now you can say where an event is concentrated, and let everything else lie around it.`,
      nuance: 'を中心に picks out the middle and implies that the rest is spread around it. It sits in news and reports. を中心として means the same.',
      buildsOn: 'wo-moto-ni',
      bridge: 'The same を…に frame: take X and treat it as something. Here X is the centre that everything else gathers round.',
      before: { t: '駅のまわりに店が集まっている。', r: 'えき の まわり に みせ が あつまって いる。', e: 'Shops have gathered around the station.' },
      after: { t: '駅を中心に店が集まっている。', r: 'えき お ちゅうしん に みせ が あつまって いる。', e: 'Shops have gathered with the station as the centre.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を中心に', example: '駅を中心に' },
        { attachesTo: 'noun', rule: 'Noun + を中心にした + noun', example: '駅を中心にした町' }
      ],
      examples: [
        { t: 'この町は、駅を中心に発展してきた。', r: 'この まち わ、 えき お ちゅうしん に はってん して きた。', e: 'This town has grown with the station as its centre.' },
        { t: '台風は、九州を中心に、大きな被害を出した。', r: 'たいふう わ、 きゅうしゅう お ちゅうしん に、 おおきな ひがい お だした。', e: 'The typhoon did great damage, centring on Kyushu.' },
        { t: '学校を中心に、地域の活動が行われている。', r: 'がっこう お ちゅうしん に、 ちいき の かつどう が おこなわれて いる。', e: 'Community activities are carried out with the school at their centre.' },
        { t: '今回の調査は、二十代の人を中心に行った。', r: 'こんかい の ちょうさ わ、 にじゅうだい の ひと お ちゅうしん に おこなった。', e: 'This survey was carried out mainly among people in their twenties.' }
      ],
      mistakes: [
        { wrong: 'この映画は、実話を中心に作られた。(it is based on a true story)', right: 'この映画は、実話をもとに作られた。', why: '中心 is the middle that things gather round. Raw material for something new is をもとに.' }
      ],
      patterns: ['を中心に']
    },
    {
      slug: 'ni-sotte',
      title: '〜に沿って',
      pattern: 'Noun + に沿って',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Along, in line with": following a course or a plan.',
      explanation: `Your office has a plan for the new building, written out step by step. You are the one who carries it out, and you have been told not to wander off the plan. You want to say that you are following it, not that you are merely resting on it.

You know に基づいて from earlier in this chapter. 計画に基づいて工事を進める. "We carry on the works on the basis of the plan." **に沿って** is about the course rather than the base. 計画に沿って工事を進める. "We carry on the works in line with the plan." The verb 沿う means to run alongside, as a road runs along a river. 川に沿って歩く. "Walk along the river." With a plan, a policy or a manual, the same picture means staying in line with it, step by step.

The noun before it has a course, a direction or a line: a river, a road, a plan, a policy, a manual. What follows is an action that moves along it. The before-a-noun shape is に沿った: 方針に沿った計画.

Now you can say that you are following a course, whether on the ground or on paper.`,
      nuance: 'に沿って keeps close to a line that already exists. に基づいて says what something stands on. A plan that you follow is に沿って; a plan that a report was derived from is に基づいて. In front of a noun, に沿った.',
      buildsOn: 'ni-motozuite',
      bridge: '沿う is to run alongside, as a road runs along a river. With a plan or a policy it means staying in line with it, step by step.',
      before: { t: '計画に基づいて工事を進める。', r: 'けいかく に もとづいて こうじ お すすめる。', e: 'We carry on the works on the basis of the plan.' },
      after: { t: '計画に沿って工事を進める。', r: 'けいかく に そって こうじ お すすめる。', e: 'We carry on the works in line with the plan.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に沿って', example: '計画に沿って' },
        { attachesTo: 'noun', rule: 'Noun + に沿った + noun', example: '方針に沿った計画' }
      ],
      examples: [
        { t: '川に沿って、桜の木が並んでいる。', r: 'かわ に そって、 さくら の き が ならんで いる。', e: 'Cherry trees stand in a row along the river.' },
        { t: '会社の方針に沿って、新しい商品を作った。', r: 'かいしゃ の ほうしん に そって、 あたらしい しょうひん お つくった。', e: 'We made a new product in line with the company\'s policy.' },
        { t: '説明書に沿って、作業を進めてください。', r: 'せつめいしょ に そって、 さぎょう お すすめて ください。', e: 'Please carry out the work following the instructions.' },
        { t: '海に沿って道が続いている。', r: 'うみ に そって みち が つづいて いる。', e: 'A road runs along the coast.' }
      ],
      mistakes: [
        { wrong: '川に基づいて歩いた。(walking along the river)', right: '川に沿って歩いた。', why: 'に基づいて names a foundation. Walking alongside something is に沿って.' }
      ],
      patterns: ['に沿って']
    },
    {
      slug: 'ni-oujite',
      title: '〜に応じて',
      pattern: 'Noun + に応じて',
      category: 'expression',
      register: 'formal',
      meaningShort: '"In accordance with": adjusted to fit.',
      explanation: `A gym has a price list. Members pay different amounts, and the amount is fixed by something: how many are in the family, how much they earn. The price is not left to chance. It is set to match. You want to say that, and not only that it differs.

You know によって from N3, in its use for "depending on": 料金は人数によって変わる. "The price changes depending on the number of people." It says only that the price differs across cases. **に応じて** says it is adjusted to fit. 料金は人数に応じて変わる. "The price changes according to the number of people." The verb 応じる means to answer or respond, and the picture is of the price answering to the head count, usually on purpose.

The noun before it is something that varies by degree: an amount, a need, a situation, a level. What follows is something that rises, falls or is fitted to it. The before-a-noun shape is に応じた: 収入に応じた税金.

Now you can say that one thing is tuned to another, as a rule or a service is.`,
      nuance: 'によって also covers variation between separate cases, such as 店によって値段が違う. に応じて implies a deliberate, proportionate response to a changing quantity or situation. In front of a noun, に応じた.',
      buildsOn: 'n3:ni-yotte-depending',
      bridge: 'によって says things differ depending on X. に応じて says they are adjusted to fit X, usually on purpose.',
      before: { t: '料金は人数によって変わる。', r: 'りょうきん わ にんずう に よって かわる。', e: 'The price changes depending on the number of people.' },
      after: { t: '料金は人数に応じて変わる。', r: 'りょうきん わ にんずう に おうじて かわる。', e: 'The price changes according to the number of people.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に応じて', example: '人数に応じて' },
        { attachesTo: 'noun', rule: 'Noun + に応じた + noun', example: '収入に応じた税金' }
      ],
      examples: [
        { t: '収入に応じて、税金の額が決まる。', r: 'しゅうにゅう に おうじて、 ぜいきん の がく が きまる。', e: 'The amount of tax is set according to income.' },
        { t: '必要に応じて、辞書を使ってもかまいません。', r: 'ひつよう に おうじて、 じしょ お つかって も かまいません。', e: 'You may use a dictionary as the need arises.' },
        { t: '状況に応じて、計画を変える。', r: 'じょうきょう に おうじて、 けいかく お かえる。', e: 'We change the plan to suit the situation.' },
        { t: '年齢に応じて、運動の量を変えた方がいい。', r: 'ねんれい に おうじて、 うんどう の りょう お かえた ほう が いい。', e: 'You should change the amount of exercise according to your age.' },
        { t: '客の数に応じて席を増やした。', r: 'きゃく の かず に おうじて せき お ふやした。', e: 'We added seats according to the number of customers.' }
      ],
      mistakes: [
        { wrong: '店に応じて、値段が違う。(prices differ from shop to shop, and that is all)', right: '店によって、値段が違う。', why: 'Separate cases that differ are によって. に応じて is for something tuned to a quantity.' }
      ],
      patterns: ['に応じて', '応じて']
    },
    {
      slug: 'ni-kotaete',
      title: '〜にこたえて',
      pattern: 'Noun + にこたえて',
      category: 'expression',
      register: 'formal',
      meaningShort: '"In response to": answering people\'s wishes or hopes.',
      explanation: `A cafe is crowded every evening. The owner hears the customers asking for more seats, and she puts in more tables. You want to say that she did it for them, because they asked, not because she measured the room.

You know に応じて from the last lesson. It adjusts to an amount or a situation: 客の数に応じて席を増やした. "We added seats according to the number of customers." **にこたえて** answers people. 客の希望にこたえて席を増やした. "We added seats in answer to the customers' wishes." The verb こたえる, usually written 応える, is "to respond to an expectation". It is a living reply, not a calculation.

The noun before it is what people want or hope for: a wish, a request, a demand, an expectation. What follows is the thing done in return. The before-a-noun shape is にこたえた: 要望にこたえた商品.

Now you can say that something was done for the people who asked for it, and that it was meant as an answer.`,
      nuance: 'にこたえて needs a wish, a request, a demand or an expectation before it. A bare number is not an expectation, so 人数にこたえて is wrong. In front of a noun, にこたえた. The same verb is also used for answering a question, 質問に答える, which is written 答える.',
      buildsOn: 'ni-oujite',
      bridge: 'に応じて adjusts to an amount or a situation. にこたえて answers people: their requests, hopes and expectations.',
      before: { t: '客の数に応じて席を増やした。', r: 'きゃく の かず に おうじて せき お ふやした。', e: 'We added seats according to the number of customers.' },
      after: { t: '客の希望にこたえて席を増やした。', r: 'きゃく の きぼう に こたえて せき お ふやした。', e: 'We added seats in answer to the customers\' wishes.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a wish, request, expectation) + にこたえて', example: '希望にこたえて' },
        { attachesTo: 'noun', rule: 'Noun + にこたえた + noun', example: '要望にこたえた商品' }
      ],
      examples: [
        { t: '市民の声にこたえて、新しい図書館が作られた。', r: 'しみん の こえ に こたえて、 あたらしい としょかん が つくられた。', e: 'A new library was built in answer to the voices of the citizens.' },
        { t: '先生の期待にこたえて、一生けんめい勉強した。', r: 'せんせい の きたい に こたえて、 いっしょうけんめい べんきょう した。', e: 'I studied as hard as I could, to live up to my teacher\'s expectations.' },
        { t: 'ファンの要望にこたえて、会社は新しい商品を出した。', r: 'ふぁん の ようぼう に こたえて、 かいしゃ わ あたらしい しょうひん お だした。', e: 'The company brought out a new product in answer to fans\' requests.' },
        { t: '客の声にこたえて、店は夜も開けることにした。', r: 'きゃく の こえ に こたえて、 みせ わ よる も あける こと に した。', e: 'In answer to customers\' voices, the shop decided to stay open at night too.' }
      ],
      mistakes: [
        { wrong: '人数にこたえて、席を増やした。(by the number of people)', right: '人数に応じて、席を増やした。', why: 'こたえる answers a wish or an expectation. A number is not one, so use に応じて.' }
      ],
      patterns: ['にこたえて']
    },
    {
      slug: 'no-moto-de',
      title: '〜のもとで',
      pattern: 'Noun + のもとで',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Under": under a person\'s guidance, a rule or a condition.',
      explanation: `You are writing a short account of your career. You studied for three years in a laboratory, and the professor shaped you. やまだ先生と学んだ would say that the two of you were learners side by side, and that is not what happened. You were beneath her direction.

You know 下 from N5, in a list of position words: 木の下で本を読んだ. "I read a book under the tree." **のもとで** is the same character, 下, read もと. 木の下(した) is under a tree. やまだ先生の下で学んだ is "I studied under Professor Yamada": beneath someone's guidance, a rule or a condition. It is written 下 even though it is read もと, and you will often see it in kana too: のもとで.

This pair shows a shift of job, not a swap of form. The tree in the first sentence is a place. The teacher in the second is a person who guides, so the sentence cannot stay the same. The noun before のもとで can be a teacher, a leader, a rule, a condition or a system: きびしい規則のもとで, この条件の下で.

Now you can say whose guidance, which rule or which condition you were working under.`,
      nuance: 'のもとで is for a person or a system that guides, controls or conditions what happens beneath it. For a plain place under something, the 下 is read した: 木の下で. The もと in をもとに is a different もと (元, the base), and it needs を where のもとで needs の.',
      buildsOn: 'n5:position-nouns',
      bridge: '下 is "under" in space. のもとで is "under" a teacher, a rule or a condition.',
      before: { t: '木の下で本を読んだ。', r: 'き の した で ほん お よんだ。', e: 'I read a book under the tree.' },
      after: { t: 'やまだ先生の下で学んだ。', r: 'やまだ せんせい の もと で まなんだ。', e: 'I studied under Professor Yamada.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + のもとで', example: '先生の下で' }
      ],
      examples: [
        { t: 'やまだ先生の下で、三年間研究した。', r: 'やまだ せんせい の もと で、 さんねんかん けんきゅう した。', e: 'I did research for three years under Professor Yamada.' },
        { t: 'この条件の下で、契約を結んだ。', r: 'この じょうけん の もと で、 けいやく お むすんだ。', e: 'We concluded the contract under this condition.' },
        { t: '新しい社長の下で、会社は大きく変わった。', r: 'あたらしい しゃちょう の もと で、 かいしゃ わ おおきく かわった。', e: 'Under the new president, the company changed greatly.' },
        { t: '自由な空気の下で、子どもたちは育った。', r: 'じゆうな くうき の もと で、 こども たち わ そだった。', e: 'The children grew up in an atmosphere of freedom.' }
      ],
      mistakes: [
        { wrong: '机のもとにかばんを置いた。(the bag goes under the desk)', right: '机の下にかばんを置いた。', why: 'For a plain place beneath something, use 下(した). のもとで is for a person, a rule or a condition.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-tsuujite',
      title: '〜を通じて / 〜を通して (via)',
      pattern: 'Noun + を通じて / を通して',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Through": by way of a person, a medium or an experience.',
      explanation: `You want to say how you learned the news. You did not see it with your own eyes. You came upon it by way of something: a website, a friend, a newspaper. The thing was not a tool you held. It was a channel the news passed through before it reached you.

You know で from N5, naming the means: ラジオでそのニュースを知った. "I learned the news on the radio." It names the tool and nothing more. **を通じて** says the thing was a channel you passed through. ラジオを通じてそのニュースを知った. "I learned the news through the radio." The verb 通じる, to go through, makes the noun a pipe, and what you wanted came out the far end.

The noun before it is a person, a medium or an experience: 友人を通じて, 新聞を通じて, 留学を通じて. You can also use を通して with the same sense. Treat the two as interchangeable here. The before-a-noun shape is を通じた or を通した.

Now you can say how a thing reached you or how a goal was achieved, with the middle step named.`,
      nuance: 'を通じて and を通して are interchangeable for "by way of" in what a learner needs. The noun is a channel between you and the result, not a tool in your hand. For a pen, a knife or a train, use で. A person can be a channel: 友人を通じて仕事を見つけた.',
      buildsOn: 'n5:de-means',
      bridge: 'で names the means. を通じて says the thing was a channel you passed through: a person, a medium, an experience.',
      before: { t: 'ラジオでそのニュースを知った。', r: 'らじお で その にゅーす お しった。', e: 'I learned that news on the radio.' },
      after: { t: 'ラジオを通じてそのニュースを知った。', r: 'らじお お つうじて その にゅーす お しった。', e: 'I learned that news through the radio.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を通じて / を通して', example: '友人を通じて' },
        { attachesTo: 'noun', rule: 'Noun + を通じた / を通した + noun', example: '留学を通じた経験' }
      ],
      examples: [
        { t: '友人を通じて彼を知った。', r: 'ゆうじん お つうじて かれ お しった。', e: 'I got to know him through a friend.' },
        { t: '新聞を通じて、世界の動きを知る。', r: 'しんぶん お つうじて、 せかい の うごき お しる。', e: 'We learn what is happening in the world through newspapers.' },
        { t: '留学を通して、多くの友だちができた。', r: 'りゅうがく お とおして、 おおく の ともだち が できた。', e: 'Through studying abroad, I made many friends.' },
        { t: '先生を通して、手紙を渡した。', r: 'せんせい お とおして、 てがみ お わたした。', e: 'I handed over the letter through my teacher.' }
      ],
      mistakes: [
        { wrong: 'はしを通じて、ご飯を食べた。(a tool in your hand)', right: 'はしで、ご飯を食べた。', why: 'A tool you hold is で. を通じて is for a channel the thing passes through.' }
      ],
      patterns: ['を通じて', 'を通して']
    },
    {
      slug: 'wo-komete',
      title: '〜を込めて',
      pattern: 'Noun + を込めて',
      category: 'expression',
      meaningShort: '"With feeling put in": a feeling invested in an act.',
      explanation: `You are sending a present to a teacher who helped you for years. You can say you sent it, and you can say it is a gift. But what you really want to say is that you put your thanks into it, so that it is more than the box.

You know を from N5, marking what you put somewhere: 箱にプレゼントを入れて、送った. "I put the present in the box and sent it." The verb 込める means "to put in", and を marks what goes in, as with any object. Here what goes in is a feeling. 感謝の気持ちを込めて、プレゼントを送った. "I sent the present with my thanks put into it."

This pair shows a shift of job, not a swap of form. In the first sentence you put a thing in a box. In the second you put a feeling into an act, and so the sentence has to change. The noun before を込めて is a feeling: 心, 愛情, 感謝, 願い, 気持ち. What follows is a deliberate act: writing, making, singing, sending.

Now you can say that an act was done with feeling, and name the feeling.`,
      nuance: 'What goes in is a feeling or an effort: 心を込めて, 力を込めて. Never an object: a gift goes into a box with 入れる. 心を込めて is the set phrase for "wholeheartedly". In front of a noun it is を込めた: 感謝を込めた手紙.',
      buildsOn: 'n5:wo-object',
      bridge: '込める is an ordinary verb, "to put in", and を marks what goes in. Here what goes in is a feeling.',
      before: { t: '箱にプレゼントを入れて、送った。', r: 'はこ に ぷれぜんと お いれて、 おくった。', e: 'I put the present in a box and sent it.' },
      after: { t: '感謝の気持ちを込めて、プレゼントを送った。', r: 'かんしゃ の きもち お こめて、 ぷれぜんと お おくった。', e: 'I sent the present with my thanks put into it.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a feeling) + を込めて', example: '心を込めて' },
        { attachesTo: 'noun', rule: 'Noun + を込めた + noun', example: '感謝を込めた手紙' }
      ],
      examples: [
        { t: '心を込めて、先生に手紙を書いた。', r: 'こころ お こめて、 せんせい に てがみ お かいた。', e: 'I wrote my teacher a letter wholeheartedly.' },
        { t: '母は愛情を込めて、お弁当を作ってくれた。', r: 'はは わ あいじょう お こめて、 おべんとう お つくって くれた。', e: 'My mother made me a packed lunch with all her love.' },
        { t: '平和への願いを込めて、歌を歌った。', r: 'へいわ え の ねがい お こめて、 うた お うたった。', e: 'We sang a song with a wish for peace.' },
        { t: '感謝を込めて、先生に花を送った。', r: 'かんしゃ お こめて、 せんせい に はな お おくった。', e: 'I sent my teacher flowers with my thanks.' }
      ],
      mistakes: [
        { wrong: '箱にプレゼントを込めて、送った。(you put a gift in a box)', right: '箱にプレゼントを入れて、送った。', why: 'を込めて is for a feeling or an effort. A gift going into a box is 入れる.' }
      ],
      patterns: ['を込めて', '込めて']
    }
  ]
}

export default chapter
