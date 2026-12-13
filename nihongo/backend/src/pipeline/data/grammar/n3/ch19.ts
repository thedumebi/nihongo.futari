import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 19,
  title: 'によって: one phrase, four jobs',
  arc: 'You keep meeting によって in writing and it never seems to mean the same thing twice.',
  lessons: [
    {
      slug: 'ni-yotte-means',
      title: '〜によって (by means of)',
      pattern: 'Noun + によって',
      category: 'particle',
      register: 'written',
      meaningShort: '"By means of": で for a method, in formal writing.',
      explanation: `You are reading a university's notice about how students are chosen, and the word that carries the method is not で. It is によって. You know で well enough to say 試験で学生を選ぶ, but in a notice or a report the same idea is dressed more formally.

You already have **で** for means: バスで行く, はしで食べる, 試験で選ぶ. It names the tool or the method. **によって** does the same job in careful writing. Put it after a noun and the noun becomes the method: 試験によって学生を選ぶ, "we choose students by means of an exam". Nothing else in the sentence changes.

This is a written pattern. In everyday talk you keep saying で. In notices, news and reports you will see によって.

You can now read the method in a formal sentence. The same four kana will turn up again in the next three lessons with different jobs, and each time the end of the sentence tells you which job it is doing.`,
      nuance: 'によって is a written, formal choice. For a plain physical tool, such as a knife or a pen, で stays more natural. によって suits a method or a system: 面接, 投票, 話し合い.',
      buildsOn: 'n5:de-means',
      bridge: 'で for a method, in formal writing.',
      before: { t: '試験で学生を選ぶ。', r: 'しけん で がくせい お えらぶ。', e: 'We choose students by exam.' },
      after: { t: '試験によって学生を選ぶ。', r: 'しけん に よって がくせい お えらぶ。', e: 'We choose students by means of an exam.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + によって', example: '試験によって' }
      ],
      examples: [
        { t: '会社は面接によって新しい社員を決める。', r: 'かいしゃ わ めんせつ に よって あたらしい しゃいん お きめる。', e: 'The company decides on new staff by interview.' },
        { t: '会社は投票によって社長を決めた。', r: 'かいしゃ わ とうひょう に よって しゃちょう お きめた。', e: 'The company chose its president by vote.' },
        { t: 'この病気は、薬によって治すことができる。', r: 'この びょうき わ、 くすり に よって なおす こと が できる。', e: 'This illness can be cured with medicine.' },
        { t: '問題は話し合いによって解決した。', r: 'もんだい わ はなしあい に よって かいけつ した。', e: 'The problem was settled by talking it through.' }
      ],
      mistakes: [
        { wrong: '朝ご飯を、おはしによって食べます。(you are talking with a friend)', right: '朝ご飯を、おはしで食べます。', why: 'で is the everyday word for a tool. によって belongs to formal writing and to methods or systems.' }
      ],
      patterns: ['によって']
    },
    {
      slug: 'ni-yotte-cause',
      title: '〜によって (owing to)',
      pattern: 'Noun + によって / による + Noun',
      category: 'particle',
      register: 'written',
      meaningShort: '"Owing to": で for a cause, in formal writing. Before a noun it becomes による.',
      explanation: `You are reading the news after a storm. It says what broke, and it says why: a big earthquake, a typhoon, an accident. The reason is a plain event, and the sentence needs a formal word for it.

You already have **で** for a reason: 地震で家がこわれた, "the houses broke because of the earthquake". You met it in N5, and it still works. In news and reports the same reason is written with **によって**: 地震によって多くの家がこわれた. The noun before it is the cause, and what follows is the result.

Before a noun, によって changes its ending and becomes **による**. 台風による大雨, "heavy rain caused by a typhoon". The meaning is the same, and the whole phrase hangs in front of the noun like any other modifier.

Now you can read the cause in a news report, and write one in a formal piece. Two more jobs are still to come for this same phrase.`,
      nuance: 'The cause is usually an event or something that happened: 地震, 事故, 台風, 病気. The result is a fact, never a request or a command. In speech people say で.',
      buildsOn: 'n5:de-reason',
      bridge: 'で for a cause, in formal writing. Before a noun it becomes による.',
      before: { t: '地震で多くの家がこわれた。', r: 'じしん で おおく の いえ が こわれた。', e: 'Many houses were destroyed in the earthquake.' },
      after: { t: '地震によって多くの家がこわれた。', r: 'じしん に よって おおく の いえ が こわれた。', e: 'Many houses were destroyed owing to the earthquake.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + によって + result', example: '台風によって' },
        { attachesTo: 'noun', rule: 'Noun + による + Noun', example: '台風による大雨' }
      ],
      examples: [
        { t: '台風によって電車が止まった。', r: 'たいふう に よって でんしゃ が とまった。', e: 'The trains stopped because of the typhoon.' },
        { t: '大雨によって川の水が道まで上がった。', r: 'おおあめ に よって かわ の みず が みち まで あがった。', e: 'The heavy rain brought the river water up onto the road.' },
        { t: '事故によって道が通れなくなった。', r: 'じこ に よって みち が とおれ なく なった。', e: 'The road became impassable owing to an accident.' },
        { t: '台風による大雨で、電車が止まった。', r: 'たいふう に よる おおあめ で、 でんしゃ が とまった。', e: 'The trains stopped because of the heavy rain caused by the typhoon.' }
      ],
      mistakes: [
        { wrong: '私は風邪によって、会社を休みました。(you are telling a coworker why you were off)', right: '私は風邪で、会社を休みました。', why: 'In speech で is the natural cause. によって is for news and reports about events.' },
        { wrong: '台風によって大雨で電車が止まった。', right: '台風による大雨で電車が止まった。', why: 'Before a noun the phrase must be による, so it can hang in front of 大雨.' }
      ],
      patterns: ['による']
    },
    {
      slug: 'ni-yotte-agent',
      title: '〜によって (by, in a passive)',
      pattern: 'Noun + によって + passive verb',
      category: 'particle',
      register: 'written',
      meaningShort: '"By": the doer of a passive, when the thing was made, written, built or discovered.',
      explanation: `You are reading about a famous old temple, and you want to say who built it. The temple is the topic, so the verb is passive: 建てられた. Now the question is how to mark the builder.

You know the passive from N4, and you know that the doer takes **に**: 私は先生に呼ばれた. That に is right for a person who does something to you. But for a thing that was made, written, built or discovered, Japanese uses **によって**: この本は有名な作家によって書かれた.

The reason is in the verb. に in a passive marks someone whose action lands on the subject: you were called, praised, stepped on. A book is not acted on by its writer. It is brought into being. With verbs that make something, に does not fit, and Japanese uses **によって**. In everyday talk people usually skip the passive altogether: 有名な作家が書いた本.

You can now credit the person behind a work in the way a museum caption, a news story or a history book does.`,
      nuance: 'Keep に for a person who acts on you: 母に呼ばれた. For the maker or discoverer of something, use によって. Writing uses this passive far more than speech.',
      buildsOn: 'n4:passive',
      bridge: 'に marks the doer in a passive. For things made, written, built or discovered, によって takes over.',
      before: { t: '私は先生に呼ばれた。', r: 'わたし わ せんせい に よばれた。', e: 'I was called by my teacher.' },
      after: { t: 'この本は有名な作家によって書かれた。', r: 'この ほん わ ゆうめい な さっか に よって かかれた。', e: 'This book was written by a famous author.' },
      formations: [
        { attachesTo: 'noun', rule: 'Thing + は + doer + によって + passive', example: 'この本は作家によって書かれた' }
      ],
      examples: [
        { t: 'この橋は百年前に外国の技術者によって作られた。', r: 'この はし わ ひゃく ねん まえ に がいこく の ぎじゅつしゃ に よって つくられた。', e: 'This bridge was made a hundred years ago by a foreign engineer.' },
        { t: 'この寺は、八百年前に有名な人によって建てられた。', r: 'この てら わ、 はっぴゃく ねん まえ に ゆうめい な ひと に よって たてられた。', e: 'This temple was built eight hundred years ago by a famous man.' },
        { t: 'この町の地図は、すずきさんによって作られた。', r: 'この まち の ちず わ、 すずき さん に よって つくられた。', e: 'The map of this town was made by Mr Suzuki.' },
        { t: 'この歌は、きむらさんによって作られた。', r: 'この うた わ、 きむら さん に よって つくられた。', e: 'This song was written by Ms Kimura.' }
      ],
      mistakes: [
        { wrong: '私は先生によって呼ばれた。(you are telling a friend about your day)', right: '私は先生に呼ばれた。', why: 'When a person does something to you, に is the natural doer. によって sounds distant, like a report.' },
        { wrong: 'この本は有名な作家に書かれた。', right: 'この本は有名な作家によって書かれた。', why: '書く makes the book. It does not act on it. With a verb of making, the doer takes によって.' }
      ],
      patterns: []
    },
    {
      slug: 'ni-yotte-depending',
      title: '〜によって (depending on)',
      pattern: 'Noun + によって + 違う / 変わる',
      category: 'particle',
      meaningShort: '"Depending on": the answer varies with the noun.',
      explanation: `A friend asks whether people in Japan eat the same things as people elsewhere. The honest answer is that it depends. It depends on the country, the town, the person. You can name the method and the cause, but you cannot yet say that the answer changes with each case.

You know **によって** as "by means of": 試験によって学生を選ぶ. Look at what that sentence does. The noun before によって is the thing that decides the result. Now put in a noun that varies, such as 学生, and let the verb say that the result varies too: 学生によって、考えが違う. "Opinions differ depending on the student."

The noun names a kind: 人, 国, 季節, 店. Each one is a case, and the result changes from case to case. That is why the end of the sentence matters. Look for 違う, 変わる or a similar word that says "it varies". When you see one, によって means "depending on". Unlike the other three jobs, this one is as common in speech as in writing.

You can now say, and read, that things vary with the case. It is the quiet backbone of many sentences about customs, prices and seasons.`,
      nuance: 'This job needs a word of difference at the end: 違う, 変わる. Without it, the same によって would be read as the method. The noun is always a general kind, not one named thing.',
      buildsOn: 'ni-yotte-means',
      bridge: '"By what" becomes "varying by what". Look for 違う or 変わる at the end.',
      before: { t: '試験によって学生を選ぶ。', r: 'しけん に よって がくせい お えらぶ。', e: 'We choose students by means of an exam.' },
      after: { t: '学生によって、考えが違う。', r: 'がくせい に よって、 かんがえ が ちがう。', e: 'Opinions differ depending on the student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + によって + 違う / 変わる', example: '国によって違う' }
      ],
      examples: [
        { t: '国によって習慣が違う。', r: 'くに に よって しゅうかん が ちがう。', e: 'Customs differ from country to country.' },
        { t: '人によって好きな食べ物が違う。', r: 'ひと に よって すきな たべもの が ちがう。', e: 'Favourite foods differ from person to person.' },
        { t: '季節によって町の様子が変わる。', r: 'きせつ に よって まち の ようす が かわる。', e: 'The look of the town changes with the season.' },
        { t: '店によって値段が違う。', r: 'みせ に よって ねだん が ちがう。', e: 'Prices differ from shop to shop.' }
      ],
      mistakes: [
        { wrong: '店によって、値段が高い。(you mean prices vary from shop to shop)', right: '店によって、値段が違う。', why: 'Without a word of change at the end, によって reads as the method or cause you already know. For "depending on", end with 違う or 変わる.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
