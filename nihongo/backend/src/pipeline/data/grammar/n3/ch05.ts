import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 5,
  title: 'The exact moment',
  arc: 'You have とき, but you can\'t yet say "right in the middle of", "the instant that" or "every single time".',
  lessons: [
    {
      slug: 'saichuu',
      title: '〜最中に',
      pattern: 'Verb ている / Noun の + 最中に',
      category: 'construction',
      meaningShort: '"Right in the middle of": something breaks in at the worst moment.',
      explanation: `You are halfway through a presentation when your phone rings. You want to tell a colleague that it happened at the worst possible time. 会議中に電話が鳴りました says when it rang, but not how badly timed it was.

You know 中 from N4: 会議中 is "during the meeting". It marks the whole stretch. **最中** (さいちゅう) points at the very middle of that stretch, the busiest point, where nobody wants to be interrupted. 会議の最中に電話が鳴りました. "The phone rang in the middle of the meeting."

After a noun, use の: 会議の最中に. After a verb, use the ている form: 話している最中に. That ている shows the action is under way. The sentence nearly always continues with something that breaks in, and に marks the moment of the break.

Now you can say that something happened at exactly the wrong time, which is most of what people tell each other about their bad days.`,
      nuance: 'The thing that breaks in is usually unwelcome. 最中 does not suit a calm background, such as a lesson in which nothing happens. It also does not mark a start or an end, only the thick of it. It can close a sentence too: 今、会議の最中です, "I\'m in the middle of a meeting".',
      buildsOn: 'n4:juu-chuu',
      bridge: '中 is "during". 最中 is the very middle, and something usually breaks in.',
      before: { t: '会議中に電話が鳴った。', r: 'かいぎ ちゅう に でんわ が なった。', e: 'The phone rang during the meeting.' },
      after: { t: '会議の最中に電話が鳴った。', r: 'かいぎ の さいちゅう に でんわ が なった。', e: 'The phone rang right in the middle of the meeting.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun の + 最中に', example: '会議の最中に' },
        { attachesTo: 'verb-te', rule: 'Vている + 最中に', example: '話している最中に' }
      ],
      examples: [
        { t: 'ケンさんが話している最中に、電気が消えました。', r: 'ケン さん が はなして いる さいちゅう に、 でんき が きえました。', e: 'The lights went out while Ken was in the middle of speaking.' },
        { t: '食事の最中に、地震がありました。', r: 'しょくじ の さいちゅう に、 じしん が ありました。', e: 'There was an earthquake right in the middle of the meal.' },
        { t: '試験の最中に、頭が痛くなった。', r: 'しけん の さいちゅう に、 あたま が いたく なった。', e: 'I got a headache right in the middle of the exam.' },
        { t: 'マリアさんが電話している最中に、友だちが来た。', r: 'マリア さん が でんわ して いる さいちゅう に、 ともだち が きた。', e: 'A friend came while Maria was in the middle of a phone call.' }
      ],
      mistakes: [
        { wrong: '会議中に電話が鳴った。(it rang at the worst moment, in the middle of your talk)', right: '会議の最中に電話が鳴った。', why: '中 only says "during". When the point is that it broke in at the peak, use 最中.' },
        { wrong: '会議最中に電話が鳴った。', right: '会議の最中に電話が鳴った。', why: '最中 is a noun, so a noun before it needs の.' }
      ],
      patterns: ['最中']
    },
    {
      slug: 'tokoro-ni',
      title: '〜ところに / 〜ところへ',
      pattern: 'Plain verb + ところに / ところへ',
      category: 'construction',
      meaningShort: '"Just as I was about to": someone or something arrives at that point.',
      explanation: `You are putting your coat on to go out, and at that very second a friend knocks on the door. You want to say that the timing was exact. You can say 出かけるところだ, and you can say a friend came, but the two sit in separate sentences.

You know ところだ from N4: it pins down where you are in an action. 出かけるところです is "I am just about to leave". A place can be pointed at with に, and a point in an action is a kind of place. So add **に**: 出かけるところに、友だちが来ました. "Just as I was about to leave, a friend came." に marks the point where the second thing lands.

The same slot also takes へ, and that is the same idea: ところへ. It sounds a little more as if something comes towards you. The first part can be any of the shapes ところだ already had: 食べるところ (about to), 食べているところ (in the middle), 食べたところ (just finished).

Now you can tell a story where one thing walks in on another at exactly the right, or wrong, moment.`,
      nuance: 'The second part is usually a thing that arrives or breaks in. Because it is a story told as it happened, it is written in the past. Without に and with a comma, た + ところ has another job, which comes next.',
      buildsOn: 'n4:ru-tokoro',
      bridge: 'ところだ pins down where you are in an action. Add に and something else arrives at that very point.',
      before: { t: '今、出かけるところだ。', r: 'いま、 でかける ところ だ。', e: 'I am just about to go out.' },
      after: { t: '出かけるところに、友だちが来た。', r: 'でかける ところ に、 ともだち が きた。', e: 'Just as I was about to go out, a friend came.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (る / ている / た) + ところに / ところへ', example: '出かけるところに' }
      ],
      examples: [
        { t: 'ご飯を食べているところに、すずきさんから電話があった。', r: 'ごはん お たべて いる ところ に、 すずき さん から でんわ が あった。', e: 'Just as I was eating, there was a phone call from Mr Suzuki.' },
        { t: '帰ろうとしたところに、先生が来ました。', r: 'かえろう と した ところ に、 せんせい が きました。', e: 'Just as I was about to go home, the teacher came.' },
        { t: '駅に着いたところへ、アンナさんが迎えに来てくれた。', r: 'えき に ついた ところ え、 アンナ さん が むかえ に きて くれた。', e: 'Just as I got to the station, Anna came to meet me.' },
        { t: '困っているところに、ケンさんが来てくれた。', r: 'こまって いる ところ に、 ケン さん が きて くれた。', e: 'Just when I was stuck, Ken turned up.' }
      ],
      mistakes: [
        { wrong: '今、出かけるところだ、友だちが来た。(the friend arrived at the moment you were leaving)', right: '出かけるところに、友だちが来た。', why: 'ところだ alone says where you are in the action. To say the other thing arrived at that point, add に.' },
        { wrong: '出かけるところで、友だちが来た。', right: '出かけるところに、友だちが来た。', why: 'で marks where an action takes place. The friend arrives at that point, so に or へ.' }
      ],
      patterns: ['ところに', 'ところへ']
    },
    {
      slug: 'ta-tokoro-result',
      title: '〜たところ (when I did, I found)',
      pattern: 'Verb た + ところ',
      category: 'construction',
      register: 'written',
      meaningShort: '"When I did, I found": the result of trying something, reported.',
      explanation: `You are writing to a client, and you want to say that you asked your boss and the answer was a yes. You could write 部長に聞いたら、いいと言われました. That is fine to a friend, but in a report it sounds light.

You know たら from N4 in its sense of discovery: 聞いたら、すぐ分かった, "when I asked, I found out at once". **たところ** says the same thing, and it is the form that reports and letters prefer. Put た on the verb and add ところ: 部長に聞いたところ、いいと言われました. "When I asked my boss, I was told it was fine."

You have met ところ as a place in an action. Here it is the point you reached by doing something, and what came next is what you found there. The result is not planned. The second part is always a discovery or a response, in the past: 分かりました, 見つかりました, 断られました.

Now you can write what happened when you tried something, in the style of an email to a company or a notice.`,
      nuance: 'The second half must be a result you did not control, such as 分かった or 断られた. You cannot follow たところ with your own decision or request. The sentence lives in writing and in polite speech. 着いたところです is still "I have just arrived". This use has a comma after ところ and a result after it.',
      buildsOn: 'n4:tara-discovery',
      bridge: 'たら can mean "when I did it, this is what I found". たところ says the same in a report.',
      before: { t: '先生に聞いたら、すぐ分かった。', r: 'せんせい に きいたら、 すぐ わかった。', e: 'When I asked the teacher, I understood at once.' },
      after: { t: '先生に聞いたところ、すぐ分かった。', r: 'せんせい に きいた ところ、 すぐ わかった。', e: 'When I asked the teacher, I understood at once.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + ところ, then what you found', example: '調べたところ、' }
      ],
      examples: [
        { t: '会社に電話したところ、もう閉まっていた。', r: 'かいしゃ に でんわ した ところ、 もう しまって いた。', e: 'When I phoned the company, it had already closed.' },
        { t: '調べたところ、その店は先月閉店したことが分かりました。', r: 'しらべた ところ、 その みせ わ せんげつ へいてん した こと が わかりました。', e: 'When I looked into it, I found that the shop had closed last month.' },
        { t: 'ホテルに聞いたところ、部屋は空いていませんでした。', r: 'ホテル に きいた ところ、 へや わ あいて いません でした。', e: 'When I asked the hotel, there were no rooms free.' },
        { t: 'ケンさんに頼んだところ、すぐ引き受けてくれました。', r: 'ケン さん に たのんだ ところ、 すぐ ひきうけて くれました。', e: 'When I asked Ken, he took it on at once.' }
      ],
      mistakes: [
        { wrong: '部長に聞いたら、いいと言われました。(you are writing a formal report)', right: '部長に聞いたところ、いいと言われました。', why: 'たら is fine in speech. In a report or a letter, たところ is the usual choice.' },
        { wrong: '部長に聞いたところ、行ってください。', right: '部長に聞いたところ、行ってもいいと言われました。', why: 'たところ must be followed by a result you found, not by a request or an order.' }
      ],
      patterns: ['たところ']
    },
    {
      slug: 'ta-totan',
      title: '〜たとたん',
      pattern: 'Verb た + とたん(に)',
      category: 'construction',
      meaningShort: '"The instant that": one thing happens, and a surprise follows at once.',
      explanation: `You open a window, and a bird flies straight in. You want to say how fast it was. 窓を開けたとき、鳥が入ってきた is true, but とき is loose. It could mean a minute later.

You know とき from N5. It says "around the time that". Put た on a verb and add **とたん**, and the gap closes to nothing: 窓を開けたとたん、鳥が入ってきた. "The instant I opened the window, a bird flew in." The second event follows with no pause, and it is a surprise.

とたん is a noun, and に may follow it: とたんに. The second part is something that happens, not something you decide. It comes on by itself: 泣き出した, 暗くなった, 止まった.

Now you can describe a sudden turn of events, the kind that make a story worth telling.`,
      nuance: 'You cannot follow たとたん with a command, a wish or your own plan. The second part has to be a fact that happened to you or around you.',
      buildsOn: 'n5:toki',
      bridge: 'とき is around the time. たとたん is the very instant, and what follows is a surprise.',
      before: { t: '窓を開けたとき、鳥が入ってきた。', r: 'まど お あけた とき、 とり が はいって きた。', e: 'When I opened the window, a bird flew in.' },
      after: { t: '窓を開けたとたん、鳥が入ってきた。', r: 'まど お あけた とたん、 とり が はいって きた。', e: 'The instant I opened the window, a bird flew in.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + とたん(に)', example: '開けたとたん' }
      ],
      examples: [
        { t: '家を出たとたん、雨が降り出した。', r: 'いえ お でた とたん、 あめ が ふりだした。', e: 'The instant I left the house, it began to rain.' },
        { t: '赤ちゃんは、お母さんの顔を見たとたん、泣き出しました。', r: 'あかちゃん わ、 おかあさん の かお お みた とたん、 なきだしました。', e: 'The baby burst into tears the instant she saw her mother\'s face.' },
        { t: '立ち上がったとたん、頭が痛くなった。', r: 'たちあがった とたん、 あたま が いたく なった。', e: 'The instant I stood up, my head began to ache.' },
        { t: 'マリアさんは電車に乗ったとたんに、寝てしまった。', r: 'マリア さん わ でんしゃ に のった とたん に、 ねて しまった。', e: 'Maria fell asleep the moment she got on the train.' }
      ],
      mistakes: [
        { wrong: '窓を開けたとき、鳥が入ってきた。(it flew in the very second the window opened)', right: '窓を開けたとたん、鳥が入ってきた。', why: 'とき is only around that time. For no gap at all, with a surprise, use たとたん.' },
        { wrong: '家に着いたとたん、すぐ寝ようと思う。', right: '家に着いたら、すぐ寝ようと思う。', why: 'とたん reports a surprise. It cannot be followed by your own will or plan.' }
      ],
      patterns: ['とたん']
    },
    {
      slug: 'tabi-ni',
      title: '〜たびに',
      pattern: 'Plain verb (present) / Noun の + たびに',
      category: 'construction',
      meaningShort: '"Every time": it happens on each occasion, without fail.',
      explanation: `You visit your home town, and each time you do, you bring back a box of sweets. You can say 国へ帰るとき、おみやげを買う, but とき could be one trip, or any trip. You want to say that it is every trip.

You know とき from N5. 国へ帰るとき is "when I go home", and it fits a single occasion as well as a habit. **たび** is a noun that means "time, occasion" and it counts each one. Put it after a plain verb and add に: 国へ帰るたびに、おみやげを買う. "Every time I go home, I buy a souvenir."

After a noun, use の: 旅行のたびに. The verb before たび is the present form, even if the habit is in the past, because it names the kind of occasion, not one that has happened. The second part says what comes with it: a habit, or a feeling that always returns.

Now you can talk about patterns in your life, the things that happen again and again whenever the same occasion comes round.`,
      nuance: 'たびに needs an occasion that comes round, an event you can count. For a regular stretch of clock time, such as every hour, you use ごとに, which comes later in this course.',
      buildsOn: 'n5:toki',
      bridge: 'とき can be one occasion. たびに is every occasion, without fail.',
      before: { t: '国へ帰るとき、おみやげを買う。', r: 'くに え かえる とき、 おみやげ お かう。', e: 'When I go home, I buy a souvenir.' },
      after: { t: '国へ帰るたびに、おみやげを買う。', r: 'くに え かえる たび に、 おみやげ お かう。', e: 'Every time I go home, I buy a souvenir.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb (present) + たびに', example: '帰るたびに' },
        { attachesTo: 'noun', rule: 'Noun の + たびに', example: '旅行のたびに' }
      ],
      examples: [
        { t: 'ケンさんの子どもは、会うたびに大きくなっている。', r: 'ケン さん の こども わ、 あう たび に おおきく なって いる。', e: 'Every time I see Ken\'s child, she has grown.' },
        { t: 'この歌を聞くたびに、学生のころを思い出します。', r: 'この うた お きく たび に、 がくせい の ころ お おもいだします。', e: 'Every time I hear this song, I remember my student days.' },
        { t: 'マリアさんは旅行のたびに、写真をたくさん撮る。', r: 'マリア さん わ りょこう の たび に、 しゃしん お たくさん とる。', e: 'Maria takes lots of photos every time she travels.' },
        { t: '日本へ来るたびに、新しい友だちができた。', r: 'にほん え くる たび に、 あたらしい ともだち が できた。', e: 'Every time I came to Japan, I made new friends.' }
      ],
      mistakes: [
        { wrong: '去年、国へ帰るたびに、おみやげを買った。(you went home once last year)', right: '去年、国へ帰るとき、おみやげを買った。', why: 'たびに needs an occasion that comes round again. For one trip, use とき.' },
        { wrong: '国へ帰ったたびに、おみやげを買う。', right: '国へ帰るたびに、おみやげを買う。', why: 'たびに follows the present form, even when the habit belongs to the past.' }
      ],
      patterns: ['たび']
    }
  ]
}

export default chapter
