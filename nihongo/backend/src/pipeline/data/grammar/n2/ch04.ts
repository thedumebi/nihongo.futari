import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 4,
  title: 'From where you stand',
  arc: 'You can say what is true, but not whose eyes you are looking through or what yardstick you are measuring with.',
  lessons: [
    {
      slug: 'kara-miru-to',
      title: '〜から見ると / 〜からすると',
      pattern: 'Noun + から見ると / からすると',
      category: 'expression',
      meaningShort: '"Seen from": whose eyes you are looking through.',
      explanation: `A parent and a child can look at the same school and not agree about it. To the parent it is far. To the child it is a bus ride with friends. When you say 遠い on its own, you speak as if there were only one view of the school, and yours is the only one.

You know **から** from N5, the starting point of a movement: 山の上から見ると、町は小さい. "Seen from the top of the hill, the town is small." The hill is where your eyes are. It is a short step to put a person where the hill was. 子どもから見ると、大人は自由だ. "Seen from a child's point of view, adults are free." The starting point of the look is now a person or a side.

This pair shows a shift of job, not a swap of form. In the first sentence から is a real place from which you really look. In the second the look is imaginary, and から names the viewpoint. You will also hear から見れば, a little more argumentative, and から見て, which sits in the middle of a sentence: 私から見て, この計画には問題が多い.

Swap 見る for する and you have **からすると** (or からすれば): 親から見ると、この学校は遠い becomes 親からすると、この学校は遠い. It means the same viewpoint, with no eyes in it, so it cannot describe a real view: 山の上から見ると, never 山の上からすると. 親からすると、子どもの一人旅は心配だ. "For a parent, a child's solo trip is a worry."

Now you can say whose eyes you are looking through, and say that the same thing looks different from another side.`,
      nuance: 'から見ると puts the speaker behind someone else\'s eyes. The noun before it is a person, a group or a side: 親, 子ども, 外国人, 会社. Say it about a thing and you get the literal look: 山の上から見ると. から見れば is a little more argumentative, and から見て is common in the middle of a sentence. からすると is the same viewpoint without the eyes, and is common in speech as well as in writing.',
      buildsOn: 'n5:kara-from',
      bridge: 'から is the starting point of a movement. Here it is the starting point of a look: seen from this person or this side. Also から見れば and から見て.',
      before: { t: '山の上から見ると、町は小さい。', r: 'やま の うえ から みる と、 まち わ ちいさい。', e: 'Seen from the top of the hill, the town is small.' },
      after: { t: '子どもから見ると、大人は自由だ。', r: 'こども から みる と、 おとな わ じゆう だ。', e: 'Seen from a child\'s point of view, adults are free.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a person or side) + から見ると', example: '子どもから見ると' },
        { attachesTo: 'noun', rule: 'から見れば / から見て', example: '親から見れば' },
        { attachesTo: 'noun', rule: 'Noun (a person or side) + からすると / からすれば', example: '親からすると' }
      ],
      examples: [
        { t: '外国人から見ると、日本の電車はとても静かだ。', r: 'がいこくじん から みる と、 にほん の でんしゃ わ とても しずか だ。', e: 'To a foreigner, Japanese trains seem very quiet.' },
        { t: '親から見れば、子どもはいつまでも子どもだ。', r: 'おや から みれば、 こども わ いつまでも こども だ。', e: 'From a parent\'s point of view, a child is a child for ever.' },
        { t: '親からすると、この学校は遠い。', r: 'おや から する と、 この がっこう わ とおい。', e: 'From the parents\' standpoint, this school is far.' },
        { t: '私から見て、この計画には問題が多い。', r: 'わたし から みて、 この けいかく に わ もんだい が おおい。', e: 'As I see it, this plan has many problems.' },
        { t: '親からすると、子どもの一人旅は心配だ。', r: 'おや から する と、 こども の ひとりたび わ しんぱい だ。', e: 'For a parent, a child\'s solo trip is a worry.' }
      ],
      mistakes: [
        { wrong: '子どもから、大人は自由だ。(you mean "from a child\'s point of view")', right: '子どもから見ると、大人は自由だ。', why: 'から alone marks where something starts. To say whose view it is, add 見ると.' },
        { wrong: '山の上からすると、町は小さい。(you are literally looking down from a hill)', right: '山の上から見ると、町は小さい。', why: 'A real look from a real place needs 見る. からすると is for a standpoint.' }
      ],
      patterns: ['親から見ると', '子どもから見ると', 'から見れば', 'から見て', 'からすると', 'からすれば']
    },
    {
      slug: 'kara-suru-to-clue',
      title: '〜からすると (judging from)',
      pattern: 'Noun + からすると',
      category: 'expression',
      meaningShort: '"Judging from": a clue that leads to a conclusion.',
      explanation: `You hear footsteps on the stairs, and you are sure it is your brother. Nobody has told you. You have a sound, and from the sound you reach a conclusion. You want to say so, and a person's point of view is not what you mean.

You know からすると from the start of this chapter, where it follows a person: 親からすると、この学校は遠い. "From the parents' standpoint, this school is far." This pair shows a shift of job, not a swap of form. The noun before からすると can also be a clue instead of a person, and then the sentence says "from this, I judge that". あの話し方からすると、彼は東京の人ではない. "Judging from the way he talks, he is not from Tokyo."

A clue is something you can observe: a sound, a look, a way of speaking, a photograph. After it comes a conclusion, usually a guess, so you often find ようだ, らしい, だろう or はずだ at the end. The conclusion is yours, based on the clue.

Now you can reason from what you see and hear, and say how you got there.`,
      nuance: 'The noun is a clue, and the sentence is a judgement, normally a guess. If the noun is a person and what follows is that person\'s opinion, you are back to the viewpoint use. The two uses share a form, and the noun tells you which is meant.',
      buildsOn: 'kara-miru-to',
      bridge: 'The starting point can be a clue instead of a person: from this, I judge that.',
      before: { t: '親からすると、この学校は遠い。', r: 'おや から する と、 この がっこう わ とおい。', e: 'From the parents\' standpoint, this school is far.' },
      after: { t: 'あの話し方からすると、彼は東京の人ではない。', r: 'あの はなしかた から する と、 かれ わ とうきょう の ひと で わ ない。', e: 'Judging from the way he talks, he is not from Tokyo.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a clue) + からすると + conclusion', example: '話し方からすると' }
      ],
      examples: [
        { t: '空の色からすると、明日は雨だろう。', r: 'そら の いろ から する と、 あした わ あめ だろう。', e: 'Judging from the colour of the sky, it will probably rain tomorrow.' },
        { t: '足音からすると、だれかが二階にいるようだ。', r: 'あしおと から する と、 だれか が にかい に いる よう だ。', e: 'Judging from the footsteps, somebody seems to be upstairs.' },
        { t: 'この写真からすると、昔はここに川があったらしい。', r: 'この しゃしん から する と、 むかし わ ここ に かわ が あった らしい。', e: 'Judging from this photo, there seems to have been a river here once.' },
        { t: '彼女の表情からすると、試験はうまくいったようだ。', r: 'かのじょ の ひょうじょう から する と、 しけん わ うまく いった よう だ。', e: 'Judging from the look on her face, the exam seems to have gone well.' }
      ],
      mistakes: [
        { wrong: 'ケンからすると、ケンは東京の人ではない。(you are judging from how Ken talks)', right: 'ケンの話し方からすると、ケンは東京の人ではない。', why: 'A person before からすると is a standpoint. To judge from a clue, name the clue.' },
        { wrong: '話すからすると、彼は東京の人ではない。', right: '話し方からすると、彼は東京の人ではない。', why: 'からすると follows a noun. Turn the verb into a noun first.' }
      ],
      patterns: []
    },
    {
      slug: 'kara-iu-to',
      title: '〜から言うと / 〜から言えば',
      pattern: 'Noun (a position or an aspect) + から言うと / から言えば',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Speaking from": giving a view from a position or an aspect.',
      explanation: `You are in a meeting, and you have been asked about the new contract. You do not want to say how the contract looks to you. You want to speak from a position: as a lawyer, as the company, as someone who has seen it before. The position is the frame, and what you say sits inside it.

You know からすると from earlier in this chapter, where the noun is a person or a clue: 親からすると、この学校は遠い. **から言うと** takes the position or the aspect and speaks from it. 親の立場から言うと、この学校は遠い. "Speaking from a parent's standpoint, this school is far." The verb is 言う, to say, so the stress is on what is said, not on what is seen. から言えば is also common, with the same meaning.

One catch: it takes a position or an aspect, never a person directly. You cannot say 親から言うと. You need the position of the person: 親の立場から言うと. Other nouns that go well are 経験 (experience), 安全の面 (the safety side), 法律の立場 (the legal standpoint).

Now you can give a view from a position, and name the position.`,
      nuance: 'The noun before から言うと is a standpoint, such as 立場, 面, 点, 経験. A bare person does not fit. Use の立場 with a person. It is common in formal speech and in writing, and から言えば is also used with the same sense.',
      buildsOn: 'kara-miru-to',
      bridge: 'Speaking from a standpoint. One catch: it takes a position or an aspect, never a person directly.',
      before: { t: '親からすると、この学校は遠い。', r: 'おや から する と、 この がっこう わ とおい。', e: 'From the parents\' standpoint, this school is far.' },
      after: { t: '親の立場から言うと、この学校は遠い。', r: 'おや の たちば から いう と、 この がっこう わ とおい。', e: 'Speaking from a parent\'s standpoint, this school is far.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a position or aspect) + から言うと / から言えば', example: '立場から言うと' }
      ],
      examples: [
        { t: '法律の立場から言うと、問題はない。', r: 'ほうりつ の たちば から いう と、 もんだい わ ない。', e: 'Speaking from the legal standpoint, there is no problem.' },
        { t: '経験から言うと、早めに準備しておくべきだ。', r: 'けいけん から いう と、 はやめ に じゅんび して おく べき だ。', e: 'Speaking from experience, you ought to prepare early.' },
        { t: '安全の面から言えば、この橋は危ない。', r: 'あんぜん の めん から いえば、 この はし わ あぶない。', e: 'From a safety point of view, this bridge is dangerous.' },
        { t: '会社の立場から言うと、今は新しい社員を増やせない。', r: 'かいしゃ の たちば から いう と、 いま わ あたらしい しゃいん お ふやせない。', e: 'Speaking from the company\'s standpoint, we cannot add new staff now.' }
      ],
      mistakes: [
        { wrong: '親から言うと、この学校は遠い。', right: '親の立場から言うと、この学校は遠い。', why: 'から言うと does not take a person directly. Name the position: 親の立場.' }
      ],
      patterns: ['から言うと', 'から言えば']
    },
    {
      slug: 'jou',
      title: '〜上 (じょう) / 〜の上では',
      pattern: 'Noun + 上 (じょう) / の上では',
      category: 'expression',
      register: 'written',
      meaningShort: '"From the standpoint of": a field or a rule, in one syllable.',
      explanation: `You are reading a legal notice. It says 法律上、問題はない. There is no から, no 言う, nothing that looks like the phrases you have been collecting. There is a noun, and a single character after it, and a comma.

You know から言うと from earlier in this chapter: 法律の立場から言うと、問題はない. "Speaking from the legal standpoint, there is no problem." Written Japanese has a compressed form of the same idea. Stick **上** on the noun, read じょう, and it means "from the standpoint of" or "as far as that field goes". 法律上、問題はない. "Legally, there is no problem." The long phrase has been squeezed into one syllable.

The noun is a field or a framework: 法律, 規則, 安全, 立場, 仕事. After it comes a statement that is true in that field. 規則上、ここに車を止めることはできない. The result sounds written and formal. In a notice, a contract or a news report you will find it constantly.

Put は after it and you set paper against reality: 計算上は間に合う, or as a separate word read うえ, 計算の上では間に合う. The second half usually says what really happened: 地図の上では近いが、実際に歩くと遠い.

Now you can say "legally", "by the rules" or "for safety reasons" in one short word, set paper against reality, and read it in print.`,
      nuance: '上 here is read じょう, not うえ. It attaches to nouns of a field or a framework. It does not attach to a person: 親上 is not a word. With の and は, 上 is read うえ and sets paper against reality: 地図の上では.',
      buildsOn: 'kara-iu-to',
      bridge: 'から言うと squeezed into one syllable. Stick 上 on a noun and it means "from the standpoint of". Written and formal.',
      before: { t: '法律の立場から言うと、問題はない。', r: 'ほうりつ の たちば から いう と、 もんだい わ ない。', e: 'Speaking from the legal standpoint, there is no problem.' },
      after: { t: '法律上、問題はない。', r: 'ほうりつ じょう、 もんだい わ ない。', e: 'Legally, there is no problem.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a field) + 上 (じょう)', example: '法律上' },
        { attachesTo: 'noun', rule: 'Noun + の上では (read うえ): on paper', example: '地図の上では' }
      ],
      examples: [
        { t: '規則上、ここに車を止めることはできない。', r: 'きそく じょう、 ここ に くるま お とめる こと わ できない。', e: 'By the rules, you cannot park a car here.' },
        { t: '立場上、私は何も言えない。', r: 'たちば じょう、 わたし わ なにも いえない。', e: 'Given my position, I cannot say anything.' },
        { t: '仕事上、毎日たくさんの人に会う。', r: 'しごと じょう、 まいにち たくさん の ひと に あう。', e: 'For work, I meet a lot of people every day.' },
        { t: '地図の上では近いが、実際に歩くと遠い。', r: 'ちず の うえ で わ ちかい が、 じっさい に あるく と とおい。', e: 'It is close on the map, but far when you actually walk.' },
        { t: 'カレンダーの上では、もう春だ。', r: 'かれんだー の うえ で わ、 もう はる だ。', e: 'On the calendar, it is already spring.' }
      ],
      mistakes: [
        { wrong: '親上、この学校は遠い。(from the parents\' side)', right: '親の立場から言うと、この学校は遠い。', why: '上 follows a field or a framework, not a person. For a person, name the standpoint.' },
        { wrong: '地図の上近いが、実際に歩くと遠い。', right: '地図の上では近いが、実際に歩くと遠い。', why: 'の上 needs は after it to set up the contrast with reality.' }
      ],
      patterns: ['上、', 'の上では']
    },
    {
      slug: 'ni-shitara',
      title: '〜にしたら / 〜にすれば',
      pattern: 'Noun (a person) + にしたら / にすれば',
      category: 'expression',
      meaningShort: '"From where they stand": guessing how something feels to someone else.',
      explanation: `Your friend moved house when she was ten. As an adult you know why it happened, and it was a good decision. But you can still picture how it felt to a ten-year-old: new school, new faces, the old street gone. You want to say that, and you want to say it as a guess about how it was for the child.

You know **にとって** from N3, which states what something is to someone: 子どもにとって、引っ越しは大きな事件だ. "For a child, moving house is a big event." It is a plain statement of the effect. **にしたら** steps into their shoes and guesses how it feels. 子どもにしたら、引っ越しは大きな事件だろう. "For a child, moving house must be a big event." There is a stronger feeling of imagining, so the sentence often ends in だろう or に違いない. にすれば is the ば form and means the same.

Because it is a guess about another person, you do not use it about yourself. 私にしたら sounds as if you were stepping out of your own shoes. A person comes before it, and so does a group: 親, 客, 会社.

Now you can say how a thing looks from inside someone else's life, and let the guess show.`,
      nuance: 'にしたら and にすれば are for a person other than the speaker. They guess at a feeling, so the end of the sentence is often だろう or に違いない. For a plain statement about the speaker, use にとって.',
      buildsOn: 'n3:ni-totte',
      bridge: 'にとって states what something is to someone. にしたら steps into their shoes and guesses how it feels, so you do not use it about yourself.',
      before: { t: '子どもにとって、引っ越しは大きな事件だ。', r: 'こども に とって、 ひっこし わ おおきな じけん だ。', e: 'For a child, moving house is a big event.' },
      after: { t: '子どもにしたら、引っ越しは大きな事件だろう。', r: 'こども に したら、 ひっこし わ おおきな じけん だろう。', e: 'For a child, moving house must be a big event.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a person) + にしたら / にすれば', example: '親にしたら' }
      ],
      examples: [
        { t: '親にしたら、子どもの一人暮らしは心配だろう。', r: 'おや に したら、 こども の ひとりぐらし わ しんぱい だろう。', e: 'For a parent, a child living alone must be a worry.' },
        { t: '客にすれば、少しでも安いのがうれしい。', r: 'きゃく に すれば、 すこし でも やすい の が うれしい。', e: 'For a customer, even a little cheaper is welcome.' },
        { t: '会社にしたら、大事な社員が辞めるのは困るだろう。', r: 'かいしゃ に したら、 だいじな しゃいん が やめる の わ こまる だろう。', e: 'For a company, it must be a blow when a valued employee leaves.' },
        { t: '子どもにすれば、親の話は長く聞こえる。', r: 'こども に すれば、 おや の はなし わ ながく きこえる。', e: 'To a child, a parent\'s talk sounds long.' }
      ],
      mistakes: [
        { wrong: '私にしたら、日本語は難しい。(about yourself)', right: '私にとって、日本語は難しい。', why: 'にしたら guesses how another person feels. To say what something is to you, use にとって.' }
      ],
      patterns: ['にしたら', 'にすれば']
    }
  ]
}

export default chapter
