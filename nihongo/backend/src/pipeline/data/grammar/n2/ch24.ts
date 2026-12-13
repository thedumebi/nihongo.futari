import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 24,
  title: 'Can\'t, must, mustn\'t',
  arc: 'You know "can\'t" as ability and "must" as a rule. You can\'t yet say in writing that there is no other way, or that you could not do it even if you tried.',
  lessons: [
    {
      slug: 'hoka-nai',
      title: '〜(より)ほかない',
      pattern: 'Plain verb (dictionary form) + (より)ほかない',
      category: 'expression',
      register: 'written',
      meaningShort: '"There is no other way but to": しかない, in the voice of writing.',
      explanation: `You are writing a short report about a delayed train. The line is closed, there is no bus, and the only thing left to say is that people had to wait. In a chat you would say 待つしかない. On paper that sounds too light, like a shrug.

You have **しかない** after a verb from N3: 待つしかない, "there is nothing to do but wait". The word しか meant "nothing but", and the rest of the sentence was left to the verb. **ほか** is a noun, "the other", so **ほかない** says the same thing by naming it outright: there is no "other" left. 待つほかない. You can make it a little fuller with より: 待つよりほかない, "there is no way other than waiting". More often you meet the short form.

The verb is in the dictionary form, and the rest of the sentence is plain, as in a report or a news story. The polite ending is ほかありません: 待つほかありません.

This is a shift of register, not of meaning. You can now say "no choice" in writing, and the next lesson shows the most formal way to say it.`,
      nuance: 'ほかない is the written, slightly firmer partner of しかない. It lives in reports, news and speeches. Between friends しかない is the natural one. Both follow the dictionary form of a verb.',
      buildsOn: 'n3:shika-nai-verb',
      bridge: 'しかない after a verb is "no choice but to". ほか means "other", so ほかない says the same on paper: there is no other way.',
      before: { t: '今は待つしかない。', r: 'いま わ まつ しか ない。', e: 'There is nothing to do now but wait.' },
      after: { t: '今は待つほかない。', r: 'いま わ まつ ほか ない。', e: 'There is no other way now but to wait.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ほかない', example: '待つほかない' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + よりほかない', example: '待つよりほかない' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ほかありません (polite)', example: '待つほかありません' }
      ],
      examples: [
        { t: '台風で電車が止まったので、歩いて帰るほかない。', r: 'たいふう で でんしゃ が とまった ので、 あるいて かえる ほか ない。', e: 'The trains have stopped for the typhoon, so there is no way but to walk home.' },
        { t: '契約を守らない会社との取引は、やめるほかありません。', r: 'けいやく お まもらない かいしゃ と の とりひき わ、 やめる ほか ありません。', e: 'We have no choice but to stop dealing with a company that does not keep its contracts.' },
        { t: '原因がわからないので、調査を続けるよりほかない。', r: 'げんいん が わからない ので、 ちょうさ お つづける より ほか ない。', e: 'We do not know the cause, so there is no other way than to continue the investigation.' },
        { t: '一人で行くのが無理なら、マリアさんに頼むほかない。', r: 'ひとり で いく の が むり なら、 まりあ さん に たのむ ほか ない。', e: 'If going alone is not possible, there is no other way but to ask Maria.' }
      ],
      mistakes: [
        { wrong: 'バスが来ないから、待つほかないよね。(talking to a friend at the bus stop)', right: 'バスが来ないから、待つしかないよね。', why: 'ほかない is the written voice. Between friends, しかない is the natural one.' },
        { wrong: '待ったほかない。', right: '待つほかない。', why: 'ほかない follows the dictionary form of the verb. It never takes た.' }
      ],
      patterns: ['ほかない', 'ほかありません', 'よりほか']
    },
    {
      slug: 'zaru-o-enai',
      title: '〜ざるを得ない',
      pattern: 'Verb ない-stem + ざるを得ない',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Cannot help but": no choice, said with reluctance, in formal speech and writing.',
      explanation: `A company has lost its biggest customer. The manager has to tell the staff that some of them will lose their jobs. He does not want to say it, and he wants the words to show that. しかない would sound flat. ほかない states the fact, but it does not show the weight.

You know the old negative **ず** from N3: 行かず, "without going". Its other shape is **ざる**, and it is the same word, used before a noun. 行かざる means "not going", and the ない-stem is the same stem you use in 行かない. 得ない means "cannot get": the verb 得る, "to obtain", in the negative. Put them together and the sentence says "I cannot fail to": 辞めざるを得ない, "I cannot but resign".

Take the ない-stem of the verb and add ざるを得ない: 行かない becomes 行かざるを得ない. する is the exception, and its stem is せ: せざるを得ない. Do not say しざる. The 得ない is read えない.

The feeling is reluctance. The speaker would rather not, and the situation leaves no choice. You can now say "I have to, and I do not like it" in a formal voice.`,
      nuance: 'ざるを得ない carries regret that しかない does not always have. It is a formal, slightly stiff set phrase from an older form of the language. In everyday talk with friends, しかない or なきゃいけない is more natural.',
      buildsOn: 'n3:shika-nai-verb',
      bridge: 'The same "no choice", in formal dress. It is built on the old negative ず you met: 行かず, 行かざる. する becomes せざる.',
      before: { t: '仕事をやめるしかない。', r: 'しごと お やめる しか ない。', e: 'There is nothing to do but quit the job.' },
      after: { t: '仕事をやめざるを得ない。', r: 'しごと お やめ ざる お えない。', e: 'I cannot help but quit the job.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-stem + ざるを得ない', example: '行かざるを得ない' },
        { attachesTo: 'verb-irregular', rule: 'する → せざるを得ない', example: 'せざるを得ない' }
      ],
      examples: [
        { t: '雨が強いので、旅行を延期せざるを得ない。', r: 'あめ が つよい ので、 りょこう お えんき せ ざる お えない。', e: 'The rain is strong, so we cannot help but postpone the trip.' },
        { t: '天気が悪かったので、試合を中止せざるを得なかった。', r: 'てんき が わるかった ので、 しあい お ちゅうし せ ざる お えなかった。', e: 'The weather was bad, so we had no choice but to cancel the match.' },
        { t: '全員が反対したので、ケンさんは計画を変えざるを得なかった。', r: 'ぜんいん が はんたい した ので、 けん さん わ けいかく お かえ ざる お えなかった。', e: 'Everyone opposed it, so Ken could not help but change the plan.' },
        { t: '会社の経営が苦しいので、来年から料金を上げざるを得ません。', r: 'かいしゃ の けいえい が くるしい ので、 らいねん から りょうきん お あげ ざる お えません。', e: 'The company\'s finances are difficult, so we cannot help but raise the fees from next year.' }
      ],
      mistakes: [
        { wrong: '夢のためだ。こうなったら、やらざるを得ない。(you are eager and fired up)', right: '夢のためだ。こうなったら、やるしかない。', why: 'しかない can be cheerful resolve. ざるを得ない always carries reluctance: the situation forces you.' },
        { wrong: '会議を中止しざるを得ない。', right: '会議を中止せざるを得ない。', why: 'する is the exception: its stem in this pattern is せ.' }
      ],
      patterns: ['ざるを得ない', 'ざるを得ません', 'ざるを得なかった', 'ざるを得ませんでした']
    },
    {
      slug: 'te-wa-naranai',
      title: '〜てはならない',
      pattern: 'Verb て + はならない',
      category: 'construction',
      register: 'formal',
      meaningShort: '"Must not": a rule for everyone, in law, signs and principle.',
      explanation: `You are reading the rules posted at the entrance of a lab. 実験中に食べてはならない. These are not words to one person. They are rules that hold for anyone who walks in.

You know **てはいけない** from N5: a person tells another person, here and now, not to do something. ここで写真を撮ってはいけない. The same shape with **ならない** in place of いけない makes it a rule for everyone: ここで写真を撮ってはならない. You have met ならない in なければならない, "must", where it says that something is required. Here the same word, in the negative frame of てはならない, says that something is forbidden.

The attachment is the same as てはいけない: the て-form of the verb, then はならない. The polite ending is てはなりません. You will find it in laws, notices, codes of conduct and in moral teaching.

Now you can read a rule, and write one that speaks to everyone. The shift is from one person's order to a standing principle.`,
      nuance: 'てはならない forbids as a principle. It does not suit a single person in a conversation: telling a friend 撮ってはならないよ sounds like a lecture. The spoken, personal version is てはいけない.',
      buildsOn: 'n5:te-wa-ikemasen',
      bridge: 'てはいけない tells one person. てはならない states a rule for everyone: laws, signs, moral teaching.',
      before: { t: 'ここで写真を撮ってはいけない。', r: 'ここ で しゃしん お とって わ いけない。', e: 'You must not take photos here.' },
      after: { t: 'ここで写真を撮ってはならない。', r: 'ここ で しゃしん お とって わ ならない。', e: 'Photographs are not to be taken here.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + はならない', example: '撮ってはならない' },
        { attachesTo: 'verb-te', rule: 'Verb て + はなりません (polite)', example: '触れてはなりません' }
      ],
      examples: [
        { t: '人の命を軽く考えてはならない。', r: 'ひと の いのち お かるく かんがえて わ ならない。', e: 'One must not think lightly of human life.' },
        { t: '子どもに危険な遊びをさせてはなりません。', r: 'こども に きけん な あそび お させて わ なりません。', e: 'Children must not be allowed to play dangerous games.' },
        { t: '試験中に、他の人の答えを見てはならない。', r: 'しけん ちゅう に、 ほか の ひと の こたえ お みて わ ならない。', e: 'During the exam, you must not look at another person\'s answers.' },
        { t: '仕事の秘密を外に話してはならない。', r: 'しごと の ひみつ お そと に はなして わ ならない。', e: 'Secrets of the work must not be told to outsiders.' }
      ],
      mistakes: [
        { wrong: 'ごめん、部屋で写真を撮ってはならないよ。(telling a friend in your flat)', right: 'ごめん、部屋で写真を撮ってはいけないよ。', why: 'てはならない states a rule for everyone. One person telling another uses てはいけない.' },
        { wrong: '人の命を軽く考えるはならない。', right: '人の命を軽く考えてはならない。', why: 'はならない follows the て-form of the verb.' }
      ],
      patterns: ['てはならない', 'てはなりません']
    },
    {
      slug: 'you-ni-mo',
      title: '〜ようにも〜ない',
      pattern: 'Volitional + にも + same verb in the negative potential',
      category: 'construction',
      meaningShort: '"I want to, but I cannot": a wish blocked by the situation.',
      explanation: `The shop has closed, your wallet is at home, and you cannot pay. You want to buy the book. You are not unwilling. You can say 買えない, but that only says "I cannot", and it does not say that you wanted to.

You know **ようがない** from N3: there is no way to do it. 連絡しようがない: I have no means to contact them. It states the lack of a means. **ようにも** shows the effort that was blocked: 連絡しようにも連絡できない, "I would contact them, but I cannot". The verb is put in the volitional form (連絡しよう, the "let's" you know from N4), then にも, then the same verb in its negative potential: できない.

The same verb appears twice. First as an intention (買おう), then as an impossibility (買えない). The meaning is "I want to, but I still cannot". The reason is in the circumstances, never in the speaker's will, and a reason usually comes first: お金がなくて, 声が出なくて.

Now you can say that you would do it, and that the situation will not let you. It is a sigh, but a composed one.`,
      nuance: 'The second verb is nearly always the negative potential of the same verb (買おうにも買えない). It reports that the speaker wants to act, and that the way is shut. It is neutral in register, and common in writing and in speech.',
      buildsOn: 'n3:you-ga-nai',
      bridge: 'ようがない: there is no way to do it. ようにも〜ない: I want to and would try, but still cannot. Volitional form, にも, then the potential negative.',
      before: { t: '電話番号がわからないので、連絡しようがない。', r: 'でんわ ばんごう が わからない ので、 れんらく しよう が ない。', e: 'I do not know the phone number, so there is no way to contact them.' },
      after: { t: '電話番号がわからないので、連絡しようにも連絡できない。', r: 'でんわ ばんごう が わからない ので、 れんらく しよう に も れんらく できない。', e: 'I do not know the phone number, so I cannot contact them, much as I want to.' },
      formations: [
        { attachesTo: 'verb-volitional', rule: 'Volitional + にも + the same verb in the negative potential', example: '買おうにも買えない' },
        { attachesTo: 'verb-suru', rule: 'Noun + しようにも + できない', example: '勉強しようにもできない' }
      ],
      examples: [
        { t: '財布を忘れたので、買おうにも買えなかった。', r: 'さいふ お わすれた ので、 かおう に も かえなかった。', e: 'I had forgotten my wallet, so I could not buy it, though I wanted to.' },
        { t: '雪が多くて、行こうにも行けない。', r: 'ゆき が おおくて、 いこう に も いけない。', e: 'There is a lot of snow, so I cannot go, though I want to.' },
        { t: '高い熱が出て、起きようにも起きられない。', r: 'たかい ねつ が でて、 おきよう に も おきられない。', e: 'I have a high fever, so I cannot get up, though I want to.' },
        { t: '周りの音が大きくて、勉強しようにもできない。', r: 'まわり の おと が おおきくて、 べんきょう しよう に も できない。', e: 'The noise around me is loud, so I cannot study, though I want to.' }
      ],
      mistakes: [
        { wrong: 'お金がなくて、買おうにも買わない。(you want it but have no money)', right: 'お金がなくて、買おうにも買えない。', why: 'The second verb is the negative potential: 買えない, "cannot buy". 買わない would mean "do not buy".' },
        { wrong: '食べようも食べられない。', right: '食べようにも食べられない。', why: 'The volitional is followed by にも. も alone is not enough.' }
      ],
      patterns: ['ようにも']
    }
  ]
}

export default chapter
