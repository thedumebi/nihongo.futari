import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 16,
  title: 'Not quite yes, not quite no',
  arc: 'You can say できない and やる, but you can\'t yet refuse without refusing, miss without failing, or agree without committing.',
  lessons: [
    {
      slug: 'sokoneru',
      title: '〜そこねる',
      pattern: 'Verb ます-stem + そこねる',
      category: 'auxiliary',
      meaningShort: '"Miss the chance to": you meant to do it and did not get there in time.',
      explanation: `You overslept, and the train you wanted left without you. You did not choose to stay behind, and you were not unable to ride trains. You were too late. Japanese has a word for that kind of miss.

You know **かねる** from N2: it holds back by choice, "I cannot bring myself to". It is polite refusal. **そこねる** is a different thing. You meant to do it, you were on the way, and the chance slipped past. 乗りかねる and 乗りそこねる are close in sound, but far apart in meaning. The first one says "I would rather not board". The second says "I tried to board, and missed it". 朝の電車に乗りそこねた.

Put the ます-stem of the verb in front of そこねる: 食べそこねる, 聞きそこねる, 会いそこねる. It is everyday speech, and it is nearly always in the past. In writing you will also see そこなう, the same word in its other shape.

Now you can say that you missed a chance and mean exactly that, with no refusal and no failure of skill in it.`,
      nuance: 'The callback sentence, その電車には乗りかねる, is a stepping stone and not a model: かねる is almost never used about a train. It is there to show how far the two words are apart. そこねる is not about ability. If you could not do it because you lacked the skill, use できない.',
      buildsOn: 'n2:kaneru',
      bridge: 'かねる holds back by choice. そこねる meant to do it and missed the chance. Everyday speech.',
      before: { t: 'その電車には乗りかねる。', r: 'その でんしゃ に わ のりかねる。', e: 'I cannot bring myself to board that train.' },
      after: { t: 'その電車に乗りそこねた。', r: 'その でんしゃ に のりそこねた。', e: 'I missed that train.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + そこねる', example: '乗りそこねる' },
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + そこなう (written)', example: '聞きそこなう' }
      ],
      examples: [
        { t: '寝坊して、朝の電車に乗りそこねた。', r: 'ねぼう して、 あさ の でんしゃ に のりそこねた。', e: 'I overslept and missed the morning train.' },
        { t: '忙しくて、昼ご飯を食べそこねた。', r: 'いそがしくて、 ひるごはん お たべそこねた。', e: 'I was so busy that I missed my lunch.' },
        { t: '大事な話を聞きそこねてしまった。', r: 'だいじな はなし お ききそこねて しまった。', e: 'I missed hearing the important talk.' },
        { t: 'マリアに会いそこねて、残念だった。', r: 'まりあ に あいそこねて、 ざんねん だった。', e: 'I missed seeing Maria, which was a pity.' }
      ],
      mistakes: [
        { wrong: 'その電車に乗りかねた。(you ran to the platform and the doors closed)', right: 'その電車に乗りそこねた。', why: 'かねる means you could not bring yourself to. When the chance slipped by, use そこねる.' }
      ],
      patterns: ['そこねる', 'そこねた', 'そこなう']
    },
    {
      slug: 'dou-ni-mo',
      title: '〜どうにも〜ない',
      pattern: 'どうにも + potential verb ない',
      category: 'adverb',
      meaningShort: '"There is no way at all": whatever you try, it cannot be done.',
      explanation: `The key has gone, the door is locked, and you have tried everything you can think of. If you say 入れない, it only says you cannot go in. You want to say that every way is closed.

You know **ようにも** from N2: 直そうにも直せない. "I want to mend it, but I cannot." It names the one thing you want to do and says it will not happen. **どうにも** widens that from one attempt to all attempts. どう is "how", にも is "even by", and with a negative it says that by no means at all can the thing be done. どうにも直せない: "there is no way to mend it, however I try".

Put どうにも in front of a negative, usually the potential form: どうにもできない, どうにも動けない, どうにもわからない. You will also hear どうにもならない, "nothing can be done", a set phrase.

Now you can give up in full, and make it clear that you gave up only after trying everything.`,
      nuance: 'どうにも always goes with a negative, or with a word of difficulty such as 困る. It is a feeling of being stuck. It is common in speech and in writing alike, and its tone is one of helplessness, not blame.',
      buildsOn: 'n2:you-ni-mo',
      bridge: 'ようにも〜ない: I want to, but cannot. どうにも〜ない widens it: whatever I try, it cannot be done.',
      before: { t: '直そうにも直せない。', r: 'なおそう に も なおせない。', e: 'I want to mend it, but I cannot.' },
      after: { t: 'どうにも直せない。', r: 'どうにも なおせない。', e: 'There is no way I can mend it.' },
      formations: [
        { attachesTo: 'verb-potential', rule: 'どうにも + potential verb + ない', example: 'どうにも直せない' },
        { attachesTo: 'verb-plain', rule: 'どうにも + ならない / できない', example: 'どうにもならない' }
      ],
      examples: [
        { t: '鍵をなくして、どうにも家に入れない。', r: 'かぎ お なくして、 どうにも いえ に はいれない。', e: 'I have lost my key, and there is no way I can get into the house.' },
        { t: '熱が高くて、どうにも動けない。', r: 'ねつ が たかくて、 どうにも うごけない。', e: 'My fever is so high that I cannot move at all.' },
        { t: '説明を聞いても、どうにも納得できない。', r: 'せつめい お きいて も、 どうにも なっとく できない。', e: 'Even after hearing the explanation, I cannot accept it at all.' },
        { t: 'ケンの気持ちは、どうにも理解できない。', r: 'けん の きもち わ、 どうにも りかい できない。', e: 'I cannot understand how Ken feels, whatever I do.' }
      ],
      mistakes: [
        { wrong: '何度やっても、直そうにも直せない。(you have tried every method)', right: '何度やっても、どうにも直せない。', why: 'ようにも names the one thing you want to do. When every way is closed, どうにも is the word.' },
        { wrong: 'どうにも直せる。', right: 'どうにも直せない。', why: 'どうにも ends in a negative. It says there is no way at all.' }
      ],
      patterns: ['どうにも']
    },
    {
      slug: 'nai-mono-demo-nai',
      title: '〜ないものでもない',
      pattern: 'Verb ない-form + ものでもない',
      category: 'expression',
      meaningShort: '"It is not that I will not": a hedged yes, if the terms suit.',
      explanation: `A friend asks you to join a project. You do not want to say yes, since you do not know the terms. You do not want to say no either. You want an answer that leaves the door open.

You know **わけではない** from N3: やらないわけではない. It denies part of a claim: it is not that I will not do it. **ないものでもない** goes one step further. It turns the denial into an offer and waits for the terms: I might do it, if the conditions are right. 条件がよければ、やらないものでもない. "If the terms are good, I might do it." Two negatives make a cautious yes.

Put the verb in the ない form and add ものでもない: 行かないものでもない, 考えないものでもない. A condition usually comes first, as in the example, and it names what it would take.

Now you can say "perhaps" without saying "perhaps", and keep your answer open until you hear more.`,
      nuance: 'It is a very guarded yes, and it sounds a little old and careful. Do not use it when you are sure of your answer. It is heard mostly from older speakers and in writing. The next lesson gives the shorter, everyday form.',
      buildsOn: 'n3:wake-dewa-nai',
      bridge: 'わけではない denies part of a claim. ないものでもない denies a refusal: it is not that I will not, if the conditions suit.',
      before: { t: 'やらないわけではない。', r: 'やらない わけ で わ ない。', e: 'It is not that I will not do it.' },
      after: { t: '条件がよければ、やらないものでもない。', r: 'じょうけん が よければ、 やらない もの で も ない。', e: 'If the terms are good, I might do it.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + ものでもない', example: 'やらないものでもない' },
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + ものでもありません', example: '考えないものでもありません' }
      ],
      examples: [
        { t: '頼まれれば、手伝わないものでもない。', r: 'たのまれれば、 てつだわない もの で も ない。', e: 'If I am asked, I might help.' },
        { t: '値段が安ければ、買わないものでもない。', r: 'ねだん が やすければ、 かわない もの で も ない。', e: 'If the price is low, I might buy it.' },
        { t: 'マリアが謝れば、許さないものでもない。', r: 'まりあ が あやまれば、 ゆるさない もの で も ない。', e: 'If Maria apologises, I might forgive her.' },
        { t: '時間があれば、行かないものでもない。', r: 'じかん が あれば、 いかない もの で も ない。', e: 'If I have time, I might go.' }
      ],
      mistakes: [
        { wrong: '食べたくないものでもない。(you say you do not mind eating it)', right: '食べたくないわけではない。', why: 'ものでもない follows the ない-form of a verb. After a want, use わけではない.' }
      ],
      patterns: ['ないものでもない', 'ないものでもありません']
    },
    {
      slug: 'naku-mo-nai',
      title: '〜なくもない',
      pattern: 'Verb ない-form (ない → なく) + もない',
      category: 'expression',
      meaningShort: '"Not that I do not": an admission of a little of something.',
      explanation: `A colleague suggests a plan, and you are not convinced. You do not want to say 反対だ either. You want to admit that her idea is not out of the question.

The last lesson showed **ないものでもない**, a hedged yes to a request. **なくもない** is the shorter and softer cousin of it. Turn the ない into なく and add もない: 認められない becomes 認められなくもない. "It is not out of the question." It admits a little of something: not much, not fully, but it is there.

It follows the ない-form of a verb, very often a potential: 食べられなくもない, 読めなくもない. You will find it in speech, with a half smile.

Now you can admit something small without giving ground, and keep both the other person's feelings and your own view.`,
      nuance: 'Say it after a remark you half agree with: その案も、認められなくもない, but... A positive answer will often follow with が or けど. The before-sentence, 行かないものでもない, is a stepping stone and not a model: it is stiff. The pair also shifts the job. ないものでもない hedged a future act, and なくもない admits a view or a fact that already exists.',
      buildsOn: 'nai-mono-demo-nai',
      bridge: 'Shorter and softer. It admits a little of something: it is possible, somewhat.',
      before: { t: '行かないものでもない。', r: 'いかない もの で も ない。', e: 'It is not that I will not go.' },
      after: { t: 'その案も、認められなくもない。', r: 'その あん も、 みとめられなく も ない。', e: 'That plan is not out of the question.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form (ない → なく) + もない', example: '認められなくもない' }
      ],
      examples: [
        { t: '彼の言い分も、認められなくもない。', r: 'かれ の いいぶん も、 みとめられなく も ない。', e: 'His argument is not entirely unacceptable.' },
        { t: '練習すれば、読めなくもない。', r: 'れんしゅう すれば、 よめなく も ない。', e: 'With practice, you could read it.' },
        { t: 'この料理は、食べられなくもない。', r: 'この りょうり わ、 たべられなく も ない。', e: 'You can eat this dish, if you must.' },
        { t: '高いが、払えなくもない値段だ。', r: 'たかい が、 はらえなく も ない ねだん だ。', e: 'It is expensive, but it is not a price I could not pay.' }
      ],
      mistakes: [
        { wrong: 'その案も、認められないものでもない。(a soft, short remark in conversation)', right: 'その案も、認められなくもない。', why: 'ものでもない is longer and stiffer. For a short, soft admission, drop もので and use なくもない.' }
      ],
      patterns: ['なくもない']
    },
    {
      slug: 'ni-koshita-koto-wa-nai',
      title: '〜に越したことはない',
      pattern: 'Plain form + に越したことはない',
      category: 'expression',
      meaningShort: '"Nothing beats it": best if possible, even though it may not be.',
      explanation: `Your friend is packing for a trip. You think it is better if the bags are light, and you do not want to order her about. You want to say what is best, while accepting that it may not be possible.

You know **ほうがいい** from N5: 早いほうがいい. It recommends one choice and speaks to a person: do it this way. **に越したことはない** is quieter. 越す is "to exceed", so the phrase says that there is nothing that surpasses it. 早いに越したことはない. "Nothing beats being early." You are not telling anyone what to do. You are saying what would be ideal.

Put the plain form of a verb, an adjective or a noun in front: 安いに越したことはない, 用心するに越したことはない. It is a general truth, and the speaker often adds a but: 安いに越したことはないが、品質も大事だ.

Now you can state an ideal without turning it into an order, and leave room for the ideal to be out of reach.`,
      nuance: 'It stays general. ほうがいい can press the person in front of you to act now. に越したことはない can be said to a person as advice, but it states what is ideal, not what they must do. A noun or a な-adjective goes in front as it is, without だ: 無事に越したことはない.',
      buildsOn: 'n5:hou-ga',
      bridge: 'ほうがいい recommends. に越したことはない says nothing beats it, while accepting that it may not be possible.',
      before: { t: '早い方がいい。', r: 'はやい ほう が いい。', e: 'Sooner is better.' },
      after: { t: '早いに越したことはない。', r: 'はやい に こした こと わ ない。', e: 'Nothing beats being early.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に越したことはない', example: '用心するに越したことはない' },
        { attachesTo: 'i-adj', rule: 'い-adjective + に越したことはない', example: '安いに越したことはない' },
        { attachesTo: 'noun', rule: 'Noun + に越したことはない', example: '健康に越したことはない' }
      ],
      examples: [
        { t: '荷物は、少ないに越したことはない。', r: 'にもつ わ、 すくない に こした こと わ ない。', e: 'With luggage, the less the better.' },
        { t: '備えは、あるに越したことはない。', r: 'そなえ わ、 ある に こした こと わ ない。', e: 'It is always better to be prepared.' },
        { t: '値段は安いに越したことはないが、品質も大事だ。', r: 'ねだん わ やすい に こした こと わ ない が、 ひんしつ も だいじ だ。', e: 'The cheaper the better, but quality matters too.' },
        { t: '大事な試験の前は、早く寝るに越したことはない。', r: 'だいじな しけん の まえ わ、 はやく ねる に こした こと わ ない。', e: 'Before an important exam, nothing beats an early night.' }
      ],
      mistakes: [
        { wrong: '電車が遅れているから、早く出るに越したことはない。(you urge a friend to leave right now)', right: '電車が遅れているから、早く出たほうがいい。', why: 'に越したことはない states a general truth. To press a person to act now, use ほうがいい.' }
      ],
      patterns: ['に越したことはない', 'に越したことはありません']
    },
    {
      slug: 'te-mo-sashitsukaenai',
      title: '〜てもさしつかえない',
      pattern: 'Verb て-form + も差し支えない',
      category: 'expression',
      register: 'formal',
      meaningShort: '"It will cause no difficulty": permission in office language.',
      explanation: `A customer asks whether she may pay next week. You are the clerk. てもいいです is correct, but at a counter it sounds a little loose. You want to say it in the language of the office: it will cause no difficulty.

You know **てもいい** from N5: もう帰ってもいいです, "you may go home now". It gives permission. **てもさしつかえない** gives the same permission, with a different word at the end. 差し支える means "to be in the way, to be hindered", so 差し支えない is "nothing is in the way". もう帰っても差し支えありません. "It will cause no difficulty if you go home now."

It follows the て-form, and the polite form is 差し支えありません. A condition version is common in letters and phone calls: 午後でも差し支えなければ、お伺いします. "If the afternoon is no trouble, I will come." On its own, 差し支えなければ means "if you do not mind", and it opens a polite request.

Now you can give permission in the voice of a shop, an office or a letter.`,
      nuance: 'Both 差し支えない and 差し支えありません sound formal, and they are heard in shops, offices and polite letters. To a friend, て-form + もいいよ is the right register.',
      buildsOn: 'n5:te-mo-ii',
      bridge: 'てもいい gives permission. てもさしつかえない gives it in office language: it will cause no difficulty.',
      before: { t: 'もう帰ってもいいです。', r: 'もう かえって も いい です。', e: 'You may go home now.' },
      after: { t: 'もう帰っても差し支えありません。', r: 'もう かえって も さしつかえ ありません。', e: 'It will cause no difficulty if you go home now.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て-form + も差し支えない', example: '帰っても差し支えない' },
        { attachesTo: 'verb-te', rule: 'Verb て-form + も差し支えありません', example: '使っても差し支えありません' },
        { attachesTo: 'noun', rule: 'Noun + でも差し支えない', example: '来週でも差し支えない' }
      ],
      examples: [
        { t: '期限は、来週でも差し支えありません。', r: 'きげん わ、 らいしゅう でも さしつかえ ありません。', e: 'Next week will do for the deadline.' },
        { t: 'この部屋は、自由に使っても差し支えありません。', r: 'この へや わ、 じゆう に つかって も さしつかえ ありません。', e: 'You may use this room freely.' },
        { t: '写真を撮っても差し支えありませんか。', r: 'しゃしん お とって も さしつかえ ありません か。', e: 'Would it be all right to take photographs?' },
        { t: '差し支えなければ、ご住所をお教えください。', r: 'さしつかえ なければ、 ご じゅうしょ お おおしえ ください。', e: 'If you do not mind, please tell me your address.' }
      ],
      mistakes: [
        { wrong: 'もう帰っても差し支えないよ。(to a close friend)', right: 'もう帰ってもいいよ。', why: 'さしつかえない belongs to an office or a letter. To a friend, てもいい is the natural voice.' }
      ],
      patterns: ['差し支えない', '差し支えありません', '差し支えなければ']
    }
  ]
}

export default chapter
