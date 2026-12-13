import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 7,
  title: 'Piling on',
  arc: 'し stacks reasons. You can\'t yet pile fact on fact, add a noun to the heap, or list things with a sigh.',
  lessons: [
    {
      slug: 'ue-ni',
      title: '〜上に',
      pattern: 'Plain form / Noun である + 上に',
      category: 'expression',
      meaningShort: '"On top of that": a second fact piled on the first, both pointing the same way.',
      explanation: `You are recommending a restaurant to a colleague. It is cheap, and that is already a reason to go. But it is also delicious, and you want that to land on top of the first reason, so that the two pile up together.

You know 上 from N5 as a place: 机の上に本がある. A book sits on top of the desk. **上に** after a whole clause does the same job with facts. この店は安い上に、おいしい. "This shop is cheap, and on top of that, the food is good." The first fact is the desk, and the second is the book set on top.

A plain verb or an い-adjective stands in front: 安い上に, 降っている上に. A な-adjective takes な and a noun takes である: 親切な上に, 経験者である上に. Both facts point the same way, good with good or bad with bad: 雨が降っている上に、風も強い.

This is a shift of job, not a swap of form. The first sentence uses 上 for a place and the second for a pile of facts, so the two are not the same sentence made over. You can now stack two reasons, in writing and in careful speech.`,
      nuance: 'The two facts must lean the same way: both good, or both bad. 上に does not join a good fact to a bad one. The second half often has も. When the first half is a な-adjective or a noun, use な or である: 親切な上に, 経験者である上に.',
      buildsOn: 'n5:position-nouns',
      bridge: '上 is "on top" of a desk. 上に after a clause piles a second fact on top of the first, both pointing the same way.',
      before: { t: '机の上に本がある。', r: 'つくえ の うえ に ほん が ある。', e: 'There is a book on the desk.' },
      after: { t: 'この店は安い上に、おいしい。', r: 'この みせ わ やすい うえ に、 おいしい。', e: 'This shop is cheap, and on top of that, the food is good.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb / い-adjective + 上に', example: '安い上に' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + 上に', example: '親切な上に' },
        { attachesTo: 'noun', rule: 'Noun + である + 上に', example: '経験者である上に' }
      ],
      examples: [
        { t: '今日は雨が降っている上に、風も強い。', r: 'きょう わ あめ が ふって いる うえ に、 かぜ も つよい。', e: 'Today it is raining, and on top of that the wind is strong.' },
        { t: 'アンナは、頭がいい上に、性格も明るい。', r: 'あんな わ、 あたま が いい うえ に、 せいかく も あかるい。', e: 'Anna is clever, and on top of that she has a bright character.' },
        { t: 'この部屋は広い上に、駅からも近い。', r: 'この へや わ ひろい うえ に、 えき から も ちかい。', e: 'This room is spacious, and it is close to the station as well.' },
        { t: '彼は仕事が遅い上に、ミスも多い。', r: 'かれ わ しごと が おそい うえ に、 みす も おおい。', e: 'He is slow at work, and he makes many mistakes too.' },
        { t: '資料を読んだ上に、話も聞いた。', r: 'しりょう お よんだ うえ に、 はなし も きいた。', e: 'On top of reading the material, I also listened to the talk.' }
      ],
      mistakes: [
        { wrong: 'この店は安いの上に、おいしい。', right: 'この店は安い上に、おいしい。', why: 'After a clause, 上に comes straight on. の goes only after a noun, as in 机の上に.' },
        { wrong: 'この店は安い上に、料理が少ない。', right: 'この店は安いが、料理が少ない。', why: 'The two facts must point the same way. A good fact and a bad one are joined by が, not 上に.' }
      ],
      patterns: ['い上に', 'る上に', 'た上に', 'だ上に', 'な上に']
    },
    {
      slug: 'ni-kuwaete',
      title: '〜に加えて',
      pattern: 'Noun + に加えて',
      category: 'expression',
      register: 'written',
      meaningShort: '"In addition to": a noun added to the heap.',
      explanation: `You are writing a short weather report. It is raining, and the wind is strong too. The wind is only one word, a noun, and you do not want to build a whole clause round it.

You know **上に** from the last lesson: 今日は雨が降っている上に、風も強い. It joins two descriptions, each with its own verb or adjective. **に加えて** adds a noun to the pile: 今日は雨に加えて、風も強い. "In addition to the rain, the wind is strong too." 加える is "to add", so に加えて reads "adding to".

The word before it is the thing already on the heap: 雨, 費用, 人手. After the comma, the second thing is added, often with も. Before a noun it is に加えての: 雨に加えての強風. In a more formal style you may meet に加え, with the て dropped.

You can now add one more item to a list in a sentence. It is the voice of reports and news.`,
      nuance: 'に加えて attaches to a noun, where 上に takes a clause. The two things added are of the same kind, whether good or bad. It is written and formal. In speech, に加えて sounds stiff.',
      buildsOn: 'ue-ni',
      bridge: '上に joins two descriptions. に加えて adds a noun to the pile.',
      before: { t: '今日は雨が降っている上に、風も強い。', r: 'きょう わ あめ が ふって いる うえ に、 かぜ も つよい。', e: 'Today it is raining, and on top of that the wind is strong.' },
      after: { t: '今日は雨に加えて、風も強い。', r: 'きょう わ あめ に くわえて、 かぜ も つよい。', e: 'Today, in addition to the rain, the wind is strong too.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に加えて', example: '雨に加えて' },
        { attachesTo: 'noun', rule: 'Noun + に加えての + noun', example: '雨に加えての強風' },
        { attachesTo: 'noun', rule: 'Noun + に加え (written)', example: '雨に加え' }
      ],
      examples: [
        { t: '旅行の費用に加えて、お土産代もかかった。', r: 'りょこう の ひよう に くわえて、 おみやげだい も かかった。', e: 'In addition to the cost of the trip, we paid for souvenirs.' },
        { t: '仕事に加えて、家の用事もあって、毎日忙しい。', r: 'しごと に くわえて、 いえ の ようじ も あって、 まいにち いそがしい。', e: 'In addition to work, I have things to do at home, so I am busy every day.' },
        { t: 'この会社は、給料に加えて、住宅の補助も出している。', r: 'この かいしゃ わ、 きゅうりょう に くわえて、 じゅうたく の ほじょ も だして いる。', e: 'This company gives a housing allowance in addition to the salary.' },
        { t: '強い風に加えて、大雨にも注意が必要だ。', r: 'つよい かぜ に くわえて、 おおあめ に も ちゅうい が ひつよう だ。', e: 'As well as strong winds, heavy rain needs watching too.' }
      ],
      mistakes: [
        { wrong: '今日は雨が降っているに加えて、風も強い。(you want to join two clauses)', right: '今日は雨が降っている上に、風も強い。', why: 'に加えて follows a noun. To join two descriptions, each with a verb or adjective, use 上に.' },
        { wrong: '給料に加えて、ボーナスが少ない。', right: '給料に加えて、ボーナスも出る。', why: 'The second thing adds to the first, so it must be of the same kind, and usually takes も.' }
      ],
      patterns: ['に加えて', 'に加え、', 'に加えての']
    },
    {
      slug: 'yara',
      title: '〜やら〜やら',
      pattern: 'Noun + やら + Noun + やら',
      category: 'expression',
      register: 'casual',
      meaningShort: '"What with this and that": a list with a sigh, it is all a bit much.',
      explanation: `It is the end of the term. You have homework to hand in, you are working part-time, and your room is a mess. You want to list all of it, and you want the listener to hear that it is too much.

You know **とか** from N5: 宿題とかアルバイトとかで忙しい. It lists examples calmly. **やら** lists them with a sigh: 宿題やらアルバイトやらで忙しい. "What with homework and a part-time job and all, I am busy." The tone is of someone overwhelmed, or of a mixed feeling.

Put やら after each item, including the last one: 宿題やらアルバイトやら. After the list comes a word that sums things up, often で: ...やらで大変だ, ...やらで忙しい. You can use it with verbs and adjectives as well: 泣くやら笑うやら.

You can now say "what with this and that" and let the listener hear how much it is. The register is speech and personal writing.`,
      nuance: 'やら is not neutral. It carries a feeling, usually of being overwhelmed, and is rarely used for a happy list. When you only want to list examples, とか is the plain word. The last item takes やら too.',
      buildsOn: 'n5:toka',
      bridge: 'とか lists examples calmly. やら lists them with a sigh: what with this and that, it is all a bit much.',
      before: { t: '宿題とかアルバイトとかで忙しい。', r: 'しゅくだい とか あるばいと とか で いそがしい。', e: 'I am busy with things like homework and a part-time job.' },
      after: { t: '宿題やらアルバイトやらで忙しい。', r: 'しゅくだい やら あるばいと やら で いそがしい。', e: 'What with homework and a part-time job and all, I am busy.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + やら + Noun + やら', example: '宿題やらアルバイトやら' },
        { attachesTo: 'verb-plain', rule: 'Verb + やら + Verb + やら', example: '泣くやら笑うやら' }
      ],
      examples: [
        { t: '引っ越しの前は、荷造りやら手続きやらで大変だった。', r: 'ひっこし の まえ わ、 にづくり やら てつづき やら で たいへん だった。', e: 'Before the move, what with packing and paperwork, it was hard going.' },
        { t: '試験やらレポートやらで、全然寝ていない。', r: 'しけん やら れぽーと やら で、 ぜんぜん ねて いない。', e: 'What with exams and reports, I have not slept at all.' },
        { t: '部屋は、本やら服やらでいっぱいだ。', r: 'へや わ、 ほん やら ふく やら で いっぱい だ。', e: 'The room is full of books and clothes and so on.' },
        { t: '兄の結婚式では、父は泣くやら笑うやらで大変だった。', r: 'あに の けっこんしき で わ、 ちち わ なく やら わらう やら で たいへん だった。', e: 'At my brother\'s wedding, my father was crying and laughing all at once.' }
      ],
      mistakes: [
        { wrong: '週末は、映画やらお茶やらで、楽しかった。(you are happy, not overwhelmed)', right: '週末は、映画とかお茶とかで、楽しかった。', why: 'For a calm, cheerful list, とか is right. やら would make it sound like a heavy load.' },
        { wrong: '宿題やらアルバイトで忙しい。', right: '宿題やらアルバイトやらで忙しい。', why: 'やら must follow every item in the list, including the last one.' }
      ],
      patterns: ['やら']
    }
  ]
}

export default chapter
