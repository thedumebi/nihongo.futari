import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 27,
  title: 'Speaking of',
  arc: 'You can pick up a word with といえば. You can\'t yet marvel at it, define it in writing, or say "such as".',
  lessons: [
    {
      slug: 'to-ittara',
      title: '〜といったら',
      pattern: 'Noun (a degree) + といったら',
      category: 'expression',
      meaningShort: '"As for how very...": the topic is a degree that amazes you.',
      explanation: `You went to Hokkaido in January. The cold was something you had never felt. You want to tell your friend about it. 寒かった is true, but it does not carry the shock. What you want to say is that the cold was beyond words.

You know **といえば** from N3: it picks up a topic that was mentioned. 北海道といえば、冬の寒さが有名だ, "speaking of Hokkaido, the winter cold is famous". **といったら** is a cousin, with a different job. It picks up a degree: 北海道の冬の寒さといったら, "as for how cold the Hokkaido winter is...". The speaker is astonished, and the second half of the sentence says that words fail: 言葉にできない. In casual speech といったら can also do the job of といえば. This lesson is about its other job.

The noun before といったら is a degree noun made from an adjective: 寒さ, 美しさ, 暑さ, うまさ. The second half expresses the amazement. It may be a plain thing, like 言葉にできない or 想像もできない.

You can now give a moment its full weight, good or bad.`,
      nuance: 'といったら is for a degree that is beyond ordinary, either wonderful or terrible. The noun in front is usually the degree form of an adjective with さ. The second half often says that there is no way to put it in words or that it was beyond belief.',
      buildsOn: 'n3:to-ieba',
      bridge: '"If I were to tell you...": the topic is a degree that amazes you.',
      before: { t: '北海道といえば、冬の寒さが有名だ。', r: 'ほっかいどう と いえば、 ふゆ の さむさ が ゆうめい だ。', e: 'Speaking of Hokkaido, the winter cold is famous.' },
      after: { t: '北海道の冬の寒さといったら、言葉にできない。', r: 'ほっかいどう の ふゆ の さむさ と いったら、 ことば に できない。', e: 'As for the cold of a Hokkaido winter, I cannot put it into words.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun of degree (adjective + さ) + といったら', example: '寒さといったら' }
      ],
      examples: [
        { t: 'あの日の海の美しさといったら、今でも忘れられない。', r: 'あの ひ の うみ の うつくしさ と いったら、 いま でも わすれられない。', e: 'As for the beauty of the sea that day, I still cannot forget it.' },
        { t: '夏の東京の暑さといったら、想像もできないほどだ。', r: 'なつ の とうきょう の あつさ と いったら、 そうぞう も できない ほど だ。', e: 'As for the heat of Tokyo in summer, it is beyond imagining.' },
        { t: '合格を知ったときの喜びといったら、言葉にできないほどだった。', r: 'ごうかく お しった とき の よろこび と いったら、 ことば に できない ほど だった。', e: 'The joy when I learned I had passed was beyond words.' },
        { t: 'アンナさんの歌の美しさといったら、聞く人がみんな静かになるほどだ。', r: 'あんな さん の うた の うつくしさ と いったら、 きく ひと が みんな しずか に なる ほど だ。', e: 'Anna\'s singing is so beautiful that everyone who hears it falls silent.' }
      ],
      mistakes: [
        { wrong: '北海道の冬の寒さといえば、言葉にできない。(you are amazed at how cold it was)', right: '北海道の冬の寒さといったら、言葉にできない。', why: 'といえば picks up a topic to say something about it. To exclaim at a degree, use といったら.' },
        { wrong: '北海道の冬の寒いといったら、言葉にできない。', right: '北海道の冬の寒さといったら、言葉にできない。', why: 'といったら takes a noun. Turn the adjective into its さ form: 寒い becomes 寒さ.' }
      ],
      patterns: ['といったら']
    },
    {
      slug: 'towa-definition',
      title: '〜とは (definition)',
      pattern: 'Noun + とは、… + だ / である',
      category: 'particle',
      register: 'written',
      meaningShort: '"X is...": the written way to define a word.',
      explanation: `You are writing a short guide for new students. The first line must say what a word means. In speech you would say, "A library? That is a place where you can borrow books." In a handbook, a dictionary or an essay, you need the written form of the same idea.

You know **というのは** from N3: it holds a word up so you can explain it. 図書館というのは、本を借りることができる所だ. **とは** is its short, written form, the one dictionaries use: 図書館とは、本を借りることができる所である. The word being defined comes first, then とは, then a comma, then the definition, which ends in だ or である.

である is the written voice you know from the start of N2. It is the usual ending of a definition. The sentence opens with a noun, and it often sits at the head of a paragraph, where the writer says what a term means and goes on to say more.

You can now write a definition in the voice of a dictionary.`,
      nuance: 'とは does the same work as というのは, but it belongs to written explanation. It does not suit a casual chat. In a question, 「とは何か」 is the title of an essay: 「幸せとは何か」.',
      buildsOn: 'n3:to-iu-no-wa',
      bridge: 'というのは holds a name up so you can define it. とは is its short written form, the one dictionaries use.',
      before: { t: '図書館というのは、本を借りることができる所だ。', r: 'としょかん と いう の わ、 ほん お かりる こと が できる ところ だ。', e: 'A library is a place where you can borrow books.' },
      after: { t: '図書館とは、本を借りることができる所である。', r: 'としょかん と わ、 ほん お かりる こと が できる ところ で ある。', e: 'A library is defined as a place where you can borrow books.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + とは、definition + だ / である', example: '祭りとは、行事である' },
        { attachesTo: 'noun', rule: 'Noun + とは何か (as a question or a title)', example: '幸せとは何か' }
      ],
      examples: [
        { t: '祭りとは、神様に感謝する行事である。', r: 'まつり と わ、 かみさま に かんしゃ する ぎょうじ で ある。', e: 'A festival is an event that gives thanks to the gods.' },
        { t: '敬語とは、相手への敬意を表す言葉である。', r: 'けいご と わ、 あいて え の けいい お あらわす ことば で ある。', e: 'Keigo is the language that shows respect to the other person.' },
        { t: '休日とは、仕事や学校が休みの日のことである。', r: 'きゅうじつ と わ、 しごと や がっこう が やすみ の ひ の こと で ある。', e: 'A holiday is a day on which work or school is off.' },
        { t: '幸せとは何か、考えたことがありますか。', r: 'しあわせ と わ なにか、 かんがえた こと が あります か。', e: 'Have you ever thought about what happiness is?' }
      ],
      mistakes: [
        { wrong: 'ごめん、図書館とは何？(asking a friend in a casual chat)', right: 'ごめん、図書館というのは何？', why: 'とは is the written definition. In talk, というのは, or って, is the natural way.' },
        { wrong: '祭りとは、楽しい。(you want to define the word)', right: '祭りとは、神様に感謝する行事である。', why: 'A definition says what the thing is, with a noun at the end: 行事である.' }
      ],
      patterns: ['とは何か']
    },
    {
      slug: 'to-itta',
      title: '〜といった',
      pattern: 'Noun, Noun + といった + Noun',
      category: 'expression',
      meaningShort: '"Such as": examples tied to the group they belong to.',
      explanation: `You are telling your teacher which cities you want to visit. You say 京都や広島などの町. That works, but the examples and the group they belong to are not tied tightly. You list the cities, and the word など trails off after them.

You know **や** from N5, which lists examples, and **など** from the lists you have used since, which says "and so on". **といった** closes the list and ties it to the group in one move: 京都、広島といった町は観光客が多い, "towns such as Kyoto and Hiroshima have many tourists". The examples come first, with commas or や between them. Then といった, then the noun that names what they are. The sense is "things like these, of this kind".

It is a little more careful than など. It tells the reader that the examples are samples of a group, and that the group is the point. You will see it in articles, speeches and polite explanations.

Now you can say "such as" in a way that names both the examples and what they stand for.`,
      nuance: 'といった is followed by a noun that names the group. It is for two or more examples, or one example that stands for a type. Do not use it for a single named person: that is という, "called".',
      buildsOn: 'n5:ya-particle',
      bridge: 'など trails after examples. といった ties the examples to the group they belong to: "such as".',
      before: { t: '京都や広島などの町は観光客が多い。', r: 'きょうと や ひろしま など の まち わ かんこうきゃく が おおい。', e: 'Towns like Kyoto and Hiroshima have many tourists.' },
      after: { t: '京都、広島といった町は観光客が多い。', r: 'きょうと、 ひろしま と いった まち わ かんこうきゃく が おおい。', e: 'Towns such as Kyoto and Hiroshima have many tourists.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun、Noun + といった + group noun', example: '寿司、そばといった日本料理' }
      ],
      examples: [
        { t: '寿司、そばといった日本料理が人気だ。', r: 'すし、 そば と いった にほん りょうり が にんき だ。', e: 'Japanese dishes such as sushi and soba are popular.' },
        { t: '英語、中国語といった言葉を勉強している。', r: 'えいご、 ちゅうごくご と いった ことば お べんきょう して いる。', e: 'I am studying languages such as English and Chinese.' },
        { t: '地震、台風といった自然の災害に、備えておくことが大切だ。', r: 'じしん、 たいふう と いった しぜん の さいがい に、 そなえて おく こと が たいせつ だ。', e: 'It is important to prepare for natural disasters such as earthquakes and typhoons.' },
        { t: 'テニス、野球といったスポーツは、子どもに人気がある。', r: 'テニス、 やきゅう と いった スポーツ わ、 こども に にんき が ある。', e: 'Sports such as tennis and baseball are popular with children.' }
      ],
      mistakes: [
        { wrong: '夏休みは、京都、広島といったに行きたい。', right: '夏休みは、京都、広島といった町に行きたい。', why: 'など can close a list on its own: 京都や広島などに行きたい. といった always needs the group noun after it.' },
        { wrong: 'ケンさんといった友だちが来た。(you mean one friend whose name is Ken)', right: 'ケンさんという友だちが来た。', why: 'For one named person, "called", use という. といった lists examples of a group.' }
      ],
      patterns: ['といった']
    }
  ]
}

export default chapter
