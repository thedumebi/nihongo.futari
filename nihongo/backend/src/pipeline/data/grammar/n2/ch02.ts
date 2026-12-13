import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 2,
  title: 'Regarding, in, over',
  arc: 'You can say について and で, but not the "regarding", "in the field of" and "over the question of" that fill reports and news.',
  lessons: [
    {
      slug: 'ni-kanshite',
      title: '〜に関して',
      pattern: 'Noun + に関して',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Regarding": the formal について, for reports and meetings.',
      explanation: `You are writing to a client about an accident at the factory. You want to say "regarding the accident", and について feels a little bare for a letter or a meeting. You can say it, and nobody will mistake you. But the page asks for a step up in formality.

You have **について** from N4: the plain way to name the subject of a verb of thinking, asking or saying. この事件について調べている. "I am looking into this case." **に関して** does the same job one step higher. この事件に関して調べている. 関 is the character of "connection", and 関して means "in connection with". The grammar does not change: a noun comes in front, and a verb of thinking, saying, asking or investigating follows.

It lives in reports, notices, meetings and formal speech. The polite spoken form is に関しまして, which you hear on the phone and in announcements. When the topic is also the theme of the sentence, it becomes に関しては: その件に関しては、後ほど説明します.

Now you can name a subject in the voice of a letter, a memo or a press release.`,
      nuance: 'に関して is a shade broader than について. It admits anything connected to the subject, not only the subject itself. It sits in writing and formal speech. With friends, use について. To put it before a noun, a different shape is needed, and that is the next lesson.',
      buildsOn: 'n4:ni-tsuite',
      bridge: 'Same meaning as について, one step more formal: what you write in a report or say in a meeting.',
      before: { t: 'この事件について調べている。', r: 'この じけん に ついて しらべて いる。', e: 'We are looking into this case.' },
      after: { t: 'この事件に関して調べている。', r: 'この じけん に かんして しらべて いる。', e: 'We are looking into this case.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に関して', example: '事件に関して' },
        { attachesTo: 'noun', rule: 'Noun + に関しては (topic)', example: 'その件に関しては' }
      ],
      examples: [
        { t: '新しい制度に関して、市民から意見を集めた。', r: 'あたらしい せいど に かんして、 しみん から いけん お あつめた。', e: 'We collected opinions from citizens regarding the new system.' },
        { t: 'その件に関しては、後ほど説明します。', r: 'その けん に かんして わ、 のちほど せつめい します。', e: 'I will explain that matter later.' },
        { t: 'その土地に関して話し合った。', r: 'その とち に かんして はなしあった。', e: 'We talked about that land.' },
        { t: '料理に関して、彼は何でも知っている。', r: 'りょうり に かんして、 かれ わ なんでも しって いる。', e: 'As for cooking, he knows everything.' },
        { t: '事故の原因に関して、まだ何もわかっていない。', r: 'じこ の げんいん に かんして、 まだ なにも わかって いない。', e: 'Nothing is yet known regarding the cause of the accident.' }
      ],
      mistakes: [
        { wrong: 'ケン、昨日の映画に関して話そうよ。(a casual chat with a friend)', right: 'ケン、昨日の映画について話そうよ。', why: 'に関して is formal and written. In a chat with a friend, について is the natural word.' }
      ],
      patterns: ['に関して', '関して']
    },
    {
      slug: 'noun-form-particles',
      title: '〜に関する / 〜における (before a noun)',
      pattern: 'Noun + に関する / における + Noun',
      category: 'expression',
      register: 'formal',
      meaningShort: 'The long particles, in the shape that sits before a noun.',
      explanation: `You are writing the title of a report: "A survey about the environment". Or the heading of a news item: "Life in Japan". The phrases you know sit in front of a verb: 環境に関して調べた, 日本において生活する. But a title needs the phrase in front of a noun.

You did this at N3: に対して became に対する, 客に対する態度. **において** and に関して do the same. **において** ends in a て-form, so it leads on to a verb: 日本において生活する. To describe a noun, the て-form becomes the plain form that stands in front of a noun, just as a verb does in 生活する人. So において becomes **における**. 日本において生活する becomes 日本における生活. "Life in Japan." And に関して becomes **に関する**: 環境に関する調査, "a survey about the environment".

No の goes between the phrase and the noun. The phrase already ends in the plain verb form, so it connects by itself. 日本における生活, never 日本におけるの生活.

Now you can give a title to a report and describe a noun with the same long particles you use before a verb.`,
      nuance: 'における is written and formal, and most at home in titles, headings and news prose. The same shape covers に対する and による, which you already know from N3.',
      buildsOn: 'n3:compound-particle-no',
      bridge: 'You turned に対して into に対する at N3. において and に関して change the same way: における, に関する.',
      before: { t: '日本において生活する。', r: 'にほん に おいて せいかつ する。', e: 'We live in Japan.' },
      after: { t: '日本における生活。', r: 'にほん に おける せいかつ。', e: 'Life in Japan.' },
      formations: [
        { attachesTo: 'noun', rule: 'において → における + noun', example: '日本における生活' },
        { attachesTo: 'noun', rule: 'に関して → に関する + noun', example: '環境に関する調査' }
      ],
      examples: [
        { t: '日本における米の消費量は、年々減っている。', r: 'にほん に おける こめ の しょうひりょう わ、 ねんねん へって いる。', e: 'The amount of rice eaten in Japan is falling year by year.' },
        { t: '市は、環境に関する調査の結果を発表した。', r: 'し わ、 かんきょう に かんする ちょうさ の けっか お はっぴょう した。', e: 'The city announced the results of a survey on the environment.' },
        { t: '町の歴史に関する本を、図書館で借りた。', r: 'まち の れきし に かんする ほん お、 としょかん で かりた。', e: 'I borrowed a book about the history of the town from the library.' },
        { t: '学校における安全の問題が、話し合われた。', r: 'がっこう に おける あんぜん の もんだい が、 はなしあわれた。', e: 'The question of safety at school was discussed.' }
      ],
      mistakes: [
        { wrong: '日本において生活の変化は大きい。(you mean "changes in life in Japan")', right: '日本における生活の変化は大きい。', why: 'To describe a noun, において changes to における.' },
        { wrong: '環境に関するの調査がある。', right: '環境に関する調査がある。', why: '関する is already the plain verb form that sits before a noun. No の follows it.' }
      ],
      patterns: ['における', 'に関する']
    },
    {
      slug: 'wo-megutte',
      title: '〜をめぐって',
      pattern: 'Noun + をめぐって',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Over": people circle a question, arguing or competing.',
      explanation: `The news says two brothers are in dispute. You want to say what they are in dispute about. You could use に関して, which names the subject, but you would be saying "regarding the house" with no sign of a fight. The fight is what the story is about.

You know に関して from the last lesson. It only names the topic: その土地に関して話し合った. "We talked about that land." **をめぐって** says that people are circling it. その土地をめぐって争った. "We fought over that land." The verb is めぐる, to go round, and the people go round the thing, not settling it. A land, a law, a prize, an inheritance: whatever they stand around and disagree about.

It almost always introduces conflict, debate or competition. The verb that follows is typically 争う, 対立する, 議論する, 意見が分かれる. Set against に関して, which is neutral, をめぐって tells you there are at least two sides.

Now you can say what a dispute is about, in the voice of the news.`,
      nuance: 'をめぐって is nearly always about conflict or competition. For a calm discussion with no argument, use について or に関して. The before-a-noun shape is をめぐる: 土地をめぐる争い, "a dispute over land".',
      buildsOn: 'ni-kanshite',
      bridge: 'に関して only names the topic. をめぐって says people are circling it: arguing, competing, disagreeing.',
      before: { t: 'その土地に関して話し合った。', r: 'その とち に かんして はなしあった。', e: 'We talked about that land.' },
      after: { t: 'その土地をめぐって争った。', r: 'その とち お めぐって あらそった。', e: 'We fought over that land.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をめぐって', example: '土地をめぐって' },
        { attachesTo: 'noun', rule: 'Noun + をめぐる + noun', example: '土地をめぐる争い' }
      ],
      examples: [
        { t: '新しい空港の場所をめぐって、市民の意見が分かれた。', r: 'あたらしい くうこう の ばしょ お めぐって、 しみん の いけん が わかれた。', e: 'Citizens\' opinions were divided over the site of the new airport.' },
        { t: '親の家をめぐって、兄弟が争っている。', r: 'おや の いえ お めぐって、 きょうだい が あらそって いる。', e: 'The brothers are fighting over their parents\' house.' },
        { t: '新しい法律をめぐって、国会で議論が続いている。', r: 'あたらしい ほうりつ お めぐって、 こっかい で ぎろん が つづいて いる。', e: 'Debate over the new law is continuing in the Diet.' },
        { t: '優勝をめぐって、二つのチームが戦った。', r: 'ゆうしょう お めぐって、 ふたつ の ちーむ が たたかった。', e: 'Two teams fought for the championship.' }
      ],
      mistakes: [
        { wrong: '旅行の計画をめぐって、友だちと楽しく話した。(a friendly chat, no argument)', right: '旅行の計画について、友だちと楽しく話した。', why: 'をめぐって carries a quarrel or competition. A friendly talk is について.' },
        { wrong: '土地に関して争っている。(you want "fighting over the land")', right: '土地をめぐって争っている。', why: 'に関して only names the topic. When people are in dispute, をめぐって fits better.' }
      ],
      patterns: ['をめぐって', 'をめぐる']
    },
    {
      slug: 'ni-kakete-wa',
      title: '〜にかけては',
      pattern: 'Noun + にかけては',
      category: 'expression',
      meaningShort: '"When it comes to": the one field where somebody beats all.',
      explanation: `You are introducing a colleague to a visitor. She is good at several things, but there is one in which no one in the company comes close. You do not want to say "regarding cooking". You want to say "when it comes to cooking, she is the best".

You know に関して from earlier in this chapter. It names a subject: 料理に関して、彼は何でも知っている. "As for cooking, he knows everything." **にかけては** names the one field where somebody is better than anyone. 料理にかけては、彼がクラスで一番だ. "When it comes to cooking, he is the best in the class." かける here is the かける of staking something, as in 命をかける: the field is what someone would stake their name on.

The sentence that follows must praise someone's skill. The usual endings are 一番だ, だれにも負けない, 彼にかなう人はいない. You can say it of another person, or of yourself with a touch of pride. It does not describe things you merely do often.

Now you can single out the field where someone is unbeatable, and say so in one phrase.`,
      nuance: 'にかけては always praises a skill, a talent or a strength. It does not suit a bad point or a neutral topic. The speaker often says it with admiration, and it is common in spoken Japanese as well as in writing. It has nothing to do with the span of time in から〜にかけて.',
      buildsOn: 'ni-kanshite',
      bridge: 'に関して names a subject. にかけては names the one field where somebody is better than anyone.',
      before: { t: '料理に関して、彼は何でも知っている。', r: 'りょうり に かんして、 かれ わ なんでも しって いる。', e: 'As for cooking, he knows everything.' },
      after: { t: '料理にかけては、彼がクラスで一番だ。', r: 'りょうり に かけて わ、 かれ が くらす で いちばん だ。', e: 'When it comes to cooking, he is the best in the class.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + にかけては + praise', example: '料理にかけては' }
      ],
      examples: [
        { t: '走ることにかけては、ケンにだれも勝てない。', r: 'はしる こと に かけて わ、 けん に だれ も かてない。', e: 'When it comes to running, no one can beat Ken.' },
        { t: '計算にかけては、アンナは会社で一番だ。', r: 'けいさん に かけて わ、 あんな わ かいしゃ で いちばん だ。', e: 'When it comes to sums, Anna is the best in the company.' },
        { t: '料理にかけては、マリアはプロにも負けない。', r: 'りょうり に かけて わ、 まりあ わ ぷろ に も まけない。', e: 'When it comes to cooking, Maria is a match for the professionals.' },
        { t: '英語にかけては、すずきが会社で一番だ。', r: 'えいご に かけて わ、 すずき が かいしゃ で いちばん だ。', e: 'When it comes to English, Suzuki is the best in the company.' }
      ],
      mistakes: [
        { wrong: 'この問題にかけては、会議で話し合った。(you mean "regarding this problem")', right: 'この問題に関して、会議で話し合った。', why: 'にかけては praises a skill. A plain topic is に関して.' }
      ],
      patterns: ['にかけては']
    }
  ]
}

export default chapter
