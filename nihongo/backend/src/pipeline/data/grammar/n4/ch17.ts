import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 17,
  title: 'Where you are in an action',
  arc: 'You can say you are doing something (ている). You can\'t yet say you are about to, or that you have only just done it.',
  lessons: [
    {
      slug: 'te-iru-tokoro',
      title: '〜ているところ',
      pattern: 'Verb (ている) + ところ',
      category: 'construction',
      meaningShort: '"Right in the middle of": pointing at this very moment.',
      explanation: `The phone rings while you are eating, and a friend asks whether you are free. You can say 今、ごはんを食べています, and it is true. But it is also a little vague. You want to say that you are right in the middle of it, at this very moment, and that now is not a good time.

You know 食べています. ている says that an action is going on. It does not insist on when. Add **ところ** after it and you point at one spot in time: 今、ごはんを食べているところです. "I am in the middle of eating right now."

ところ means "place". You know it as a place in space, a spot on the map. Here it is stretched to time, and it names a spot in the course of an action. The ている tells you the action is going on, and ところ says this is the moment you are standing at.

Now you can tell someone what you are doing at this moment. The next two lessons stand at other spots in the same action.`,
      nuance: 'ているところ is about this moment only. For a habit or something that goes on in general, use ています. Often 今 sits in front of it, and people use it to explain that they cannot easily do something else right now.',
      buildsOn: 'n5:teiru',
      bridge: 'ところ means "place". Here it is a place in time. ている says it is going on. ところ points at this very moment, as when someone phones and asks if you are free.',
      before: { t: '今、ごはんを食べています。', r: 'いま、 ごはん お たべて います。', e: 'I am eating now.' },
      after: { t: '今、ごはんを食べているところです。', r: 'いま、 ごはん お たべて いる ところ です。', e: 'I am in the middle of eating right now.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb (ている) + ところ + です', example: '食べているところです' }
      ],
      examples: [
        { t: '今、手紙を書いているところです。', r: 'いま、 てがみ お かいて いる ところ です。', e: 'I am in the middle of writing a letter.' },
        { t: '今、電車に乗っているところです。', r: 'いま、 でんしゃ に のって いる ところ です。', e: 'I am on the train right now.' },
        { t: '今、友だちと話しているところです。', r: 'いま、 ともだち と はなして いる ところ です。', e: 'I am talking with a friend right now.' },
        { t: 'ケンさんは今、本を読んでいるところです。', r: 'けん さん わ いま、 ほん お よんで いる ところ です。', e: 'Ken is in the middle of reading a book right now.' }
      ],
      mistakes: [
        { wrong: 'わたしは毎日、ごはんを食べているところです。(a habit)', right: 'わたしは毎日、ごはんを食べています。', why: 'ところ points at this moment. For a habit, ています is enough.' }
      ],
      patterns: ['ているところ']
    },
    {
      slug: 'ru-tokoro',
      title: '〜るところ',
      pattern: 'Verb (dictionary form) + ところ',
      category: 'construction',
      meaningShort: '"About to": the moment just before the action.',
      explanation: `Dinner is on the table, you have your chopsticks in your hand, and a friend phones. You have not started eating, but you are about to.

You know 食べているところです, "I am in the middle of eating". The ところ points at a spot in time, and ている filled that spot with an action in progress. Move one step back along the same line. Take away ている, and put the plain dictionary form before ところ: これから食べるところです. "I am just about to eat."

The dictionary form means that the action has not started. So the spot ところ points at is the one before the start, and it is a short spot: you are on the edge of it. This is why これから, "from now", and 今から, sit comfortably with it.

Now you can say you are about to do something, a good thing to say when someone asks whether you can talk.`,
      nuance: 'The 〜るところ moment is a short one. It means you are really on the point of starting, not that you plan to do it later today. For a plan, use つもり or 予定.',
      buildsOn: 'te-iru-tokoro',
      bridge: 'Move one step back. With the dictionary form you are at the point just before the action.',
      before: { t: '今、食べているところです。', r: 'いま、 たべて いる ところ です。', e: 'I am in the middle of eating right now.' },
      after: { t: 'これから食べるところです。', r: 'これから たべる ところ です。', e: 'I am just about to eat.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (dictionary form) + ところ + です', example: '食べるところです' }
      ],
      examples: [
        { t: 'これから、友だちに電話するところです。', r: 'これから、 ともだち に でんわ する ところ です。', e: 'I am about to phone a friend.' },
        { t: '今、電車に乗るところです。', r: 'いま、 でんしゃ に のる ところ です。', e: 'I am about to get on the train.' },
        { t: '今から、友だちの家に行くところです。', r: 'いま から、 ともだち の いえ に いく ところ です。', e: 'I am about to go to my friend\'s house.' },
        { t: 'シャワーをあびるところです。', r: 'しゃわー お あびる ところ です。', e: 'I am about to take a shower.' },
        { t: '今、家を出るところです。', r: 'いま、 いえ お でる ところ です。', e: 'I am about to leave home.' }
      ],
      mistakes: [
        { wrong: '今、食べるところです。(you are already eating)', right: '今、食べているところです。', why: 'The dictionary form puts you before the action. If you have started, use ている.' }
      ],
      patterns: ['電話するところ', '乗るところ', '行くところ', 'あびるところ', '出るところ']
    },
    {
      slug: 'ta-tokoro',
      title: '〜たところ (have just done)',
      pattern: 'Verb (た form) + ところ',
      category: 'construction',
      meaningShort: '"Just done": the moment just after the action.',
      explanation: `You are on the phone, and a friend asks whether you have left home. You have, a minute ago. You can say 家を出ました, but that only says it happened. You want to say it happened a moment ago, and you are only just outside.

You know 家を出るところです, "I am about to leave". The dictionary form puts you before the action. Go to the other side of it. Put the た-form in front of ところ and you stand just after: 今、家を出たところです. "I have just left home."

The three forms now make a line you can walk along. 食べるところ is on the edge of eating. 食べているところ is in the middle. 食べたところ has only just finished. In each, ところ names where you are standing, and the verb form tells you which side of the action you are on.

Now you can say that something has only just happened, and the moment is still fresh.`,
      nuance: 'たところ is strict. It means the moment right after, measured by the clock. That is why it fits 今, ちょうど and "a minute ago", and not "last month".',
      buildsOn: 'ru-tokoro',
      bridge: 'Move to the other side. With the た-form you are at the point just after it.',
      before: { t: '今、家を出るところです。', r: 'いま、 いえ お でる ところ です。', e: 'I am about to leave home.' },
      after: { t: '今、家を出たところです。', r: 'いま、 いえ お でた ところ です。', e: 'I have just left home.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb (た form) + ところ + です', example: '出たところです' }
      ],
      examples: [
        { t: '今、駅に着いたところです。', r: 'いま、 えき に ついた ところ です。', e: 'I have just arrived at the station.' },
        { t: '先生は今、帰ったところです。', r: 'せんせい わ いま、 かえった ところ です。', e: 'The teacher has just gone home.' },
        { t: '今、ごはんを食べたところです。', r: 'いま、 ごはん お たべた ところ です。', e: 'I have just eaten.' },
        { t: 'ちょうど電話を切ったところです。', r: 'ちょうど でんわ お きった ところ です。', e: 'I have just hung up the phone.' }
      ],
      mistakes: [
        { wrong: '今、家を出たところです。(you are still in the doorway, about to go)', right: '今、家を出るところです。', why: 'The た-form puts you after the action. If you have not left yet, it is るところ.' }
      ],
      patterns: ['たところ']
    },
    {
      slug: 'ta-bakari',
      title: '〜たばかり',
      pattern: 'Verb (た form) + ばかり',
      category: 'construction',
      meaningShort: '"Only just": it feels recent to you, whatever the clock says.',
      explanation: `You moved to Japan a month ago, and a neighbour asks how long you have lived here. You want to say that you have only just come. A month is long enough that たところ does not fit it, and you still feel like a newcomer.

You know 今、日本に着いたところです. たところ goes by the clock. It is the moment right after the action, which is why it suits 今 and "a minute ago". For something that happened a while ago, but that still feels fresh to you, use **ばかり**: 先月、日本に来たばかりです. "I only came to Japan last month."

ばかり after the た-form says "only just", and it is you who judges how recent. A year can feel recent when you start a long job. An hour can feel long when you are waiting. The word does not measure the time. It reports your feeling about it.

Now you can talk about what is new in your life, a month or a year on.`,
      nuance: 'たばかり often explains something else: 日本に来たばかりですから、まだ道が分かりません. Before a noun it takes の: 買ったばかりのくつ.',
      buildsOn: 'ta-tokoro',
      bridge: 'たところ goes by the clock: literally the moment after. たばかり goes by feeling: it seems recent to you, even if it was months ago.',
      before: { t: '今、日本に着いたところです。', r: 'いま、 にほん に ついた ところ です。', e: 'I have just arrived in Japan.' },
      after: { t: '先月、日本に来たばかりです。', r: 'せんげつ、 にほん に きた ばかり です。', e: 'I only came to Japan last month.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb (た form) + ばかり + です', example: '来たばかりです' },
        { attachesTo: 'verb-ta', rule: 'Verb (た form) + ばかり + の + noun', example: '買ったばかりのくつ' }
      ],
      examples: [
        { t: '去年、この町に来たばかりです。', r: 'きょねん、 この まち に きた ばかり です。', e: 'I only came to this town last year.' },
        { t: '買ったばかりのかさを、バスにわすれました。', r: 'かった ばかり の かさ お、 ばす に わすれました。', e: 'I left the umbrella I had only just bought on the bus.' },
        { t: '母は先月、新しい仕事を始めたばかりです。', r: 'はは わ せんげつ、 あたらしい しごと お はじめた ばかり です。', e: 'My mother only started a new job last month.' },
        { t: '日本に来たばかりですから、まだ道が分かりません。', r: 'にほん に きた ばかり です から、 まだ みち が わかりません。', e: 'I have only just come to Japan, so I do not know the roads yet.' }
      ],
      mistakes: [
        { wrong: '先月、日本に来たところです。(it feels recent to you)', right: '先月、日本に来たばかりです。', why: 'たところ is the very moment after the action. A month ago is too long for it, so use たばかり.' }
      ],
      patterns: ['たばかり']
    },
    {
      slug: 'bakari',
      title: '〜ばかり (nothing but)',
      pattern: 'Noun + ばかり',
      category: 'particle',
      meaningShort: '"Nothing but": so much of one thing that it seems the only thing.',
      explanation: `Your brother eats meat at every meal, and you think it is a bit much. You want to say that it is nearly all he eats, and that you do not approve.

You know 弟は肉だけ食べます. だけ draws a limit: only meat, and nothing is implied about whether that is good or bad. The word is neutral. To say it is so much that meat seems the only thing there is, use **ばかり** in the same place: 弟は肉ばかり食べます. "My brother eats nothing but meat."

The difference is the feeling. ばかり carries a frown, because there is too much of one thing. It is not strict about the amount, and it often exaggerates. In the same place, だけ would be a plain statement of fact.

Now you can say that a thing happens all the time or that there is too much of it, and let your tone show what you think.`,
      nuance: 'ばかり usually takes the place of を and が: 肉ばかり食べる. After other particles it follows them: 友だちとばかり遊ぶ. It is often a complaint, but not always: 母は、わたしのことばかり心配しています.',
      buildsOn: 'n5:dake',
      bridge: 'だけ draws a neutral limit. ばかり says there is so much of one thing that it seems like the only thing, and you usually don\'t approve.',
      before: { t: '弟は肉だけ食べます。', r: 'おとうと わ にく だけ たべます。', e: 'My brother eats only meat.' },
      after: { t: '弟は肉ばかり食べます。', r: 'おとうと わ にく ばかり たべます。', e: 'My brother eats nothing but meat.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ばかり (in place of を / が)', example: '肉ばかり食べる' }
      ],
      examples: [
        { t: '兄はお酒ばかり飲みます。', r: 'あに わ おさけ ばかり のみます。', e: 'My older brother drinks nothing but alcohol.' },
        { t: '先週から、毎日パンばかり食べています。', r: 'せんしゅう から、 まいにち ぱん ばかり たべて います。', e: 'Since last week I have eaten nothing but bread every day.' },
        { t: 'マリアさんは、本ばかり読んでいます。', r: 'まりあ さん わ、 ほん ばかり よんで います。', e: 'Maria reads nothing but books.' },
        { t: 'この店は、高いものばかりです。', r: 'この みせ わ、 たかい もの ばかり です。', e: 'This shop has nothing but expensive things.' }
      ],
      mistakes: [
        { wrong: '弟は肉だけ食べます。(you think it is too much)', right: '弟は肉ばかり食べます。', why: 'だけ is a neutral limit. ばかり says there is too much of it, and shows that you do not approve.' }
      ],
      patterns: ['肉ばかり', 'お酒ばかり', 'パンばかり', '本ばかり', 'ものばかり']
    },
    {
      slug: 'te-bakari',
      title: '〜てばかりいる',
      pattern: 'Verb (て form) + ばかり + いる',
      category: 'construction',
      meaningShort: '"Does nothing but": ばかり on an action, not a noun.',
      explanation: `Your brother does not only eat the same thing. He plays games from morning to night. You want to say that games are all he does, and again you do not approve.

You know 弟はゲームばかりします. ばかり sits after a noun, and it takes the place of を. It works, but it names only the thing, and your complaint is about the doing. To put ばかり on the action itself, you split ている open. The て-form goes first, then ばかり, then いる: 弟はゲームをしてばかりいます. "My brother does nothing but play games."

The ている does not vanish. It is cut in two, and ばかり is slipped in between て and いる. You can tell the pieces apart: して is the action, ばかり is "nothing but", and いる says it is going on. This is the same split that makes 食べてばかり and 泣いてばかり work for any verb.

Now you can complain about an action, not only about a thing.`,
      nuance: 'The thing you do keeps its own marker: ゲームをしてばかりいる. When the verb has no object, as in 泣く and 寝る, the form is てばかりいる.',
      buildsOn: 'bakari',
      bridge: 'To say it about an action, split ている open and put ばかり inside.',
      before: { t: '弟はゲームばかりします。', r: 'おとうと わ げーむ ばかり します。', e: 'My brother plays nothing but games.' },
      after: { t: '弟はゲームをしてばかりいます。', r: 'おとうと わ げーむ お して ばかり います。', e: 'My brother does nothing but play games.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb (て form) + ばかり + いる', example: '寝てばかりいる' }
      ],
      examples: [
        { t: '弟は毎日、ゲームをしてばかりいます。', r: 'おとうと わ まいにち、 げーむ お して ばかり います。', e: 'My brother does nothing but play games every day.' },
        { t: '子どもが、泣いてばかりいます。', r: 'こども が、 ないて ばかり います。', e: 'The child does nothing but cry.' },
        { t: 'ケンさんは、寝てばかりいます。', r: 'けん さん わ、 ねて ばかり います。', e: 'Ken does nothing but sleep.' },
        { t: '兄は食べてばかりいて、ぜんぜん運動しません。', r: 'あに わ たべて ばかり いて、 ぜんぜん うんどう しません。', e: 'My older brother does nothing but eat, and never exercises.' }
      ],
      mistakes: [
        { wrong: '弟はゲームをしてばかりします。', right: '弟はゲームをしてばかりいます。', why: 'ばかり sits between the て-form and いる, because ている has been split open. する does not follow it.' }
      ],
      patterns: ['てばかり']
    }
  ]
}

export default chapter
