import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 6,
  title: 'The very instant',
  arc: 'You can say "as soon as" with とすぐ, but you can\'t yet say "the very instant", or what kind of instant it was.',
  lessons: [
    {
      slug: 'ya-ina-ya',
      title: '〜や否や',
      pattern: 'Verb (dictionary form) + や否や',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"The moment that": the second action follows at once.',
      explanation: `You are writing a news report about a school. The bell rang, and the pupils were out of the room before the sound had finished. とすぐ is correct, but it is a plain word for a plain gap. You want the report to feel the speed.

You know **か否か** from N2: "whether or not", with 否 meaning "not". 否 also has a second life in this pattern. 否や is "or not yet?", a question asked and answered in the same breath. Did it happen or not? The next thing is already happening. ベルが鳴るや否や、教室を出た. "The very moment the bell rang, they left the room."

Add や否や to the dictionary form of the verb, even when the sentence is in the past. The first action is the cue, and the second follows so close behind it that there is hardly any space between them. Both actions really happened, and the writer is reporting them, so the second clause never contains a request or a plan.

Now you can report two events that touch each other, in the voice of a news report or a story.`,
      nuance: 'や否や is written and a little formal. The second action is usually something that happened without a plan: a reaction, a rush. For a request, an intention or an order, use たらすぐ.',
      buildsOn: 'n2:ka-ina-ka',
      bridge: '否 is the "or not" you know from か否か. "Did it happen or not yet?" The second action is that close behind the first.',
      before: { t: 'ベルが鳴るとすぐ、教室を出た。', r: 'べる が なる と すぐ、 きょうしつ お でた。', e: 'As soon as the bell rang, they left the classroom.' },
      after: { t: 'ベルが鳴るや否や、教室を出た。', r: 'べる が なる や いな や、 きょうしつ お でた。', e: 'The very moment the bell rang, they left the classroom.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + や否や', example: '鳴るや否や' }
      ],
      examples: [
        { t: '部長は席に着くや否や、話し始めた。', r: 'ぶちょう わ せき に つく や いな や、 はなしはじめた。', e: 'The manager began to talk the moment he sat down.' },
        { t: 'ケンは家に帰るや否や、ソファに倒れ込んだ。', r: 'けん わ いえ に かえる や いな や、 そふぁ に たおれこんだ。', e: 'Ken collapsed onto the sofa the moment he got home.' },
        { t: '新製品が発売されるや否や、店の前に長い列ができた。', r: 'しんせいひん が はつばい される や いな や、 みせ の まえ に ながい れつ が できた。', e: 'The moment the new product went on sale, a long queue formed in front of the shop.' },
        { t: '彼女は電話を切るや否や、泣き出した。', r: 'かのじょ わ でんわ お きる や いな や、 なきだした。', e: 'She burst into tears the moment she hung up.' }
      ],
      mistakes: [
        { wrong: '昨日は家に帰るや否や、寝ちゃったよ。(chatting to a friend)', right: '昨日は家に帰るとすぐ、寝ちゃったよ。', why: 'や否や is written, the voice of a report or a story. Telling a friend, とすぐ is the one.' },
        { wrong: '家に着くや否や、電話してください。', right: '家に着いたらすぐ、電話してください。', why: 'や否や reports what happened. A request needs たらすぐ.' },
        { wrong: 'ベルが鳴ったや否や、教室を出た。', right: 'ベルが鳴るや否や、教室を出た。', why: 'や否や follows the dictionary form, even when the sentence is in the past.' }
      ],
      patterns: ['や否や']
    },
    {
      slug: 'ga-hayai-ka',
      title: '〜が早いか',
      pattern: 'Verb (dictionary form) + が早いか',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"Quicker than": the second action wins the race.',
      explanation: `The bell rings in a school, and a crowd of children is already at the door. In your story, you want to say that they moved faster than the sound could fade. や否や is good, but you want one more notch of speed.

You know **や否や** from the last lesson: the second action follows the first without a gap. **が早いか** says it another way. 早い is "quick", and か asks the question: was the first thing quicker, or the second? ベルが鳴るが早いか、教室を飛び出した. "No sooner had the bell rung than they were out of the room." The answer is left hanging, and the reader feels that the two things happened together.

It also follows the dictionary form of a verb, even for a past event. Both actions really happened. The writer is telling you what they saw, so the second clause holds a reaction or a rush, never an instruction or a plan.

Now you can write about speed with a little more drama, and you will recognise the voice of a storyteller reporting what happened.`,
      nuance: 'が早いか feels a little more narrative than や否や, and a little more physical. It suits a rush, a grab, a jump. It is written, and it is a set pattern, so the が and 早い do not change.',
      buildsOn: 'ya-ina-ya',
      bridge: 'や否や is fast. が早いか asks which was quicker, and so sounds faster still. Both report things that really happened.',
      before: { t: 'ベルが鳴るや否や、教室を出た。', r: 'べる が なる や いな や、 きょうしつ お でた。', e: 'The very moment the bell rang, they left the classroom.' },
      after: { t: 'ベルが鳴るが早いか、教室を出た。', r: 'べる が なる が はやい か、 きょうしつ お でた。', e: 'No sooner had the bell rung than they were out of the classroom.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + が早いか', example: '鳴るが早いか' }
      ],
      examples: [
        { t: '子どもたちは授業が終わるが早いか、校庭へ駆け出した。', r: 'こどもたち わ じゅぎょう が おわる が はやい か、 こうてい え かけだした。', e: 'No sooner had the lesson ended than the children ran out to the schoolyard.' },
        { t: '試合が終わるが早いか、観客は出口に向かった。', r: 'しあい が おわる が はやい か、 かんきゃく わ でぐち に むかった。', e: 'No sooner had the match ended than the crowd headed for the exits.' },
        { t: 'アンナは手紙を受け取るが早いか、封を切って読み始めた。', r: 'あんな わ てがみ お うけとる が はやい か、 ふう お きって よみはじめた。', e: 'Anna tore open the letter and began to read it as soon as she received it.' },
        { t: 'ケンは部屋に入るが早いか、窓を開けた。', r: 'けん わ へや に はいる が はやい か、 まど お あけた。', e: 'No sooner had Ken entered the room than he opened the window.' }
      ],
      mistakes: [
        { wrong: '席に着くが早いか、始めてください。', right: '席に着いたらすぐ、始めてください。', why: 'が早いか reports what happened. A request needs たらすぐ.' },
        { wrong: 'ベルが鳴ったが早いか、教室を出た。', right: 'ベルが鳴るが早いか、教室を出た。', why: 'が早いか follows the dictionary form, even when the sentence is in the past.' }
      ],
      patterns: ['が早いか']
    },
    {
      slug: 'nari-immediately',
      title: '〜なり',
      pattern: 'Verb (dictionary form) + なり',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"No sooner than": one person, and the second act is a surprise.',
      explanation: `Your friend walked into the room and, with no greeting, burst into tears. That is not what anyone expects of a person who has just arrived. You want to report both actions as a single flash, and to show that the second one was a surprise.

You know **が早いか** from the last lesson: the second action follows the first with hardly a gap. Here is a third way to say it. **なり** does the same, but with two conditions. First, one person does both actions: the same subject opens the door and bursts into tears. Second, the second action is something nobody expected: an outburst, a collapse, a rush.

彼は部屋に入るなり、泣き出した. "No sooner had he entered the room than he burst into tears." Put the dictionary form of the verb before なり. Do not use it for two different people, and do not use it for an expected action: 入るなり、挨拶した sounds odd, because greeting is what one does.

Now you can tell a story in which one action sets off another in a single breath, and the reader feels the shock.`,
      nuance: 'The pair is not minimal here. The sentence needs one subject and a surprising second action, so the after-sentence changes more than the connector. なり is written and slightly literary. Do not confuse it with なり in AなりBなり, "A or B or whatever". なり reports someone else\'s sudden action as an onlooker sees it. About your own actions it sounds odd; use とすぐ.',
      buildsOn: 'ga-hayai-ka',
      bridge: 'The same speed, but なり needs one person doing both actions, and the second is something nobody expected.',
      before: { t: 'ケンは部屋に入るが早いか、窓を開けた。', r: 'けん わ へや に はいる が はやい か、 まど お あけた。', e: 'No sooner had Ken entered the room than he opened the window.' },
      after: { t: 'ケンは部屋に入るなり、泣き出した。', r: 'けん わ へや に はいる なり、 なきだした。', e: 'No sooner had Ken entered the room than he burst into tears.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + なり', example: '入るなり' }
      ],
      examples: [
        { t: '弟は帰ってくるなり、ベッドに倒れ込んだ。', r: 'おとうと わ かえって くる なり、 べっど に たおれこんだ。', e: 'The moment my younger brother came home, he collapsed onto the bed.' },
        { t: 'アンナは私の顔を見るなり、顔を背けた。', r: 'あんな わ わたし の かお お みる なり、 かお お そむけた。', e: 'Anna took one look at my face and turned away.' },
        { t: 'マリアは名前を聞くなり、顔色を変えた。', r: 'まりあ わ なまえ お きく なり、 かおいろ お かえた。', e: 'The moment Maria heard the name, her face changed.' },
        { t: '赤ちゃんは母親の顔を見るなり、泣きやんだ。', r: 'あかちゃん わ ははおや の かお お みる なり、 なきやんだ。', e: 'The baby stopped crying the moment it saw its mother\'s face.' }
      ],
      mistakes: [
        { wrong: 'ベルが鳴るなり、生徒たちは教室を飛び出した。', right: 'ベルが鳴るが早いか、生徒たちは教室を飛び出した。', why: 'The bell and the pupils are two different subjects. が早いか allows that. なり needs one person doing both actions.' },
        { wrong: '家に着くなり、手を洗った。', right: '家に着くとすぐ、手を洗った。', why: 'Washing hands is expected. なり wants a second action that nobody saw coming.' }
      ],
      patterns: ['なり、']
    },
    {
      slug: 'soba-kara',
      title: '〜そばから',
      pattern: 'Verb (dictionary form / た form) + そばから',
      category: 'conjunction',
      register: 'written',
      meaningShort: '"No sooner than, every time": done and undone again.',
      explanation: `You tidy your child's room, and he is already dropping the toys again. You learn a new word, and it leaves your head. Something happens once, and then it is undone at once. And it happens every time. None of the last three lessons can say that, because they describe one single moment.

You know **なり** from the last lesson: one action, and a surprising second one right after it, once. **そばから** is the same speed, but repeated. 私は名前を聞くそばから、忘れてしまう. "No sooner do I hear a name than I forget it." The pattern describes a habit, and a frustrated one, because what you do gets undone.

そば is "side" or "edge", and から is "from". The sense is "from the very side of the first action, the second one starts". Use the dictionary form or the た form of the verb before そばから. The tone is a sigh: you are annoyed, or resigned.

Now you can describe a loop, the kind of effort that never seems to hold, in a single phrase.`,
      nuance: 'The pair is not minimal. なり is one event, そばから needs a repeating one, so the before and after sentences differ in more than the connector. The second action is nearly always the opposite or the undoing of the first: tidy and mess, learn and forget.',
      buildsOn: 'nari-immediately',
      bridge: 'なり is one moment. そばから is the same moment again and again: no sooner done than undone, every time.',
      before: { t: 'マリアは名前を聞くなり、顔色を変えた。', r: 'まりあ わ なまえ お きく なり、 かおいろ お かえた。', e: 'The moment Maria heard the name, her face changed.' },
      after: { t: '私は名前を聞くそばから、忘れてしまう。', r: 'わたし わ なまえ お きく そば から、 わすれて しまう。', e: 'No sooner do I hear a name than I forget it.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + そばから', example: '聞くそばから' },
        { attachesTo: 'verb-ta', rule: 'た form + そばから', example: '言ったそばから' }
      ],
      examples: [
        { t: '片づけるそばから、子どもが散らかす。', r: 'かたづける そば から、 こども が ちらかす。', e: 'No sooner do I tidy up than the children make a mess.' },
        { t: '草を取るそばから、また生えてくる。', r: 'くさ お とる そば から、 また はえて くる。', e: 'No sooner do I pull the weeds than they grow back.' },
        { t: '覚えるそばから忘れていくので、毎日復習している。', r: 'おぼえる そば から わすれて いく ので、 まいにち ふくしゅう して いる。', e: 'I forget things as soon as I learn them, so I review every day.' },
        { t: '言ったそばから、ケンはまた同じ間違いをする。', r: 'いった そば から、 けん わ また おなじ まちがい お する。', e: 'No sooner have I told him than Ken makes the same mistake again.' }
      ],
      mistakes: [
        { wrong: 'マリアは家に入るそばから、泣き出した。(it happened once)', right: 'マリアは家に入るなり、泣き出した。', why: 'そばから is for something that happens again and again. A single event takes なり.' },
        { wrong: '片づけてそばから、散らかす。', right: '片づけるそばから、散らかす。', why: 'そばから follows the dictionary form or the た form, not the て form.' }
      ],
      patterns: ['そばから']
    },
    {
      slug: 'tara-saigo',
      title: '〜たら最後 / 〜たが最後',
      pattern: 'Verb た form + ら / が + 最後',
      category: 'expression',
      meaningShort: '"Once it happens, that is the end": no way back.',
      explanation: `Your friend Ken starts a story about his old club, and everyone at the table goes quiet. They know he cannot be stopped. You want to say that once the story begins, it is over: nobody will stop him. 話し始めると止まらない is correct, but it is flat.

You know **たら** from N5: "when" or "if". 話し始めたら、止まらない. Add **最後**, "the last", and that moment becomes the point of no return. 話し始めたら最後、止まらない. "Once he starts talking, that is the end of it: he will not stop." The same pattern is written たが最後, with が in place of ら, and it sounds a little more forceful and more old-fashioned.

What follows 最後 is nearly always a bad or irreversible result: he will not stop, it will not work again, there is no escape. The first action is a moment you cannot take back, and the second clause says what is then certain.

Now you can warn of a one-way door: say what happens once someone, or something, crosses it.`,
      nuance: 'たら最後 is for an outcome that cannot be undone, and usually an unwelcome one. It fits a person with a fixed habit, a machine that breaks, or a secret that spreads. A good outcome does not take this pattern. たが最後 is the same pattern in a harder, more literary voice.',
      buildsOn: 'n5:tara',
      bridge: 'たら says "once it happens". Add 最後 and that moment is the last chance: after it, there is no going back.',
      before: { t: 'ケンは話し始めたら、止まらない。', r: 'けん わ はなしはじめたら、 とまらない。', e: 'Once Ken starts talking, he does not stop.' },
      after: { t: 'ケンは話し始めたら最後、止まらない。', r: 'けん わ はなしはじめたら さいご、 とまらない。', e: 'Once Ken starts talking, that is the end of it: he does not stop.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た form + ら + 最後', example: '話し始めたら最後' },
        { attachesTo: 'verb-ta', rule: 'た form + が + 最後 (literary)', example: '知られたが最後' }
      ],
      examples: [
        { t: 'この機械は水に落ちたら最後、二度と動かない。', r: 'この きかい わ みず に おちたら さいご、 にど と うごかない。', e: 'Once this machine falls in water, it will never work again.' },
        { t: '一度怒り出したら最後、あの人は誰の話も聞かない。', r: 'いちど おこりだしたら さいご、 あの ひと わ だれ の はなし も きかない。', e: 'Once that person gets angry, he listens to nobody.' },
        { t: '一度信用を失ったが最後、客は戻ってこない。', r: 'いちど しんよう お うしなった が さいご、 きゃく わ もどって こない。', e: 'Once trust is lost, the customers do not come back.' },
        { t: '部長に見つかったら最後、残業は避けられない。', r: 'ぶちょう に みつかったら さいご、 ざんぎょう わ さけられない。', e: 'Once the manager spots you, overtime is unavoidable.' }
      ],
      mistakes: [
        { wrong: '宿題が終わったら最後、遊びに行ける。(good news)', right: '宿題が終わったら、遊びに行ける。', why: 'たら最後 leads to something irreversible and usually bad. For a good result, use plain たら.' },
        { wrong: '見つかったら最後、もう一度やってみる。', right: '見つかったら最後、もう逃げられない。', why: 'After 最後 comes what is now certain, not a new attempt.' }
      ],
      patterns: ['たら最後', 'たが最後']
    },
    {
      slug: 'hazumi-ni',
      title: '〜はずみに',
      pattern: 'Verb た form + はずみに',
      category: 'expression',
      meaningShort: '"As I happened to": a small movement tips into an accident.',
      explanation: `You trip on a step, and your wallet flies out of your pocket. You did not drop it on purpose. The movement carried it. 転んだとき、財布を落とした is true, but とき only tells us when. It does not say that the first movement was the cause.

You know **とき** from N5: "when". 転んだとき、財布を落とした. **はずみ** is the swing or the bounce of a movement. 転んだはずみに、財布を落とした. "As I fell, I dropped my wallet." The first movement carried you along into the second, which you did not intend. The accident is a by-product of the motion.

Use the た form of the verb before はずみに. The first action is a sudden, small, physical one: fall, stand up, turn round, brake. The second is something that went wrong because of it. Do not use it for planned acts or for slow changes.

Now you can explain a small accident as the chain it was, and you can say why it was nobody's fault.`,
      nuance: 'The second event is unintended and physical. It reports a consequence nobody meant. The pattern also has the idiom 何かのはずみに, "by some chance", which is used for a secret or a memory slipping out. はずみで means the same and is just as common: 転んだはずみで. 拍子に is a near twin, with the same meaning and the same た form: 立ち上がった拍子に. Its set phrase ふとした拍子に, "at some chance moment", is used for a memory or a feeling that comes back without warning.',
      buildsOn: 'n5:toki',
      bridge: 'とき only says when. はずみに says the first movement carried you into an accident you did not intend.',
      before: { t: '転んだとき、財布を落とした。', r: 'ころんだ とき、 さいふ お おとした。', e: 'When I fell, I dropped my wallet.' },
      after: { t: '転んだはずみに、財布を落とした。', r: 'ころんだ はずみ に、 さいふ お おとした。', e: 'As I fell, I dropped my wallet.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た form + はずみに', example: '転んだはずみに' },
        { attachesTo: 'noun', rule: '何かのはずみに', example: '何かのはずみに' },
        { attachesTo: 'verb-ta', rule: 'た form + 拍子に (the same)', example: '立ち上がった拍子に' }
      ],
      examples: [
        { t: '立ち上がったはずみに、机の角で頭を打った。', r: 'たちあがった はずみ に、 つくえ の かど で あたま お うった。', e: 'As I stood up, I hit my head on the corner of the desk.' },
        { t: '急ブレーキをかけたはずみに、荷物が棚から落ちた。', r: 'きゅう ぶれーき お かけた はずみ に、 にもつ が たな から おちた。', e: 'When the driver braked hard, the luggage fell from the rack.' },
        { t: '振り向いたはずみに、マリアの花瓶に腕が当たった。', r: 'ふりむいた はずみ に、 まりあ の かびん に うで が あたった。', e: 'As I turned round, my arm hit Maria\'s vase.' },
        { t: 'ちょっとしたはずみに、ケンは秘密を話してしまった。', r: 'ちょっと した はずみ に、 けん わ ひみつ お はなして しまった。', e: 'In a careless moment, Ken let the secret slip.' },
        { t: 'ふとした拍子に、昔のことを思い出す。', r: 'ふと した ひょうし に、 むかし の こと お おもいだす。', e: 'At some chance moment, I remember old times.' }
      ],
      mistakes: [
        { wrong: '電車が止まったはずみに、アナウンスが流れた。', right: '電車が止まったとき、アナウンスが流れた。', why: 'はずみに needs a movement that carries into an accident. An announcement is only a matter of time, so use とき.' },
        { wrong: '転ぶはずみに、財布を落とした。', right: '転んだはずみに、財布を落とした。', why: 'はずみに follows the た form. The movement has already happened.' }
      ],
      patterns: ['はずみに', '拍子に']
    }
  ]
}

export default chapter
