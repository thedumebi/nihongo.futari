import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 21,
  title: 'The coat comes off: the ない-form',
  arc: 'You can say a plain "do", but not a plain "don\'t", and several everyday patterns are built on it.',
  lessons: [
    {
      slug: 'nai',
      title: '〜ない',
      pattern: 'Verb (ない-form)',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain negative of a verb: "do not".',
      explanation: `A friend asks whether you eat meat. Among friends you would not say 食べません. You have already learned to say 食べる without the coat, but you cannot yet say "I don't".

You know 食べません. ません is the polite way to say "do not". Take the coat off and what is left is **ない**. For る-verbs, put ない where ます was: 食べます becomes 食べない. For う-verbs, the last sound of the stem moves from the i row to the a row: 書きます becomes 書かない, 飲みます becomes 飲まない. When the stem ends in a bare い, the a-row sound is わ: 会います becomes 会わない. Two verbs are irregular: します becomes しない, and 来ます becomes 来ない, read こない.

You have met this ない before, in じゃない and in 高くない. It works exactly like the ない in じゃない and 高くない: it is shaped like an い-adjective, and that is why it can change the way an い-adjective does. The rest of this chapter depends on it.

One more verb behaves differently. あります becomes ない: お金がない, "I have no money". Now you can say a plain "I don't" for almost any verb.`,
      nuance: '食べない covers both "I do not eat" and "I will not eat", as 食べる covers both.',
      buildsOn: 'masen',
      bridge: 'ません with the coat off. る-verbs put ない where ます was. う-verbs shift the last stem sound from i to a: 書き becomes 書か. しない and 来ない are irregular, and あります becomes ない alone.',
      before: { t: 'わたしは肉を食べません。', r: 'わたし わ にく お たべません。', e: 'I do not eat meat.' },
      after: { t: 'わたしは肉を食べない。', r: 'わたし わ にく お たべ ない。', e: 'I do not eat meat.' },
      formations: [
        { attachesTo: 'verb-ru', rule: 'る-verb stem + ない', example: '食べます → 食べない' },
        { attachesTo: 'verb-u', rule: 'う-verb stem, i sound changed to a sound, + ない (い becomes わ)', example: '書きます → 書かない' },
        { attachesTo: 'verb-irregular', rule: 'します → しない, 来ます → 来ない', example: 'しない、来ない' },
        { attachesTo: 'verb-aru', rule: 'あります → ない', example: 'お金がない。' }
      ],
      examples: [
        { t: 'わたしは肉を食べない。', r: 'わたし わ にく お たべ ない。', e: 'I do not eat meat.' },
        { t: 'ケンは朝ごはんを食べない。', r: 'けん わ あさごはん お たべ ない。', e: 'Ken does not eat breakfast.' },
        { t: '今日は学校に行かない。', r: 'きょう わ がっこう に いか ない。', e: 'I am not going to school today.' },
        { t: 'マリアはコーヒーを飲まない。', r: 'まりあ わ こーひー お のま ない。', e: 'Maria does not drink coffee.' }
      ],
      mistakes: [
        { wrong: 'わたしは書きない。', right: 'わたしは書かない。', why: 'With a う-verb the stem sound moves to the a row first: 書き becomes 書か.' },
        { wrong: 'わたしは会あない。', right: 'わたしは会わない。', why: 'When the stem ends in a bare い, as in 会います, the a-row sound is わ: 会わない, 言わない.' }
      ],
      patterns: ['かない', 'さない', 'たない', 'まない', 'らない', 'わない', 'がない', 'ばない', 'べない', 'みない', 'ねない', 'きない', 'しない', 'こない']
    },
    {
      slug: 'naide-kudasai',
      title: '〜ないでください',
      pattern: 'Verb (ない-form) + で + ください',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Please do not: a polite request against an action.',
      explanation: `You are in a quiet room, and someone near you has started to eat. You want to ask them, politely, not to. You can ask people to do things, but you cannot yet ask them to stop.

You know ここで食べてください. てください asks someone to do something: a て-form, then ください. To ask the opposite, put the ない-form in front instead, and add **で**. 食べないでください. "Please do not eat." The ください is the same ください, and the request is still polite.

You can now ask someone to stop, or to leave something undone, in a polite way. The rule is the same for every verb: ない-form first, then でください.`,
      nuance: 'ないでください asks. てはいけません is firmer: it states a rule. Between friends you will hear the shorter ないで, and the last lesson of this chapter covers it.',
      buildsOn: 'kudasai',
      bridge: 'てください asks someone to do something. Put ないで in place of て and it asks them not to.',
      before: { t: 'ここで食べてください。', r: 'ここ で たべて ください。', e: 'Please eat here.' },
      after: { t: 'ここで食べないでください。', r: 'ここ で たべ ない で ください。', e: 'Please do not eat here.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + で + ください', example: '食べないでください。' }
      ],
      examples: [
        { t: 'ここで食べないでください。', r: 'ここ で たべ ない で ください。', e: 'Please do not eat here.' },
        { t: 'ここに入らないでください。', r: 'ここ に はいら ない で ください。', e: 'Please do not go in here.' },
        { t: 'ここで電話しないでください。', r: 'ここ で でんわ し ない で ください。', e: 'Please do not make phone calls here.' },
        { t: 'ここで話さないでください。', r: 'ここ で はなさ ない で ください。', e: 'Please do not talk here.' }
      ],
      mistakes: [
        { wrong: 'ここで食べてないでください。', right: 'ここで食べないでください。', why: 'There is no て here. ないで replaces て, so you do not use both.' },
        { wrong: 'ここで食べませんでください。', right: 'ここで食べないでください。', why: 'ください follows the plain ない-form and で, never ません.' }
      ],
      patterns: ['ないで']
    },
    {
      slug: 'te-negative',
      title: '〜ないで',
      pattern: 'Verb (ない-form) + で',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Without doing: a negative that joins to the next action.',
      explanation: `You skipped breakfast this morning, and went straight to school. You want to say it in one sentence. You can say 朝ごはんを食べませんでした, and then say 学校に行きました, but that is two separate pieces.

You know 食べないでください. Look at the ないで inside it. It is a negative that is ready to be joined to whatever comes next. ください is only one thing that can come next. Use ないで on its own with another verb, and it says "without doing the first thing, I did the second": 朝ごはんを食べないで、学校に行きました. "I went to school without eating breakfast."

You saw the て-form join two actions in order. ないで does the same job for a negative. It is the て-form's negative twin, and the second verb carries the tense, as it did before.

Now you can describe how you did something by naming what you left out.`,
      nuance: 'ないで describes the way something is done: "without doing". It does not give a reason. When the first part is the cause of the second, Japanese uses a different form, which comes in the next lesson.',
      buildsOn: 'naide-kudasai',
      bridge: 'The ないで inside ないでください works on its own as a negative て-form: doing the main action without doing this one.',
      before: { t: '朝ごはんを食べないでください。', r: 'あさごはん お たべ ない で ください。', e: 'Please do not eat breakfast.' },
      after: { t: '朝ごはんを食べないで、学校に行きました。', r: 'あさごはん お たべ ない で、 がっこう に いきました。', e: 'I went to school without eating breakfast.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + で, then the main verb', example: '食べないで、行きました。' }
      ],
      examples: [
        { t: '朝ごはんを食べないで、学校に行きました。', r: 'あさごはん お たべ ない で、 がっこう に いきました。', e: 'I went to school without eating breakfast.' },
        { t: '何も言わないで、帰りました。', r: 'なにも いわ ない で、 かえりました。', e: 'I went home without saying anything.' },
        { t: '友だちに会わないで、帰りました。', r: 'ともだち に あわ ない で、 かえりました。', e: 'I went home without meeting my friend.' },
        { t: 'でんきをけさないで、ねました。', r: 'でんき お けさ ない で、 ねました。', e: 'I went to bed without turning off the light.' }
      ],
      mistakes: [
        { wrong: '朝ごはんを食べないでください、学校に行きました。', right: '朝ごはんを食べないで、学校に行きました。', why: 'ください asks for something. To describe what you did without eating, stop at ないで and carry on with the next verb.' }
      ],
      patterns: []
    },
    {
      slug: 'nakute',
      title: '〜なくて',
      pattern: 'Verb (ない-form, い → くて)',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'Not, and so: a negative that gives a cause.',
      explanation: `You skipped breakfast, but this time you want to say why. There was no time. You can say ないで to describe how you went to school, but you cannot yet say it was the reason.

You know 朝ごはんを食べないで、学校に行きました, "I went to school without eating breakfast". Now remember what you learned about ない: it is shaped like an い-adjective. An い-adjective changes い to くて to join to what follows, as in 高くて. ない does the same: **なくて**. So 時間がない becomes 時間がなくて, "there is no time, and so".

Put it before the result: 時間がなくて、朝ごはんを食べませんでした. "I had no time, so I did not eat breakfast." You already know that て can say a cause, when the first part leads to a feeling or a result. なくて is that て, in the negative.

Both ないで and なくて are negatives joined to what follows. ないで says how, and なくて says why.`,
      nuance: 'The ない before なくて is the ない of any verb: 来ない gives 来なくて, 分からない gives 分からなくて. What follows なくて reports what happened or how you felt. It cannot be a request, an invitation or a plan: not 時間がなくて、帰りましょう.',
      buildsOn: 'te-negative',
      bridge: 'ない is shaped like an い-adjective, so it has a くて form too: なくて. ないで is "without doing". なくて gives a cause: "not, and so".',
      before: { t: '朝ごはんを食べないで、学校に行きました。', r: 'あさごはん お たべ ない で、 がっこう に いきました。', e: 'I went to school without eating breakfast.' },
      after: { t: '時間がなくて、朝ごはんを食べませんでした。', r: 'じかん が なくて、 あさごはん お たべませんでした。', e: 'I had no time, so I did not eat breakfast.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form, い becomes くて', example: '来ない → 来なくて' },
        { attachesTo: 'verb-aru', rule: 'ない → なくて', example: '時間がなくて' }
      ],
      examples: [
        { t: '時間がなくて、朝ごはんを食べませんでした。', r: 'じかん が なくて、 あさごはん お たべませんでした。', e: 'I had no time, so I did not eat breakfast.' },
        { t: 'お金がなくて、買いませんでした。', r: 'おかね が なくて、 かいませんでした。', e: 'I had no money, so I did not buy it.' },
        { t: 'バスが来なくて、こまりました。', r: 'ばす が こなくて、 こまりました。', e: 'The bus did not come, and I was stuck.' },
        { t: 'ケンさんが来なくて、マリアさんと二人で食べました。', r: 'けん さん が こなくて、 まりあ さん と ふたり で たべました。', e: 'Ken did not come, so Maria and I ate.' }
      ],
      mistakes: [
        { wrong: '時間がないで、朝ごはんを食べませんでした。', right: '時間がなくて、朝ごはんを食べませんでした。', why: 'ないで means "without doing", and only follows a verb. 時間がない is not something you do, so it joins with なくて.' }
      ],
      patterns: ['なくて']
    },
    {
      slug: 'nakutemo-ii-n5',
      title: '〜なくてもいいです',
      pattern: 'Verb (ない-form, い → くて) + もいいです',
      category: 'expression',
      register: 'polite',
      meaningShort: 'You do not have to: it is fine if you do not.',
      explanation: `Your teacher says tomorrow's extra class is optional. A friend asks whether they have to go, and you want to tell them they do not have to.

You know 行ってもいいです, "it is fine if you go". て-form, then もいいです: the words say "even if you do it, it is good". Now build the same pattern on なくて. 行かなくてもいいです. "Even if you do not go, it is good." In everyday English: "You do not have to go."

Nothing new is needed. なくて is the ない-form with い turned to くて, and もいいです is exactly what it was. The pattern is the one you already know, aimed at the negative.

Now you can say what is not required: you can tell someone they do not have to come, and you can ask whether you do: 行かなくてもいいですか。`,
      nuance: 'In English "You do not have to go" sounds like a statement about the rules. In Japanese it is built from permission: going is not necessary, so not going is allowed. It does not say you must not go. For that, you already have 行ってはいけません. 行かないでもいい is also heard, but なくてもいい is the usual form.',
      buildsOn: 'te-mo-ii',
      bridge: 'てもいい is "it is fine if you do". Build the same thing on なくて and it is "it is fine if you do not": you do not have to.',
      before: { t: '今日は行ってもいいです。', r: 'きょう わ いって も いい です。', e: 'You may go today.' },
      after: { t: '今日は行かなくてもいいです。', r: 'きょう わ いか なくて も いい です。', e: 'You do not have to go today.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form, い becomes くて, + もいいです', example: '行かなくてもいいです。' }
      ],
      examples: [
        { t: '今日は学校に行かなくてもいいです。', r: 'きょう わ がっこう に いか なくて も いい です。', e: 'You do not have to go to school today.' },
        { t: '朝ごはんを食べなくてもいいです。', r: 'あさごはん お たべ なくて も いい です。', e: 'You do not have to eat breakfast.' },
        { t: 'この本は読まなくてもいいです。', r: 'この ほん わ よま なくて も いい です。', e: 'You do not have to read this book.' },
        { t: 'あした、早く来なくてもいいです。', r: 'あした、 はやく こなくて も いい です。', e: 'You do not have to come early tomorrow.' }
      ],
      mistakes: [
        { wrong: '行ってもいいです。(meaning "you do not have to go")', right: '行かなくてもいいです。', why: '行ってもいいです gives permission to go. To say that going is not needed, the verb goes into the ない-form first.' }
      ],
      patterns: ['なくてもいい']
    },
    {
      slug: 'nakereba-narimasen',
      title: '〜なければなりません',
      pattern: 'Verb (ない-form, い → ければ) + なりません',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Must: it will not do if you do not.',
      explanation: `The doctor says you must take your medicine every day. It is not up to you.

You know 行かなくてもいいです, "you do not have to go". The opposite of that is **なければなりません**. 行かなければなりません. "I must go." It sits on the ない-form: the い of ない turns into ければ, and なりません follows.

The words are a double negative. They say something like "if I do not go, it will not do", and so it is "I must". Do not try to take the words apart each time. Learn the whole block as one unit, and put it straight after any ない-form.

Now you can express both ends of a rule: なくてもいいです for what is not needed, and なければなりません for what is.`,
      nuance: 'Japanese says "must" by ruling out the alternative. なくてはいけません means the same, and you will hear both. The pattern fits what rules, duty or circumstance require, and in speech it is often shortened. You will hear the short forms when you listen to native speakers.',
      buildsOn: 'nakutemo-ii-n5',
      bridge: 'なくてもいい lets you off. なければなりません does the opposite: "if you do not, it will not do", so you must. Learn it as one block on the ない-form.',
      before: { t: '今日は行かなくてもいいです。', r: 'きょう わ いか なくて も いい です。', e: 'You do not have to go today.' },
      after: { t: '今日は行かなければなりません。', r: 'きょう わ いか なければ なりません。', e: 'You have to go today.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない-form, い becomes ければ, + なりません', example: '行かなければなりません。' }
      ],
      examples: [
        { t: '今日は早く帰らなければなりません。', r: 'きょう わ はやく かえら なければ なりません。', e: 'I must go home early today.' },
        { t: 'あした、七時に来なければなりません。', r: 'あした、 しちじ に こなければ なりません。', e: 'You must come at seven tomorrow.' },
        { t: 'くすりを飲まなければなりません。', r: 'くすり お のま なければ なりません。', e: 'I must take my medicine.' },
        { t: '毎日、べんきょうしなければなりません。', r: 'まいにち、 べんきょう し なければ なりません。', e: 'You must study every day.' }
      ],
      mistakes: [
        { wrong: '行かなくてもいいです。(meaning "I must go")', right: '行かなければなりません。', why: 'なくてもいい lets you off. For "must", use なければなりません.' },
        { wrong: '行かないければなりません。', right: '行かなければなりません。', why: 'The pattern attaches to the ない-form with い turned to ければ, so the ない itself is not kept.' }
      ],
      patterns: ['なければなりません']
    },
    {
      slug: 'te-request-casual',
      title: '〜て / 〜ないで (casual request)',
      pattern: 'Verb (て-form) / Verb (ない-form) + で',
      category: 'expression',
      register: 'casual',
      meaningShort: 'The bare て-form as a request between friends.',
      explanation: `A friend is standing at the door, and you are busy. Between friends, ちょっと待ってください is stiff. It is the polite request, and a friend would find it odd.

You know ちょっと待ってください. Take the coat off it and what is left is ちょっと待って: the て-form with nothing after it. Between friends, the bare て-form is the request. 見て, "look". 来て, "come". 聞いて, "listen".

The negative takes the same coat off. ないでください becomes ないで, so 行かないで is "do not go". You met the ないで on its own in the last few lessons. Here it is a request.

The tone is warm and plain, between people who know each other. A short rise at the end can soften it a little more.`,
      nuance: 'The bare て-form is friendly between friends and family, and a bit blunt to strangers, a teacher or a customer. If you are unsure, keep ください. You will often hear ね added softly, as 待ってね.',
      buildsOn: 'kudasai',
      bridge: 'てください with the coat off is the bare て-form. Between friends, that is the request. The negative request is ないで.',
      before: { t: 'ちょっと待ってください。', r: 'ちょっと まって ください。', e: 'Please wait a moment.' },
      after: { t: 'ちょっと待って。', r: 'ちょっと まって。', e: 'Wait a moment.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て-form on its own', example: '待って。' },
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + で on its own', example: '行かないで。' }
      ],
      examples: [
        { t: 'ちょっと待って。', r: 'ちょっと まって。', e: 'Wait a moment.' },
        { t: 'ケン、ここに来て。', r: 'けん、 ここ に きて。', e: 'Ken, come here.' },
        { t: 'ねえ、これを見て。', r: 'ねえ、 これ お みて。', e: 'Hey, look at this.' },
        { t: 'まだ行かないで。', r: 'まだ いか ない で。', e: 'Do not go yet.' }
      ],
      mistakes: [
        { wrong: '先生、ちょっと待って。', right: '先生、ちょっと待ってください。', why: 'To a teacher or a stranger, the bare て-form is too blunt. Keep ください.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
