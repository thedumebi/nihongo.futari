import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 6,
  title: 'Only this, not only this',
  arc: 'You have だけ and だけでなく. Notices, complaints and formal writing each need their own "only" and "not only".',
  lessons: [
    {
      slug: 'ni-kagiri',
      title: '〜に限り',
      pattern: 'Noun + に限り',
      category: 'expression',
      register: 'written',
      meaningShort: '"Only for": the offer or rule is limited to this.',
      explanation: `You are putting a sign in a shop window. Today only, everything is half price. You can write 今日だけ半額です, and a friend would understand. A shop sign wants a firmer, more official word for "only".

You know **だけ** from N5: 今日だけ半額です. It is the everyday "only". **に限り** is the "only" of notices and rules: 本日に限り半額です. "Half price today only." 限る is "to limit", so に限り says the offer is fenced in by this one thing. Nothing outside it gets the offer.

It follows the noun that sets the limit: 本日, 会員, 先着十名, 初回. It is the word on signs, tickets and terms of use. The tone is formal, and it often goes with a rule or a favour.

You can now write and read the small print: who may have it, and when.`,
      nuance: 'に限り fences in an offer or a rule. It belongs in notices, signs and formal writing. In ordinary speech you would say だけ. The comma after it is common: 本日に限り、半額です.',
      buildsOn: 'n5:dake',
      bridge: 'だけ is the everyday "only". に限り is the "only" of notices and rules: the offer is limited to this.',
      before: { t: '今日だけ半額です。', r: 'きょう だけ はんがく です。', e: 'It is half price today only.' },
      after: { t: '本日に限り半額です。', r: 'ほんじつ に かぎり はんがく です。', e: 'Half price today only.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に限り', example: '本日に限り' },
        { attachesTo: 'noun', rule: 'Noun + に限り + offer or rule', example: '会員に限り、入場できます' }
      ],
      examples: [
        { t: 'この部屋は、会員に限り使用できます。', r: 'この へや わ、 かいいん に かぎり しよう できます。', e: 'This room can be used by members only.' },
        { t: '先着十名に限り、無料でお渡しします。', r: 'せんちゃく じゅうめい に かぎり、 むりょう で おわたし します。', e: 'We will hand it over free to the first ten people only.' },
        { t: '初めての方に限り、割引があります。', r: 'はじめて の かた に かぎり、 わりびき が あります。', e: 'There is a discount for first-time customers only.' },
        { t: '学生に限り、無料で入れる。', r: 'がくせい に かぎり、 むりょう で はいれる。', e: 'Students only can enter free.' }
      ],
      mistakes: [
        { wrong: '本日に限り食べました。(you mean you only ate today)', right: '今日だけ食べました。', why: 'に限り belongs to notices that limit an offer or a rule. Everyday "only" is だけ.' },
        { wrong: '会員が限り、使用できます。', right: '会員に限り、使用できます。', why: 'The limit before 限り takes に. It is the pattern に限り.' }
      ],
      patterns: ['に限り']
    },
    {
      slug: 'ni-kagitte',
      title: '〜に限って',
      pattern: 'Noun / clause + に限って',
      category: 'expression',
      meaningShort: '"Of all times", "of all people": singling out exactly this case.',
      explanation: `You hurry out of the house, late for a meeting, and the train is late too. Why does it never happen on a day when you have time? You want to say, with a sigh, that it chooses exactly the worst day.

You know **に限り** from the last lesson: 本日に限り、半額です. **に限って** is the same 限る with feeling in it. 急いでいる日に限って、電車が遅れる. "It is always on the days I am in a hurry that the train is late." The word before it is singled out, and what follows goes against what you hoped.

The same form has a second face, which trusts a person. 彼に限って、うそをつくはずがない. "Of all people, he would never tell a lie." Here the speaker picks one person and says that surely this one would not. It is used with a negative idea, such as はずがない or わけがない.

The pair does not swap one form for another. It shows a shift of job: に限り limited an offer, and に限って picks one case out and reacts to it. You can now complain about bad timing, and speak up for someone you trust. Both uses single out exactly this case.`,
      nuance: 'Two uses, one idea: this case, and no other. The complaint is about timing and has a result you did not want. The trust is about a person and goes with a denial. に限って mostly belongs to speech and to feeling, unlike に限り. In notices it can also be a plain "only", like に限り. The feeling comes when the case is picked out against your wishes or in someone\'s defence.',
      buildsOn: 'ni-kagiri',
      bridge: 'The same 限る with feeling in it. Complaining: of all times, exactly then. Or trusting: he of all people would not.',
      before: { t: '本日に限り、半額です。', r: 'ほんじつ に かぎり、 はんがく です。', e: 'Half price today only.' },
      after: { t: '急いでいる日に限って、電車が遅れる。', r: 'いそいで いる ひ に かぎって、 でんしゃ が おくれる。', e: 'It is always on the days I am in a hurry that the train is late.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に限って (the very person or day)', example: '彼に限って' },
        { attachesTo: 'verb-plain', rule: 'Verb + 日 / とき + に限って', example: '急いでいる日に限って' }
      ],
      examples: [
        { t: '傘を持っていない日に限って、雨が降る。', r: 'かさ お もって いない ひ に かぎって、 あめ が ふる。', e: 'It always rains on the days I have no umbrella.' },
        { t: '忙しいときに限って、お客さんが来る。', r: 'いそがしい とき に かぎって、 おきゃくさん が くる。', e: 'Customers come exactly when we are busy.' },
        { t: 'ケンに限って、うそをつくはずがない。', r: 'けん に かぎって、 うそ お つく はず が ない。', e: 'Of all people, Ken would never tell a lie.' },
        { t: 'うちの子に限って、そんなことはしないと思う。', r: 'うち の こ に かぎって、 そんな こと わ しない と おもう。', e: 'My child of all children would not do such a thing, I think.' }
      ],
      mistakes: [
        { wrong: '急いでいる日に限り、電車が遅れる。(you are complaining about your luck)', right: '急いでいる日に限って、電車が遅れる。', why: 'に限り fences in an offer. To pick out the unlucky case with feeling, use に限って.' },
        { wrong: '彼に限って、うそをついたかもしれない。', right: '彼に限って、うそをつくはずがない。', why: 'The trust use goes with a denial. "He of all people" and "might have" do not fit together.' }
      ],
      patterns: ['に限って']
    },
    {
      slug: 'ni-kagirazu',
      title: '〜に限らず',
      pattern: 'Noun + に限らず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not limited to": it does not stop at this one.',
      explanation: `You are writing a poster for the museum. Students get in free, and so does everyone else. If you only write "students", people will think the offer stops there. You want to say that students are the first to come to mind, and that it goes further.

You know **に限り** from earlier in this chapter: 学生に限り、無料で入れる. It draws the fence round students. Put 限る into the ず form, as you did with 問わず, and the fence comes down: **に限らず**. 学生に限らず、だれでも無料で入れる. "Not only students: anyone can enter free."

The word before it is the obvious case, and what follows widens to the rest. You will often see も in the next clause: 学生に限らず、大人も無料です. The phrase suits notices, reports and news.

You can now say that something is true of one group, and of many others as well.`,
      nuance: 'に限らず names one example and says it is not alone. のみならず, later in this chapter, is the more elevated cousin.',
      buildsOn: 'ni-kagiri',
      bridge: 'Put 限る into the ず form: "not limited to".',
      before: { t: '学生に限り、無料で入れる。', r: 'がくせい に かぎり、 むりょう で はいれる。', e: 'Students only can enter free.' },
      after: { t: '学生に限らず、だれでも無料で入れる。', r: 'がくせい に かぎらず、 だれ でも むりょう で はいれる。', e: 'Not only students: anyone can enter free.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に限らず + wider group', example: '学生に限らず、だれでも' }
      ],
      examples: [
        { t: 'この問題は、日本に限らず、多くの国にある。', r: 'この もんだい わ、 にほん に かぎらず、 おおく の くに に ある。', e: 'This problem is not limited to Japan: it exists in many countries.' },
        { t: '若い人に限らず、お年寄りも使える道具だ。', r: 'わかい ひと に かぎらず、 おとしより も つかえる どうぐ だ。', e: 'It is a tool that older people can use too, not just the young.' },
        { t: '夏に限らず、冬も旅行客が多い。', r: 'なつ に かぎらず、 ふゆ も りょこうきゃく が おおい。', e: 'It is not only in summer: there are many visitors in winter too.' },
        { t: 'この店は、昼に限らず夜も混んでいる。', r: 'この みせ わ、 ひる に かぎらず よる も こんで いる。', e: 'This shop is crowded not only at noon but at night too.' }
      ],
      mistakes: [
        { wrong: '学生に限り、だれでも無料で入れる。(you want to widen it)', right: '学生に限らず、だれでも無料で入れる。', why: 'に限り fences it in, so "anyone" cannot follow. To widen it, put 限る in the ず form.' },
        { wrong: '学生に限らない、だれでも無料で入れる。', right: '学生に限らず、だれでも無料で入れる。', why: 'In the middle of a sentence the ず form links on. 限らない ends a clause.' }
      ],
      patterns: ['に限らず']
    },
    {
      slug: 'wo-hajime',
      title: '〜をはじめ',
      pattern: 'Noun + をはじめ(として)',
      category: 'expression',
      register: 'written',
      meaningShort: '"Starting with": the chief example first, then the rest.',
      explanation: `You are reporting on the town festival. The mayor came, and so did a great many other people. You want to name the mayor, because he is the best-known name, and then wave at the crowd.

You know など from N5, and the や list: 祭りには市長などが出席した. It names an example and trails off. **をはじめ** puts the chief example up front on purpose, then widens to everyone else. 祭りには市長をはじめ、多くの人が出席した. "Many people attended the festival, starting with the mayor."

始める is "to begin", so をはじめ reads "beginning with". The word before it is the leading example: the biggest, the first or the best known. After the comma comes the wider group. In a longer form, you will also see をはじめとして and をはじめとする. They keep the same meaning.

You can now name the principal example in a sentence and then cover the rest. It is the voice of news and reports.`,
      nuance: 'をはじめ names the example that stands for the whole group, so pick one that is a clear first or a leader. The group that follows must be of the same kind. It sits in writing and formal speech.',
      buildsOn: 'n5:ya-particle',
      bridge: 'など trails off after an example. をはじめ puts the chief example up front, then widens to the rest.',
      before: { t: '祭りには市長などが出席した。', r: 'まつり に わ しちょう など が しゅっせき した。', e: 'The mayor and others attended the festival.' },
      after: { t: '祭りには市長をはじめ、多くの人が出席した。', r: 'まつり に わ しちょう をはじめ、 おおく の ひと が しゅっせき した。', e: 'Many people attended the festival, starting with the mayor.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をはじめ、+ the group', example: '市長をはじめ、' },
        { attachesTo: 'noun', rule: 'Noun + をはじめとして / をはじめとする + noun', example: '市長をはじめとする来賓' }
      ],
      examples: [
        { t: '会社の部長をはじめ、社員全員が集まった。', r: 'かいしゃ の ぶちょう お はじめ、 しゃいん ぜんいん が あつまった。', e: 'All the staff gathered, starting with the department head.' },
        { t: '日本には、京都をはじめ、古い町がたくさんある。', r: 'にほん に わ、 きょうと お はじめ、 ふるい まち が たくさん ある。', e: 'Japan has many old towns, starting with Kyoto.' },
        { t: '家族をはじめ、友人や先生にも感謝しています。', r: 'かぞく お はじめ、 ゆうじん や せんせい に も かんしゃ して います。', e: 'I am grateful to my family first, and to my friends and teachers.' },
        { t: '首相をはじめ、各国の代表が出席した。', r: 'しゅしょう お はじめ、 かっこく の だいひょう が しゅっせき した。', e: 'Representatives of each country attended, starting with the prime minister.' },
        { t: 'この店は肉をはじめ、何でもおいしい。', r: 'この みせ わ にく お はじめ、 なん でも おいしい。', e: 'At this shop everything is good, starting with the meat.' }
      ],
      mistakes: [
        { wrong: '祭りには市長などが出席した。(you want to say that he is the chief guest and the rest followed)', right: '祭りには市長をはじめ、多くの人が出席した。', why: 'など only trails off. をはじめ sets the chief example first and then widens.' },
        { wrong: '祭りには市長をはじめ出席した。', right: '祭りには市長をはじめ、多くの人が出席した。', why: 'をはじめ opens a group. Name the group after it.' }
      ],
      patterns: ['をはじめ']
    },
    {
      slug: 'kara-shite',
      title: '〜からして',
      pattern: 'Noun + からして',
      category: 'expression',
      meaningShort: '"Even from": if the smallest thing is so, the rest is surely so.',
      explanation: `You are writing a review of a restaurant, and you want to say how good it is. You could list the dishes. A sharper way is to point at the most basic thing, the glass of water, and say that even that is good. If the water is good, the rest goes without saying.

You know **をはじめ** from the last lesson: この店は肉をはじめ、何でもおいしい. It picks the leading example. **からして** picks the smallest and most basic one: この店は水からしておいしい. "Even the water at this shop is good." The first thing a person notices stands for all of it.

からして follows a noun: 水, 名前, 入り口, 態度. It often carries a judgement, good or bad: 名前からしておかしい. "Even the name is strange." What follows is usually a feeling, or an opinion about the whole.

This is a shift of job, not a swap of form. をはじめ opens up a list from its top. からして looks at the smallest piece and reads the whole from it. You can now judge a whole from a single detail.`,
      nuance: 'からして takes the smallest or first thing and says it already shows the whole. It is mostly used for a judgement, and often a complaint. It is common in speech and writing alike.',
      buildsOn: 'wo-hajime',
      bridge: 'をはじめ picks the leading example. からして picks the smallest, most basic one: if even this is so, the rest goes without saying.',
      before: { t: 'この店は肉をはじめ、何でもおいしい。', r: 'この みせ わ にく お はじめ、 なん でも おいしい。', e: 'At this shop everything is good, starting with the meat.' },
      after: { t: 'この店は水からしておいしい。', r: 'この みせ わ みず から して おいしい。', e: 'At this shop even the water is good.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + からして + judgement', example: '水からして' }
      ],
      examples: [
        { t: 'あの人は、話し方からして偉そうだ。', r: 'あの ひと わ、 はなしかた から して えらそう だ。', e: 'Even the way that person speaks sounds arrogant.' },
        { t: '題名からして、変な映画だ。', r: 'だいめい から して、 へん な えいが だ。', e: 'Even the title tells you this is an odd film.' },
        { t: 'あの会社は、入り口からして立派だ。', r: 'あの かいしゃ わ、 いりぐち から して りっぱ だ。', e: 'Even the entrance of that company is impressive.' },
        { t: 'このレストランは、メニューからして高そうだ。', r: 'この れすとらん わ、 めにゅー から して たかそう だ。', e: 'Even the menu tells you this restaurant is expensive.' }
      ],
      mistakes: [
        { wrong: '祭りには市長からして、多くの人が出席した。', right: '祭りには市長をはじめ、多くの人が出席した。', why: 'To name a leading example and widen, use をはじめ. からして judges a whole from its smallest part.' },
        { wrong: 'この店は水からしてまずくて、料理はおいしい。(the rest follows)', right: 'この店は水からしてまずい。', why: 'からして says the smallest piece shows the whole. The rest cannot then go the other way.' }
      ],
      patterns: ['からして']
    },
    {
      slug: 'wa-motoyori',
      title: '〜はもとより',
      pattern: 'Noun + はもとより',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not to mention": A goes without saying, and B too.',
      explanation: `You are writing the introduction for a video game. Children enjoy it, and nobody needs to say so. What you want to tell parents is that adults enjoy it too. You need a "never mind A, B as well" for the page.

You know **はもちろん** from N3: このゲームは子どもはもちろん、大人も楽しめる. A goes without saying, and B is true too. **はもとより** says the same thing, but on paper: このゲームは子どもはもとより、大人も楽しめる. もとより is "from the start", so A was true from the beginning and needs no remark. It is written in kana or as 元より.

It is the written twin of はもちろん. The word before it is the obvious case, and the clause after it names the harder or the wider one, with も. It fits reports, news and formal writing, and it sounds a little stiff in conversation.

You can now say "not to mention" in an essay or a review.`,
      nuance: 'はもとより and はもちろん mean the same, and the first is the written one. Both have the same shape: the second part is the surprising one, with も. はもとより is rare in casual talk.',
      buildsOn: 'n3:wa-mochiron',
      bridge: 'はもちろん says A goes without saying, and B is true too. はもとより says the same on paper: it is the written twin.',
      before: { t: 'このゲームは子どもはもちろん、大人も楽しめる。', r: 'この げーむ わ こども わ もちろん、 おとな も たのしめる。', e: 'Not to mention children, adults can enjoy this game too.' },
      after: { t: 'このゲームは子どもは元より、大人も楽しめる。', r: 'この げーむ わ こども わ もとより、 おとな も たのしめる。', e: 'Not to mention children, adults can enjoy this game too.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun A + はもとより + noun B + も', example: '子どもは元より、大人も' }
      ],
      examples: [
        { t: 'この病院は、市内は元より、県外からも患者が来る。', r: 'この びょういん わ、 しない わ もとより、 けんがい から も かんじゃ が くる。', e: 'Patients come to this hospital from outside the prefecture, not to mention the city itself.' },
        { t: '彼は、英語は元より、中国語も話せる。', r: 'かれ わ、 えいご わ もとより、 ちゅうごくご も はなせる。', e: 'He can speak Chinese, not to mention English.' },
        { t: 'この地方は、夏は元より、冬も観光客が多い。', r: 'この ちほう わ、 なつ わ もとより、 ふゆ も かんこうきゃく が おおい。', e: 'This region has many visitors in winter, not to mention summer.' },
        { t: '社長は元より、社員全員がこの計画に賛成している。', r: 'しゃちょう わ もとより、 しゃいん ぜんいん が この けいかく に さんせい して いる。', e: 'Not to mention the president, all the staff agree with this plan.' }
      ],
      mistakes: [
        { wrong: '友だちと話すとき、「子どもは元より、大人も好きだよ」と言った。(casual talk with a friend)', right: '友だちと話すとき、「子どもはもちろん、大人も好きだよ」と言った。', why: 'はもとより is a written word. In casual talk, use はもちろん.' },
        { wrong: '子どもは元より、大人は楽しめる。', right: '子どもは元より、大人も楽しめる。', why: 'The second half adds to the first, so it takes も, not は.' }
      ],
      patterns: ['もとより', '元より']
    },
    {
      slug: 'nominarazu',
      title: '〜のみならず',
      pattern: 'Noun / plain clause + のみならず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not only": だけでなく in the voice of the page.',
      explanation: `You are writing a newspaper comment on a social problem. It is not only a problem in Japan, and you want to say it is a world problem. You know how to say "not only": 日本だけでなく、世界の問題だ. It is correct, and it reads like speech.

You know **だけでなく** from N3: これは日本だけでなく、世界の問題だ. Take that apart. **のみ** is the written だけ, and **ならず** is the ず form again, this time of なり, an old word for だ: "not being". So のみならず is だけでなく for the page: これは日本のみならず、世界の問題だ. "This is not only a problem for Japan but for the world."

The word before it can be a noun, or a plain clause: 彼は優秀であるのみならず、親切だ. The second half usually adds something bigger or more surprising, and often takes も.

You can now write "not only A but also B" in an essay, an editorial or a formal speech.`,
      nuance: 'のみならず is formal and written. The second half usually carries も. It does the same job as だけでなく, in a more elevated voice.',
      buildsOn: 'n3:dake-de-naku',
      bridge: 'のみ is the written だけ, and ならず is the ず form again. So のみならず is だけでなく for the page.',
      before: { t: 'これは日本だけでなく、世界の問題だ。', r: 'これ わ にほん だけ で なく、 せかい の もんだい だ。', e: 'This is not only a problem for Japan, but for the world.' },
      after: { t: 'これは日本のみならず、世界の問題だ。', r: 'これ わ にほん のみならず、 せかい の もんだい だ。', e: 'This is not only a problem for Japan, but for the world.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + のみならず', example: '日本のみならず' },
        { attachesTo: 'verb-plain', rule: 'Plain clause + のみならず', example: '英語が話せるのみならず' }
      ],
      examples: [
        { t: 'この薬は、子どものみならず、大人にもよく効く。', r: 'この くすり わ、 こども のみならず、 おとな に も よく きく。', e: 'This medicine works well not only for children but for adults too.' },
        { t: '彼女は、英語のみならず、中国語も話せる。', r: 'かのじょ わ、 えいご のみならず、 ちゅうごくご も はなせる。', e: 'She can speak not only English but Chinese too.' },
        { t: 'この問題は、国内のみならず、海外でも注目を集めている。', r: 'この もんだい わ、 こくない のみならず、 かいがい でも ちゅうもく お あつめて いる。', e: 'This issue is attracting attention not only at home but abroad.' },
        { t: '台風の被害は、農業のみならず、漁業にも及んだ。', r: 'たいふう の ひがい わ、 のうぎょう のみならず、 ぎょぎょう に も およんだ。', e: 'The typhoon damage reached fishing as well as farming.' }
      ],
      mistakes: [
        { wrong: '友だちと話すとき、「これは私のみならず、みんなの問題だよ」と言った。(chat with a friend)', right: '友だちと話すとき、「これは私だけでなく、みんなの問題だよ」と言った。', why: 'のみならず is a written word. In friendly talk, だけでなく is the one.' },
        { wrong: '彼は優秀のみならず、親切だ。', right: '彼は優秀であるのみならず、親切だ。', why: 'A な-adjective cannot stand bare before のみならず. Add である, the written link from Chapter 1.' }
      ],
      patterns: ['のみならず']
    },
    {
      slug: 'bakari-ka',
      title: '〜ばかりか',
      pattern: 'Plain form + ばかりか',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not just that but": the second half is a surprise.',
      explanation: `You have a colleague who speaks English, and you want to say how impressive he is. He speaks English. But that is only the start: he speaks Chinese too, which almost nobody expects. You do not want a plain "not only".

You know **だけでなく** from N3: 彼は英語だけでなく、中国語も話せる. It sets one thing beside another, evenly. **ばかりか** adds something beyond what you expected: 彼は英語ばかりか、中国語も話せる. "He speaks not just English, but Chinese too."

The first half is a thing that is already a lot, and the second half goes further, and often carries も or さえ. A verb or an い-adjective takes its plain form: 値段が高いばかりか、味も悪い. A な-adjective takes な, and a noun takes the bare noun. The second half carries the surprise. Often it is a bad surprise: 雨が降っているばかりか、風も強い.

You can now write a "not just that, but this as well" that builds. It suits a report, a review or a complaint.`,
      nuance: 'ばかりか is not an even list. The second half goes further than the first, in the same direction, and is the part that carries the weight. The second half cannot be a request, an invitation or a command. It is written.',
      buildsOn: 'n3:dake-de-naku',
      bridge: 'ばかりか adds something beyond what you expected: "not just that, but this as well". The second half carries the surprise.',
      before: { t: '彼は英語だけでなく、中国語も話せる。', r: 'かれ わ えいご だけ で なく、 ちゅうごくご も はなせる。', e: 'He speaks not only English but Chinese too.' },
      after: { t: '彼は英語ばかりか、中国語も話せる。', r: 'かれ わ えいご ばかり か、 ちゅうごくご も はなせる。', e: 'He speaks not just English, but Chinese too.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ばかりか', example: '英語ばかりか' },
        { attachesTo: 'verb-plain', rule: 'Plain verb / い-adjective + ばかりか', example: '安いばかりか' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + ばかりか', example: '静かなばかりか' }
      ],
      examples: [
        { t: 'この店は、値段が高いばかりか、味も悪い。', r: 'この みせ わ、 ねだん が たかい ばかり か、 あじ も わるい。', e: 'This shop is not just expensive: the taste is bad as well.' },
        { t: '彼は、約束を忘れたばかりか、うそまでついた。', r: 'かれ わ、 やくそく お わすれた ばかり か、 うそ まで ついた。', e: 'He not only forgot the promise, he even lied about it.' },
        { t: '台風で、電車が止まったばかりか、停電にもなった。', r: 'たいふう で、 でんしゃ が とまった ばかり か、 ていでん に も なった。', e: 'Because of the typhoon, not just did the trains stop, there was a blackout too.' },
        { t: 'アンナは、料理が上手なばかりか、歌もうまい。', r: 'あんな わ、 りょうり が じょうず な ばかり か、 うた も うまい。', e: 'Anna is not just good at cooking, she sings well too.' },
        { t: '彼は漢字ばかりか、ひらがなも書けない。', r: 'かれ わ かんじ ばかり か、 ひらがな も かけない。', e: 'He cannot write kanji, and what is more, he cannot even write hiragana.' }
      ],
      mistakes: [
        { wrong: '彼は英語ばかりか、日本語も少し話せる。(the second one is smaller)', right: '彼は英語だけでなく、日本語も少し話せる。', why: 'ばかりか needs the second half to go further. A plain "and also" takes だけでなく.' },
        { wrong: '値段が高いばかり、味も悪い。', right: '値段が高いばかりか、味も悪い。', why: 'ばかり alone means "only". The か completes the pattern ばかりか.' }
      ],
      patterns: ['ばかりか']
    }
  ]
}

export default chapter
