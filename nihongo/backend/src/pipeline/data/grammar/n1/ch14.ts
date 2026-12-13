import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 14,
  title: 'No way out',
  arc: 'You can say しかない and ざるを得ない, but you can\'t yet say who or what did the forcing, or that a matter will not end until something is done.',
  lessons: [
    {
      slug: 'wo-yoginaku-sareru',
      title: '〜を余儀なくされる',
      pattern: 'Noun + を余儀なくされる',
      category: 'expression',
      register: 'written',
      meaningShort: '"Be forced to": circumstances left no other course.',
      explanation: `You are reading about a sports festival that was cancelled because of a typhoon. You want to write that the organisers were left with no choice. 中止せざるを得なかった says it, but it sounds as if the organisers had some say. You want the sentence to point at the circumstances.

You know **ざるを得ない** from N2: 大会を中止せざるを得なかった. It follows a verb, and the subject is the person who has no choice. **を余儀なくされる** follows a noun and points at the circumstances. 大会は中止を余儀なくされた. "The event was forced into cancellation." 余儀 is an old word for "another way", and 余儀なく is "with no other way". The passive され says that the circumstances forced it.

You will see it constantly in news: 休業を余儀なくされる, 撤退を余儀なくされる, 変更を余儀なくされる. After a verb, add こと: 予定を変えることを余儀なくされた.

Now you can write what happened to someone when the situation left no other path, without blaming a person.`,
      nuance: 'The passive is part of the pattern. The subject is the one forced, and the cause is usually in the first half: 大雪のため, 不況で. If you did it by your choice, do not use it. News writing uses it constantly, and it sounds neutral and a little sorry for the subject.',
      buildsOn: 'n2:zaru-o-enai',
      bridge: 'ざるを得ない follows a verb. を余儀なくされる follows a noun and points at the circumstances: no other course was left to you.',
      before: { t: '大会を中止せざるを得なかった。', r: 'たいかい お ちゅうし せ ざる お えなかった。', e: 'We had no choice but to cancel the event.' },
      after: { t: '大会は中止を余儀なくされた。', r: 'たいかい わ ちゅうし お よぎなく された。', e: 'The event was forced into cancellation.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を余儀なくされる', example: '中止を余儀なくされる' },
        { attachesTo: 'verb-plain', rule: 'Verb + こと + を余儀なくされる', example: '変更することを余儀なくされる' }
      ],
      examples: [
        { t: '大雪のため、多くの店が休業を余儀なくされた。', r: 'おおゆき の ため、 おおく の みせ が きゅうぎょう お よぎなく された。', e: 'Because of the heavy snow, many shops were forced to close.' },
        { t: '工場は、原料の不足から、生産の縮小を余儀なくされている。', r: 'こうじょう わ、 げんりょう の ふそく から、 せいさん の しゅくしょう お よぎなく されて いる。', e: 'The factory is being forced to scale back production because of a shortage of raw materials.' },
        { t: 'ケンは病気のため、退職を余儀なくされた。', r: 'けん わ びょうき の ため、 たいしょく お よぎなく された。', e: 'Because of illness, Ken was forced to retire.' },
        { t: '台風の影響で、船は予定を変更することを余儀なくされた。', r: 'たいふう の えいきょう で、 ふね わ よてい お へんこう する こと お よぎなく された。', e: 'Because of the typhoon, the ship was forced to change its schedule.' }
      ],
      mistakes: [
        { wrong: '大雪のため、多くの店が休業せざるを得なくされた。', right: '大雪のため、多くの店が休業を余儀なくされた。', why: 'ざるを得ない already says there was no choice, and it takes no passive. To have the circumstances do the forcing, use a noun with を余儀なくされる.' },
        { wrong: '大会は中止するを余儀なくされた。', right: '大会は中止を余儀なくされた。', why: 'を余儀なくされる follows a noun. After a verb, you need こと: 中止することを余儀なくされた.' }
      ],
      patterns: ['余儀なく']
    },
    {
      slug: 'wo-yoginaku-saseru',
      title: '〜を余儀なくさせる',
      pattern: 'Cause が + Person に + Noun + を余儀なくさせる',
      category: 'expression',
      register: 'written',
      meaningShort: '"Force someone into": the cause as the subject.',
      explanation: `You are writing the headline for a story about the same event, but you want the cause, not the victim, to be the subject. The typhoon did it. You want the typhoon to stand first.

You know **を余儀なくされる** from the last lesson: 大会は中止を余儀なくされた. The event is the subject, and the passive says that it was forced. Turn the sentence round, and the cause becomes the subject. **を余儀なくさせる** is the causative: 大雨が大会の中止を余儀なくさせた. "The heavy rain forced the event into cancellation." The one who is forced takes に if it is a person: 病気が彼に引退を余儀なくさせた.

The passive version says what happened to the subject. The causative version says what the cause did. Both are written. You will see the causative in editorials and in history, where the writer wants to name the force: 戦争, 不況, 病気, 災害.

Now you can say what forced the outcome, and give the cause its own place in the sentence.`,
      nuance: 'The cause is the subject, usually an abstract noun: 戦争, 不況, 病気, 大雨. A person who forces another by will is rare here: for that, use 〜させる or 〜に強いる. The person who is forced takes に: 人々に避難生活を余儀なくさせた.',
      buildsOn: 'wo-yoginaku-sareru',
      bridge: 'The same event seen from the other side. The cause becomes the subject, and it forces the outcome.',
      before: { t: '大会は中止を余儀なくされた。', r: 'たいかい わ ちゅうし お よぎなく された。', e: 'The event was forced into cancellation.' },
      after: { t: '大雨が大会の中止を余儀なくさせた。', r: 'おおあめ が たいかい の ちゅうし お よぎなく させた。', e: 'The heavy rain forced the event into cancellation.' },
      formations: [
        { attachesTo: 'noun', rule: 'Cause が + Noun を余儀なくさせる', example: '大雨が中止を余儀なくさせた' },
        { attachesTo: 'noun', rule: 'Cause が + Person に + Noun を余儀なくさせる', example: '病気が彼に引退を余儀なくさせた' }
      ],
      examples: [
        { t: '度重なる不況が、多くの会社に事業の縮小を余儀なくさせた。', r: 'たびかさなる ふきょう が、 おおく の かいしゃ に じぎょう の しゅくしょう お よぎなく させた。', e: 'Repeated recessions forced many companies to scale back their business.' },
        { t: '厳しい寒さが、登山隊に引き返すことを余儀なくさせた。', r: 'きびしい さむさ が、 とざんたい に ひきかえす こと お よぎなく させた。', e: 'The bitter cold forced the climbing party to turn back.' },
        { t: '長引く戦争が、人々に避難生活を余儀なくさせた。', r: 'ながびく せんそう が、 ひとびと に ひなん せいかつ お よぎなく させた。', e: 'The protracted war forced people to live as evacuees, away from their homes.' },
        { t: '突然の怪我が、ケンに引退を余儀なくさせた。', r: 'とつぜん の けが が、 けん に いんたい お よぎなく させた。', e: 'A sudden injury forced Ken into retirement.' }
      ],
      mistakes: [
        { wrong: '大雨が大会の中止を余儀なくされた。', right: '大雨が大会の中止を余儀なくさせた。', why: 'When the cause is the subject, it forces: 余儀なくさせる. The one who is forced takes される.' },
        { wrong: '長引く戦争が、人々を避難生活を余儀なくさせた。', right: '長引く戦争が、人々に避難生活を余儀なくさせた。', why: 'The person who is forced takes に. A second を cannot stand beside を余儀なく.' }
      ],
      patterns: ['余儀なくさせ']
    },
    {
      slug: 'zu-ni-wa-sumanai',
      title: '〜ずにはすまない',
      pattern: 'Verb ない-stem + ずには済まない',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Cannot get away without": the matter will not be settled unless you do.',
      explanation: `You broke a friend's camera by accident. He has not said a word, and you could keep quiet. But you know that the matter will not be settled unless you apologise. It is not a feeling that rises in you. It is a sense of what the situation demands.

You know **ずにはいられない** from N2: 謝らずにはいられない, "I cannot help apologising". That is a pull from inside you. **ずには済まない** is a push from outside. 済む is "to be settled". 謝らずには済まない. "It will not be settled unless I apologise." The matter itself requires it, and it will not close until you act.

The verb is in the ない-stem, as with ずにはいられない: 謝らず, 辞めず, 弁償せず. する becomes せず. The form is stiff and formal. You will hear it in the voice of a person who understands what the situation requires, or who says what a person in a bad position should do.

Now you can say that the situation will not allow you to leave it alone, and that you must act.`,
      nuance: 'ずにはいられない is a feeling you cannot resist. ずには済まない is an obligation that comes from the situation. It often ends in だろう when it judges someone else: 社長は辞めずには済まないだろう. In speech you will also hear ないでは済まない, with the same meaning. The voice is formal.',
      buildsOn: 'n2:zu-ni-wa-irarenai',
      bridge: 'ずにはいられない is a pull from inside you. ずには済まない is a push from outside: the matter will not be settled unless you do.',
      before: { t: '謝らずにはいられない。', r: 'あやまらず には いられない。', e: 'I cannot help apologising.' },
      after: { t: '謝らずには済まない。', r: 'あやまらず に わ すまない。', e: 'It will not be settled unless I apologise.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ずには済まない', example: '謝らずには済まない' },
        { attachesTo: 'verb-irregular', rule: 'する → せずには済まない', example: '弁償せずには済まない' }
      ],
      examples: [
        { t: 'ここまで大きな問題になったのだから、社長は辞めずには済まないだろう。', r: 'ここ まで おおきな もんだい に なった の だから、 しゃちょう わ やめず に わ すまない だろう。', e: 'Now that it has become such a big problem, the president will not be able to avoid resigning.' },
        { t: '人の物を壊したら、弁償せずには済まない。', r: 'ひと の もの お こわしたら、 べんしょう せず に わ すまない。', e: 'If you break someone\'s belongings, it will not be settled unless you pay for them.' },
        { t: 'マリアにあんなことを言ってしまった。一度会って謝らずには済まない。', r: 'まりあ に あんな こと お いって しまった。 いちど あって あやまらず に わ すまない。', e: 'I said such a thing to Maria. It will not be settled unless I meet her and apologise.' },
        { t: '約束を破った以上、ケンは説明せずには済まないだろう。', r: 'やくそく お やぶった いじょう、 けん わ せつめい せず に わ すまない だろう。', e: 'Having broken the promise, Ken will have to explain.' },
        { t: '彼は謝らずには済まない。', r: 'かれ わ あやまらず に わ すまない。', e: 'He will not be able to avoid apologising.' }
      ],
      mistakes: [
        { wrong: '悲しい映画を見て、泣かずには済まなかった。(your own feeling)', right: '悲しい映画を見て、泣かずにはいられなかった。', why: 'Your own feeling that you cannot resist is ずにはいられない. ずには済まない is for what the situation requires.' },
        { wrong: '謝るずには済まない。', right: '謝らずには済まない。', why: 'ずには follows the ない-stem: 謝らず, not 謝る.' }
      ],
      patterns: ['ずには済まない', 'ずには済みません', 'ずには済まなかった']
    },
    {
      slug: 'zu-ni-wa-okanai',
      title: '〜ずにはおかない',
      pattern: 'Verb ない-stem + ずにはおかない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Is bound to": will not rest until it brings about its effect.',
      explanation: `You have watched a film that shook the whole audience. Nobody left unmoved. You want to say that the film has a power that works on people, and that it will not let them go until it has moved them. It is not that they cannot help it. It is that the film does it to them.

You know **ずには済まない** from the last lesson: 彼は謝らずには済まない, "he cannot get away without apologising". The subject is the one who must act. **ずにはおかない** turns the sentence round. おく is "to leave as it is", so おかない is "will not leave it". 彼に謝らせずにはおかない. "I will not leave it until he apologises." The pair changes two things, the particle and the verb. 彼は becomes 彼に and 謝らず becomes the causative 謝らせず, because now someone else makes him do it. Or, with a thing as the subject: この映画は、見る人を感動させずにはおかない. "This film is bound to move whoever sees it."

The verb in front is often a causative: 泣かせず, 反省させず, 認めさせず. The subject is a person with a firm will, or a thing with a force: a film, a speech, a case.

Now you can say that something has an effect that it will not fail to bring about.`,
      nuance: 'ずにはおかない has two uses: a person who will not let a matter drop ("I will make him apologise"), and a thing that has power over those who meet it (a film, a speech, a scandal). The second is the usual one in writing. It is firm and a little large, and it sits in reviews and columns.',
      buildsOn: 'zu-ni-wa-sumanai',
      bridge: 'ずには済まない: I cannot leave it undone. ずにはおかない: I, or it, will not let things rest until it happens. Often with a causative.',
      before: { t: '彼は謝らずには済まない。', r: 'かれ わ あやまらず に わ すまない。', e: 'He will not be able to avoid apologising.' },
      after: { t: '彼に謝らせずにはおかない。', r: 'かれ に あやまらせずにはおかない。', e: 'I will not rest until I make him apologise.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ずにはおかない', example: '感動させずにはおかない' },
        { attachesTo: 'verb-causative', rule: 'Causative ない-stem + ずにはおかない', example: '謝らせずにはおかない' }
      ],
      examples: [
        { t: 'この映画は、見る人を泣かせずにはおかない。', r: 'この えいが わ、 みる ひと お なかせずにはおかない。', e: 'This film is bound to make everyone who sees it cry.' },
        { t: '彼の発言は、批判を招かずにはおかないだろう。', r: 'かれ の はつげん わ、 ひはん お まねかずにはおかない だろう。', e: 'His remark is bound to draw criticism.' },
        { t: 'すずき先生の厳しい指導は、生徒を鍛えずにはおかない。', r: 'すずき せんせい の きびしい しどう わ、 せいと お きたえずにはおかない。', e: 'Mr Suzuki\'s strict teaching is bound to toughen his pupils.' },
        { t: 'ケンの努力は、周りの人を動かさずにはおかなかった。', r: 'けん の どりょく わ、 まわり の ひと お うごかさずにはおかなかった。', e: 'Ken\'s efforts did not fail to move the people around him.' }
      ],
      mistakes: [
        { wrong: '警察に呼ばれたので、説明せずにはおかない。(you must explain)', right: '警察に呼ばれたので、説明せずには済まない。', why: 'When the situation requires you to act, use ずには済まない. ずにはおかない is a will, or a force that works on others.' },
        { wrong: 'あの映画は、見る人を感動せずにはおかない。', right: 'あの映画は、見る人を感動させずにはおかない。', why: 'The film acts on people, so the verb is causative: 感動させず.' }
      ],
      patterns: ['ずにはおかない', 'ずにはおかなかった']
    }
  ]
}

export default chapter
