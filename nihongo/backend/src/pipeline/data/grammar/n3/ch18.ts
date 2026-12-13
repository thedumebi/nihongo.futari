import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 18,
  title: 'Particles built from verbs',
  arc: 'You can say "about" with について. You can\'t yet say "for me", "towards" or "as a student" with any precision.',
  lessons: [
    {
      slug: 'ni-totte',
      title: '〜にとって',
      pattern: 'Noun + にとって',
      category: 'expression',
      meaningShort: '"For" or "to": whose point of view a judgement comes from.',
      explanation: `A friend asks what matters most in your life. You do not want to give a fact about the world, only what holds for you. 家族は一番大切だ sounds like a rule for everyone.

You already know について. It is a に with a frozen verb tucked behind it (つく, "attach"), and it names the topic: 家族について話す. Here is another frozen verb on the same に. **にとって** names a person, and the judgement that follows is seen from that person's side: 私にとって、家族は一番大切だ. "For me, family is the most important thing." とって comes from とる, "take", as in "take it from this side".

The phrase comes first, then a topic and a judgement: important, hard, easy, necessary, painful. It always needs a judgement, because a point of view needs something to look at. It works for people and for groups: 学生にとって, 日本人にとって.

Now you can speak from one side. It is the way people say "this is how it is for us", and it is the first of several phrases in this chapter that all follow the same recipe.`,
      nuance: 'にとって is followed by a judgement, such as 大切, 難しい, 必要, 大変. A plain action does not fit: 私にとって、行きます is wrong. For "in my opinion" with a verb of thought, you will use another pattern.',
      buildsOn: 'n4:ni-tsuite',
      bridge: 'Another に with a frozen verb. について names the topic. にとって names whose point of view a judgement comes from.',
      before: { t: '家族について話す。', r: 'かぞく に ついて はなす。', e: 'I talk about my family.' },
      after: { t: '私にとって、家族は一番大切だ。', r: 'わたし にとって、 かぞく わ いちばん たいせつ だ。', e: 'For me, family is the most important thing.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (person or group) + にとって + judgement', example: '私にとって' }
      ],
      examples: [
        { t: '学生にとって、時間は大切です。', r: 'がくせい にとって、 じかん わ たいせつ です。', e: 'For a student, time is precious.' },
        { t: '日本人にとって、お米は特別な食べ物です。', r: 'にほんじん にとって、 おこめ わ とくべつ な たべもの です。', e: 'For Japanese people, rice is a special food.' },
        { t: '母にとって、この家は思い出がいっぱいだ。', r: 'はは にとって、 この いえ わ おもいで が いっぱい だ。', e: 'For my mother, this house is full of memories.' },
        { t: '私にとって、漢字は難しいです。', r: 'わたし にとって、 かんじ わ むずかしい です。', e: 'For me, kanji are hard.' }
      ],
      mistakes: [
        { wrong: '私について、家族は一番大切だ。(you mean family matters most from your own point of view)', right: '私にとって、家族は一番大切だ。', why: 'について names what you talk about. Whose point of view a judgement comes from takes にとって.' },
        { wrong: '私にとって、明日来てください。', right: '私にとって、明日は大切な日です。', why: 'A point of view needs something to judge. A request has nothing for にとって to attach to.' }
      ],
      patterns: ['にとって']
    },
    {
      slug: 'ni-taishite',
      title: '〜に対して (towards)',
      pattern: 'Noun + に対して',
      category: 'expression',
      meaningShort: '"Towards" or "to": an action or attitude aimed at someone.',
      explanation: `You are describing a strict father. He is not strict with everyone, and you want to say who gets the strictness: his children. 親は厳しい is too wide. You need a way to say it is aimed at someone.

You know にとって: it names whose view a judgement comes from. 子どもにとって、親は大切だ. The child is the one who looks. Now turn it round. **に対して** names the one an action or an attitude points at: 親は子どもに対して厳しい. "Parents are strict towards their children." 対 means "facing", and the phrase says that the action faces that person.

So にとって is a viewpoint and に対して is a target. After に対して come attitudes and actions: 厳しい, 優しい, 失礼だ, 答える, 話す. The person marked with に対して is the one on the receiving end.

Now you can say how someone treats someone, and keep two ideas apart: whose point of view it is, and who is on the receiving end.`,
      nuance: 'に対して is often a longer, more careful way of saying に. 客に失礼なことを言った is fine, and so is 客に対して失礼なことを言った, but the second sounds more formal and more deliberate.',
      buildsOn: 'ni-totte',
      bridge: 'にとって: judged from that side. に対して: aimed at that side, as an action or an attitude.',
      before: { t: '子どもにとって、親は大切だ。', r: 'こども にとって、 おや わ たいせつ だ。', e: 'For a child, parents are important.' },
      after: { t: '親は子どもに対して厳しい。', r: 'おや わ こども に たいして きびしい。', e: 'Parents are strict towards their children.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (the target) + に対して', example: '子どもに対して' }
      ],
      examples: [
        { t: 'お客さんに対して、失礼なことを言ってはいけません。', r: 'おきゃくさん に たいして、 しつれい な こと お いって は いけません。', e: 'You must not say rude things to a customer.' },
        { t: 'マリアは質問に対して、すぐに答えた。', r: 'まりあ わ しつもん に たいして、 すぐ に こたえた。', e: 'Maria answered the question at once.' },
        { t: '先生は学生に対して、とても親切だ。', r: 'せんせい わ がくせい に たいして、 とても しんせつ だ。', e: 'The teacher is very kind towards the students.' },
        { t: '私は上司に対して、いつもていねいに話します。', r: 'わたし わ じょうし に たいして、 いつも ていねい に はなします。', e: 'I always speak politely to my boss.' }
      ],
      mistakes: [
        { wrong: '子どもに対して、親は大切だ。(you are judging it from the child\'s side)', right: '子どもにとって、親は大切だ。', why: 'に対して aims an action or attitude at someone. A judgement from their point of view takes にとって.' },
        { wrong: '親は子どもにとって、厳しい。', right: '親は子どもに対して厳しい。', why: 'Strictness is an attitude pointed at the children, so it needs に対して.' }
      ],
      patterns: ['に対して']
    },
    {
      slug: 'ni-taishite-contrast',
      title: '〜に対して (in contrast)',
      pattern: 'Plain form + のに対して',
      category: 'expression',
      meaningShort: '"Whereas": two things held up against each other.',
      explanation: `You have two brothers, and they could not be more different. One of them is quiet, and the other is lively. You do not want to speak of the way one treats the other. You want to put them side by side.

You know に対して, "towards": 兄は弟に対して優しい. The elder faces the younger and treats him kindly. Now let the two things face each other instead of one acting on the other. 兄が静かなのに対して、弟は元気だ. "Whereas my elder brother is quiet, my younger brother is lively." Facing towards has become standing face to face.

The first half is a full clause, with its own topic, tied to the second half by のに対して. Add の after the plain form of a verb or an adjective, and だ after a noun or a な-adjective becomes な. Each half has its own topic marked with が or は, and the two are of a kind, such as two people, two places or two seasons.

Now you can set two things against each other and let the difference speak.`,
      nuance: 'The two halves should be of the same kind and differ in one point: 夏は暑いのに対して、冬は寒い. If the second half has no counterpart in the first, use another word, such as が. It belongs to careful speech and writing. In a chat, が or けど does the job.',
      buildsOn: 'ni-taishite',
      bridge: 'Facing towards becomes set face to face: two things held up against each other.',
      before: { t: '兄は弟に対して優しい。', r: 'あに わ おとうと に たいして やさしい。', e: 'My older brother is kind to my younger brother.' },
      after: { t: '兄が静かなのに対して、弟は元気だ。', r: 'あに が しずか な の に たいして、 おとうと わ げんき だ。', e: 'Whereas my older brother is quiet, my younger brother is lively.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (plain form) + のに対して', example: '兄はよく食べるのに対して' },
        { attachesTo: 'i-adj', rule: 'い-adjective + のに対して', example: '夏は暑いのに対して' },
        { attachesTo: 'na-adj', rule: 'な-adjective + なのに対して', example: '兄が静かなのに対して' },
        { attachesTo: 'noun', rule: 'Noun + な + のに対して', example: 'ケンが朝型なのに対して' }
      ],
      examples: [
        { t: '夏は暑いのに対して、冬は寒い。', r: 'なつ わ あつい の に たいして、 ふゆ わ さむい。', e: 'Whereas summer is hot, winter is cold.' },
        { t: '東京は人が多いのに対して、この町は静かだ。', r: 'とうきょう わ ひと が おおい の に たいして、 この まち わ しずか だ。', e: 'Whereas Tokyo has many people, this town is quiet.' },
        { t: '姉が料理が得意なのに対して、私は全然できない。', r: 'あね が りょうり が とくい な の に たいして、 わたし わ ぜんぜん できない。', e: 'Whereas my older sister is good at cooking, I cannot do it at all.' },
        { t: 'ケンが朝型なのに対して、マリアは夜型だ。', r: 'けん が あさがた な の に たいして、 まりあ わ よるがた だ。', e: 'Whereas Ken is a morning person, Maria is a night person.' }
      ],
      mistakes: [
        { wrong: '兄は弟に対して、静かだ。(you mean the elder is quiet and the younger is lively)', right: '兄が静かなのに対して、弟は元気だ。', why: 'に対して after a person only aims at him. To set two people against each other, each needs its own half joined by のに対して.' },
        { wrong: '夏は暑いに対して、冬は寒い。', right: '夏は暑いのに対して、冬は寒い。', why: 'The clause needs の before に対して.' }
      ],
      patterns: ['のに対して']
    },
    {
      slug: 'toshite',
      title: '〜として',
      pattern: 'Noun + として',
      category: 'expression',
      meaningShort: '"As": the role someone acts in.',
      explanation: `You are filling in a form at the airport. It asks in what capacity you are visiting: as a tourist, for work, as a student. 留学生が日本に来た says that a student came. You want to say that you came as one.

You know にとって: 留学生にとって、日本の生活は大変だ. A student is the one who looks at life in Japan. Now you want the student to be the one who acts. **として** puts a noun in a role: 留学生として、日本に来た. "I came to Japan as a student." The noun is the hat you are wearing while you act.

として follows a noun that names a role, a post or a capacity: 留学生, 先生, 代表, 友だち. The verb that follows is what you do while wearing that hat. にとって needs a judgement. として needs an action or a state.

Now you can say who you are when you do something, which is the way to explain what you do at work, at a meeting or at home.`,
      nuance: 'として names a role someone takes. It can also name the use of a thing: この部屋は物置として使っている, "we use this room as a storeroom". It is not the same as のような, which means "like".',
      buildsOn: 'ni-totte',
      bridge: 'にとって: from that person\'s point of view. として: wearing that hat, in that role.',
      before: { t: '留学生にとって、日本の生活は大変だ。', r: 'りゅうがくせい にとって、 にほん の せいかつ わ たいへん だ。', e: 'For an international student, life in Japan is hard.' },
      after: { t: '留学生として、日本に来た。', r: 'りゅうがくせい として、 にほん に きた。', e: 'I came to Japan as an international student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (role) + として', example: '留学生として' }
      ],
      examples: [
        { t: '先生として、この学校で働いています。', r: 'せんせい として、 この がっこう で はたらいて います。', e: 'I work at this school as a teacher.' },
        { t: 'ケンは代表として、会議に出た。', r: 'けん わ だいひょう として、 かいぎ に でた。', e: 'Ken attended the meeting as the representative.' },
        { t: 'きむらさんは通訳として、働いている。', r: 'きむら さん わ つうやく として、 はたらいて いる。', e: 'Ms Kimura works as an interpreter.' },
        { t: 'この部屋は、物置として使っています。', r: 'この へや わ、 ものおき として つかって います。', e: 'We use this room as a storeroom.' }
      ],
      mistakes: [
        { wrong: '留学生として、日本の生活は大変だ。(you are judging it from the student\'s side)', right: '留学生にとって、日本の生活は大変だ。', why: 'として is for the role someone acts in. A judgement seen from their side takes にとって.' },
        { wrong: 'ケンは先生のように、この学校で働いている。(teaching is his job there)', right: 'ケンは先生として、この学校で働いている。', why: 'のように says he is like a teacher, but is not one. として says that is the role he has.' }
      ],
      patterns: ['留学生として', '先生として', '代表として', '通訳として', '物置として']
    },
    {
      slug: 'ni-kurabete',
      title: '〜に比べて',
      pattern: 'Noun + に比べて',
      category: 'expression',
      meaningShort: '"Compared with": the full form of a comparison.',
      explanation: `You are talking about the weather with a colleague. This summer feels hotter than last year, and you want to say so in a sentence that sounds measured, as in a news bulletin. 今年は去年より暑い is fine in conversation.

You already know より. It sits after the thing you compare with: 今年は去年より暑い. It does its work in one short word. **に比べて** does the same work in full: 今年は去年に比べて暑い. 比べる is "to compare", and the て-form joins it to what follows. "Compared with last year, this year is hotter."

The pattern is Noun + に比べて, then the comparison. The sentence can start with the thing compared with, as in 去年に比べて、今年は暑い. Only the order changes. It is a little more formal than より, and it is common in reports, news and talks.

Now you can compare two things in full, and you can say it in a way that suits a report as well as a chat.`,
      nuance: 'In speech より is shorter and more natural. に比べて is the choice when you want to set the two things out side by side, as in a report.',
      buildsOn: 'n5:yori',
      bridge: 'より compares in a word. に比べて says it in full: "compared with".',
      before: { t: '今年は去年より暑い。', r: 'ことし わ きょねん より あつい。', e: 'This year is hotter than last year.' },
      after: { t: '今年は去年に比べて暑い。', r: 'ことし わ きょねん に くらべて あつい。', e: 'Compared with last year, this year is hotter.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に比べて + comparison', example: '去年に比べて' }
      ],
      examples: [
        { t: '去年に比べて、今年は雪が少ない。', r: 'きょねん に くらべて、 ことし わ ゆき が すくない。', e: 'Compared with last year, there is less snow this year.' },
        { t: '東京に比べて、この町は物価が安い。', r: 'とうきょう に くらべて、 この まち わ ぶっか が やすい。', e: 'Compared with Tokyo, prices are lower in this town.' },
        { t: '兄に比べて、私は背が低いです。', r: 'あに に くらべて、 わたし わ せ が ひくい です。', e: 'Compared with my brother, I am shorter.' },
        { t: '十年前に比べて、駅の周りは便利になりました。', r: 'じゅう ねん まえ に くらべて、 えき の まわり わ べんり に なりました。', e: 'Compared with ten years ago, the area around the station has become more convenient.' }
      ],
      mistakes: [
        { wrong: '今年は去年より比べて暑い。', right: '今年は去年に比べて暑い。', why: '比べる takes に for the thing you compare with. より already does the comparing, so it cannot sit in front of 比べて.' }
      ],
      patterns: ['に比べて']
    },
    {
      slug: 'ni-oite',
      title: '〜において',
      pattern: 'Noun + において',
      category: 'expression',
      register: 'written',
      meaningShort: '"In" or "at": で for a place, a field or an era, in formal writing.',
      explanation: `You are reading the notice for a big conference. It does not say that the conference is held in Tokyo in the way you would say it to a friend. It uses a heavier word, and the same word turns up in sentences about eras and fields too.

You know で. It marks the place where an event happens: 会議は東京で行われる. **において** does the same job in formal writing: 会議は東京において行われる. It is a に with an old verb form frozen behind it, as in this chapter's other phrases.

The reach is wider than で. Besides a place, において covers fields and eras: この分野において, 今の時代において. These are not places on a map, but they are spaces where things happen. The register is that of notices, news, speeches and papers.

Now you can write in the voice of an announcement, and you can place an event in a field, an era or a hall.`,
      nuance: 'において is formal. For a dinner at a friend\'s house, use で. Before a noun it becomes における: 日本における人口問題. The thing it follows is a place, a field or a time at which something is held, studied or true.',
      buildsOn: 'n5:de-location',
      bridge: 'で for the place of an event, in formal writing. It also covers fields and eras.',
      before: { t: '会議は東京で行われる。', r: 'かいぎ わ とうきょう で おこなわれる。', e: 'The conference is held in Tokyo.' },
      after: { t: '会議は東京において行われる。', r: 'かいぎ わ とうきょう において おこなわれる。', e: 'The conference is held in Tokyo.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place, field or era + において', example: '東京において' }
      ],
      examples: [
        { t: '世界大会は、日本において開かれた。', r: 'せかい たいかい わ、 にほん において ひらかれた。', e: 'The world championship was held in Japan.' },
        { t: '今の時代において、情報は大切です。', r: 'いま の じだい において、 じょうほう わ たいせつ です。', e: 'In this day and age, information is important.' },
        { t: 'この分野において、彼は一番だ。', r: 'この ぶんや において、 かれ わ いちばん だ。', e: 'In this field, he is the best.' },
        { t: '卒業式は、体育館において行われます。', r: 'そつぎょうしき わ、 たいいくかん において おこなわれます。', e: 'The graduation ceremony will be held in the gymnasium.' }
      ],
      mistakes: [
        { wrong: '友だちの家において、ご飯を食べた。(a casual dinner)', right: '友だちの家でご飯を食べた。', why: 'において belongs to notices and formal writing. For a dinner with a friend, plain で is the natural choice.' },
        { wrong: '私は東京において住んでいる。', right: '私は東京に住んでいる。', why: 'において replaces the で of where something happens. 住む takes に, so において does not fit it.' }
      ],
      patterns: ['において']
    },
    {
      slug: 'compound-particle-no',
      title: '〜についての / 〜に対する / 〜としての',
      pattern: 'Noun + についての / に対する / としての + Noun',
      category: 'expression',
      meaningShort: 'The phrases of this chapter, attached to a noun.',
      explanation: `You have just finished a book about Japanese culture, and you want to tell a friend about it. 日本の文化について読んだ is fine. But in "a book about Japanese culture", the phrase has to sit in front of the word book. Sooner or later every phrase in this chapter will need to do the same.

You know について from N4, and it is a phrase that joins a verb: 日本の文化について読んだ. You also took this step once there: 日本についての本. In front of a noun the phrase cannot stand on its own, so の links it to the noun, the way it links any two nouns. 日本の文化についての本を読んだ. "I read a book about Japanese culture."

The phrases from this chapter follow the same rule. に対して becomes に対する, because 対する is the same verb in the plain form that sits before a noun: 客に対する態度. And として becomes としての: 留学生としての経験. Notice that に対する takes no の, since the verb itself already does the linking.

Now you can attach every one of these phrases to a noun, and say "a book about", "an attitude towards" and "an experience as".`,
      nuance: 'に対して becomes に対する and にとって becomes にとっての. Only the first of these two is a verb in its plain form, so に対する takes no の. Another phrase of this kind, による, comes up in the next chapter.',
      buildsOn: 'n4:ni-tsuite',
      bridge: 'These phrases attach to verbs. To attach one to a noun, add の, or put its verb back in plain form.',
      before: { t: '日本の文化について読んだ。', r: 'にほん の ぶんか に ついて よんだ。', e: 'I read about Japanese culture.' },
      after: { t: '日本の文化についての本を読んだ。', r: 'にほん の ぶんか に ついて の ほん お よんだ。', e: 'I read a book about Japanese culture.' },
      formations: [
        { attachesTo: 'noun', rule: 'について / として + の + noun', example: '文化についての本' },
        { attachesTo: 'noun', rule: 'に対して becomes に対する + noun (no の)', example: '客に対する態度' }
      ],
      examples: [
        { t: '日本の歴史についての本を読んだ。', r: 'にほん の れきし に ついて の ほん お よんだ。', e: 'I read a book about Japanese history.' },
        { t: 'お客さんに対する態度を考えましょう。', r: 'おきゃくさん に たいする たいど お かんがえましょう。', e: 'Let\'s think about our attitude towards customers.' },
        { t: '留学生としての経験を話した。', r: 'りゅうがくせい として の けいけん お はなした。', e: 'I spoke about my experience as an international student.' },
        { t: 'この問題に対する意見を聞かせてください。', r: 'この もんだい に たいする いけん お きかせて ください。', e: 'Please tell me your opinion on this problem.' }
      ],
      mistakes: [
        { wrong: '日本の文化について本を読んだ。(you mean a book about Japanese culture)', right: '日本の文化についての本を読んだ。', why: 'Before a noun, について needs の to link to it.' },
        { wrong: '先生に対するの態度を考えた。', right: '先生に対する態度を考えた。', why: '対する is already the plain verb form that sits before a noun, so no の follows it.' }
      ],
      patterns: ['に対する', 'としての']
    }
  ]
}

export default chapter
