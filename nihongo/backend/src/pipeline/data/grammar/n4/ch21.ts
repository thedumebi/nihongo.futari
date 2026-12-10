import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 21,
  title: 'Causative',
  arc: 'You can say someone did something. You can\'t yet say who made them do it, or who let them.',
  lessons: [
    {
      slug: 'causative-make',
      title: '使役形 (make)',
      pattern: 'Verb → 〜せる / 〜させる',
      category: 'auxiliary',
      meaningShort: 'The verb, with someone else made to do it.',
      explanation: `Your little brother does not like vegetables, and your mother is not going to let him leave them on the plate. You want to say that she made him eat them. 弟は野菜を食べました only says that he ate them, and it leaves her out.

You know the passive from the last chapter. It added れる or られる, and the subject had something done to them. The **causative** adds せる or させる on the same base, and the subject has someone else do it. For る-verbs, drop る and add させる: 食べる becomes 食べさせる. For う-verbs, slide the last sound to the あ row and add せる: 読む becomes 読ませる, 待つ becomes 待たせる. The irregulars are させる and 来させる (こさせる).

The one who is made to act takes に, or を when the verb has no object of its own: 弟は野菜を食べました becomes 母は弟に野菜を食べさせました. "Mother made my brother eat the vegetables." The one with authority is the subject, and the one made to act takes に.

You can now say that you, or anyone, made someone do something.`,
      nuance: 'The particle choice is a tendency, not a rule. With a verb that already has an object, the person made to act takes に. With a verb that has none, either を or に is possible, and を leans towards "made", に towards "let".',
      buildsOn: 'passive',
      bridge: 'The passive adds れる or られる and the subject has something done to them. The causative adds せる or させる on the same base, and the subject has someone else do it. The one who acts takes に.',
      before: { t: '弟は野菜を食べました。', r: 'おとうと わ やさい お たべました。', e: 'My little brother ate the vegetables.' },
      after: { t: '母は弟に野菜を食べさせました。', r: 'はは わ おとうと に やさい お たべさせました。', e: 'My mother made my little brother eat the vegetables.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'う-verb: last sound to the あ row + せる', example: '読む → 読ませる' },
        { attachesTo: 'verb-ichidan', rule: 'る-verb: drop る + させる', example: '食べる → 食べさせる' },
        { attachesTo: 'verb-irregular', rule: 'する → させる, 来る → 来させる', example: 'させる' }
      ],
      examples: [
        { t: '先生は学生に本を読ませました。', r: 'せんせい わ がくせい に ほん お よませました。', e: 'The teacher made the students read the book.' },
        { t: 'ケンはアンナを一時間待たせました。', r: 'けん わ あんな お いち じかん またせました。', e: 'Ken kept Anna waiting for an hour.' },
        { t: '先生は学生を立たせました。', r: 'せんせい わ がくせい お たたせました。', e: 'The teacher made the student stand.' },
        { t: '母はマリアに手紙を書かせました。', r: 'はは わ まりあ に てがみ お かかせました。', e: 'My mother made Maria write a letter.' }
      ],
      mistakes: [
        { wrong: '弟は母に野菜を食べられました。(your mother made him eat it)', right: '母は弟に野菜を食べさせました。', why: '食べられる is the passive, so it would mean that your mother ate his vegetables. To say who made him, use 食べさせる.' },
        { wrong: '母は弟が野菜を食べさせました。', right: '母は弟に野菜を食べさせました。', why: 'The one who is made to act takes に (or を), not が.' }
      ],
      patterns: ['食べさせ', '読ませ', '待たせ', '立たせ', '書かせ']
    },
    {
      slug: 'causative-let',
      title: '使役形 (let)',
      pattern: 'Verb (causative) + てあげる / てくれる',
      category: 'auxiliary',
      meaningShort: 'The same form: if the person wanted it, it means "let".',
      explanation: `Your little brother has finished his dinner, and he would very much like some ice cream. Your mother agrees. You want to say she let him have it, not that she made him. The sentence you know, 母は弟に食べさせました, sounds as if he did not want to.

You know the causative from the last lesson: the subject has someone else do it. The form does not say whether the other person minded. It can mean "make" or "let", and the situation decides. When the person wanted to do it, the same form is "let". The sentences that follow make this clear. Add てあげる, which you know from the lesson on giving, and the favour is plain: 母は弟にアイスクリームを食べさせてあげました. "Mother let my brother eat ice cream." てくれる does the same when someone does it for you: 父は私を早く帰らせてくれました.

You do not need a new verb. The same せる and させる, and a word about who wanted it.

You can now say that you let someone do something, and that they were glad of it.`,
      nuance: 'Read on its own, 食べさせました leans towards "made". With てあげる, てくれる or a word like 好きなだけ ("as much as they like"), it reads as "let". Context decides, so give it some.',
      buildsOn: 'causative-make',
      bridge: 'Same form. If the person wanted to do it, the causative means "let". Context decides, and てあげる or てくれる often makes it clear.',
      before: { t: '母は弟に野菜を食べさせました。', r: 'はは わ おとうと に やさい お たべさせました。', e: 'My mother made my little brother eat the vegetables.' },
      after: { t: '母は弟にアイスクリームを食べさせてあげました。', r: 'はは わ おとうと に あいすくりーむ お たべさせて あげました。', e: 'My mother let my little brother eat ice cream.' },
      formations: [
        { attachesTo: 'verb-causative', rule: 'Causative て-form + あげる (I let them)', example: '食べさせてあげる' },
        { attachesTo: 'verb-causative', rule: 'Causative て-form + くれる (they let me)', example: '帰らせてくれる' }
      ],
      examples: [
        { t: '母は私に好きな服を買わせてくれました。', r: 'はは わ わたし に すき な ふく お かわせて くれました。', e: 'My mother let me buy the clothes I liked.' },
        { t: '先生は学生を早く帰らせてくれました。', r: 'せんせい わ がくせい お はやく かえらせて くれました。', e: 'The teacher let the students go home early.' },
        { t: '父は弟に好きな本を読ませてあげました。', r: 'ちち わ おとうと に すき な ほん お よませて あげました。', e: 'My father let my little brother read the book he liked.' },
        { t: 'きむらさんは子どもを外で遊ばせてあげました。', r: 'きむら さん わ こども お そと で あそばせて あげました。', e: 'Ms Kimura let her child play outside.' }
      ],
      mistakes: [
        { wrong: '母は弟にアイスクリームを食べさせました。(he begged for it and she was glad to agree)', right: '母は弟にアイスクリームを食べさせてあげました。', why: 'On its own, 食べさせました sounds like "made". てあげる shows that it was a favour.' },
        { wrong: '父は私を早く帰らせました。(it was a kindness)', right: '父は私を早く帰らせてくれました。', why: 'てくれる shows that you received the favour, and that you were glad of it.' }
      ],
      patterns: ['買わせて', '帰らせて', '読ませてあげ', '遊ばせて']
    },
    {
      slug: 'sasete-kudasai',
      title: '〜させてください',
      pattern: 'Verb (causative) + てください',
      category: 'expression',
      meaningShort: '"Please let me ...": you ask for permission to act.',
      explanation: `You are at a friend's house, and you would like to read the book on the shelf. You can ask 読んでください, but that asks your friend to read it. You want to ask for the chance to do it yourself.

You know 父は私を早く帰らせてくれました: someone let me go home early. That is a favour that was given. Turn it round with ください, which you have known since N5, and you ask for the favour instead: 早く帰らせてください. "Please let me go home early." The causative says "let me do it", and てください makes it a request. 私 is the one who acts, but the causative puts the permission in the other person's hands.

For る-verbs, the shape is させてください: 考えさせてください, "please let me think". For う-verbs, 読ませてください. Use it whenever you want to do something and ask first: ここで少し休ませてください.

You can now ask to do something, instead of asking someone to do it for you.`,
      nuance: 'It is also how you volunteer: 私に手伝わせてください, "let me help". And 考えさせてください is often a polite way of not saying yes yet.',
      buildsOn: 'causative-let',
      bridge: '"Let" plus てください: you ask to be allowed to do something yourself.',
      before: { t: '父は私を早く帰らせてくれました。', r: 'ちち わ わたし お はやく かえらせて くれました。', e: 'My father let me go home early.' },
      after: { t: '早く帰らせてください。', r: 'はやく かえらせて ください。', e: 'Please let me go home early.' },
      formations: [
        { attachesTo: 'verb-causative', rule: 'Causative て-form + ください', example: '帰らせてください。' }
      ],
      examples: [
        { t: 'この本を読ませてください。', r: 'この ほん お よませて ください。', e: 'Please let me read this book.' },
        { t: '少し休ませてください。', r: 'すこし やすませて ください。', e: 'Please let me rest for a moment.' },
        { t: 'わたしにも、食べさせてください。', r: 'わたし にも、 たべさせて ください。', e: 'Please let me eat some too.' },
        { t: '少し考えさせてください。', r: 'すこし かんがえさせて ください。', e: 'Let me think about it for a moment.' },
        { t: 'すみません、今日は早く帰らせてください。', r: 'すみません、 きょう わ はやく かえらせて ください。', e: 'Excuse me, please let me go home early today.' }
      ],
      mistakes: [
        { wrong: 'この本を読んでください。(you want to read it yourself)', right: 'この本を読ませてください。', why: '読んでください asks the other person to read. 読ませてください asks to be the one who reads.' },
        { wrong: '早く帰りせてください。', right: '早く帰らせてください。', why: 'う-verbs slide to the あ row before せる: 帰らせる.' }
      ],
      patterns: ['せてください']
    },
    {
      slug: 'causative-passive',
      title: '使役受身 (causative-passive)',
      pattern: 'Verb → 〜させられる / 〜される',
      category: 'auxiliary',
      meaningShort: '"Was made to do": told by the one who was made.',
      explanation: `Your mother made your brother eat his vegetables, and you remember that she once did the same to you. You want to tell the story from your side: you did not choose, and you did not like it.

You know 母は私に野菜を食べさせました. The causative puts your mother at the centre. The passive can put you there instead: you are the one it happened to. Do both in turn. Build the causative, 食べさせる, and make that passive, 食べさせられる. 私は母に野菜を食べさせられました. "I was made to eat the vegetables by my mother." The one who made you takes に, and you take は.

For う-verbs the long form せられる often shortens to される: 待たせられる becomes 待たされる. The shortening does not happen for verbs ending in す: 話させられる, never 話さされる.

You can now say what you were made to do, in the words of the person who had to do it.`,
      nuance: 'It nearly always carries reluctance: 待たされた does not only report that you waited, it complains about it. If you did it gladly, you were let, not made.',
      buildsOn: 'causative-make',
      bridge: '"Made to do", told by the one who was made to. Build the causative, then make that passive. For う-verbs せられる often shortens to される, but not for verbs ending in す.',
      before: { t: '母は私に野菜を食べさせました。', r: 'はは わ わたし に やさい お たべさせました。', e: 'My mother made me eat the vegetables.' },
      after: { t: '私は母に野菜を食べさせられました。', r: 'わたし わ はは に やさい お たべさせられました。', e: 'I was made to eat the vegetables by my mother.' },
      formations: [
        { attachesTo: 'verb-ichidan', rule: 'る-verb: causative + られる', example: '食べる → 食べさせられる' },
        { attachesTo: 'verb-godan', rule: 'う-verb: causative + られる, often shortened to あ row + される', example: '待つ → 待たされる' },
        { attachesTo: 'verb-godan', rule: 'Verbs ending in す keep the long form', example: '話す → 話させられる' }
      ],
      examples: [
        { t: 'わたしは友だちに一時間待たされました。', r: 'わたし わ ともだち に いち じかん またされました。', e: 'I was made to wait for an hour by my friend.' },
        { t: 'わたしは毎日、母に部屋をそうじさせられました。', r: 'わたし わ まいにち、 はは に へや お そうじ させられました。', e: 'I was made to clean the room every day by my mother.' },
        { t: 'わたしは先生に立たされました。', r: 'わたし わ せんせい に たたされました。', e: 'I was made to stand by the teacher.' },
        { t: 'ケンは先生に話させられました。', r: 'けん わ せんせい に はなさせられました。', e: 'Ken was made to speak by the teacher.' }
      ],
      mistakes: [
        { wrong: '母は私に野菜を食べさせられました。(you were forced by your mother)', right: '私は母に野菜を食べさせられました。', why: 'The one who was made takes は and the one who made takes に. 母は would put your mother in the passive.' },
        { wrong: 'ケンは先生に話さされました。', right: 'ケンは先生に話させられました。', why: 'Verbs ending in す do not shorten. Keep the long form: 話させられる.' }
      ],
      patterns: ['食べさせられ', '待たされ', 'そうじさせられ', '立たされ', '話させられ']
    }
  ]
}

export default chapter
