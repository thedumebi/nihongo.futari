import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 1,
  title: 'The written voice',
  arc: 'You can read a friend\'s message but not a newspaper paragraph, because written Japanese wears different endings.',
  lessons: [
    {
      slug: 'de-aru',
      title: '〜である',
      pattern: 'Noun / な-adjective + である',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Is", in the plain written voice of essays, reports and news.',
      explanation: `You open a newspaper, a school report or a company notice. Nothing in it ends in です, and almost nothing ends in a bare だ either. The sentences close with である. You have been reading and speaking Japanese for a long time now, and the page still looks as if it is written in another register.

You know だ from N5: the plain copula, です with the polite coat taken off. 東京は日本の首都だ. That is how you talk to a friend. **である** is the same job in a suit. 東京は日本の首都である. Nothing about the meaning changes: it still says "Tokyo is the capital of Japan". What changes is the room it belongs in. である is the ending of essays, reports, textbooks and the news.

It attaches the way だ does. A noun comes straight in front: 首都である. A な-adjective comes straight in front too: きれいである. The past is であった. The negative is ではない, which you already use. What you never do is put です after it. である already is the register.

Now you can read the plain voice of print without stumbling at the end of every sentence, and write it when a report asks for it.`,
      nuance: 'である lives in writing and in formal speech such as lectures. Do not use it to a friend: it sounds like someone reading out a notice.',
      buildsOn: 'n5:da',
      bridge: 'You know だ as です with the coat off. である is the same job in a suit: the ending of essays, reports and newspapers.',
      before: { t: '東京は日本の首都だ。', r: 'とうきょう わ にほん の しゅと だ。', e: 'Tokyo is the capital of Japan.' },
      after: { t: '東京は日本の首都である。', r: 'とうきょう わ にほん の しゅと で ある。', e: 'Tokyo is the capital of Japan.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + である', example: '首都である' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + である', example: 'きれいである' },
        { attachesTo: 'noun', rule: 'Past: であった. Negative: ではない', example: '学生であった' }
      ],
      examples: [
        { t: '会議の結果は、次のとおりである。', r: 'かいぎ の けっか わ、 つぎ の とおり で ある。', e: 'The result of the meeting is as follows.' },
        { t: '本研究の目的は、新しい方法を探すことである。', r: 'ほん けんきゅう の もくてき わ、 あたらしい ほうほう お さがす こと で ある。', e: 'The aim of this study is to look for a new method.' },
        { t: 'この町の川の水は、昔はとてもきれいであった。', r: 'この まち の かわ の みず わ、 むかし わ とても きれい で あった。', e: 'The water of this town\'s river was very clean in the past.' },
        { t: 'これは大きな問題である。', r: 'これ わ おおきな もんだい で ある。', e: 'This is a big problem.' }
      ],
      mistakes: [
        { wrong: '明日は休みである。(a message to a friend)', right: '明日は休みだよ。', why: 'である is the written voice. To a friend, だ is the right plain ending.' },
        { wrong: 'この町は静かであるです。', right: 'この町は静かである。', why: 'である is already the register. Never add です after it.' }
      ],
      patterns: ['である', 'であった']
    },
    {
      slug: 'stem-chuushi',
      title: 'ます-stem、 (written "and")',
      pattern: 'Verb ます-stem + 、',
      category: 'construction',
      register: 'written',
      meaningShort: '"And then": links clauses in writing, without the て.',
      explanation: `You are writing an account of what happened at a meeting: who arrived, who spoke, what was decided. Written down with the て-form, every clause hangs on the next like washing on a line, and the whole thing starts to sound like a diary entry. Printed Japanese has a drier way to link clauses.

You know the て-form for joining actions from N5: 朝六時に起きて、公園を走った. In writing, the て often goes and the clause pauses on the ます-stem, the shape you know from 食べ in 食べます and from 食べ方. 朝六時に起き、公園を走った. The comma carries the link. It is the same sequence of actions, in a plainer, tighter tone.

For a う-verb, the stem ends in the い-sound: 書く becomes 書き, 読む becomes 読み. For a る-verb, drop る: 起きる becomes 起き, 食べる becomes 食べ. する gives し and 来る gives 来 (き). Then the last verb of the sentence carries the tense, as it always does.

Now you can chain events the way a report does: arrived, sat, began.`,
      nuance: 'The stem link is written Japanese. In speech and in messages to friends, keep the て-form. The two clauses may have different subjects: 兄は東京に住み、弟は大阪に住んでいる.',
      buildsOn: 'n5:te-form-sequence',
      bridge: 'You join actions with the て-form. Writing often drops the て and pauses on the ます-stem instead. Same link, drier tone.',
      before: { t: '朝六時に起きて、公園を走った。', r: 'あさ ろくじ に おきて、 こうえん お はしった。', e: 'I got up at six and ran in the park.' },
      after: { t: '朝六時に起き、公園を走った。', r: 'あさ ろくじ に おき、 こうえん お はしった。', e: 'I got up at six and ran in the park.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + 、', example: '起き、' },
        { attachesTo: 'verb-masu-stem', rule: 'する → し、 来る → 来、', example: '勉強し、' }
      ],
      examples: [
        { t: '兄は大学を卒業し、会社に入った。', r: 'あに わ だいがく お そつぎょう し、 かいしゃ に はいった。', e: 'My elder brother graduated from university and joined a company.' },
        { t: '会議は九時に始まり、十一時に終わった。', r: 'かいぎ わ くじ に はじまり、 じゅういちじ に おわった。', e: 'The meeting began at nine and ended at eleven.' },
        { t: '社長は部屋に入り、席に着いた。', r: 'しゃちょう わ へや に はいり、 せき に ついた。', e: 'The president entered the room and took his seat.' },
        { t: '学生たちは資料を読み、意見を出した。', r: 'がくせい たち わ しりょう お よみ、 いけん お だした。', e: 'The students read the materials and gave their opinions.' }
      ],
      mistakes: [
        { wrong: '昨日、友だちに会い、いっしょにご飯を食べたよ。(a chatty message to a friend)', right: '昨日、友だちに会って、いっしょにご飯を食べたよ。', why: 'The stem link is written. In a chat with a friend, the て-form is the natural link.' },
        { wrong: '朝六時に起きる、公園を走った。', right: '朝六時に起き、公園を走った。', why: 'The link takes the ます-stem, not the dictionary form.' }
      ],
      patterns: ['き、', '卒業し、', '勉強し、']
    },
    {
      slug: 'ku-chuushi',
      title: '〜く、 (adjective "and")',
      pattern: 'い-adjective く + 、',
      category: 'construction',
      register: 'written',
      meaningShort: '"And": links い-adjectives in writing, without the くて.',
      explanation: `You are describing a new building in a report. It is big, bright and easy to get to. With くて on every adjective, the description sounds like a chat over coffee, and written Japanese has a tidier way to string adjectives together.

Verbs pause on the stem, as you saw in the last lesson. 起き、走った. The い-adjectives have the same trick. Take くて, the form you know from N5 for joining adjectives, and take off the て. この店は安くて、おいしい becomes この店は安く、おいしい. The く is the adverb ending you already use in 安くなる, and in writing it can stand at the end of a clause as a link. くて works in speech and writing alike; く is the tighter, drier choice.

The pattern is simple. Drop い, add く, and put a comma. The one irregular adjective is いい, which borrows its stem from よい: よく. For a な-adjective there is no く form. You use で, and the writing keeps it: 静かで、きれいだ.

Now you can build a description of a place, a product or a person in the tight rhythm of a report.`,
      nuance: 'The clause after く need not be an adjective: 冬は寒く、雪がよく降る. The negative ない links in the same way: 高くなく、安くもない.',
      buildsOn: 'stem-chuushi',
      bridge: 'Verbs pause on the stem. い-adjectives pause on く, with the て taken off.',
      before: { t: 'この店は安くて、おいしい。', r: 'この みせ わ やすくて、 おいしい。', e: 'This shop is cheap and the food is good.' },
      after: { t: 'この店は安く、おいしい。', r: 'この みせ わ やすく、 おいしい。', e: 'This shop is cheap and the food is good.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: い → く + 、', example: '安く、' },
        { attachesTo: 'i-adj', rule: 'いい → よく + 、', example: 'よく、' }
      ],
      examples: [
        { t: 'この部屋は広く、明るい。', r: 'この へや わ ひろく、 あかるい。', e: 'This room is spacious and bright.' },
        { t: '冬は寒く、雪が多い。', r: 'ふゆ わ さむく、 ゆき が おおい。', e: 'Winter is cold and there is a lot of snow.' },
        { t: 'この辞書は軽く、使いやすい。', r: 'この じしょ わ かるく、 つかい やすい。', e: 'This dictionary is light and easy to use.' },
        { t: '新しい駅は大きく、とてもきれいだ。', r: 'あたらしい えき わ おおきく、 とても きれい だ。', e: 'The new station is large and very clean.' }
      ],
      mistakes: [
        { wrong: '冬は寒い、雪が多い。', right: '冬は寒く、雪が多い。', why: 'The link takes the く form, as a verb takes its stem. 寒い with a comma is two sentences glued together.' },
        { wrong: 'この町は静かく、きれいだ。', right: 'この町は静かで、きれいだ。', why: 'Only い-adjectives take く. A な-adjective keeps で.' }
      ],
      patterns: ['く、']
    },
    {
      slug: 'nu',
      title: '〜ぬ',
      pattern: 'Verb ない-stem + ぬ',
      category: 'auxiliary',
      register: 'written',
      meaningShort: 'The old negative: "not", before a noun, in fixed phrases.',
      explanation: `You read a news item that says 思わぬ事故で電車が遅れた. You know 思わない and 思わなかった, but 思わぬ looks like a typing error. It is not. It is the older negative, and written Japanese still keeps it alive in a handful of phrases.

You met **ず** at N3, ending a clause: 何も言わず、出ていった. ぬ is the same old negative standing in front of a noun. Take the ない-stem you know from 言わない, 知らない, 思わない, and put ぬ in place of ない. 知らない間に眠っていた becomes 知らぬ間に眠っていた. "I fell asleep without noticing." The meaning is the same as ない. The tone is older and more formal.

The verbs that take ぬ follow the ない pattern exactly. 言う becomes 言わぬ, 思う becomes 思わぬ, 食べる becomes 食べぬ. The exception is する: it becomes せぬ, not しぬ.

You will meet ぬ mostly in fixed phrases, such as 知らぬ間に, 思わぬ事故, 見知らぬ人. Learn them as words and you will recognise the pattern wherever it appears.`,
      nuance: 'ぬ is not a form you build freely in modern writing. It lives in set phrases and in a literary or formal voice. In speech it sounds theatrical. The polite ません grew out of ませぬ: ます with this same ぬ, worn down to ん.',
      buildsOn: 'n3:zu',
      bridge: 'You met ず at N3, ending a clause. ぬ is the same old negative in front of a noun. You mostly meet it in fixed phrases.',
      before: { t: '知らない間に眠っていた。', r: 'しらない ま に ねむって いた。', e: 'I had fallen asleep before I knew it.' },
      after: { t: '知らぬ間に眠っていた。', r: 'しらぬ ま に ねむって いた。', e: 'I had fallen asleep before I knew it.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ぬ', example: '思わぬ' },
        { attachesTo: 'verb-irregular', rule: 'する → せぬ', example: 'せぬ' }
      ],
      examples: [
        { t: '思わぬ事故のため、会議は遅れた。', r: 'おもわぬ じこ の ため、 かいぎ わ おくれた。', e: 'The meeting was late because of an unexpected accident.' },
        { t: '見知らぬ人が、駅で声をかけてきた。', r: 'みしらぬ ひと が、 えき で こえ お かけて きた。', e: 'A stranger spoke to me at the station.' },
        { t: '彼は何も言わぬまま、部屋を出ていった。', r: 'かれ わ なにも いわぬ まま、 へや お でて いった。', e: 'He left the room without saying anything.' },
        { t: '知らぬ間に、季節が変わっていた。', r: 'しらぬ ま に、 きせつ が かわって いた。', e: 'Before I knew it, the season had changed.' }
      ],
      mistakes: [
        { wrong: 'ケン、このことを知らぬ？(asking a friend)', right: 'ケン、このことを知らない？', why: 'ぬ is old and written. Among friends, the ない form is the one to use.' },
        { wrong: '何もしぬまま帰った。', right: '何もせぬまま帰った。', why: 'する is irregular: it becomes せぬ.' }
      ],
      patterns: ['ぬ']
    },
    {
      slug: 'de-arou',
      title: '〜であろう',
      pattern: 'Noun / な-adjective / Plain form + であろう',
      category: 'auxiliary',
      register: 'written',
      meaningShort: '"Probably is": a guess, in the written voice.',
      explanation: `You are writing a short forecast for a report: next year prices will rise and the market will cool. You are not certain. だろう is fine in print, but in a formal report the guess that matches である is であろう.

You have just learned である, the written だ. You also know だろう from N4, the plain guess: 明日は雨だろう. In the same way that だ became である, だろう becomes **であろう**. これは大きな問題である becomes これは大きな問題であろう. "This is probably a big problem." The meaning of the guess is the same.

One thing differs from である. である never follows a verb (上がるである is wrong), but であろう does, just as だろう does: 物価が上がるであろう, 高いであろう. After a noun or a な-adjective it comes straight in: 問題であろう, 必要であろう. For the past, put the plain past in front: 静かだったであろう.

Now you can write a prediction in a report or an essay, and recognise it in the leader column of a newspaper.`,
      nuance: 'であろう is a plain, written guess. It never takes です. In news and essays, the writer often uses であろう or だろう in the same piece. Do not use であろう in conversation, except as a joke.',
      buildsOn: 'de-aru',
      bridge: 'だ became である. In the same way だろう becomes であろう: a guess, in writing.',
      before: { t: 'これは大きな問題である。', r: 'これ わ おおきな もんだい で ある。', e: 'This is a big problem.' },
      after: { t: 'これは大きな問題であろう。', r: 'これ わ おおきな もんだい で あろう。', e: 'This is probably a big problem.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + であろう', example: '問題であろう' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + であろう', example: '必要であろう' },
        { attachesTo: 'verb-plain', rule: 'Plain verb / い-adjective + であろう', example: '上がるであろう' }
      ],
      examples: [
        { t: '今年の冬は、去年より寒くなるであろう。', r: 'ことし の ふゆ わ、 きょねん より さむく なる で あろう。', e: 'This winter will probably be colder than last year.' },
        { t: '来年は、物価がさらに高くなるであろう。', r: 'らいねん わ、 ぶっか が さらに たかく なる で あろう。', e: 'Next year, prices will probably rise further.' },
        { t: 'この問題を解決するには、時間が必要であろう。', r: 'この もんだい お かいけつ する に わ、 じかん が ひつよう で あろう。', e: 'It will probably take time to solve this problem.' },
        { t: '二十年前の町は、今よりずっと静かだったであろう。', r: 'にじゅうねん まえ の まち わ、 いま より ずっと しずか だった で あろう。', e: 'The town twenty years ago was probably far quieter than now.' }
      ],
      mistakes: [
        { wrong: '明日は雨であろうね。(chatting to a friend)', right: '明日は雨だろうね。', why: 'であろう is written. In conversation the guess is だろう.' },
        { wrong: 'この方法が最も良いであろうです。', right: 'この方法が最も良いであろう。', why: 'であろう is plain and written. Never add です.' }
      ],
      patterns: ['であろう']
    }
  ]
}

export default chapter
