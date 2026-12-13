import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 16,
  title: 'Two sides',
  arc: 'が and のに are blunt. You can\'t yet lay two sides out evenly, say something went against expectations, or concede a point in writing.',
  lessons: [
    {
      slug: 'ippou-de',
      title: '〜一方(で)',
      pattern: 'Plain form + 一方(で)',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"On the one hand, on the other": two sides set out evenly.',
      explanation: `You are writing a short report on a town. The population is falling, and at the same time more people from abroad are arriving. You want to give both facts the same weight. If you join them with が, the reader waits to hear which fact wins.

You know **が** from N5: 兄は静かだが、弟はよく話す. It sets two clauses against each other. **一方で** lays them side by side like two columns. 兄は静かな一方で、弟はよく話す. "The older brother is quiet, while the younger talks a lot." Neither clause cancels the other. The writer is describing two things that are both true, one beside the other.

一方で follows the plain form of a verb or an い-adjective. A な-adjective keeps な, and a noun takes である. Because it is a written link, it is at home in reports, news and essays, and it is much less common in casual talk.

You have met 一方だ at N3, "only getting more and more". That is a different pattern. Here 一方 is a noun, "one side", and で marks it. Now you can set out two facts evenly, without the flavour of an argument.`,
      nuance: 'The two clauses may be about two different subjects (兄と弟) or about two sides of the same subject (a town that shrinks and grows). It is a written link, so it suits the plain style of a report. In a casual chat, 一方で sounds like a news reader.',
      buildsOn: 'n5:ga-but',
      bridge: 'が sets two clauses against each other. 一方で lays them side by side like two columns: on one side this, on the other side that.',
      before: { t: '兄は静かだが、弟はよく話す。', r: 'あに わ しずか だが、 おとうと わ よく はなす。', e: 'My older brother is quiet, but my younger brother talks a lot.' },
      after: { t: '兄は静かな一方で、弟はよく話す。', r: 'あに わ しずか な いっぽう で、 おとうと わ よく はなす。', e: 'My older brother is quiet, while my younger brother talks a lot.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 一方(で)', example: '減っている一方で' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + 一方(で)', example: '厳しい一方で' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + 一方(で)', example: '静かな一方で' },
        { attachesTo: 'noun', rule: 'Noun + である + 一方(で)', example: '学生である一方で' }
      ],
      examples: [
        { t: 'この町は人口が減っている一方で、外国から来る人は増えている。', r: 'この まち わ じんこう が へって いる いっぽう で、 がいこく から くる ひと わ ふえて いる。', e: 'The population of this town is falling, while the number of people coming from abroad is rising.' },
        { t: 'すずき先生は仕事に厳しい一方で、学生にはやさしい。', r: 'すずき せんせい わ しごと に きびしい いっぽう で、 がくせい に わ やさしい。', e: 'Professor Suzuki is strict about work, but kind to students.' },
        { t: 'マリアは昼は会社で働く一方で、夜は大学で勉強している。', r: 'まりあ わ ひる わ かいしゃ で はたらく いっぽう で、 よる わ だいがく で べんきょう して いる。', e: 'Maria works at a company by day, and studies at a university at night.' },
        { t: '新しい駅が建って便利になる一方で、静かな生活を望む人もいる。', r: 'あたらしい えき が たって べんり に なる いっぽう で、 しずかな せいかつ お のぞむ ひと も いる。', e: 'A new station makes life more convenient, but some people want a quiet life.' },
        { t: '都会の生活は便利な一方で、お金がかかる。', r: 'とかい の せいかつ わ べんり な いっぽう で、 おかね が かかる。', e: 'City life is convenient, while it costs a lot.' }
      ],
      mistakes: [
        { wrong: '高い一方で、買った。', right: '高かったが、買った。', why: '一方で lays two facts side by side. It cannot carry "but I did it anyway". That is が.' },
        { wrong: '兄は静か一方で、弟はよく話す。', right: '兄は静かな一方で、弟はよく話す。', why: 'A な-adjective keeps な before 一方で.' }
      ],
      patterns: ['一方で']
    },
    {
      slug: 'hanmen',
      title: '〜反面',
      pattern: 'Plain form + 反面',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"On the other hand": the second face of the same thing.',
      explanation: `You are writing a short piece for a student magazine about moving to Tokyo. You want to give a fair picture: city life is convenient, but it costs a lot. Both things are true of the same place. You could put them side by side with 一方で, but that suits any two facts, and here the two facts are really two faces of one coin.

You know **一方で** from the last lesson: 都会の生活は便利な一方で、お金がかかる. **反面** is the same idea, narrowed. 反 means "opposite" and 面 means "face" or "side". 都会の生活は便利な反面、お金がかかる. "City life is convenient, but on the other side, it costs money." The second half is the downside of the first, or the upside of a downside, and it belongs to the same subject.

It follows the same forms as 一方で: the plain form, な for a な-adjective, and a noun with である. It is a written link, but it also appears in careful speech when you weigh up a choice.

Now you can give a fair account of a place, a job or a choice, with its good and bad face side by side.`,
      nuance: '反面 is for two sides of one subject, usually one good and one bad. 一方で is wider: it can compare two different people or things. If the two halves are about different subjects, use 一方で.',
      buildsOn: 'ippou-de',
      bridge: '一方で compares any two things. 反面 shows two faces of one thing, usually a good side and a bad side.',
      before: { t: '都会の生活は便利な一方で、お金がかかる。', r: 'とかい の せいかつ わ べんり な いっぽう で、 おかね が かかる。', e: 'City life is convenient, while it costs a lot.' },
      after: { t: '都会の生活は便利な反面、お金がかかる。', r: 'とかい の せいかつ わ べんりな はんめん、 おかね が かかる。', e: 'City life is convenient, but on the other hand it costs a lot.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + 反面', example: '自由になれる反面' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + 反面', example: '給料がいい反面' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + 反面', example: '便利な反面' }
      ],
      examples: [
        { t: 'この仕事は給料がいい反面、休みが少ない。', r: 'この しごと わ きゅうりょう が いい はんめん、 やすみ が すくない。', e: 'This job pays well, but on the other hand there is little time off.' },
        { t: 'この町は便利な反面、物価が高い。', r: 'この まち わ べんりな はんめん、 ぶっか が たかい。', e: 'This town is convenient, but prices are high.' },
        { t: 'ケンは明るい反面、人前では緊張しがちだ。', r: 'けん わ あかるい はんめん、 ひとまえ で わ きんちょう し がち だ。', e: 'Ken is cheerful, but on the other side he tends to get nervous in front of people.' },
        { t: '新しい制度は便利な反面、お年寄りには使いにくい。', r: 'あたらしい せいど わ べんり な はんめん、 おとしより に わ つかい にくい。', e: 'The new system is convenient, but it is hard for older people to use.' }
      ],
      mistakes: [
        { wrong: '兄は静かな反面、弟はよく話す。(two different people)', right: '兄は静かな一方で、弟はよく話す。', why: '反面 shows two faces of one thing. For two different subjects, use 一方で.' },
        { wrong: 'この車は安い反面、色もいい。', right: 'この車は安い反面、よく故障する。', why: '反面 turns to the opposite side. A second good point goes with 上に or だけでなく.' }
      ],
      patterns: ['反面']
    },
    {
      slug: 'ni-hanshite',
      title: '〜に反して',
      pattern: 'Noun + に反して',
      category: 'expression',
      register: 'written',
      meaningShort: '"Contrary to": against an expectation, a wish or a rule.',
      explanation: `The forecast said it would rain all day, and the sun came out. The team everyone expected to win lost. You want to say that the result went against what people expected. A plain けれど can hint at it, but it does not say what was being contradicted.

You know **とおり** from N3: 予想のとおり、試合に勝った. "Just as expected, we won." It says the world matched the expectation. Turn the 反 of the last lesson loose on that noun and you have the opposite. **に反して**: 予想に反して、試合に負けた. "Contrary to expectation, we lost." The noun in front of に反して is the thing that was expected, hoped or required: 予想, 期待, 希望, 規則, 約束.

The pair above shows a change of meaning, not only of form: とおり and に反して are two different words, one for "matching" and one for "going against". A noun comes before に反して, almost always one from a small family: 予想, 期待, 希望, 意思, 規則, 法律.

Now you can say what went against hope, forecast or rule, and name the thing it contradicted.`,
      nuance: 'に反して is for results and behaviour that go against something that was expected, wished or ruled: 期待に反して, 予想に反して, 規則に反して, 親の希望に反して. It is a written pattern. Before a noun you also meet the past form: 規則に反した行動. In everyday speech people say 予想と違って or 予想外に.',
      buildsOn: 'n3:toori',
      bridge: 'とおり: just as expected. に反して: against the expectation, the wish or the rule.',
      before: { t: '予想のとおり、試合に勝った。', r: 'よそう の とおり、 しあい に かった。', e: 'Just as expected, we won the match.' },
      after: { t: '予想に反して、試合に負けた。', r: 'よそう に はんして、 しあい に まけた。', e: 'Contrary to expectation, we lost the match.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に反して', example: '予想に反して' },
        { attachesTo: 'noun', rule: 'Noun + に反する + noun', example: '規則に反する行動' }
      ],
      examples: [
        { t: '天気予報に反して、一日中いい天気だった。', r: 'てんきよほう に はんして、 いちにちじゅう いい てんき だった。', e: 'Contrary to the forecast, the weather was fine all day.' },
        { t: 'ケンは親の希望に反して、大学をやめた。', r: 'けん わ おや の きぼう に はんして、 だいがく お やめた。', e: 'Contrary to his parents\' wishes, Ken left university.' },
        { t: '社員の期待に反して、ボーナスは出なかった。', r: 'しゃいん の きたい に はんして、 ボーナス わ でなかった。', e: 'Contrary to what the staff hoped, no bonus was paid.' },
        { t: '規則に反する行動は、認められません。', r: 'きそく に はんする こうどう わ、 みとめられません。', e: 'Behaviour that goes against the rules is not allowed.' }
      ],
      mistakes: [
        { wrong: '予想に反して、試合に勝った。(everyone expected a win)', right: '予想のとおり、試合に勝った。', why: 'に反して means the result went against the expectation. For a result that matched it, use のとおり.' },
        { wrong: '予想の反して、試合に負けた。', right: '予想に反して、試合に負けた。', why: 'とおり takes の. 反して takes に.' }
      ],
      patterns: ['に反して', 'に反する']
    },
    {
      slug: 'nimo-kakawarazu',
      title: '〜にもかかわらず',
      pattern: 'Plain form / Noun + にもかかわらず',
      category: 'expression',
      register: 'written',
      meaningShort: '"In spite of": a formal "even though".',
      explanation: `A news report says that despite heavy rain, thousands of people gathered in the square. The newsreader cannot say 雨なのに. That is the voice of someone who is surprised or complaining, and a report keeps its feelings out.

You know **のに** from N4: 雨なのに、多くの人が集まった. It says "even though", and it brings a feeling with it, surprise or reproach. **にもかかわらず** is the same thought with the feeling ironed out. 雨にもかかわらず、多くの人が集まった. "Despite the rain, many people gathered." The speaker reports the contrast and stays calm.

Be careful with the look of it. In Chapter 5 you met にかかわらず, "regardless of", used with words like 年齢 and 天候, or pairs like 好き嫌い. Put も between に and かかわらず, and the meaning flips: にもかかわらず is "even though", not "regardless of". It follows a plain verb or い-adjective, a な-adjective with である, and a noun directly.

Now you can state a surprising contrast in the plain voice of news and reports.`,
      nuance: 'にもかかわらず is formal and written. It also stands at the start of a sentence as それにもかかわらず, "and yet". Do not confuse it with にかかわらず ("regardless of"): the も is what makes it "even though".',
      buildsOn: 'n4:noni-although',
      bridge: 'のに with the feelings ironed out: a formal "despite". It looks like にかかわらず from chapter 5, but the も flips "regardless of" into "even though".',
      before: { t: '雨なのに、多くの人が集まった。', r: 'あめ な のに、 おおく の ひと が あつまった。', e: 'Even though it was raining, many people gathered.' },
      after: { t: '雨にもかかわらず、多くの人が集まった。', r: 'あめ にもかかわらず、 おおく の ひと が あつまった。', e: 'In spite of the rain, many people gathered.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + にもかかわらず', example: '注意されたにもかかわらず' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + にもかかわらず', example: '忙しいにもかかわらず' },
        { attachesTo: 'na-adj', rule: 'な-adjective + である + にもかかわらず', example: '不便であるにもかかわらず' },
        { attachesTo: 'noun', rule: 'Noun + にもかかわらず', example: '雨にもかかわらず' }
      ],
      examples: [
        { t: 'お忙しいにもかかわらず、すずき先生は会議に出席してくださった。', r: 'おいそがしい にもかかわらず、 すずき せんせい わ かいぎ に しゅっせき して くださった。', e: 'Despite being busy, Professor Suzuki attended the meeting.' },
        { t: '熱があるにもかかわらず、ケンは会社に行った。', r: 'ねつ が ある にもかかわらず、 けん わ かいしゃ に いった。', e: 'Despite having a fever, Ken went to work.' },
        { t: '何度も注意を受けたにもかかわらず、同じミスが続いた。', r: 'なんど も ちゅうい お うけた にもかかわらず、 おなじ ミス が つづいた。', e: 'Despite repeated warnings, the same mistakes kept happening.' },
        { t: '悪天候にもかかわらず、試合は予定どおり行われた。', r: 'あくてんこう にもかかわらず、 しあい わ よてい どおり おこなわれた。', e: 'Despite the bad weather, the match was held as planned.' }
      ],
      mistakes: [
        { wrong: '言ってくれればよかったにもかかわらず。', right: '言ってくれればよかったのに。', why: 'のに can end a sentence with regret. にもかかわらず is a link and always needs a second half.' },
        { wrong: '年齢にもかかわらず、だれでも参加できる。(you mean "whatever your age")', right: '年齢にかかわらず、だれでも参加できる。', why: 'Without も, にかかわらず means "regardless of". With も it means "even though".' }
      ],
      patterns: ['にもかかわらず']
    },
    {
      slug: 'mono-no',
      title: '〜ものの',
      pattern: 'Plain form + ものの',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Although": the second half does not go on as you would hope.',
      explanation: `You are writing a blog post about learning Japanese. You bought a new dictionary last month, and it is still in its bag. けれど works, but it sounds like talk. You want a link with a little more shape, one that admits, quietly, that things did not go as planned.

You know **けれど** from N4: 新しい辞書を買ったけれど、まだ使っていない. It says "but" and sets the second half against the first. **ものの** does the same job in writing. 新しい辞書を買ったものの、まだ使っていない. "I did buy a new dictionary, but I have not used it yet." The first half is something done or true. The second half says the result did not follow as you would expect.

ものの follows the plain form: a verb, an い-adjective, a な-adjective with な or である, or a noun with である. The second half is often a disappointment, a delay or a hesitation: まだ, なかなか, 結局.

Now you can write "I did it, but" without sounding like a text message, and the reader feels the gap between the plan and the result.`,
      nuance: 'ものの admits the first half and then goes the other way: it often leads to まだ, なかなか, 実際は. It is not for a plain contrast of two facts, where 一方で fits. It is written or a little formal in speech.',
      buildsOn: 'n4:keredo',
      bridge: 'けれど for writing. The second half says things did not go on as you would hope.',
      before: { t: '新しい辞書を買ったけれど、まだ使っていない。', r: 'あたらしい じしょ お かった けれど、 まだ つかって いない。', e: 'I bought a new dictionary, but I have not used it yet.' },
      after: { t: '新しい辞書を買ったものの、まだ使っていない。', r: 'あたらしい じしょ お かった ものの、 まだ つかって いない。', e: 'I did buy a new dictionary, but I have not used it yet.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ものの', example: '買ったものの' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + ものの', example: '高いものの' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な / である + ものの', example: '便利なものの' }
      ],
      examples: [
        { t: '駅まで走ったものの、電車には間に合わなかった。', r: 'えき まで はしった ものの、 でんしゃ に わ まにあわなかった。', e: 'I ran to the station, but I did not make the train.' },
        { t: '引っ越しの準備は始めたものの、まだ半分も終わっていない。', r: 'ひっこし の じゅんび わ はじめた ものの、 まだ はんぶん も おわって いない。', e: 'I have started preparing to move, but not even half is done.' },
        { t: '日本語を勉強しているものの、なかなか上手にならない。', r: 'にほんご お べんきょう して いる ものの、 なかなか じょうず に ならない。', e: 'I am studying Japanese, but I am not getting good at it.' },
        { t: 'アンナは行くとは言ったものの、実際は来なかった。', r: 'あんな わ いく と わ いった ものの、 じっさい わ こなかった。', e: 'Anna said she would go, but in fact she did not come.' }
      ],
      mistakes: [
        { wrong: '高いものの、買おう。', right: '高いけれど、買おう。', why: 'ものの reports how things turned out. Its second half cannot be a plan, a wish or a request. けれど can.' },
        { wrong: 'この店は安いものの、おいしい。(a second good point)', right: 'この店は安いし、おいしい。', why: 'ものの needs a second half that goes the wrong way for the first. For two good points, use し.' }
      ],
      patterns: ['ものの']
    },
    {
      slug: 'nagara-mo',
      title: '〜ながらも',
      pattern: 'Verb stem / い-adjective / Noun + ながらも',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Even while": two things that should not go together, held at once.',
      explanation: `Ken knew the mountain path was dangerous, and he climbed it anyway. You want one sentence that holds both facts at once: he knew, and he went. A が or a けれど would split them in two.

You know **ながら** from N5: 音楽を聞きながら、勉強する. It joins two actions that run side by side. When the first one is a state, such as knowing, being busy or being small, the two stop running politely side by side and clash. **ながらも** makes the clash plain. 悪いと知りながらも、うそをついた. "Knowing it was wrong, he still lied." The も adds weight to the contrast, "even while".

The pair above shows a shift of job, not a swap of form. The ながら you know joins two actions that happen together. ながらも joins a state and an action that should not fit with it. It follows a verb stem (知りながらも), an い-adjective (狭いながらも) or a noun (子どもながらも).

Now you can describe a person who does one thing while knowing the other, in one breath.`,
      nuance: 'Plain ながら can carry the same clash without も: 知りながら, 残念ながら. The も makes the clash unmistakable, and it never means two actions at once. It is common with 知る, 思う, 狭い, 小さい, 少ない.',
      buildsOn: 'n5:nagara',
      bridge: 'ながら runs two actions side by side. When the first is a state, like knowing, the two clash: "even while".',
      before: { t: '音楽を聞きながら、勉強する。', r: 'おんがく お ききながら、 べんきょう する。', e: 'I study while listening to music.' },
      after: { t: '悪いと知りながらも、うそをついた。', r: 'わるい と しりながら も、 うそ お ついた。', e: 'Even knowing it was wrong, I told a lie.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ながらも', example: '知りながらも' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ながらも', example: '狭いながらも' },
        { attachesTo: 'noun', rule: 'Noun + ながらも', example: '子どもながらも' }
      ],
      examples: [
        { t: 'この部屋は狭いながらも、住みやすい。', r: 'この へや わ せまい ながら も、 すみ やすい。', e: 'This room is small, but easy to live in.' },
        { t: '危ないと知りながらも、ケンは山に登った。', r: 'あぶない と しり ながら も、 けん わ やま に のぼった。', e: 'Even knowing it was dangerous, Ken climbed the mountain.' },
        { t: 'アンナは忙しいながらも、毎日日本語の勉強を続けている。', r: 'あんな わ いそがしい ながら も、 まいにち にほんご の べんきょう お つづけて いる。', e: 'Even though she is busy, Anna goes on studying Japanese every day.' },
        { t: '彼は失敗を重ねながらも、あきらめなかった。', r: 'かれ わ しっぱい お かさね ながら も、 あきらめなかった。', e: 'Although he piled up failures, he did not give up.' }
      ],
      mistakes: [
        { wrong: '本を読みながらも、コーヒーを飲んだ。(two actions at once)', right: '本を読みながら、コーヒーを飲んだ。', why: 'For two actions that go together, use ながら. ながらも is for a clash.' },
        { wrong: '狭くながらも、住みやすい。', right: '狭いながらも、住みやすい。', why: 'An い-adjective stays in its plain form before ながらも. It does not change to く.' }
      ],
      patterns: ['ながらも']
    },
    {
      slug: 'tsutsu',
      title: '〜つつ',
      pattern: 'Verb stem + つつ',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"While, even while": ながら in writing.',
      explanation: `You are writing in your diary that you knew the sweets were bad for you and ate them anyway. Or you are writing a report that says the team went on with the work while thinking about the next step. You want a link that sounds right on the page, and ながら is a little too conversational.

You know **ながらも** from the last lesson: 悪いと知りながらも、うそをついた. **つつ** is ながら in writing, and it covers both of the jobs you have learned. 悪いと知りつつ、うそをついた. "Knowing it was wrong, I lied." This is the clash. But つつ can also do the plain, first job: 音楽を聞きつつ、勉強する, "studying while listening to music". The same two meanings sit in one small word.

つつ follows the verb stem. It also has a も form, つつも, which, like ながらも, can only mean "even while": 悪いと知りつつも. In a report, 反省しつつ、次の準備を進めた reads naturally. In speech it sounds stiff.

Now you can use one short, written word for both "even while" and "while doing", the way a report or a diary does.`,
      nuance: 'つつ is a written link, and ながら is the spoken one. つつ is often used with verbs of thought and awareness: 思いつつ, 知りつつ, 考えつつ. 悪いと思いつつ is a set expression. Do not confuse it with つつある from Chapter 12, "is in the process of".',
      buildsOn: 'nagara-mo',
      bridge: 'ながら in writing. It covers both jobs: "even while" as here, and the plain "while doing" you learned first.',
      before: { t: '悪いと知りながらも、うそをついた。', r: 'わるい と しり ながら も、 うそ お ついた。', e: 'Even knowing it was wrong, I told a lie.' },
      after: { t: '悪いと知りつつ、うそをついた。', r: 'わるい と しり つつ、 うそ お ついた。', e: 'Knowing it was wrong, I told a lie.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + つつ', example: '知りつつ' }
      ],
      examples: [
        { t: '体に悪いと思いつつ、ついお菓子を食べてしまう。', r: 'からだ に わるい と おもい つつ、 つい おかし お たべて しまう。', e: 'Though I know it is bad for me, I end up eating sweets.' },
        { t: '反省しつつ、次の準備を進めた。', r: 'はんせい し つつ、 つぎ の じゅんび お すすめた。', e: 'While reflecting on it, we went ahead with the next preparation.' },
        { t: 'きむらは地図を見つつ、町を歩いた。', r: 'きむら わ ちず お み つつ、 まち お あるいた。', e: 'Kimura walked around the town while looking at a map.' },
        { t: '家族と相談しつつ、留学の計画を立てた。', r: 'かぞく と そうだん し つつ、 りゅうがく の けいかく お たてた。', e: 'I made a plan to study abroad, talking it over with my family.' }
      ],
      mistakes: [
        { wrong: '地図を見ながらも、町を歩いた。(you mean plain "while")', right: '地図を見つつ、町を歩いた。', why: 'ながらも only carries a clash. つつ also does the plain "while doing".' },
        { wrong: '高いつつ、買ってしまった。', right: '高いと思いつつ、買ってしまった。', why: 'つつ attaches to a verb stem, not an adjective. Use a verb such as 思う or 知る before it.' }
      ],
      patterns: ['つつ']
    }
  ]
}

export default chapter
