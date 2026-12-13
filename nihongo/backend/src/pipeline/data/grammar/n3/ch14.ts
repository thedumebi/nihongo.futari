import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 14,
  title: 'Endings that make new words',
  arc: 'You can describe with adjectives. You can\'t yet build "pain", "childish", "tends to" or "for children" out of words you know.',
  lessons: [
    {
      slug: 'mi',
      title: '〜み',
      pattern: 'Adjective stem + み',
      category: 'construction',
      meaningShort: 'The quality of an adjective, felt as a thing.',
      explanation: `Your foot hurts, and you want to say how bad the hurt is. 痛い is the adjective, but you want a noun: "the pain". You need to be able to say 痛みが強い, "the pain is strong".

You know さ from N4. 高い becomes 高さ, and 重い becomes 重さ: the amount, the thing you could measure. 重さは五キロだ. The ending み does something close, but it is not the same. It takes the stem of an adjective and makes a noun, but the noun is the quality as you feel it, not as a scale reads it: 痛い becomes 痛み, 悲しい becomes 悲しみ, 強い becomes 強み.

Compare 重さ and 重み. 重さ is five kilos. 重み is the weight of a person's words, a thing you feel and cannot put on a scale: 彼の話には重みがある. That is the whole difference. さ measures, み feels.

Only some adjectives take み, and the list is a fixed one that you learn word by word. You can now name a feeling or a quality as a thing: 痛み, 悲しみ, 重み, 強み.`,
      nuance: 'み is far less productive than さ. Any adjective can take さ, but only a few take み, and some words have drifted to a special meaning: 楽しみ is "something to look forward to", and 強み is "a strong point". When you are not sure, さ is the safe choice.',
      buildsOn: 'n4:sa',
      bridge: 'さ is an amount you could measure. み is the quality as you feel it. Only some adjectives take it.',
      before: { t: 'かばんの重さが分かる。', r: 'かばん の おもさ が わかる。', e: 'I can tell the weight of the bag.' },
      after: { t: '足の痛みが強い。', r: 'あし の いたみ が つよい。', e: 'The pain in my foot is strong.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective: drop い + み (only some)', example: '痛い → 痛み' }
      ],
      examples: [
        { t: '彼の話には重みがある。', r: 'かれ の はなし に わ おもみ が ある。', e: 'His words carry weight.' },
        { t: '薬を飲んだら、痛みが軽くなった。', r: 'くすり お のんだら、 いたみ が かるく なった。', e: 'When I took the medicine, the pain eased.' },
        { t: '別れの悲しみで、アンナは何も言えなかった。', r: 'わかれ の かなしみ で、 あんな わ なにも いえなかった。', e: 'In the sadness of parting, Anna could not say anything.' },
        { t: '週末の旅行が、アンナの楽しみだ。', r: 'しゅうまつ の りょこう が、 あんな の たのしみ だ。', e: 'The trip at the weekend is what Anna looks forward to.' }
      ],
      mistakes: [
        { wrong: 'このかばんの重みは五キロだ。(it is a number on a scale)', right: 'このかばんの重さは五キロだ。', why: 'A number on a scale is an amount, so it takes さ. み is the quality you feel.' },
        { wrong: '部屋の大きみが分からない。', right: '部屋の大きさが分からない。', why: '大きい has no み form. Most adjectives take only さ.' }
      ],
      patterns: ['痛み', '悲しみ', '重み', '楽しみ']
    },
    {
      slug: 'teki',
      title: '〜的',
      pattern: 'Noun + 的 + な',
      category: 'construction',
      meaningShort: 'Of that kind, in the manner of.',
      explanation: `A friend asks what is special about this house, and you want to say "it is very Japanese". 日本の家だ would only say it is in Japan. You want to say it has the character of Japan.

You know that a な-adjective takes な before a noun: きれいな家. The ending **的** (てき) makes a noun into a な-adjective. 日本 becomes 日本的, which means "Japanese in character". Now it behaves as any な-adjective: 日本的な考え方, "a Japanese way of thinking". Before です or だ it needs no な: この考え方は日本的だ.

的 belongs to writing and discussion, and it is used a good deal in the news. 世界的, 個人的, 具体的, 一般的. In the form 的に it works as an adverb: 一般的に言うと, "generally speaking".

You can now turn many kanji nouns into descriptions: 日本的, 世界的, 個人的.`,
      nuance: '的 follows words made of kanji and does not attach to everything. 日本的 is natural, but 犬的 is not a word. Learn the common ones as they come: 世界的, 具体的, 個人的, 一般的, 基本的, 経済的.',
      buildsOn: 'n5:na-adjective',
      bridge: '的 turns a noun into a な-adjective: "of that kind".',
      before: { t: 'これは日本の考え方だ。', r: 'これ わ にほん の かんがえかた だ。', e: 'This is a way of thinking from Japan.' },
      after: { t: 'これは日本的な考え方だ。', r: 'これ わ にほんてき な かんがえかた だ。', e: 'This is a Japanese way of thinking.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + 的 + な + noun', example: '日本的な考え方' },
        { attachesTo: 'noun', rule: 'Noun + 的 + だ / です', example: '個人的だ' },
        { attachesTo: 'noun', rule: 'Noun + 的に (as an adverb)', example: '一般的に' }
      ],
      examples: [
        { t: 'あの歌手は、世界的に有名だ。', r: 'あの かしゅ わ、 せかいてき に ゆうめい だ。', e: 'That singer is famous worldwide.' },
        { t: '具体的な例を教えてください。', r: 'ぐたいてき な れい お おしえて ください。', e: 'Please give me a concrete example.' },
        { t: '個人的には、この案に反対です。', r: 'こじんてき に わ、 この あん に はんたい です。', e: 'Personally, I am against this plan.' },
        { t: '一般的に、日本の夏はむし暑い。', r: 'いっぱんてき に、 にほん の なつ わ むしあつい。', e: 'In general, summers in Japan are muggy.' }
      ],
      mistakes: [
        { wrong: 'これは日本の考え方だ。(you mean it has a Japanese character)', right: 'これは日本的な考え方だ。', why: '日本の says whose it is. 日本的な says what it is like.' },
        { wrong: '日本的の考え方だ。', right: '日本的な考え方だ。', why: '的 makes a な-adjective, so it takes な and not の.' }
      ],
      patterns: ['的な', '的に', '的だ']
    },
    {
      slug: 'rashii-typical',
      title: '〜らしい (typical of)',
      pattern: 'Noun + らしい',
      category: 'auxiliary',
      meaningShort: 'Just what a... should be.',
      explanation: `It is the first warm day of spring, and you want to say it feels like spring. You know らしい, but your らしい means "apparently": it reports what you heard. 春らしい would then mean "I hear it is spring", which makes no sense.

You know らしい from N4: 明日は雨らしい, "apparently it will rain tomorrow". It is a guess from something you heard or saw. Straight after a noun, there is a second use, and it is a different one. Here らしい says that the thing is what that noun should be. 今日は春らしい天気だ. "It is spring-like weather", the weather a spring day ought to have.

It is praise, and it is a judgement of fit. 男らしい人 is a man who is what the speaker thinks a man should be. 先生らしい話し方 is a way of speaking worthy of a teacher.

The two senses do meet. 彼は学生らしい can mean "I hear he is a student", or "he is very much the student". The sentence cannot tell you, and only the situation can. When you want the second sense, use it before a noun, as in 学生らしい人, or repeat the noun, as in 学生らしい学生.

You can now say that something lives up to what its name promises.`,
      nuance: 'The two meanings are built differently. In the "apparently" sense, らしい ends a sentence and stands after a plain form. In the "typical" sense it follows a noun and often comes before another noun: 春らしい天気.',
      buildsOn: 'n4:rashii',
      bridge: 'You know らしい as "apparently". Straight after a noun it can also mean "just what that thing should be".',
      before: { t: '明日は雨らしい。', r: 'あした わ あめ らしい。', e: 'Apparently it will rain tomorrow.' },
      after: { t: '今日は春らしい天気だ。', r: 'きょう わ はる らしい てんき だ。', e: 'Today is typical spring weather.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + らしい + noun', example: '春らしい天気' },
        { attachesTo: 'noun', rule: 'Noun + らしい + です / だ', example: '彼は男らしい' }
      ],
      examples: [
        { t: 'マリアさんは、先生らしい話し方をする。', r: 'まりあ さん わ、 せんせい らしい はなしかた お する。', e: 'Maria speaks the way a teacher should.' },
        { t: 'ケンは男らしい人で、みんなに好かれている。', r: 'けん わ おとこ らしい ひと で、 みんな に すかれている。', e: 'Ken is a manly sort of person, liked by everyone.' },
        { t: 'やっと秋らしい天気になってきた。', r: 'やっと あき らしい てんき に なって きた。', e: 'At last the weather has turned autumnal.' },
        { t: 'これは、日本らしいおみやげだ。', r: 'これ わ、 にほん らしい おみやげ だ。', e: 'This is a souvenir that is typically Japanese.' }
      ],
      mistakes: [
        { wrong: '今日は春のような天気だ。(it is April, and the day is just what spring should be)', right: '今日は春らしい天気だ。', why: '春のよう compares, so it says today is not spring. When it is spring and the day lives up to it, say 春らしい.' },
        { wrong: '春らしいな天気だ。', right: '春らしい天気だ。', why: 'らしい is an い-adjective, so it joins a noun directly with no な.' }
      ],
      patterns: ['らしい天気', 'らしい話し方', 'らしい人', 'らしいおみやげ']
    },
    {
      slug: 'ppoi',
      title: '〜っぽい',
      pattern: 'Noun / verb stem / adjective stem + っぽい',
      category: 'construction',
      meaningShort: 'Having a touch of; inclined to.',
      explanation: `A colleague is thirty-five, and she wears a shirt with cartoons on it and sulks when she loses a game. You want to say that she is acting like a child. 子どもらしい would not do: it sounds like praise, as if she were charming.

The last lesson gave you らしい, "just what it should be". It fits the noun, and it is a compliment. **っぽい** is the neighbour that goes the other way. 子どもっぽい means that she has a whiff of a child about her, and it is not what is called for. 大人なのに、子どもっぽい. "She is an adult, but she is childish."

っぽい goes on a noun: 子どもっぽい, 男っぽい. On a verb stem it says someone tends to do it: 忘れっぽい, "forgetful", 怒りっぽい, "quick to anger". On an い-adjective stem it gives a look: 安っぽい, "cheap-looking". It also follows colours: 白っぽい, "whitish".

Since っぽい is speech, you will hear it more than you will see it, and it is usually a small complaint.

You can now say that something only resembles the real thing, or leans a little towards it.`,
      nuance: 'らしい fits the ideal and is praise. っぽい is a resemblance with a hint that it is cheap or immature. 男らしい is a compliment, 男っぽい is closer to "boyish" or "masculine in manner" and depends on the speaker. It is casual speech, and in writing you will meet it far less.',
      buildsOn: 'rashii-typical',
      bridge: 'らしい fits and is praise. っぽい has a whiff of something it is not, and is often a complaint.',
      before: { t: '子どもらしい絵だ。', r: 'こども らしい え だ。', e: 'It is a picture just as a child would draw.' },
      after: { t: '大人なのに、子どもっぽい。', r: 'おとな な のに、 こども っぽい。', e: 'She is an adult, but childish.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + っぽい', example: '子どもっぽい' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + っぽい', example: '忘れっぽい' },
        { attachesTo: 'i-adj-stem', rule: 'い-adjective stem + っぽい', example: '安っぽい' }
      ],
      examples: [
        { t: 'ケンは、忘れっぽくて、よく鍵をなくす。', r: 'けん わ、 わすれっぽく て、 よく かぎ お なくす。', e: 'Ken is forgetful and often loses his key.' },
        { t: 'このシャツは、白っぽいので、夏に着やすい。', r: 'この しゃつ わ、 しろっぽい ので、 なつ に きやすい。', e: 'This shirt is whitish, so it is easy to wear in summer.' },
        { t: 'このスープは、水っぽいのでおいしくない。', r: 'この すーぷ わ、 みずっぽい ので おいしくない。', e: 'This soup is watery and not good.' },
        { t: 'やまださんは、怒りっぽいので、みんなが注意している。', r: 'やまだ さん わ、 おこりっぽい ので、 みんな が ちゅうい して いる。', e: 'Mr Yamada is quick to anger, so everyone is careful.' }
      ],
      mistakes: [
        { wrong: '彼女は子どもらしいから、いやだ。(you are complaining that she acts childishly)', right: '彼女は子どもっぽいから、いやだ。', why: 'らしい is praise for fitting the type. For a complaint that someone is immature, use っぽい.' },
        { wrong: '安いっぽい服だ。', right: '安っぽい服だ。', why: 'っぽい goes on the stem of an い-adjective, so the い is dropped.' }
      ],
      patterns: ['っぽい']
    },
    {
      slug: 'gachi',
      title: '〜がち',
      pattern: 'Verb stem / Noun + がち',
      category: 'construction',
      meaningShort: 'Tends to, is apt to (and it is a pity).',
      explanation: `Winter comes, and you know that you end up ill every year. You want to say that this keeps happening, and that you do not like it.

You know 〜やすい from N4: 冬は病気になりやすい. "It is easy to fall ill in winter." やすい is a statement about what is easy by its nature, and it is neutral. Now change it to がち: 冬は病気になりがちだ. The verb stem and がち. The sentence no longer says "it is easy". It says "it tends to happen, again and again, and I wish it did not".

がち goes onto a verb stem, as in 忘れがち ("apt to forget") and 遅れがち ("apt to be late"). It also follows a few nouns: 病気がち, "often ill". Then it works like a な-adjective: 病気がちな人.

The sense is always a little negative, and a little resigned.

You can now say that a bad thing keeps happening, and that you see it as a habit.`,
      nuance: 'がち needs a result the speaker would rather avoid. 良くなりがち would sound odd, because nobody regrets good things. For a neutral tendency, use やすい.',
      buildsOn: 'n4:yasui',
      bridge: 'やすい: it happens easily, by nature. がち: it does keep happening, and that is unwelcome.',
      before: { t: '冬は病気になりやすい。', r: 'ふゆ わ びょうき に なり やすい。', e: 'It is easy to fall ill in winter.' },
      after: { t: '冬は病気になりがちだ。', r: 'ふゆ わ びょうき に なり がち だ。', e: 'In winter, people tend to fall ill.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + がち', example: '忘れがち' },
        { attachesTo: 'noun', rule: 'Noun + がち', example: '病気がち' }
      ],
      examples: [
        { t: '一人暮らしだと、野菜が足りなくなりがちだ。', r: 'ひとりぐらし だ と、 やさい が たりなく なり がち だ。', e: 'When you live alone, you tend not to get enough vegetables.' },
        { t: 'ケンは、約束を忘れがちだ。', r: 'けん わ、 やくそく お わすれ がち だ。', e: 'Ken tends to forget promises.' },
        { t: '雨の日は、電車が遅れがちだ。', r: 'あめ の ひ わ、 でんしゃ が おくれ がち だ。', e: 'On rainy days the trains tend to run late.' },
        { t: '母は、子どものころ病気がちだったそうだ。', r: 'はは わ、 こども の ころ びょうき がち だった そうだ。', e: 'I hear my mother was often ill as a child.' }
      ],
      mistakes: [
        { wrong: '冬は病気になりやすい。(you mean it keeps happening, and you are fed up)', right: '冬は病気になりがちだ。', why: 'やすい says it happens easily. がち adds that it keeps happening, and that it is unwelcome.' },
        { wrong: 'この薬を飲むと元気になりがちだ。', right: 'この薬を飲むと元気になる。', why: 'がち is for results the speaker would rather avoid. A good result takes no がち.' }
      ],
      patterns: ['がち']
    },
    {
      slug: 'gimi',
      title: '〜気味',
      pattern: 'Verb stem / Noun + 気味',
      category: 'construction',
      meaningShort: 'A slight touch of, a hint of.',
      explanation: `You woke up with a heavy head, not ill enough to stay home, but not well either. You want to tell your boss that you are a little off today, without calling it an illness.

The last lesson gave you がち. 最近、病気になりがちだ is about how often something happens. It describes a pattern across weeks. 気味 describes a slight degree of a state, today or lately: 今日は疲れ気味だ. "Today I am a little tired." The word 気 is the mind and its feelings, and 味 is taste. 気味 is a hint of a mood or condition, just a taste.

気味 follows a verb stem or a noun: 疲れ気味, 遅れ気味, 太り気味. Many learners hear かぜ気味 first, "I have a touch of a cold". Speakers use it on themselves, to say that something is only just starting.

You can now report a condition that is not quite a full one, and so avoid saying too much.`,
      nuance: 'A slight tendency, and nearly always unwelcome. It hedges: 疲れ気味 stops short of saying you are tired. It follows verb stems and nouns, and a few set words, and is used more of oneself than of others. 気味が悪い, "eerie", is a separate set phrase.',
      buildsOn: 'gachi',
      bridge: 'がち is about how often. 気味 is about a slight touch of it, now or lately.',
      before: { t: '最近、病気になりがちだ。', r: 'さいきん、 びょうき に なり がち だ。', e: 'Lately I tend to fall ill.' },
      after: { t: '今日は、疲れ気味だ。', r: 'きょう わ、 つかれ ぎみ だ。', e: 'Today I am a little tired.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + 気味', example: '疲れ気味' },
        { attachesTo: 'noun', rule: 'Noun + 気味', example: '寝不足気味' }
      ],
      examples: [
        { t: '今週は、仕事が遅れ気味だ。', r: 'こんしゅう わ、 しごと が おくれ ぎみ だ。', e: 'This week my work is running a little behind.' },
        { t: '最近、ケンは寝不足気味だ。', r: 'さいきん、 けん わ ねぶそく ぎみ だ。', e: 'Lately Ken is a little short of sleep.' },
        { t: '少し太り気味なので、毎朝走っている。', r: 'すこし ふとり ぎみ な ので、 まいあさ はしっている。', e: 'I am a bit on the heavy side, so I run every morning.' },
        { t: '今年は、野菜の値段が上がり気味だ。', r: 'ことし わ、 やさい の ねだん が あがり ぎみ だ。', e: 'This year vegetable prices are creeping up.' }
      ],
      mistakes: [
        { wrong: '今日は、かぜをひきがちだ。(you woke up with a slight cold)', right: '今日は、かぜ気味だ。', why: 'がち is a pattern over many days, so it cannot sit on one day. A slight touch of a cold is 気味.' },
        { wrong: '疲れる気味だ。', right: '疲れ気味だ。', why: '気味 follows the verb stem, with no る.' }
      ],
      patterns: ['気味']
    },
    {
      slug: 'darake',
      title: '〜だらけ',
      pattern: 'Noun + だらけ',
      category: 'construction',
      meaningShort: 'Full of, covered in (and it is a mess).',
      explanation: `You look at a friend's essay and see crossings-out and wrong characters on every line. You want to say that it is nothing but mistakes, and it looks bad.

You know ばかり from N4. この作文は間違いばかりだ is "this essay is nothing but mistakes". It is a count: there is nothing else in it. だらけ is a stronger and uglier word for the same kind of case. この作文は間違いだらけだ. The essay is covered in mistakes, and you can see them everywhere.

だらけ follows a noun, and the noun is always something unwelcome or untidy: 間違いだらけ, 傷だらけ, 血だらけ, ごみだらけ. It is not used for good things. 花だらけ would be a joke, and 友だちだらけ would be odd.

The sentence can be a description of one thing: 机の上が本だらけだ. "The desk is covered with books." Before a noun it takes の: 間違いだらけの作文, "an essay full of mistakes".

You can now say that something is full of what it should not have.`,
      nuance: 'ばかり is neutral, and only says "nothing but". だらけ is always a complaint, and says it is full of something and it looks bad. The thing that fills it is a noun, and the noun is usually visible.',
      buildsOn: 'n4:bakari',
      bridge: 'ばかり: nothing but. だらけ: covered in it, and it is a mess.',
      before: { t: 'この作文は間違いばかりだ。', r: 'この さくぶん わ まちがい ばかり だ。', e: 'This essay is nothing but mistakes.' },
      after: { t: 'この作文は間違いだらけだ。', r: 'この さくぶん わ まちがい だらけ だ。', e: 'This essay is full of mistakes.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だらけ', example: '間違いだらけ' }
      ],
      examples: [
        { t: '机の上が、本とごみだらけだ。', r: 'つくえ の うえ が、 ほん と ごみ だらけ だ。', e: 'The desk is covered in books and rubbish.' },
        { t: '転んで、ひざが血だらけになった。', r: 'ころんで、 ひざ が ちだらけ に なった。', e: 'I fell, and my knees were covered in blood.' },
        { t: 'ケンの部屋は、漢字の本だらけだ。', r: 'けん の へや わ、 かんじ の ほん だらけ だ。', e: 'Ken\'s room is full of kanji books.' },
        { t: 'マリアは、間違いだらけの文を直した。', r: 'まりあ わ、 まちがい だらけ の ぶん お なおした。', e: 'Maria corrected a sentence full of mistakes.' }
      ],
      mistakes: [
        { wrong: 'この作文は間違いばかりだ。(you see crossings-out on every line and are shocked)', right: 'この作文は間違いだらけだ。', why: 'ばかり only says nothing else is there. だらけ says it is covered in it, and that it is a mess.' },
        { wrong: '庭は花だらけで、きれいだ。', right: '庭は花でいっぱいで、きれいだ。', why: 'だらけ is for things that should not be there. For something pleasant, use いっぱい.' }
      ],
      patterns: ['だらけ']
    },
    {
      slug: 'you-ga-nai',
      title: '〜ようがない',
      pattern: 'Verb stem + ようがない',
      category: 'expression',
      meaningShort: 'There is no way to; cannot possibly.',
      explanation: `The window of your old car is shattered, the engine is dead and the body is rusted through. A friend asks if it can be fixed. You do not mean "I do not want to". You mean that nothing can be done.

You know 方 on a verb stem from N4: 直し方, "the way of repairing". 直し方が分からない is "I do not know how to repair it". That is an ordinary lack of knowledge, and someone else may know. Now take よう, which is an older word for the same "way". 直しよう means a way to repair, and ようがない means that no such way exists. 古すぎて、直しようがない. "It is so old that there is no way to repair it."

The stem of the verb comes before よう: 連絡しようがない, 説明しようがない. The speaker is not unwilling. The speaker says that the road is closed.

You can now say that something is beyond help, and that the reason lies in the facts and not in you.`,
      nuance: 'ようがない is impossibility because the means is missing: no address, no number, nothing left to work with. 〜られない leaves open that you are merely unable. The common しようがない is a set phrase meaning "it cannot be helped".',
      buildsOn: 'n4:kata',
      bridge: '方 on a verb stem means "way of doing". よう is an older word for the same. ようがない: there is no way to.',
      before: { t: '直し方が分からない。', r: 'なおしかた が わからない。', e: 'I do not know how to repair it.' },
      after: { t: '古すぎて、直しようがない。', r: 'ふるすぎて、 なおし よう が ない。', e: 'It is so old that there is no way to repair it.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + ようがない', example: '直しようがない' },
        { attachesTo: 'noun', rule: 'Noun + のしようがない (する verbs)', example: '連絡のしようがない' }
      ],
      examples: [
        { t: '住所が分からないので、送りようがない。', r: 'じゅうしょ が わからない ので、 おくりよう が ない。', e: 'I do not know the address, so there is no way to send it.' },
        { t: '電話番号が分からなくて、連絡のしようがなかった。', r: 'でんわばんごう が わからなくて、 れんらく の しよう が なかった。', e: 'I did not have the phone number, so there was no way to get in touch.' },
        { t: 'あの景色は、言葉では説明しようがない。', r: 'あの けしき わ、 ことば で わ せつめい しよう が ない。', e: 'There is no way to describe that view in words.' },
        { t: 'すずきさんがなぜ怒ったのか、知りようがない。', r: 'すずき さん が なぜ おこった の か、 しりよう が ない。', e: 'There is no way of knowing why Mr Suzuki got angry.' }
      ],
      mistakes: [
        { wrong: '直し方がない。(you mean it is beyond repair)', right: '直しようがない。', why: '方 names a method you can learn, so it goes with 分からない. To say no way exists at all, use ようがない.' },
        { wrong: '直すようがない。', right: '直しようがない。', why: 'よう follows the verb stem, 直し, not the dictionary form.' }
      ],
      patterns: ['ようがない', 'ようがなかった']
    },
    {
      slug: 'muke',
      title: '〜向け',
      pattern: 'Noun + 向け',
      category: 'construction',
      meaningShort: 'Made for, aimed at (a group).',
      explanation: `You are in a bookshop and want a book that is made for a small child. A clerk is asking who the book is for, and you want to say that it is aimed at children.

You know のために from N4: これは子どものための本だ, "this is a book for the sake of children". It says who gains. 向け says something different: it says who the thing was made with in mind. これは子ども向けの本だ. "This is a book aimed at children." The maker thought of children as readers and wrote to suit them.

向け follows a noun that names a group of people: 子ども向け, 外国人向け, 女性向け, 初心者向け. In front of another noun, it takes の: 外国人向けの地図, "a map for foreigners".

So のために is "who it helps", and 向け is "who it was designed for". The difference is small, but 向け is what you will see in shops and on products.

You can now name the audience that something was made for.`,
      nuance: '向け belongs to products, programmes and services, and is common in stores and adverts: 子ども向けの番組, 学生向けのアパート. It describes the maker\'s choice. It does not say that the thing suits the group in fact, which is what 向き says in the next lesson.',
      buildsOn: 'n4:no-tame-ni',
      bridge: 'のための: for their benefit. 向け: made with them in mind.',
      before: { t: 'これは子どものための本だ。', r: 'これ わ こども の ため の ほん だ。', e: 'This is a book for the sake of children.' },
      after: { t: 'これは子ども向けの本だ。', r: 'これ わ こども むけ の ほん だ。', e: 'This is a book aimed at children.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + 向け', example: '子ども向け' },
        { attachesTo: 'noun', rule: 'Noun + 向けの + noun', example: '子ども向けの本' }
      ],
      examples: [
        { t: 'これは、外国人向けの日本語の本だ。', r: 'これ わ、 がいこくじん むけ の にほんご の ほん だ。', e: 'This is a Japanese book aimed at foreigners.' },
        { t: 'アンナは、学生向けの安いアパートを探している。', r: 'あんな わ、 がくせい むけ の やすい あぱーと お さがして いる。', e: 'Anna is looking for a cheap flat aimed at students.' },
        { t: 'この番組は、女性向けに作られている。', r: 'この ばんぐみ わ、 じょせい むけ に つくられて いる。', e: 'This programme is made for women.' },
        { t: 'ケンは、初心者向けの料理の本を買った。', r: 'けん わ、 しょしんしゃ むけ の りょうり の ほん お かった。', e: 'Ken bought a cookbook for beginners.' }
      ],
      mistakes: [
        { wrong: '子ども向けに、お金をためている。', right: '子どものために、お金をためている。', why: 'You save for their good, so it is ために. 向け is for something made to suit a group.' },
        { wrong: 'これは子ども向けな本だ。', right: 'これは子ども向けの本だ。', why: '向け is a noun, so it joins another noun with の.' }
      ],
      patterns: ['向け']
    },
    {
      slug: 'muki',
      title: '〜向き',
      pattern: 'Noun + 向き',
      category: 'construction',
      meaningShort: 'Suited to (as it happens).',
      explanation: `A friend shows you a picture book with big pictures and few words. Nobody at the printing house wrote "for children" on the cover, but you can see that it is the kind of book a child would enjoy. You want to say that it suits children.

The last lesson gave you 向け: これは子ども向けの本だ. It says what the maker intended. 向き is the other side of the same word. 向く means "to face" or "to suit", and 向き is the noun that says what the thing suits. この本は絵が多くて、子ども向きだ. "This book has many pictures and suits children."

The maker may never have thought of children. What matters is that the thing fits. So 向け is a fact about the maker, and 向き is a fact about the thing. Where you see a label on a product, it says 向け. When you judge a thing yourself, you say 向き.

向き goes after a noun, and takes the form 向きの before another noun: 夏向きの服, "clothes that suit summer". For the opposite, say 向きではない.

You can now tell what a thing is good for, with your own judgement.`,
      nuance: 'Where 向け is the intention, 向き is the fit, and the fit can be a surprise: この辞書は、初心者向きだ may be a sentence the maker would not have written. 向き is also a plain word for direction, as in 南向きの部屋, "a room facing south". Both come from the same verb 向く.',
      buildsOn: 'muke',
      bridge: '向け is what the maker intended. 向き is what happens to suit.',
      before: { t: 'これは子ども向けの本だ。', r: 'これ わ こども むけ の ほん だ。', e: 'This is a book aimed at children.' },
      after: { t: 'この本は絵が多くて、子ども向きだ。', r: 'この ほん わ え が おおくて、 こども むき だ。', e: 'This book has many pictures and suits children.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + 向きだ', example: '子ども向きだ' },
        { attachesTo: 'noun', rule: 'Noun + 向きの + noun', example: '夏向きの服' }
      ],
      examples: [
        { t: 'この料理は、暑い夏向きだ。', r: 'この りょうり わ、 あつい なつ むき だ。', e: 'This dish suits a hot summer.' },
        { t: 'この辞書は、字が大きくて、初心者向きだ。', r: 'この じしょ わ、 じ が おおきくて、 しょしんしゃ むき だ。', e: 'This dictionary has big print and suits beginners.' },
        { t: 'この仕事は、人と話すのが好きな人向きだ。', r: 'この しごと わ、 ひと と はなす の が すきな ひと むき だ。', e: 'This job suits people who like talking to others.' },
        { t: '辛い料理は、小さい子ども向きではない。', r: 'からい りょうり わ、 ちいさい こども むき で わ ない。', e: 'Spicy food does not suit small children.' }
      ],
      mistakes: [
        { wrong: 'この本は子ども向けだ。(nobody wrote it for children, but it suits them)', right: 'この本は子ども向きだ。', why: '向け says the maker aimed it at them. When you are judging the fit yourself, use 向き.' },
        { wrong: 'この部屋は南向けだ。', right: 'この部屋は南向きだ。', why: 'The way a thing faces is always 向き. 向け is only for an audience.' }
      ],
      patterns: ['向き']
    }
  ]
}

export default chapter
