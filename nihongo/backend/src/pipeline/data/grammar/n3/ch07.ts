import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 7,
  title: 'Standing decisions',
  arc: 'You can say you decided, or that it was decided for you. You can\'t yet say it is your own rule, or the rule of the place.',
  lessons: [
    {
      slug: 'koto-ni-shite-iru',
      title: '〜ことにしている',
      pattern: 'Plain verb + ことにしている',
      category: 'construction',
      meaningShort: '"I make it a rule to": your own standing decision.',
      explanation: `A colleague offers you a drink after work, and you say no. Not tonight, and not any night: you never drink on weekdays. You want to say it is your rule. 平日は飲まないことにした would say you decided once, at one moment.

You know ことにする from N4. 毎朝、走ることにした is the moment you decided: "I decided to run every morning". That is one event. But the decision is still in force, and you keep living by it. Put ている on it, the way ている turns an action into a state: **ことにしている**. 毎朝、走ることにしている. "I make a point of running every morning."

The decision is yours. Nobody told you to. It can be about food, money, time, manners: anything you hold to without being forced. The plain verb before ことに can be negative: お酒は飲まないことにしている.

Now you can talk about the rules you live by, the small choices that shape a day.`,
      nuance: 'The rule is a personal one. If someone else, such as the company or the law, sets it, you need a different pattern, which comes next. 〜ことにしている does not need to be a big decision: 夜はコーヒーを飲まないことにしている is enough.',
      buildsOn: 'n4:koto-ni-suru',
      bridge: 'ことにした is the moment of deciding. ことにしている is the rule you have lived by since.',
      before: { t: '毎朝、走ることにした。', r: 'まいあさ、 はしる こと に した。', e: 'I decided to run every morning.' },
      after: { t: '毎朝、走ることにしている。', r: 'まいあさ、 はしる こと に して いる。', e: 'I make a point of running every morning.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことにしている', example: '走ることにしている' },
        { attachesTo: 'verb-nai', rule: 'Verb ない + ことにしている', example: '飲まないことにしている' }
      ],
      examples: [
        { t: '平日はお酒を飲まないことにしている。', r: 'へいじつ わ おさけ お のまない こと に して いる。', e: 'I make it a rule not to drink on weekdays.' },
        { t: 'マリアさんは毎日、日本語で日記を書くことにしている。', r: 'マリア さん わ まいにち、 にほんご で にっき お かく こと に して いる。', e: 'Maria makes a point of writing her diary in Japanese every day.' },
        { t: '夜十一時までに寝ることにしています。', r: 'よる じゅういちじ まで に ねる こと に して います。', e: 'I make a point of being in bed by eleven at night.' },
        { t: '日曜日は何もしないことにしている。', r: 'にちようび わ なにも しない こと に して いる。', e: 'On Sundays I make a point of doing nothing.' }
      ],
      mistakes: [
        { wrong: '毎朝、走ることにした。(you mean it is your habit that you keep up)', right: '毎朝、走ることにしている。', why: 'ことにした is the one moment of deciding. For a rule you still keep, add ている.' },
        { wrong: '毎朝、走るにしている。', right: '毎朝、走ることにしている。', why: 'こと is needed between the verb and に.' }
      ],
      patterns: ['ことにしている', 'ことにしています']
    },
    {
      slug: 'koto-ni-natte-iru',
      title: '〜ことになっている',
      pattern: 'Plain verb + ことになっている',
      category: 'construction',
      meaningShort: '"It is the rule that": an arrangement or rule that stands.',
      explanation: `You are new at a company, and you ask when the weekly meeting is. Your colleague does not say that someone decided. She says it is how things work here: the meeting is on Monday. You want to say that a rule or an arrangement is in place, and was not yours.

You know ことになる from N4: 会議は月曜日にすることになった reports a decision that was made, and not by you. Once made, it stands. Put ている on it: **ことになっている**. 会議は月曜日にすることになっている. "The meeting is held on Mondays."

It covers rules, arrangements and plans: 日本では車は左側を走ることになっている, ここでは靴を脱ぐことになっている. Compare the last lesson. ことにしている is your own rule. ことになっている is the rule of the place, the company or the law.

Now you can explain how things are done where you are, and what the arrangements are, without saying who decided.`,
      nuance: 'It is also used for personal plans that have been fixed with others: 来月、大阪へ転勤することになっている, "I am due to move to Osaka next month". The decision was made, and it has not happened yet.',
      buildsOn: 'n4:koto-ni-naru',
      bridge: 'ことになった is the decision. ことになっている is the rule or arrangement that now stands.',
      before: { t: '会議は月曜日にすることになった。', r: 'かいぎ わ げつようび に する こと に なった。', e: 'It was decided to hold the meeting on Monday.' },
      after: { t: '会議は月曜日にすることになっている。', r: 'かいぎ わ げつようび に する こと に なって いる。', e: 'The meeting is held on Mondays.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことになっている', example: 'することになっている' },
        { attachesTo: 'verb-nai', rule: 'Verb ない + ことになっている', example: '入らないことになっている' }
      ],
      examples: [
        { t: 'この会社では、毎朝みんなで掃除をすることになっています。', r: 'この かいしゃ で わ、 まいあさ みんな で そうじ お する こと に なって います。', e: 'At this company, we are supposed to clean together every morning.' },
        { t: '日本の家では、くつを脱ぐことになっている。', r: 'にほん の いえ で わ、 くつ お ぬぐ こと に なって いる。', e: 'In Japanese homes, you are supposed to take off your shoes.' },
        { t: 'お客さんは、この部屋に入らないことになっています。', r: 'おきゃくさん わ、 この へや に はいらない こと に なって います。', e: 'Customers are not supposed to enter this room.' },
        { t: 'アンナさんは、来月、仕事で外国へ行くことになっている。', r: 'アンナ さん わ、 らいげつ、 しごと で がいこく え いく こと に なって いる。', e: 'Anna is due to go abroad for work next month.' }
      ],
      mistakes: [
        { wrong: '日本では、車は左を走ることになった。(it has always been the law)', right: '日本では、車は左を走ることになっている。', why: 'ことになった reports a decision that has just come about. A rule that has long stood is ことになっている.' },
        { wrong: '会議は月曜日にすることにしている。(the company fixed it, not you)', right: '会議は月曜日にすることになっている。', why: 'ことにしている is your own rule. A rule that comes from others or from the place is ことになっている.' }
      ],
      patterns: ['ことになっている', 'ことになっています']
    }
  ]
}

export default chapter
