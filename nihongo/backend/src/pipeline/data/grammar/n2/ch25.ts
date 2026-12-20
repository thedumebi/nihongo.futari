import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 25,
  title: 'もの at the end of a sentence',
  arc: 'You know ものだ as "that is how things are". Bent a little, the same もの scolds, admires, scoffs and wishes.',
  lessons: [
    {
      slug: 'mono-dewa-nai',
      title: '〜ものではない',
      pattern: 'Plain verb (dictionary form) + ものではない',
      category: 'construction',
      meaningShort: '"One does not do that": a general scolding about how a person should behave.',
      explanation: `Your cousin laughed out loud at a stranger who dropped his shopping. You do not want to give an order. You want to say what a decent person does and does not do, so that your cousin hears it as a fact about the world and not as a rule from you.

You know **ものだ** from N3: it says "that is the natural way of things". 学生は勉強するものだ, "students study, that is what they do". Put the negative on it, **ものではない**, and the sentence says that this is not how a person behaves: 人の失敗を笑うものではない, "one does not laugh at other people's mistakes".

This is a shift of job, not a plain swap of form. ものだ described what is normal. ものではない does not only say "it is not normal": it scolds. The verb stays in the dictionary form, and the sentence addresses nobody in particular. That is why it sounds like a lesson from an elder, said at home or printed in a column. The spoken form is ものじゃない.

You can now say what one should not do without pointing a finger at one person.`,
      nuance: 'The scolding is general: "one does not do that". It is not an order to a single person, and it is not a ban in the way てはいけない is. Because it speaks from an older voice of wisdom, it sounds odd from a younger person to an older one.',
      buildsOn: 'n3:mono-da',
      bridge: 'ものだ: that is the natural way of things. Negative: that is not how a person behaves. A general scolding, not an order to one person.',
      before: { t: '学生は勉強するものだ。', r: 'がくせい わ べんきょう する もの だ。', e: 'Students study; that is what they do.' },
      after: { t: '学生は授業中に寝るものではない。', r: 'がくせい わ じゅぎょう ちゅう に ねる もの で わ ない。', e: 'A student does not sleep in class.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ものではない', example: '寝るものではない' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ものではありません (polite)', example: '笑うものではありません' }
      ],
      examples: [
        { t: '人の失敗を笑うものではない。', r: 'ひと の しっぱい お わらう もの で わ ない。', e: 'One does not laugh at other people\'s mistakes.' },
        { t: '約束は、軽く考えるものではありません。', r: 'やくそく わ、 かるく かんがえる もの で わ ありません。', e: 'One does not take a promise lightly.' },
        { t: '年上の人に、そんな言い方をするものではないよ。', r: 'としうえ の ひと に、 そんな いいかた お する もの で わ ない よ。', e: 'You do not speak to someone older in that way.' },
        { t: '人の悪口を言うものではない。', r: 'ひと の わるぐち お いう もの で わ ない。', e: 'One does not speak ill of others.' },
        { t: 'あんな店には二度と行くものではない。', r: 'あんな みせ に わ にど と いく もの で わ ない。', e: 'One does not go back to a shop like that.' }
      ],
      mistakes: [
        { wrong: '学生は授業中に寝るものだ。(you are scolding a student for sleeping)', right: '学生は授業中に寝るものではない。', why: 'ものだ says it is how things are. To say a person should not do it, add ではない.' },
        { wrong: '人の悪口を言ったものではない。', right: '人の悪口を言うものではない。', why: 'ものではない follows the dictionary form. It does not take た.' }
      ],
      patterns: ['ものではない', 'ものではありません']
    },
    {
      slug: 'mono-ka',
      title: '〜ものか / 〜もんか',
      pattern: 'Plain form + ものか (spoken: もんか)',
      category: 'expression',
      register: 'casual',
      meaningShort: '"As if I would!": a strong, spoken refusal.',
      explanation: `A restaurant kept you waiting an hour and then brought the wrong order. You are walking home with a friend, and you are still angry. You could say もう行かない, "I will not go again". That is plain. It is not how you feel.

You know ものではない from the last lesson: あんな店には二度と行くものではない, "one does not go to a place like that". Turn it into a question you do not want answered, and the same もの becomes your own refusal. **ものか**. 二度と行くものか, "I will never go again, not a chance". In speech it is もんか: 二度と行くもんか.

The question asks nothing. か here is the sort you hear in "who would?" It means the answer is no. So the sentence turns the thing in front of it upside down: 行くものか means "I will not go", and 負けるもんか means "I will not lose". Do not add ない to get the negative. The meaning is already there.

It is spoken, often with anger, pride or stubbornness. Now you can refuse with all your feeling.`,
      nuance: 'ものか is a feeling, not a polite refusal. Use it with friends and family, and with yourself, in the tone of "never!". The form in front is plain. もんか is the casual, spoken version. そういうものか, said to yourself, is a different もの: "so that is how things are".',
      buildsOn: 'mono-dewa-nai',
      bridge: 'Turn it into a question you do not want answered: "as if I would!". A strong, spoken refusal.',
      before: { t: 'あんな店には二度と行くものではない。', r: 'あんな みせ に わ にど と いく もの で わ ない。', e: 'One does not go back to a shop like that.' },
      after: { t: 'あんな店には二度と行くものか。', r: 'あんな みせ に わ にど と いく もの か。', e: 'As if I would ever go to a shop like that again!' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + ものか', example: '行くものか' },
        { attachesTo: 'verb-plain', rule: 'Plain form + もんか (spoken)', example: '負けるもんか' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ものか', example: '安いものか' }
      ],
      examples: [
        { t: 'あの人の言うことなんか、信じるものか。', r: 'あの ひと の いう こと なんか、 しんじる もの か。', e: 'As if I would believe anything that person says!' },
        { t: '負けるもんか。絶対に勝つ。', r: 'まける もん か。 ぜったい に かつ。', e: 'I will not lose! I will win, no matter what.' },
        { t: 'こんなに高い店、だれが行くもんか。', r: 'こんな に たかい みせ、 だれ が いく もん か。', e: 'A shop this expensive, who would go?' },
        { t: '今さら、謝るもんか。', r: 'いまさら、 あやまる もん か。', e: 'As if I would apologise now!' }
      ],
      mistakes: [
        { wrong: 'もう二度と行くものではない。(you are angry and refusing, talking to a friend)', right: 'もう二度と行くものか。', why: 'ものではない is a general scolding. For your own angry refusal, close with ものか.' },
        { wrong: '二度と行かないものか。(you mean you will never go)', right: '二度と行くものか。', why: 'ものか already makes the sentence a refusal. Do not add ない: 〜ないものか is a different wish, "if only there were some way".' }
      ],
      patterns: ['ものか', 'もんか']
    },
    {
      slug: 'tai-mono-da',
      title: '〜たいものだ / 〜てほしいものだ',
      pattern: 'Verb たい + ものだ / Verb て + ほしいものだ',
      category: 'expression',
      meaningShort: '"I do hope to": a wish said with feeling.',
      explanation: `You are looking at a photograph of Mount Fuji with a friend. You have never been there. You can say 登りたい, and it is a wish. But it is a small one, like "I want some tea". What you feel is much deeper than that.

You know **ものだ** from N3 as a way to give depth to a memory: 子どものころ、よく遊んだものだ, "how we used to play". Here the same ものだ gives depth to a wish. 一度、富士山に登りたいものだ, "I really would like to climb Mount Fuji, once". The speaker has been feeling it for a while and says it with a sigh.

It follows たい, as a wish about oneself. For a wish about other people, use the て-form and ほしい: 若い人にはもっと本を読んでほしいものだ, "I do wish young people would read more". The form is plain in a diary or a talk, and ものです in polite speech.

You can now say what you long for, and not only what you want.`,
      nuance: 'たいものだ is for a wish that feels far away or hard to reach, said with some feeling. For a want that is right in front of you, plain たい is the natural word. It is not used for the past. For "used to do", the ものだ of memory takes た.',
      buildsOn: 'n3:ta-mono-da',
      bridge: 'ものだ gave depth to a memory at N3. Here it gives depth to a wish: I really would like that.',
      before: { t: '一度、富士山に登りたい。', r: 'いちど、 ふじさん に のぼりたい。', e: 'I want to climb Mount Fuji once.' },
      after: { t: '一度、富士山に登りたいものだ。', r: 'いちど、 ふじさん に のぼりたい もの だ。', e: 'I really would like to climb Mount Fuji, once.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb stem + たいものだ', example: '登りたいものだ' },
        { attachesTo: 'verb-te', rule: 'Verb て + ほしいものだ', example: '読んでほしいものだ' }
      ],
      examples: [
        { t: '年を取る前に、世界中を旅行してみたいものだ。', r: 'とし お とる まえ に、 せかいじゅう お りょこう して みたい もの だ。', e: 'Before I get old, I would love to travel around the world.' },
        { t: '若い人には、もっと本を読んでほしいものだ。', r: 'わかい ひと に わ、 もっと ほん お よんで ほしい もの だ。', e: 'I do wish young people would read more books.' },
        { t: '一度でいいから、ゆっくり温泉に入りたいものです。', r: 'いちど で いい から、 ゆっくり おんせん に はいりたい もの です。', e: 'Just once, I would so like to soak in a hot spring without hurry.' },
        { t: '政治家には、国民の声をもっと聞いてほしいものです。', r: 'せいじか に わ、 こくみん の こえ お もっと きいて ほしい もの です。', e: 'I do wish politicians would listen more to the voice of the people.' }
      ],
      mistakes: [
        { wrong: '子どものころは、よく川で泳ぎたいものだった。(recalling a habit you used to have)', right: '子どものころは、よく川で泳いだものだ。', why: 'To say "used to", the ものだ of memory follows た. たいものだ is a wish.' },
        { wrong: '今すぐ水を飲みたいものだ。(you are thirsty right now)', right: '今すぐ水を飲みたい。', why: 'たいものだ is for a distant, deeply felt wish. A want in front of you is plain たい.' }
      ],
      patterns: ['たいものだ', 'たいものです', 'てほしいものだ', 'てほしいものです']
    },
    {
      slug: 'mono-ga-aru',
      title: '〜ものがある',
      pattern: 'Plain form + ものがある',
      category: 'construction',
      meaningShort: '"There is something about it": a quality you feel but cannot quite name.',
      explanation: `You hear a young singer at a street corner. The voice is not perfect. But something in it makes you stop and listen. You can say 歌が上手だ, but that is not it. It is about more than skill.

At N3, ものだ turned もの into "the way things are". Here もの goes back to being a real noun, a "something": 食べるもの is "something to eat". Put it after a describing clause and the thing has a shape that you can feel but not point at. **ものがある**. 彼の歌には、人の心を動かすものがある, "there is something in his singing that moves people". The sentence before もの says what the thing does or is like. That is as far as the speaker can go, and it is the point.

The clause in front is plain. The place where you find the quality is marked by には: 彼の歌には. It is the sentence of a critic or a fan, and it is common in reviews and in praise of a person's work.

Now you can praise a quality you feel but cannot name, and you do not have to name it.`,
      nuance: 'ものがある is a strong, felt judgement. It is often praise, but it can also be criticism: この説明には、納得できないものがある. It follows a plain verb or adjective that describes the quality. A common set phrase is 目を見張るものがある, "there is something striking".',
      buildsOn: 'n3:mono-da',
      bridge: 'もの as a real "something": there is a quality here I can feel and cannot quite name.',
      before: { t: '彼の歌は人の心を動かす。', r: 'かれ の うた わ ひと の こころ お うごかす。', e: 'His singing moves people.' },
      after: { t: '彼の歌には人の心を動かすものがある。', r: 'かれ の うた に わ ひと の こころ お うごかす もの が ある。', e: 'There is something in his singing that moves people.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ものがある', example: '動かすものがある' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ものがある', example: '鋭いものがある' }
      ],
      examples: [
        { t: 'この絵には、見る人を引きつけるものがある。', r: 'この え に わ、 みる ひと お ひきつける もの が ある。', e: 'There is something in this painting that draws in the viewer.' },
        { t: 'アンナさんの文章には、読む人の心に残るものがあります。', r: 'あんな さん の ぶんしょう に わ、 よむ ひと の こころ に のこる もの が あります。', e: 'There is something in Anna\'s writing that stays in the reader\'s heart.' },
        { t: '最近の彼の成長には、目を見張るものがある。', r: 'さいきん の かれ の せいちょう に わ、 め お みはる もの が ある。', e: 'There is something striking in his recent growth.' },
        { t: '彼女の話し方には、人を安心させるものがある。', r: 'かのじょ の はなしかた に わ、 ひと お あんしん させる もの が ある。', e: 'There is something in the way she speaks that puts people at ease.' }
      ],
      mistakes: [
        { wrong: '彼の歌は、人の心を動かすものだ。(you mean there is something moving about it that you cannot name)', right: '彼の歌には、人の心を動かすものがある。', why: 'ものだ says how things are. To point at a quality you feel in it, say ものがある.' },
        { wrong: 'この絵には、ものがある。', right: 'この絵には、人を引きつけるものがある。', why: 'ものがある needs a clause in front that tells what the thing does or is like.' }
      ],
      patterns: ['ものがある', 'ものがあります']
    },
    {
      slug: 'to-iu-mono-da',
      title: '〜というものだ',
      pattern: 'Plain form / Noun + というものだ',
      category: 'expression',
      register: 'formal',
      meaningShort: '"That is what it is": a firm verdict from common sense.',
      explanation: `Your boss asks you to read ten books by tomorrow. You want to say that this is far too much. You could say 無理だ, "it is impossible". But that is one person's complaint. You want to say it as if any reasonable person would agree.

You know ものだ from N3: it states the way things are. And you know と言う, "to say". Join them with という, and you hold the thing up and name it: それは無理というものだ, "that is what is called impossible". The speaker passes judgement by naming what the thing is. It carries the weight of common sense.

It does two related jobs. It passes a verdict on a situation: それは無理というものだ. And it says what a thing truly is: 友だちが困っているときに助けるのが、友情というものだ. It is firm, and it can sound a little lecturing, like a verdict in an editorial.

Now you can close an argument with a verdict that does not seem to come only from you.`,
      nuance: 'というものだ is a verdict and a definition at once. It sounds firm and slightly formal. Do not confuse it with ということだ, which reports what you heard or sums up what something means.',
      buildsOn: 'n3:mono-da',
      bridge: '"That is what is called X": a firm verdict on something, from common sense.',
      before: { t: 'それは無理だ。', r: 'それ わ むり だ。', e: 'That is impossible.' },
      after: { t: 'それは無理というものだ。', r: 'それ わ むり と いう もの だ。', e: 'That is what you call impossible.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + というものだ', example: '友情というものだ' },
        { attachesTo: 'plain-form', rule: 'Plain clause + というものだ', example: '助けるのが友情というものだ' }
      ],
      examples: [
        { t: '一日で十冊読めと言われても、それは無理というものだ。', r: 'いちにち で じっさつ よめ と いわれて も、 それ わ むり と いう もの だ。', e: 'Even if you are told to read ten books in a day, that is just what is called impossible.' },
        { t: '一人でこんなに大きな荷物を運ぶなんて、無茶というものだ。', r: 'ひとり で こんな に おおきな にもつ お はこぶ なんて、 むちゃ と いう もの だ。', e: 'Carrying such a big load alone is what you call reckless.' },
        { t: '友だちが困っているときに助けるのが、友情というものだ。', r: 'ともだち が こまって いる とき に たすける の が、 ゆうじょう と いう もの だ。', e: 'Helping a friend when they are in trouble is what friendship is.' },
        { t: '子どもの幸せを願うのが、親というものです。', r: 'こども の しあわせ お ねがう の が、 おや と いう もの です。', e: 'Wishing for the child\'s happiness is what a parent is.' }
      ],
      mistakes: [
        { wrong: 'それは無理なものだ。(you are giving a firm verdict)', right: 'それは無理というものだ。', why: 'To name the thing and pass a verdict, put という between the word and ものだ.' },
        { wrong: 'それは無理ということだ。(you are giving a firm verdict)', right: 'それは無理というものだ。', why: 'ということだ reports what you heard or sums up a meaning. というものだ is the verdict.' }
      ],
      patterns: ['というものだ', 'というものです']
    },
    {
      slug: 'to-iu-mono-dewa-nai',
      title: '〜というものではない',
      pattern: 'Plain form + というものではない',
      category: 'expression',
      register: 'formal',
      meaningShort: '"It is not simply the case that": a claim turned over.',
      explanation: `A friend says that an expensive shop is always a good one. You do not agree, and you do not want to say "wrong". You want to say that it is not as simple as that: price is not the whole story.

You know というものだ from the last lesson: それは無理というものだ, a firm verdict. Put the verdict in the negative, **というものではない**, and you do the opposite: you deny that something is simply so. 高ければいいというものではない, "it is not the case that being expensive is enough".

This is a shift of job, not a swap of form. というものだ named a thing and judged it. というものではない does not name a thing. It takes a belief that is too simple and says that it is not simply so. The clause in front is the belief, in the plain form: 高ければいい, 勉強すれば合格する.

It suits reasoned discussion. The polite form is というものではありません. You can now disagree with a simple idea and leave room for what is left out.`,
      nuance: 'というものではない corrects a too-simple idea: "it is not simply so". It does not say that the idea is always false. The belief in front is usually a conditional (ば, たら) or a statement of the type "if X then good". In speech it shortens to ってもんじゃない: 高ければいいってもんじゃない.',
      buildsOn: 'to-iu-mono-da',
      bridge: 'The verdict negated: it is not simply the case that.',
      before: { t: 'それは無理というものだ。', r: 'それ わ むり と いう もの だ。', e: 'That is what you call impossible.' },
      after: { t: '高ければいいというものではない。', r: 'たかければいいというものではない。', e: 'It is not simply the case that expensive is good enough.' },
      formations: [
        { attachesTo: 'plain-form', rule: 'Plain clause + というものではない', example: '高ければいいというものではない' },
        { attachesTo: 'plain-form', rule: 'Plain clause + というものではありません (polite)', example: '多ければいいというものではありません' }
      ],
      examples: [
        { t: '練習すれば勝てるというものではない。', r: 'れんしゅう すれば かてる と いう もの で わ ない。', e: 'It is not simply the case that practice means you win.' },
        { t: '勉強すれば合格するというものではない。', r: 'べんきょう すれば ごうかく する と いう もの で わ ない。', e: 'It is not simply the case that studying means you will pass.' },
        { t: '長く働けばいいというものではありません。', r: 'ながく はたらけば いい と いう もの で わ ありません。', e: 'It is not simply a matter of working long hours.' },
        { t: 'お金があれば幸せになれるというものではない。', r: 'おかね が あれば しあわせ に なれる と いう もの で わ ない。', e: 'It is not simply the case that money brings happiness.' }
      ],
      mistakes: [
        { wrong: 'それは無理というものではない。(you are giving the firm verdict that it is too much)', right: 'それは無理というものだ。', why: 'というものだ gives the verdict. というものではない denies a simple claim.' },
        { wrong: '安いものではない。(you mean cheap does not make it good)', right: '安ければいいというものではない。', why: '安いものではない would mean "it is not cheap". To deny the idea that cheap is enough, use というものではない.' }
      ],
      patterns: ['というものではない', 'というものではありません']
    }
  ]
}

export default chapter
