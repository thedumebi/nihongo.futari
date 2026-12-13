import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 9,
  title: 'Not even',
  arc: 'You can say さえ, but you can\'t yet say "not even" in writing, "not a single one", or "never mind X, not even Y".',
  lessons: [
    {
      slug: 'sura',
      title: '〜すら',
      pattern: 'Noun / Noun + で / Verb + こと + すら',
      category: 'particle',
      register: 'written',
      meaningShort: '"Even": the written particle for an extreme example.',
      explanation: `You are reading a report on a town after a flood. The writer wants to say that things were so bad that people could not even do the simplest thing. In a chat you would say 水さえ飲めなかった. In a report, さえ feels a little light.

You know **さえ** from N3: 自分の名前さえ書けない. It picks the extreme example and says even that is impossible. **すら** does the same job in writing. 自分の名前すら書けない. "He cannot even write his own name." The extreme is the point: if even this fails, you can guess the rest.

You can use すら after a noun, after a noun plus で (for a person: 専門家ですら), and after こと when you want to say "even doing something": 立ち上がることすらできない. There is one difference from さえ. さえ can mean "if only", as in 雨さえ降らなければ. すら cannot. It is only "even".

Now you can write "not even" in a report, a news story or an essay, with a firmer sound.`,
      nuance: 'すら usually pairs with a negative or a hard fact, and it points at something that is easy or basic. It is written and a little stiff. It is more at home in news and essays than in a chat with a friend. Do not use it for "if only".',
      buildsOn: 'n3:sae',
      bridge: 'すら is さえ in writing: "even", for an extreme example. Unlike さえ, it is not used for "if only" with ば.',
      before: { t: '自分の名前さえ書けない。', r: 'じぶん の なまえ さえ かけない。', e: 'He cannot even write his own name.' },
      after: { t: '自分の名前すら書けない。', r: 'じぶん の なまえ すら かけない。', e: 'He cannot even write his own name.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + すら', example: '名前すら' },
        { attachesTo: 'noun', rule: 'Person + ですら', example: '専門家ですら' },
        { attachesTo: 'verb-plain', rule: 'Verb + こと + すら', example: '立ち上がることすら' }
      ],
      examples: [
        { t: '忙しくて、食事をする時間すらない。', r: 'いそがしくて、 しょくじ お する じかん すら ない。', e: 'I am so busy that I do not even have time to eat.' },
        { t: 'そんなことは想像すらしなかった。', r: 'そんな こと わ そうぞう すら しなかった。', e: 'I never even imagined such a thing.' },
        { t: 'この問題は、専門家ですら答えられない。', r: 'この もんだい わ、 せんもんか で すら こたえられない。', e: 'Even experts cannot answer this question.' },
        { t: 'マリアは、風邪で立ち上がることすら難しかった。', r: 'まりあ わ、 かぜ で たちあがる こと すら むずかしかった。', e: 'With her cold, even standing up was hard for Maria.' },
        { t: '一円すら無駄にできない。', r: 'いちえん すら むだ に できない。', e: 'We cannot waste even one yen.' }
      ],
      mistakes: [
        { wrong: '雨すら降らなければ、行けるのに。(you mean "if only it did not rain")', right: '雨さえ降らなければ、行けるのに。', why: 'すら only means "even". For "if only" with ば, use さえ.' }
      ],
      patterns: ['すら', 'ですら']
    },
    {
      slug: 'dani',
      title: '〜だに',
      pattern: 'Noun / Verb (dictionary form) + だに',
      category: 'particle',
      register: 'written',
      meaningShort: '"Even": older than すら, and kept only with words of thought and feeling.',
      explanation: `A historian writes about a disaster that nobody saw coming. He wants to say that people could not even imagine it. すら would work, and in a news report it would be right. But in an elegant essay or a speech, a writer sometimes reaches for something older.

You know **すら** from the last lesson: そんなことは想像すらしなかった. **だに** is the elder of the pair. そんなことは想像だにしなかった. "I never imagined such a thing." It does the same job, but it feels older and more literary, and it clings to a small set of words.

The set is words of thought and feeling: 想像だにしない, 予想だにしない, 夢にだに (rare). The commonest phrase in print today is 微動だにしない, "not move an inch". After a verb it is used in five phrases: 思うだに, 思い出すだに, 考えるだに, 聞くだに, 想像するだに. They share a feeling that is strongly negative: 思い出すだに恐ろしい. "It is terrifying even to remember."

Do not invent new combinations. Read it, and use only the set.`,
      nuance: 'だに is not a free pattern. Learn 想像だにしなかった, 予想だにしなかった, the phrase 微動だにしない, and the set of verbs 思う, 思い出す, 考える, 聞く, 想像する before だに, followed by a feeling such as 恐ろしい or 胸が痛む. In everyday writing, すら or さえ are safer. だに is a mark of a very formal or literary voice.',
      buildsOn: 'sura',
      bridge: 'Older and rarer than すら. It clings to a few words of thought and feeling: 想像, 夢, 考える, 聞く.',
      before: { t: 'そんなことは想像すらしなかった。', r: 'そんな こと わ そうぞう すら しなかった。', e: 'I never even imagined such a thing.' },
      after: { t: 'そんなことは想像だにしなかった。', r: 'そんな こと わ そうぞう だに しなかった。', e: 'I never imagined such a thing.' },
      formations: [
        { attachesTo: 'noun', rule: '想像 / 予想 + だに + しない', example: '想像だにしなかった' },
        { attachesTo: 'verb-plain', rule: '思う / 思い出す / 考える / 聞く + だに + feeling', example: '聞くだに恐ろしい' }
      ],
      examples: [
        { t: '彼が会社をやめることなど、想像だにしなかった。', r: 'かれ が かいしゃ お やめる こと など、 そうぞう だに しなかった。', e: 'I never imagined he would leave the company.' },
        { t: '兵士たちは、一時間も微動だにしなかった。', r: 'へいし たち わ、 いちじかん も びどう だに しなかった。', e: 'The soldiers did not move a muscle for a whole hour.' },
        { t: '事故の様子は、思い出すだに恐ろしい。', r: 'じこ の ようす わ、 おもいだす だに おそろしい。', e: 'It is terrifying even to recall the accident.' },
        { t: '戦争の話は、聞くだに胸が痛む。', r: 'せんそう の はなし わ、 きく だに むね が いたむ。', e: 'The stories of war hurt the heart even to hear.' }
      ],
      mistakes: [
        { wrong: '彼の名前だに知らない。', right: '彼の名前すら知らない。', why: 'だに is kept for a few words of thought and feeling. For any other noun, use すら.' }
      ],
      patterns: ['だに']
    },
    {
      slug: 'taritomo',
      title: '〜たりとも',
      pattern: 'One + counter + たりとも + negative',
      category: 'particle',
      register: 'written',
      meaningShort: '"Not even one": denies the smallest unit.',
      explanation: `A coach tells his team that the last minute of a game matters. A shopkeeper in hard times will not waste a coin. Each of them wants to say that the smallest unit, one, is not to be wasted.

You know **すら** from this chapter: 一円すら無駄にできない. It picks an extreme and says even that fails. **たりとも** picks the smallest unit, one of something, and denies even that. 一円たりとも無駄にできない. "Not a single yen may be wasted." It is stronger than すら, because it shuts every door at the bottom.

It takes 一 and a counter: 一円, 一日, 一秒, 一瞬, 一人. The ending must be negative, or a ban: 許さない, ならない, できない. In speeches and in strong notices it carries real force.

Now you can say "not a single one" the way a speech, a rule or a vow says it.`,
      nuance: 'It is always 一 + counter. たりとも cannot follow 二 or any larger number, and the end of the sentence must be negative. Typical phrases: 一瞬たりとも, 一日たりとも, 一円たりとも, 一人たりとも. It is stern and written. The one exception is 何人(なんぴと)たりとも, "no one whatsoever", on signs and in vows: 何人たりとも立ち入ることを許さない.',
      buildsOn: 'sura',
      bridge: 'すら picks an extreme example. たりとも picks the smallest unit, one of something, and denies even that.',
      before: { t: '一円すら無駄にできない。', r: 'いちえん すら むだ に できない。', e: 'We cannot waste even one yen.' },
      after: { t: '一円たりとも無駄にできない。', r: 'いちえん たりとも むだ に できない。', e: 'We cannot waste so much as a single yen.' },
      formations: [
        { attachesTo: 'noun', rule: '一 + counter + たりとも + negative', example: '一円たりとも' }
      ],
      examples: [
        { t: '試合中は、一瞬たりとも気を抜いてはならない。', r: 'しあいちゅう わ、 いっしゅん たりとも き お ぬいて わ ならない。', e: 'During a match, you must not relax for a single instant.' },
        { t: '彼女のことは、一日たりとも忘れたことがない。', r: 'かのじょ の こと わ、 いちにち たりとも わすれた こと が ない。', e: 'I have not forgotten her for a single day.' },
        { t: '市長は、一人たりとも見捨ててはならないと語った。', r: 'しちょう わ、 ひとり たりとも みすてて わ ならない と かたった。', e: 'The mayor said that not one person must be abandoned.' },
        { t: 'この工場では、一秒たりとも無駄な動きは許されない。', r: 'この こうじょう で わ、 いちびょう たりとも むだな うごき わ ゆるされない。', e: 'In this factory, not one second of wasted movement is allowed.' }
      ],
      mistakes: [
        { wrong: '自分の名前たりとも書けない。', right: '自分の名前すら書けない。', why: 'たりとも needs 一 and a counter, the smallest unit. For any other extreme example, use すら.' },
        { wrong: '二円たりとも無駄にできない。', right: '一円たりとも無駄にできない。', why: 'たりとも takes 一 and a counter. It is the smallest unit that is denied.' },
        { wrong: '一瞬たりとも気を抜いてもいい。', right: '一瞬たりとも気を抜いてはならない。', why: 'たりとも needs a negative ending or a ban.' }
      ],
      patterns: ['たりとも']
    },
    {
      slug: 'wa-oroka',
      title: '〜はおろか',
      pattern: 'Noun + はおろか + (も / すら / さえ) + negative',
      category: 'particle',
      register: 'written',
      meaningShort: '"Let alone": waves away the obvious first item, then goes further.',
      explanation: `After a long illness, a patient could not do many things. You want to say that she could not walk, which is clear enough, and that she could not even stand. The first item hardly needs to be said. The second is the real news.

You know **どころか** from N2: 漢字どころか、ひらがなも読めない. It overturns what was expected. **はおろか** waves the first item away as too obvious to discuss, and then goes further. 漢字はおろか、ひらがなすら読めない. "Let alone kanji, he cannot even read hiragana." The first item is the big one, so obviously out of reach that it is not worth discussing. The second is smaller, and even that fails: that is the news.

The second half usually carries も, すら or さえ, and the ending is negative. A positive use is also possible when you add on: 英語はおろか、中国語も話せる, "not just English, she speaks Chinese too".

Now you can state the shock of the second item without wasting words on the first.`,
      nuance: 'The first noun is the big case, plainly out of reach. The second is a smaller one, and even that fails. Reverse them and the sentence makes no sense. はおろか is a written pattern, a little stiff, but it also appears in complaints and in speeches. A negative ending is by far the most common.',
      buildsOn: 'n2:dokoro-ka',
      bridge: 'どころか overturns what was expected. はおろか waves the first item away as too obvious to discuss, then goes further.',
      before: { t: '漢字どころか、ひらがなも読めない。', r: 'かんじ どころか、 ひらがな も よめない。', e: 'Never mind kanji, he cannot read hiragana either.' },
      after: { t: '漢字はおろか、ひらがなすら読めない。', r: 'かんじ はおろか、 ひらがな すら よめない。', e: 'Let alone kanji, he cannot even read hiragana.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + はおろか + も / すら / さえ + negative', example: '漢字はおろか、ひらがなすら' }
      ],
      examples: [
        { t: '忙しくて、旅行はおろか、友だちに会う時間もない。', r: 'いそがしくて、 りょこう はおろか、 ともだち に あう じかん も ない。', e: 'I am so busy that I have no time to meet friends, let alone travel.' },
        { t: 'ケンは、スキーはおろか、泳ぐことすらできない。', r: 'けん わ、 すきー はおろか、 およぐ こと すら できない。', e: 'Ken cannot even swim, let alone ski.' },
        { t: '彼は貯金はおろか、今月の家賃を払う金もない。', r: 'かれ わ ちょきん はおろか、 こんげつ の やちん お はらう かね も ない。', e: 'He has no money even for this month\'s rent, let alone savings.' },
        { t: 'アンナは英語はおろか、中国語も話せる。', r: 'あんな わ えいご はおろか、 ちゅうごくご も はなせる。', e: 'Anna speaks not only English but Chinese too.' },
        { t: '値段はおろか、料理の名前すらわからない。', r: 'ねだん はおろか、 りょうり の なまえ すら わからない。', e: 'I do not even know what the dish is called, let alone the price.' }
      ],
      mistakes: [
        { wrong: 'この部屋は静かはおろか、とてもうるさい。', right: 'この部屋は静かどころか、とてもうるさい。', why: 'どころか can turn an expectation on its head. はおろか cannot: it only waves away a first item and adds a further one.' },
        { wrong: 'ひらがなはおろか、漢字すら読めない。', right: '漢字はおろか、ひらがなすら読めない。', why: 'The order matters. The first item is the big one, waved away. The second is the small one that fails too.' }
      ],
      patterns: ['はおろか']
    },
    {
      slug: 'wa-sateoki',
      title: '〜はさておき',
      pattern: 'Noun + はさておき',
      category: 'particle',
      meaningShort: '"Setting aside": parks a topic for now.',
      explanation: `You are at a restaurant with friends. The menu is hard to read and the bill may be long, but the first thing you want to do is taste the food. You want to say: let's leave the price for now.

You know **はおろか** from the last lesson: it waves the first item away for good, and goes further. 値段はおろか、料理の名前すらわからない. **はさておき** only parks it. 値段はさておき、まず食べてみよう. "Setting the price aside, let's try it first." Nothing is denied. The topic is put on a shelf, and you may come back to it.

はさておき follows a noun, and the main clause says what to do first. In meetings and speeches it moves the talk: 冗談はさておき, 詳しい話はさておき, 結論はさておき. It is also common to start a new topic.

The pair here is not minimal. はおろか goes with a negative sentence, and はさておき goes with a suggestion, so the after-sentence changes shape as well. Now you can move a conversation along politely.`,
      nuance: 'はさておき puts a topic on the shelf. It does not deny it. Often it moves to a more urgent or more pleasant matter. 冗談はさておき is the set phrase of a speaker who turns serious. それはさておき turns to a new topic, and 何はさておき means "before anything else". The ending is often a suggestion or a plain statement of what matters more.',
      buildsOn: 'wa-oroka',
      bridge: 'はおろか dismisses the first item for good. はさておき only parks it: let\'s leave that for now.',
      before: { t: '値段はおろか、料理の名前すらわからない。', r: 'ねだん はおろか、 りょうり の なまえ すら わからない。', e: 'I do not even know what the dish is called, let alone the price.' },
      after: { t: '値段はさておき、まず食べてみよう。', r: 'ねだん はさておき、 まず たべて みよう。', e: 'Setting the price aside, let\'s try it first.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + はさておき', example: '冗談はさておき' }
      ],
      examples: [
        { t: '冗談はさておき、本題に入りましょう。', r: 'じょうだん はさておき、 ほんだい に はいりましょう。', e: 'Joking aside, let\'s get to the main point.' },
        { t: '見た目はさておき、味は本物だ。', r: 'みため はさておき、 あじ わ ほんもの だ。', e: 'Looks aside, the taste is the real thing.' },
        { t: '費用はさておき、まず計画を立てよう。', r: 'ひよう はさておき、 まず けいかく お たてよう。', e: 'Leaving the cost aside, let\'s first make a plan.' },
        { t: '難しい話はさておき、乾杯しよう。', r: 'むずかしい はなし はさておき、 かんぱい しよう。', e: 'Leaving the difficult talk aside, let\'s raise our glasses.' }
      ],
      mistakes: [
        { wrong: '冗談はおろか、本題に入りましょう。', right: '冗談はさておき、本題に入りましょう。', why: 'はおろか leads on to "not even" something further. To put a topic aside and move on, use はさておき.' }
      ],
      patterns: ['さておき']
    },
    {
      slug: 'mo-sarukoto-nagara',
      title: '〜もさることながら',
      pattern: 'Noun + もさることながら',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"X is true, but even more so Y": grants the first, praises the second more.',
      explanation: `You are writing a review of a restaurant. The food is good, and that is easy to say. But what makes you go back is the service. You want to give the food its due, and then put the service above it.

You know **ばかりか** from N2: この店は味ばかりか、サービスもいい. It adds a second fact. **もさることながら** grants the first politely, then says the second matters more. この店は味もさることながら、サービスがすばらしい. "The food is good, of course, but the service is wonderful." さる is an old word for "to be so", so さることながら is "that is so, but".

The first noun is something already good, and the second is the main point. Both halves usually praise or both worry. Adding が after the second noun, instead of も, makes it clear that this is the one that counts.

It reads like a review, a speech or a news piece, and it makes the writer sound generous and discerning.`,
      nuance: 'The two sides are usually both positive, or both negative: 味もさることながら, 値段もさることながら. The first noun is granted, not rejected. It is a written phrase. Do not use it with unrelated nouns, because the second must be on the same scale as the first.',
      buildsOn: 'n2:bakari-ka',
      bridge: 'ばかりか adds a second fact. もさることながら grants the first politely, then says the second matters more.',
      before: { t: 'この店は味ばかりか、サービスもいい。', r: 'この みせ わ あじ ばかりか、 さーびす も いい。', e: 'This shop has not only good food but good service too.' },
      after: { t: 'この店は味もさることながら、サービスがすばらしい。', r: 'この みせ わ あじ も さる こと ながら、 さーびす が すばらしい。', e: 'The food is good, of course, but the service is wonderful.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + もさることながら, + more important point', example: '味もさることながら' }
      ],
      examples: [
        { t: 'この映画は、映像の美しさもさることながら、音楽が心に残る。', r: 'この えいが わ、 えいぞう の うつくしさ も さる こと ながら、 おんがく が こころ に のこる。', e: 'The images of this film are beautiful, of course, but it is the music that stays with you.' },
        { t: '彼女の演技もさることながら、脚本がすばらしい。', r: 'かのじょ の えんぎ も さる こと ながら、 きゃくほん が すばらしい。', e: 'Her acting is superb, of course, but the script is wonderful.' },
        { t: '値段もさることながら、品質が決め手だった。', r: 'ねだん も さる こと ながら、 ひんしつ が きめて だった。', e: 'The price mattered, of course, but quality was the deciding factor.' },
        { t: '健康もさることながら、家計のことを考えて禁煙した。', r: 'けんこう も さる こと ながら、 かけい の こと お かんがえて きんえん した。', e: 'My health mattered, of course, but it was the household budget that made me give up smoking.' }
      ],
      mistakes: [
        { wrong: '雨もさることながら、風も吹いてきた。(it started to rain, and then the wind got up too)', right: '雨ばかりか、風も吹いてきた。', why: 'もさることながら weighs two points of the same thing and says the second matters more. For one event piled on another, use ばかりか.' },
        { wrong: 'この店は味もさることながら、天気がいい。', right: 'この店は味もさることながら、サービスがすばらしい。', why: 'The second item must be on the same scale as the first. 天気 has nothing to do with the shop.' }
      ],
      patterns: ['さることながら']
    },
    {
      slug: 'ni-mo-mashite',
      title: '〜にもまして',
      pattern: 'Noun / Question word + にもまして',
      category: 'particle',
      register: 'written',
      meaningShort: '"More than ever": the old level was high, and this tops it.',
      explanation: `A reporter writes about winter. Last year was cold, but this year is colder again. She wants to say that this is more than what was already a lot.

You know **より** from N5: 今年は去年より寒い. It compares two things plainly. **にもまして** says the first was already a lot, and this is more again. 今年は去年にもまして寒い. "This year is colder even than last year." まして is 増して, from 増す, "to grow". It adds weight to the first, and that weight is what the second beats.

The noun in front is what was already high: 去年, 例年, 以前, いつ, 何. 何にもまして means "above all". The main clause is positive or negative, and the tone is a serious one, as in news and speeches.

Now you can compare with a note of surprise and weight.`,
      nuance: 'The first noun is itself high or strong, not just a neutral point of comparison. Typical set: 例年にもまして, 以前にもまして, いつにもまして, 何にもまして. より compares two points with no stress. にもまして compares with a point that was already remarkable.',
      buildsOn: 'n5:yori',
      bridge: 'より compares two things. にもまして says the first was already a lot, and this is more again.',
      before: { t: '今年は去年より寒い。', r: 'ことし わ きょねん より さむい。', e: 'This year is colder than last year.' },
      after: { t: '今年は去年にもまして寒い。', r: 'ことし わ きょねん にもまして さむい。', e: 'This year is even colder than last year.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にもまして', example: '去年にもまして' },
        { attachesTo: 'question-word', rule: '何 / いつ + にもまして', example: '何にもまして' }
      ],
      examples: [
        { t: '今年の夏は、例年にもまして暑かった。', r: 'ことし の なつ わ、 れいねん にもまして あつかった。', e: 'This summer was even hotter than usual.' },
        { t: 'マリアは、以前にもまして日本語の勉強に励んでいる。', r: 'まりあ わ、 いぜん にもまして にほんご の べんきょう に はげんで いる。', e: 'Maria is working harder at Japanese than before.' },
        { t: '開店の日は、いつにもまして客が多かった。', r: 'かいてん の ひ わ、 いつ にもまして きゃく が おおかった。', e: 'On opening day there were more customers than ever.' },
        { t: '何にもまして、健康が大切だ。', r: 'なに にもまして、 けんこう が たいせつ だ。', e: 'Above all, health matters.' }
      ],
      mistakes: [
        { wrong: '今年は去年にもまして少し寒い。(just a small difference)', right: '今年は去年より少し寒い。', why: 'にもまして needs a first term that was already strong. For a small plain difference, use より.' }
      ],
      patterns: ['にもまして']
    },
    {
      slug: 'ni-hikikae',
      title: '〜にひきかえ',
      pattern: 'Noun / Plain form + の + にひきかえ',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"In contrast with": takes sides, one is good and the other suffers.',
      explanation: `Two brothers, one serious and one lazy. You are writing about them, and you do not feel neutral. You want to praise the first and let the second look bad by comparison.

You know **に対して** from N3: 静かな兄に対して、弟はよく話す. It sets two things side by side, coolly, like a ledger. **にひきかえ** takes sides. 真面目な兄にひきかえ、弟は遊んでばかりいる. "In contrast with his serious brother, the younger one does nothing but play." ひきかえ means "to swap", as if you traded one for the other.

The two sides are judged against each other: one comes off well and the other badly, in either order. The speaker is a little critical or a little amazed. You may attach it to a noun or to a plain sentence with の.

The pair here is not minimal. に対して only sets two things side by side, and にひきかえ needs a judging sentence, so the after-sentence changes more than the connector. Now you can show a contrast with a verdict.`,
      nuance: 'にひきかえ judges. One side is praised and the other comes off worse, in either order, or the change between them is striking. For a calm, neutral contrast, use に対して. It is written, and it suits an essay or a news feature.',
      buildsOn: 'n3:ni-taishite',
      bridge: 'に対して sets two things side by side, coolly. にひきかえ takes sides: one is good, and the other suffers by comparison.',
      before: { t: '静かな兄に対して、弟はよく話す。', r: 'しずかな あに に たいして、 おとうと わ よく はなす。', e: 'In contrast to his quiet brother, the younger one talks a lot.' },
      after: { t: '真面目な兄にひきかえ、弟は遊んでばかりいる。', r: 'まじめな あに にひきかえ、 おとうと わ あそんで ばかり いる。', e: 'In contrast to his serious brother, the younger one does nothing but play.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にひきかえ', example: '兄にひきかえ' },
        { attachesTo: 'plain-form', rule: 'Plain form + の + にひきかえ', example: '勉強するのにひきかえ' }
      ],
      examples: [
        { t: '去年の冷夏にひきかえ、今年は猛暑だ。', r: 'きょねん の れいか にひきかえ、 ことし わ もうしょ だ。', e: 'In contrast to last year\'s cool summer, this year is scorching.' },
        { t: '毎日残業するすずきさんにひきかえ、やまださんは定時で帰る。', r: 'まいにち ざんぎょう する すずき さん にひきかえ、 やまだ さん わ ていじ で かえる。', e: 'Unlike Mr Suzuki, who works overtime every day, Mr Yamada goes home on time.' },
        { t: '活気のある商店街にひきかえ、駅の反対側は静まり返っている。', r: 'かっき の ある しょうてんがい にひきかえ、 えき の はんたいがわ わ しずまりかえって いる。', e: 'In contrast to the lively shopping street, the other side of the station is deserted.' },
        { t: '熱心に練習するケンにひきかえ、友人は一度も顔を出さない。', r: 'ねっしん に れんしゅう する けん にひきかえ、 ゆうじん わ いちど も かお お ださない。', e: 'Unlike Ken, who practises hard, his friend never shows up.' }
      ],
      mistakes: [
        { wrong: '大阪の人口が九百万人なのにひきかえ、東京は千四百万人だ。(a plain comparison of figures)', right: '大阪の人口が九百万人なのに対して、東京は千四百万人だ。', why: 'に対して is the right choice for a cool, neutral contrast. にひきかえ is only for a judging one.' },
        { wrong: '静かな兄にひきかえ、弟もよく話す。', right: '静かな兄にひきかえ、弟はよく話す。', why: 'にひきかえ sets the two against each other. も would join them instead of splitting them.' }
      ],
      patterns: ['にひきかえ']
    },
    {
      slug: 'nara-madashimo',
      title: '〜ならまだしも',
      pattern: 'Noun / Plain form + ならまだしも',
      category: 'conjunction',
      meaningShort: '"If it were X, I could accept it, but": makes the next thing unacceptable.',
      explanation: `A colleague arrives an hour late. If he were a new student, you might forgive it. But he is a grown man with years at the firm. You want to say that the first case could be accepted, and that the second cannot.

You know **なら** from N4: 子供なら許せるが、大人は許せない. It says "if it is X", and then the but comes in a separate clause. **ならまだしも** packs both in one. 子供ならまだしも、大人は許せない. "If it were a child, perhaps, but an adult I cannot forgive." まだ is "still", and しも is an emphasis: that I could still accept.

The first noun or clause is the mild case, and the second is the harder case that must be refused. The ending of the second half is negative, a complaint or a refusal: 許せない, 困る, 理解できない.

The pair swaps 許せるが for まだしも: the "I could accept that" is now inside the phrase. Now you can concede a point only to push harder on the next.`,
      nuance: 'ならまだしも always grants a milder case in order to refuse a harsher one. The harsher case follows and is nearly always negative. It can follow a noun (子供ならまだしも, 一回ならまだしも) or a plain clause (知らなかったならまだしも).',
      buildsOn: 'n4:nara-conditional',
      bridge: 'なら says "if it is X". まだしも adds "that I could still accept", so that what follows can be refused.',
      before: { t: '子供なら許せるが、大人は許せない。', r: 'こども なら ゆるせる が、 おとな わ ゆるせない。', e: 'If it is a child I can forgive it, but I cannot forgive an adult.' },
      after: { t: '子供ならまだしも、大人は許せない。', r: 'こども ならまだしも、 おとな わ ゆるせない。', e: 'A child, perhaps, but I cannot forgive an adult.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ならまだしも', example: '子供ならまだしも' },
        { attachesTo: 'plain-form', rule: 'Plain form + ならまだしも', example: '知らなかったならまだしも' }
      ],
      examples: [
        { t: '学生ならまだしも、社会人が遅刻するのは困る。', r: 'がくせい ならまだしも、 しゃかいじん が ちこく する の わ こまる。', e: 'A student, perhaps, but a working adult being late is a problem.' },
        { t: '一回ならまだしも、三回も続くと許せない。', r: 'いっかい ならまだしも、 さんかい も つづく と ゆるせない。', e: 'Once, perhaps, but three times in a row I cannot forgive.' },
        { t: '遊びならまだしも、仕事でそれは通らない。', r: 'あそび ならまだしも、 しごと で それ わ とおらない。', e: 'For play, perhaps, but that will not do at work.' },
        { t: '新人ならまだしも、部長がそんな間違いをするなんて信じられない。', r: 'しんじん ならまだしも、 ぶちょう が そんな まちがい お する なんて しんじられない。', e: 'A new recruit, perhaps, but I cannot believe the department head would make such a mistake.' }
      ],
      mistakes: [
        { wrong: '子供ならまだしも、大人は許せる。', right: '子供ならまだしも、大人は許せない。', why: 'After まだしも, the harder case is refused. A positive ending breaks the logic.' }
      ],
      patterns: ['まだしも', 'ならまだしも']
    }
  ]
}

export default chapter
