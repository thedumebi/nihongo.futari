import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 7,
  title: 'Looks, sounds, seems',
  arc: 'You can say something is tasty, but not that it looks tasty, and you can\'t yet pass on what you heard.',
  lessons: [
    {
      slug: 'sou-appearance',
      title: '〜そうだ (looks ..., adjectives)',
      pattern: 'い-adjective (without い) / な-adjective + そうだ',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Looks ...": a judgement from appearance, before you have checked.',
      explanation: `You are standing in front of a cake shop. The cake in the window looks wonderful, but you have not tasted it. このケーキはおいしいです would claim a fact you cannot know yet.

You already know おいしいです from N5: the い-adjective states a fact. To say how it looks, drop the final い and add **そう**: おいしい becomes おいしそう. このケーキはおいしそうです. "This cake looks tasty." You are judging by what you can see, before you have checked.

The な-adjectives are even easier. Keep the whole word and add そう: 元気そう, "looks well". The one oddity is いい, which becomes よさそう, because it is secretly よい.

Now you can react to what you see, which is most of everyday small talk. The next lessons build the negative and then use the same そう on verbs.`,
      nuance: 'Do not use it for what is plain to see. かわいそう means "pitiable", not "looks cute", and きれいそう is rarely said. Treat these as warnings, not as patterns to copy.',
      buildsOn: 'n5:i-adjective',
      bridge: 'Drop the い (or the な) and add そう. You are judging by looking, before you have checked. いい becomes よさそう.',
      before: { t: 'このケーキはおいしいです。', r: 'この けーき わ おいしい です。', e: 'This cake is tasty.' },
      after: { t: 'このケーキはおいしそうです。', r: 'この けーき わ おいしそう です。', e: 'This cake looks tasty.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective minus い + そうだ', example: 'おいしい → おいしそう' },
        { attachesTo: 'i-adj', rule: 'いい → よさそう', example: 'いい → よさそう' },
        { attachesTo: 'na-adj', rule: 'な-adjective + そうだ', example: '元気 → 元気そう' }
      ],
      examples: [
        { t: 'この本はおもしろそうです。', r: 'この ほん わ おもしろそう です。', e: 'This book looks interesting.' },
        { t: 'このかばんは重そうです。', r: 'この かばん わ おもそう です。', e: 'This bag looks heavy.' },
        { t: 'マリアさんは元気そうです。', r: 'まりあ さん わ げんき そう です。', e: 'Maria looks well.' },
        { t: 'このくつはよさそうです。', r: 'この くつ わ よさそう です。', e: 'These shoes look good.' }
      ],
      mistakes: [
        { wrong: 'このケーキはおいしいです。(you have only seen it in the shop window)', right: 'このケーキはおいしそうです。', why: 'おいしいです states a fact you know. From the look alone, say おいしそう.' },
        { wrong: 'このくつはいいそうです。(you are looking at them in the shop)', right: 'このくつはよさそうです。', why: 'いい changes to よさそう before そう.' }
      ],
      patterns: ['おいしそう', 'おもしろそう', 'おもそう', '元気そう', 'よさそう']
    },
    {
      slug: 'nasa-sou',
      title: '〜なさそうだ',
      pattern: 'い-adjective (negative) / なさそう',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Does not look ...": the negative of looks-like.',
      explanation: `The cake in the next window is dry and grey. You do not want to say that it looks tasty, and you cannot say that it is not tasty, because you have not tried it. You want "it doesn't look tasty."

You already know おいしそう: the い is dropped and そう added. Now begin with the negative, おいしくない. ない is shaped like an い-adjective, so the same rule applies to it: drop the い and add そう. But the result, おいしくなそう, is awkward, so Japanese adds an extra **さ**: おいしくなさそう. This is the same small repair that turned いい into よさそう.

The same works for な-adjectives with じゃ: 元気じゃなさそう, "does not look well".

Now you can say that something does not look good, without claiming a fact.`,
      buildsOn: 'sou-appearance',
      bridge: 'The negative. ない becomes なさそう, with an extra さ, as いい became よさそう.',
      before: { t: 'このケーキはおいしそうです。', r: 'この けーき わ おいしそう です。', e: 'This cake looks tasty.' },
      after: { t: 'このケーキはおいしくなさそうです。', r: 'この けーき わ おいしく なさそう です。', e: 'This cake does not look tasty.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: くない → くなさそう', example: 'おいしくなさそう' },
        { attachesTo: 'na-adj', rule: 'な-adjective: じゃない → じゃなさそう', example: '元気じゃなさそう' }
      ],
      examples: [
        { t: 'この本はおもしろくなさそうです。', r: 'この ほん わ おもしろく なさそう です。', e: 'This book does not look interesting.' },
        { t: 'マリアさんは元気じゃなさそうです。', r: 'まりあ さん わ げんき じゃ なさそう です。', e: 'Maria does not look well.' },
        { t: 'このかばんは重くなさそうです。', r: 'この かばん わ おもく なさそう です。', e: 'This bag does not look heavy.' },
        { t: 'あの店は高くなさそうです。', r: 'あの みせ わ たかく なさそう です。', e: 'That shop does not look expensive.' }
      ],
      mistakes: [
        { wrong: 'このケーキはおいしそうです。(you can see it is dry and plain)', right: 'このケーキはおいしくなさそうです。', why: 'おいしそう says it looks tasty. For the opposite look, build the negative first.' },
        { wrong: 'このケーキはおいしくそうです。', right: 'このケーキはおいしくなさそうです。', why: 'You cannot add そう to く. Keep ない, turn it into なさそう.' }
      ],
      patterns: ['なさそう']
    },
    {
      slug: 'sou-appearance-verb',
      title: '〜そうだ (looks about to, verbs)',
      pattern: 'Verb ます-stem + そうだ',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Looks as if it is about to": reading the signs of what comes next.',
      explanation: `You look out of the window. The sky is dark, and the wind is getting up. Nothing has happened yet, but you can see what is coming.

You already know おいしそう: the adjective loses its い and そう is added, to say how something looks. A verb can take the same そう. Put it on the ます-stem, the part before ます: 降ります becomes 降りそう. 雨が降りそうです. "It looks as if it is going to rain." Where the adjective judged how something is, the verb reads the signs of what is about to happen.

It works on any verb that can show signs. 来る becomes 来そう, なる becomes なりそう, and こわれる becomes こわれそう.

Now you can predict what you can see coming. The next lessons give this そう a negative, and then show a different そう that you will hear in the same words.`,
      buildsOn: 'sou-appearance',
      bridge: 'The same そう goes on a verb\'s ます-stem. Now it reads the signs of what is about to happen.',
      before: { t: '雨が降ります。', r: 'あめ が ふります。', e: 'It rains.' },
      after: { t: '雨が降りそうです。', r: 'あめ が ふりそう です。', e: 'It looks like rain.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + そうだ', example: '降ります → 降りそう' }
      ],
      examples: [
        { t: 'ケーキが落ちそうです。', r: 'けーき が おちそう です。', e: 'The cake looks as if it will fall.' },
        { t: '今日は遅くなりそうです。', r: 'きょう わ おそく なりそう です。', e: 'It looks as if I will be late today.' },
        { t: 'バスが来そうです。', r: 'ばす が きそう です。', e: 'The bus looks as if it is coming.' },
        { t: 'ケンは今にも泣きそうです。', r: 'けん わ いま にも なきそう です。', e: 'Ken looks about to cry.' }
      ],
      mistakes: [
        { wrong: '雨が降ります。(the sky is dark, but no rain yet)', right: '雨が降りそうです。', why: '降ります says it rains. For the signs that it is about to, put そう on the stem.' },
        { wrong: '雨が降ますそうです。', right: '雨が降りそうです。', why: 'Take ます off completely. It is the stem that joins そう.' }
      ],
      patterns: ['ふりそう', 'なりそう', 'きそう']
    },
    {
      slug: 'sou-mo-nai',
      title: '〜そうもない',
      pattern: 'Verb ます-stem + そうもない / そうにない',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"Does not look as if it will": no sign of it happening.',
      explanation: `You are waiting at the bus stop, and the bus is very late. You want to say that it does not look as if it will come. バスが来そうです says the opposite, and that is the wrong way round.

You already know バスが来そうです. A verb has two negatives. Put なさそう on its ない-form, as with adjectives: 来なさそう, "does not look as if it will come". Or keep the stem and そう, and make the end negative: **そうもない** or **そうにない**. バスが来そうもありません. This one is stronger: there is no sign of it at all.

そうもない and そうにない mean the same. Use either.

Now you can say that something does not look as if it will happen. Together with the last lesson, you can read signs both ways.`,
      buildsOn: 'sou-appearance-verb',
      bridge: 'The verb side has its own negative: そうもない or そうにない. There is no sign of it happening.',
      before: { t: 'バスが来そうです。', r: 'ばす が きそう です。', e: 'The bus looks as if it is coming.' },
      after: { t: 'バスが来そうもありません。', r: 'ばす が きそう も ありません。', e: 'The bus does not look as if it will come.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'ます-stem + そうもない / そうにない', example: 'きそうもない' }
      ],
      examples: [
        { t: 'バスは来そうもありません。', r: 'ばす わ きそう も ありません。', e: 'The bus does not look as if it will come.' },
        { t: 'ケンは来そうにありません。', r: 'けん わ きそう に ありません。', e: 'Ken does not look like coming.' },
        { t: 'この電車は来そうもない。', r: 'この でんしゃ わ きそう も ない。', e: 'This train does not look as if it will come.' },
        { t: 'マリアはまだ寝そうにありません。', r: 'まりあ わ まだ ねそう に ありません。', e: 'Maria does not look like going to bed yet.' }
      ],
      mistakes: [
        { wrong: '雨がやみなさそうです。(it keeps pouring)', right: '雨がやみそうもありません。', why: 'なさそう goes on a ない-form (やまなさそう), never on the stem. For no sign at all, stem + そうもない.' }
      ],
      patterns: ['そうもない', 'そうもありません', 'そうにない', 'そうにありません', 'そう も ありません']
    },
    {
      slug: 'sou-hearsay',
      title: '〜そうだ (hearsay)',
      pattern: 'Plain form + そうだ',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"I hear that ...": passing on what you were told.',
      explanation: `A friend phones and says it is going to rain tomorrow. When you tell your family, you want it clear that you did not see the clouds yourself. You are only passing it on.

You already know 雨が降りそうです: the ます-stem and そう, what you can see. It is easy to mix up with the second そうだ, because the written word is the same. Put the whole plain form in front instead, and the meaning flips to "I hear that": 雨が降るそうです. "I hear it is going to rain."

The join decides it. After a ます-stem, そう is what you see. After a complete plain form (降る, 高い, 学生だ), そうだ is what you were told. Nouns and な-adjectives keep the だ: 学生だそうです, 元気だそうです.

Now you can pass on news without owning it. The next lesson names where the news came from.`,
      nuance: 'Pure hearsay takes no responsibility for whether it is true. That is why it is neutral for news, rumours and what someone said to you.',
      buildsOn: 'sou-appearance-verb',
      bridge: 'Same そうだ, different join. After a ます-stem it is what you see. After a complete plain form it is what you were told.',
      before: { t: '雨が降りそうです。', r: 'あめ が ふりそう です。', e: 'It looks like rain.' },
      after: { t: '雨が降るそうです。', r: 'あめ が ふる そう です。', e: 'I hear it will rain.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + そうだ', example: '降るそうです' },
        { attachesTo: 'i-adj', rule: 'い-adjective + そうだ', example: '安いそうです' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + だそうだ', example: '学生だそうです' }
      ],
      examples: [
        { t: 'ケンは来月、日本に行くそうです。', r: 'けん わ らいげつ、 にほん に いく そう です。', e: 'I hear Ken is going to Japan next month.' },
        { t: 'あの店は安いそうです。', r: 'あの みせ わ やすい そう です。', e: 'I hear that shop is cheap.' },
        { t: 'マリアは先週、病気だったそうです。', r: 'まりあ わ せんしゅう、 びょうき だった そう です。', e: 'I hear Maria was ill last week.' },
        { t: 'すずきさんは元気だそうです。', r: 'すずき さん わ げんき だ そう です。', e: 'I hear Mr Suzuki is well.' }
      ],
      mistakes: [
        { wrong: '雨が降るそうです。(you can see dark clouds)', right: '雨が降りそうです。', why: 'After the dictionary form, そうです means "I hear". What you see goes on the ます-stem.' },
        { wrong: 'あの人は学生そうです。(a friend told you)', right: 'あの人は学生だそうです。', why: 'Hearsay keeps the plain form whole, だ included.' }
      ],
      patterns: ['るそうです', 'たそうです', 'いそうです', 'だそうです']
    },
    {
      slug: 'ni-yoru-to',
      title: '〜によると',
      pattern: 'Source + によると',
      category: 'expression',
      register: 'polite',
      meaningShort: '"According to ...": naming where the news came from.',
      explanation: `You tell someone that it is going to rain tomorrow, and they ask how you know. 雨が降るそうです is correct, but it does not say who said it.

You already know 雨が降るそうです: you are passing something on. To name where it came from, put the source at the front and **によると** after it. ニュースによると、雨が降るそうです. "According to the news, it will rain." The source can be a person, a programme or a paper.

によると and そうだ work as a pair. によると opens the sentence and says where the report came from, and そうだ closes it and says it is a report. The comma after によると is usual.

Now you can say what you heard and from whom. This is the safe way to pass on facts you are not sure about.`,
      buildsOn: 'sou-hearsay',
      bridge: 'If you are passing something on, you can name where it came from. によると opens the sentence, そうだ closes it.',
      before: { t: '雨が降るそうです。', r: 'あめ が ふる そう です。', e: 'I hear it will rain.' },
      after: { t: 'ニュースによると、雨が降るそうです。', r: 'にゅーす に よる と、 あめ が ふる そう です。', e: 'According to the news, it will rain.' },
      formations: [
        { attachesTo: 'noun', rule: 'Source + によると、... plain form + そうだ', example: 'ニュースによると、...そうです。' }
      ],
      examples: [
        { t: 'ケンによると、あの店は安いそうです。', r: 'けん に よる と、 あの みせ わ やすい そう です。', e: 'According to Ken, that shop is cheap.' },
        { t: '先生によると、試験は来週だそうです。', r: 'せんせい に よる と、 しけん わ らいしゅう だ そう です。', e: 'According to the teacher, the exam is next week.' },
        { t: '友だちによると、マリアは先月、日本に来たそうです。', r: 'ともだち に よる と、 まりあ わ せんげつ、 にほん に きた そう です。', e: 'According to a friend, Maria came to Japan last month.' },
        { t: 'ニュースによると、昨日は雪だったそうです。', r: 'にゅーす に よる と、 きのう わ ゆき だった そう です。', e: 'According to the news, it snowed yesterday.' }
      ],
      mistakes: [
        { wrong: 'ニュースによると、雨が降りそうです。', right: 'ニュースによると、雨が降るそうです。', why: 'Naming a source means passing on a report, so the sentence ends in hearsay そうだ and not in the ます-stem そう.' },
        { wrong: 'ニュースによると、私は雨だと思います。', right: 'ニュースによると、雨が降るそうです。', why: 'によると reports what the source says. Your own opinion does not fit in it.' }
      ],
      patterns: ['によると', 'に よる と']
    },
    {
      slug: 'you-da',
      title: '〜ようだ',
      pattern: 'Plain form / Noun の / な-adjective な + ようだ',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"It seems": a conclusion reached from evidence.',
      explanation: `You arrive at the office and the lights are off. The desks are empty and the coats are gone. You do not see Mr Suzuki, and you work out that he has left.

You already know そう on an adjective: a first impression, formed by looking. すずきさんは忙しそうです is how he appears. **ようだ** goes a step further. It is a conclusion you reached from evidence: すずきさんは先に帰ったようです. "It seems that Mr Suzuki has gone home."

You can point at the evidence, and that is the difference. そう looks, ようだ concludes. It joins the plain form directly. Like はず, it takes の after a noun and な after a な-adjective: 病気のようです, しずかなようです.

Now you can draw conclusions about what has already happened, as well as what you see. The next lessons give ようだ a casual twin and a second job.`,
      buildsOn: 'sou-appearance',
      bridge: 'そう is a first impression. ようだ is a conclusion you reached from evidence. Like はず, it takes の after a noun and な after a な-adjective.',
      before: { t: 'すずきさんは忙しそうです。', r: 'すずき さん わ いそがしそう です。', e: 'Mr Suzuki looks busy.' },
      after: { t: 'すずきさんは忙しいようです。', r: 'すずき さん わ いそがしい よう です。', e: 'It seems Mr Suzuki is busy.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ようだ', example: '帰ったようです' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ようだ', example: '忙しいようです' },
        { attachesTo: 'noun', rule: 'Noun + の + ようだ', example: '病気のようです' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + ようだ', example: 'しずかなようです' }
      ],
      examples: [
        { t: 'だれもいないようです。', r: 'だれ も いない よう です。', e: 'It seems that no one is here.' },
        { t: 'マリアさんは病気のようです。', r: 'まりあ さん わ びょうき の よう です。', e: 'It seems Maria is ill.' },
        { t: 'この道はしずかなようです。', r: 'この みち わ しずか な よう です。', e: 'This road seems quiet.' },
        { t: 'ケンはもう帰ったようです。', r: 'けん わ もう かえった よう です。', e: 'It seems Ken has already gone home.' }
      ],
      mistakes: [
        { wrong: 'すずきさんは先に帰りそうです。(the desk is empty and the coat is gone)', right: 'すずきさんは先に帰ったようです。', why: 'そう reads signs of what is about to happen. To conclude from evidence about what has happened, use ようだ.' },
        { wrong: 'マリアさんは病気なようです。', right: 'マリアさんは病気のようです。', why: 'ようだ takes の after a noun. Only a な-adjective takes な.' }
      ],
      patterns: ['ようです', 'ようだ']
    },
    {
      slug: 'mitai',
      title: '〜みたい',
      pattern: 'Plain form / Noun + みたい',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: '"Seems": the casual ようだ.',
      explanation: `You are talking to a friend, and you want to say that Mr Suzuki seems to have gone home. すずきさんは先に帰ったようです sounds careful, like a report.

You already know ようだ from the last lesson: a conclusion from evidence, which takes の after a noun. In casual talk, most people reach for **みたい** instead. すずきさんは先に帰ったみたい. It means the same, and it is lighter and more spoken.

The big difference is in how it joins. After a verb or an い-adjective it attaches in the same way. After a noun it joins straight on, with no の: 病気みたい, 雨みたい. After a な-adjective it also joins directly, with no な: しずかみたい.

Now you can draw conclusions in the way friends do. Add です, and it is still fine with people you know a little.`,
      nuance: 'In careful writing and formal talk, ようだ is expected. みたい is for everyday speech.',
      buildsOn: 'you-da',
      bridge: 'The casual ようだ. It joins straight onto a noun, with no の.',
      before: { t: 'すずきさんは病気のようです。', r: 'すずき さん わ びょうき の よう です。', e: 'It seems Mr Suzuki is ill.' },
      after: { t: 'すずきさんは病気みたいです。', r: 'すずき さん わ びょうき みたい です。', e: 'It seems Mr Suzuki is ill.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + みたい', example: '帰ったみたい' },
        { attachesTo: 'i-adj', rule: 'い-adjective + みたい', example: '忙しいみたい' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + みたい (no の, no な)', example: '病気みたい' }
      ],
      examples: [
        { t: 'すずきさんは先に帰ったみたい。', r: 'すずき さん わ さき に かえった みたい。', e: 'It seems Mr Suzuki has gone home already.' },
        { t: 'あしたは雨みたいです。', r: 'あした わ あめ みたい です。', e: 'It seems it will rain tomorrow.' },
        { t: 'ケンは寝ているみたい。', r: 'けん わ ねて いる みたい。', e: 'Ken seems to be asleep.' },
        { t: 'この店はしずかみたいです。', r: 'この みせ わ しずか みたい です。', e: 'This shop seems quiet.' }
      ],
      mistakes: [
        { wrong: 'すずきさんは病気のみたいです。', right: 'すずきさんは病気みたいです。', why: 'ようだ needs の, but みたい joins a noun directly.' },
        { wrong: 'すずきさんは病気なみたいです。', right: 'すずきさんは病気みたいです。', why: 'Nothing sits between the noun and みたい. Only ようだ adds の or な.' }
      ],
      patterns: ['病気みたい', '雨みたい', 'たみたい', 'いるみたい', 'しずかみたい']
    },
    {
      slug: 'no-you-na',
      title: '〜のような / 〜のように (like)',
      pattern: 'Noun の + ような / ように',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Like": one thing is like another.',
      explanation: `A friend tells you how she met her husband, and it sounds too good to be true. You want to say it is like a dream. 夢です would claim it is one.

You already know ようだ: "it seems". It can say one thing is like another: その話は夢のようです. "That story is like a dream." Now you need it inside a sentence. ようだ bends like a な-adjective. Before a noun it becomes **ような**: 夢のような話. Before a verb or an adjective it becomes **ように**: 子どものように笑う.

So それは夢のような話です means "That is a dreamlike story". The みたい pair works the same way: みたいな before a noun and みたいに before a verb, with no の: 夢みたいな話, 子どもみたいに笑う.

Now you can compare things, which is how most descriptions and stories get their colour.`,
      buildsOn: 'you-da',
      bridge: 'ようだ can also say one thing is like another. It bends like a な-adjective: ような before a noun, ように before a verb or adjective. みたいな and みたいに are the casual pair.',
      before: { t: 'その話は夢のようです。', r: 'その はなし わ ゆめ の よう です。', e: 'That story is like a dream.' },
      after: { t: 'それは夢のような話です。', r: 'それ わ ゆめ の よう な はなし です。', e: 'That is a dreamlike story.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + の + ような + noun', example: '夢のような話' },
        { attachesTo: 'noun', rule: 'Noun + の + ように + verb / adjective', example: '子どものように笑う' },
        { attachesTo: 'noun', rule: 'Noun + みたいな / みたいに', example: '夢みたいな話' }
      ],
      examples: [
        { t: 'これは雪のような花です。', r: 'これ わ ゆき の よう な はな です。', e: 'This is a flower like snow.' },
        { t: 'ケンは子どものように泣きました。', r: 'けん わ こども の よう に なきました。', e: 'Ken cried like a child.' },
        { t: 'マリアは日本人みたいに日本語を話します。', r: 'まりあ わ にほんじん みたい に にほんご お はなします。', e: 'Maria speaks Japanese like a Japanese person.' },
        { t: '今日は夏のように暑いです。', r: 'きょう わ なつ の よう に あつい です。', e: 'Today is as hot as summer.' }
      ],
      mistakes: [
        { wrong: 'それは夢のようです話です。', right: 'それは夢のような話です。', why: 'Before a noun, ようです changes to ような. ようです is for ending a sentence.' },
        { wrong: 'ケンは子どものような泣きました。', right: 'ケンは子どものように泣きました。', why: 'Before a verb, use ように. ような only sits before a noun.' }
      ],
      patterns: ['のような', 'のように', 'みたいな', 'みたいに']
    },
    {
      slug: 'rashii',
      title: '〜らしい',
      pattern: 'Plain form / Noun + らしい',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: '"I gather": your reading of what you have heard or read.',
      explanation: `People at work keep mentioning Mr Suzuki and a wedding. Nobody has told you outright, but you have put it together. You want to pass it on without swearing that it is true.

You already know けっこんするそうです: そうだ passes a report on exactly as you received it. Now use **らしい**: すずきさんはけっこんするらしいです. "I gather Mr Suzuki is getting married." Here the sentence is your own reading of what you have heard or read, and it commits you less than そうだ does.

らしい joins the plain form, and a noun joins it directly, with no の and no だ: 雨らしい. It behaves like an い-adjective, so it ends in らしい or らしいです.

Now you can pass on news with a little distance. 〜らしい has another use, "typical of", which belongs to a later level.`,
      nuance: 'Only the hearsay use is taught here. The "typical of" use, as in 春らしい, is a different matter and comes later.',
      buildsOn: 'sou-hearsay',
      bridge: 'そうだ passes a report on as you got it. らしい is your own reading of what you have heard or read, and it commits you less.',
      before: { t: 'すずきさんはけっこんするそうです。', r: 'すずき さん わ けっこん する そう です。', e: 'I hear Mr Suzuki is getting married.' },
      after: { t: 'すずきさんはけっこんするらしいです。', r: 'すずき さん わ けっこん する らしい です。', e: 'I gather Mr Suzuki is getting married.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + らしい', example: '行くらしい' },
        { attachesTo: 'i-adj', rule: 'い-adjective + らしい', example: '安いらしい' },
        { attachesTo: 'noun-na-adj', rule: 'Noun / な-adjective + らしい (no だ, no の)', example: '雨らしい' }
      ],
      examples: [
        { t: 'ケンは日本に行くらしいです。', r: 'けん わ にほん に いく らしい です。', e: 'I gather Ken is going to Japan.' },
        { t: 'あの店は安いらしいです。', r: 'あの みせ わ やすい らしい です。', e: 'I gather that shop is cheap.' },
        { t: 'マリアは来ないらしいです。', r: 'まりあ わ こない らしい です。', e: 'I gather Maria is not coming.' },
        { t: '明日は雨らしいです。', r: 'あした わ あめ らしい です。', e: 'I gather it will rain tomorrow.' },
        { t: 'マリアさんは先週、日本に来たらしいです。', r: 'まりあ さん わ せんしゅう、 にほん に きた らしい です。', e: 'I gather Maria came to Japan last week.' }
      ],
      mistakes: [
        { wrong: 'すずきさんはけっこんするそうです。(nobody told you, you pieced it together from talk you overheard)', right: 'すずきさんはけっこんするらしいです。', why: 'そうだ passes on what you were told. Your own reading of what you heard is らしい.' },
        { wrong: '明日は雨のらしいです。', right: '明日は雨らしいです。', why: 'A noun joins らしい directly, with no の.' }
      ],
      patterns: ['らしい']
    }
  ]
}

export default chapter
