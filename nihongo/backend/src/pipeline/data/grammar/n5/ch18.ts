import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 18,
  title: 'In the middle of things',
  arc: 'ます covers habits and the future. You can\'t yet say what is happening right now, or what state something is in.',
  lessons: [
    {
      slug: 'teiru',
      title: '〜ています (in progress)',
      pattern: 'Verb て-form + います',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Is doing: an action in the middle of happening.',
      explanation: `Your phone rings. A friend asks where Mr Suzuki is and what he is up to. You can say he is in his room. You cannot yet say that he is reading a book at this very moment.

You know います from chapter 12: すずきさんは部屋にいます. "Mr Suzuki is in his room." It says that a person is there. You also know the て-form from chapter 17, the shape that links a verb onto whatever comes next.

Put the two together. A verb in the て-form, then います: 読んでいます. The て-form names the action, and います says the person is there, inside it. "He is there, reading." That is the whole idea: すずきさんは部屋で本を読んでいます. "Mr Suzuki is reading a book in his room." The room now takes で, because it is where an action happens.

ます alone cannot do this. 読みます says what he does, or what he will do. 読んでいます says what he is doing now. You can now describe a scene as it happens.`,
      nuance: 'The question is 何をしていますか, "What are you doing?", and the answer is the same shape: 本を読んでいます. A sentence like 今、読みます sounds as if you are about to start, not as if you are in the middle.',
      buildsOn: 'imasu',
      bridge: 'います says a person is there. After a て-form it says they are there in the middle of doing it.',
      before: { t: 'すずきさんは部屋にいます。', r: 'すずき さん わ へや に います。', e: 'Mr Suzuki is in his room.' },
      after: { t: 'すずきさんは部屋で本を読んでいます。', r: 'すずき さん わ へや で ほん お よんで います。', e: 'Mr Suzuki is reading a book in his room.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て-form + います', example: '読んでいます。' }
      ],
      examples: [
        { t: 'ケンさんは今、ごはんを食べています。', r: 'けん さん わ いま ごはん お たべて います。', e: 'Ken is eating a meal now.' },
        { t: 'マリアさんは今、日本語をべんきょうしています。', r: 'まりあ さん わ いま にほんご お べんきょう して います。', e: 'Maria is studying Japanese now.' },
        { t: 'やまださんは今、電話をしています。', r: 'やまだ さん わ いま でんわ お して います。', e: 'Ms Yamada is on the phone now.' },
        { t: 'すずきさんは何をしていますか。', r: 'すずき さん わ なに お して います か。', e: 'What is Mr Suzuki doing?' }
      ],
      mistakes: [
        { wrong: 'すずきさんは今、本を読みます。(meaning he is reading it now)', right: 'すずきさんは今、本を読んでいます。', why: 'ます says what he does or will do. To say he is in the middle of it, use ています.' }
      ],
      patterns: ['ています']
    },
    {
      slug: 'teiru-state',
      title: '〜ています (lasting result)',
      pattern: 'Verb て-form + います',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Is in the state that a change left behind.',
      explanation: `A friend asks about Mr Suzuki again. This time you want to say he is married. You know that ています means "in the middle of doing". But nobody is in the middle of being married at this moment.

You already know すずきさんは本を読んでいます. With a verb like 読みます, ています is a film running: the action is going on. With a verb of change, such as けっこんします, "to marry", the action is over in a moment. What lasts afterwards is the result. So けっこんしています does not mean "is in the middle of the wedding". It means "has married, and is married now".

The shape is the same, and the verb tells you which meaning you get. すんでいます is "lives", from "moved there and is still there". もっています is "has", from "picked it up and is holding it". しっています is "knows", from "came to know and still does". You can now say where you live, what you own and what you know.`,
      nuance: 'Learn the verb with its meaning: しっています means "I know", and never "I am knowing". The negative is not しっていません. It is **しりません**, and you should learn it as a fact. やまださんは車をもっています is the usual way to say someone owns a car, and 車があります works too.',
      buildsOn: 'teiru',
      bridge: 'With action verbs, ています is "in the middle of". With verbs of change it means the change has happened and its result is still here: married, living somewhere, knowing.',
      before: { t: 'すずきさんは本を読んでいます。', r: 'すずき さん わ ほん お よんで います。', e: 'Mr Suzuki is reading a book.' },
      after: { t: 'すずきさんはけっこんしています。', r: 'すずき さん わ けっこん して います。', e: 'Mr Suzuki is married.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb of change て-form + います', example: 'すんでいます。' }
      ],
      examples: [
        { t: 'ケンさんはアメリカにすんでいます。', r: 'けん さん わ あめりか に すんで います。', e: 'Ken lives in America.' },
        { t: 'やまださんは車をもっています。', r: 'やまだ さん わ くるま お もって います。', e: 'Ms Yamada has a car.' },
        { t: 'マリアさんはすずきさんをしっています。', r: 'まりあ さん わ すずき さん お しって います。', e: 'Maria knows Mr Suzuki.' },
        { t: 'すずきさんをしっていますか。', r: 'すずき さん お しって います か。', e: 'Do you know Mr Suzuki?' }
      ],
      mistakes: [
        { wrong: 'すずきさんはけっこんします。(meaning he is married)', right: 'すずきさんはけっこんしています。', why: 'けっこんします says he will marry. The state of being married is けっこんしています.' },
        { wrong: 'いいえ、しっていません。', right: 'いいえ、しりません。', why: 'The negative of しっています is しりません. Learn it as one fact.' }
      ],
      patterns: []
    },
    {
      slug: 'teiru-habit',
      title: '〜ています (habit)',
      pattern: 'Verb て-form + います',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Does regularly, over a period of life: a routine or a job.',
      explanation: `Someone asks what Ken does for a living, and what Maria does every morning. You cannot answer with "now", because neither of them is doing it now.

You know 今、新聞を読んでいます, "I am reading the newspaper now". The "now" in ています can be stretched. Replace the moment with a whole stretch of life: this year, this job. The same shape then describes a routine. マリアさんは毎朝、新聞を読んでいます. "Maria reads the newspaper every morning." ケンさんは店でパンをうっています. "Ken sells bread at a shop." Nobody is saying he is behind the counter this second. The work is the thing he is in the middle of, as a way of life.

This is the usual way to talk about jobs, studies and long habits. A time word like 毎朝 or 毎日 usually tells you which reading you have.

You can now say what you do for a living and what you do every day.`,
      nuance: 'You can also describe a habit with ます: 毎朝、新聞を読みます. Both are correct. ています adds the sense of an ongoing routine or a state of life, so for a job and for long study it is the natural choice.',
      buildsOn: 'teiru',
      bridge: 'ています is "doing right now". Stretch the "now" to this whole period of your life and it describes a routine or a job.',
      before: { t: 'マリアさんは今、新聞を読んでいます。', r: 'まりあ さん わ いま しんぶん お よんで います。', e: 'Maria is reading the newspaper now.' },
      after: { t: 'マリアさんは毎朝、新聞を読んでいます。', r: 'まりあ さん わ まいあさ、 しんぶん お よんで います。', e: 'Maria reads the newspaper every morning.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Time word + Verb て-form + います', example: '毎日、はしっています。' }
      ],
      examples: [
        { t: 'ケンさんは店でパンをうっています。', r: 'けん さん わ みせ で ぱん お うって います。', e: 'Ken sells bread at a shop.' },
        { t: 'ケンさんは毎日、はしっています。', r: 'けん さん わ まいにち はしって います。', e: 'Ken runs every day.' },
        { t: 'やまださんは学校で日本語を教えています。', r: 'やまだ さん わ がっこう で にほんご お おしえて います。', e: 'Ms Yamada teaches Japanese at a school.' },
        { t: 'すずきさんは毎朝、コーヒーを飲んでいます。', r: 'すずき さん わ まいあさ、 こーひー お のんで います。', e: 'Mr Suzuki drinks coffee every morning.' }
      ],
      mistakes: [
        { wrong: 'ケンさんは店でパンをうります。(to say it is his job)', right: 'ケンさんは店でパンをうっています。', why: 'ます looks ahead or states a tendency. For a job, use ています: it is the state of life he is in.' }
      ],
      patterns: []
    },
    {
      slug: 'mada-teimasen',
      title: 'まだ〜ていません',
      pattern: 'まだ + Verb て-form + いません',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Has not yet: still in the state of not having done it.',
      explanation: `A friend asks whether you have eaten. You have not, and you want to say so in a full sentence, not only a short answer.

You know まだです, "not yet", from chapter 16. It works well as a reply, but it says nothing about what has not happened. The full sentence needs a verb. You might try まだ食べません, but that means "I won't eat yet": a refusal, or a plan, about the future.

What you want is the state of not having eaten, and you already have the shape for states: ています. Its negative is ていません. 食べていません means "I am in the state of not having eaten". Add まだ: まだ食べていません. "I have not eaten yet."

You can now answer もう食べましたか honestly and in full: いいえ、まだ食べていません.`,
      nuance: 'まだ食べません sounds like a decision not to eat. まだ食べていません is only a report that it has not happened. Use ていません whenever you mean "not yet".',
      buildsOn: 'mada',
      bridge: 'まだです was the short answer. The full sentence uses ていません: you are still in the state of not having done it.',
      before: { t: 'いいえ、まだです。', r: 'いいえ、 まだ です。', e: 'No, not yet.' },
      after: { t: 'いいえ、まだ食べていません。', r: 'いいえ、 まだ たべて いません。', e: 'No, I have not eaten yet.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'まだ + Verb て-form + いません', example: 'まだ食べていません。' }
      ],
      examples: [
        { t: 'しゅくだいはまだしていません。', r: 'しゅくだい わ まだ して いません。', e: 'I have not done my homework yet.' },
        { t: 'ケンさんはまだ来ていません。', r: 'けん さん わ まだ きて いません。', e: 'Ken has not come yet.' },
        { t: 'すずきさんはまだ、この本を読んでいません。', r: 'すずき さん わ まだ この ほん お よんで いません。', e: 'Mr Suzuki has not read this book yet.' },
        { t: 'いいえ、まだ見ていません。', r: 'いいえ、 まだ みて いません。', e: 'No, I have not seen it yet.' }
      ],
      mistakes: [
        { wrong: 'いいえ、まだ食べません。', right: 'いいえ、まだ食べていません。', why: 'まだ食べません means you will not eat yet. To say it has not happened so far, use ていません.' }
      ],
      patterns: ['ていません']
    }
  ]
}

export default chapter
