import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 7,
  title: 'From then on, until now',
  arc: 'You can mark a time with から, まで and とき, but you can\'t yet say "ever since", "today is the last day" or "on that occasion" the way notices and letters do.',
  lessons: [
    {
      slug: 'te-kara-to-iu-mono',
      title: '〜てからというもの',
      pattern: 'Verb て form + からというもの',
      category: 'expression',
      register: 'written',
      meaningShort: '"Ever since": life changed at that point and has stayed changed.',
      explanation: `You moved abroad two years ago. Since that day, your life has not been the same: busy, tired, full of new things. If you say 日本に来てから、毎日忙しい, the listener hears only a starting point. You want them to feel that the whole of your life has been different since then.

You know **てから** from N5: "after doing". 日本に来てから、毎日忙しい. It marks the moment from which something starts. **というもの** adds weight to it. もの is "a thing", and というもの is "what is called". 日本に来てからというもの、毎日忙しい. "Ever since I came to Japan, every day has been busy." The change began at that point, and it has stayed like that all the way to now.

The sentence ends in a state that continues, not a single event: busy, tired, unable to sleep. Use the て form of the verb, then からというもの. It is a written pattern, and also a spoken one for someone telling a story of their own life.

Now you can mark a turning point in a life and say that the turn has held until today.`,
      nuance: 'The main clause is a state or a repeated action that began at the turning point and continues to the present. A single past event cannot follow からというもの. The change is usually a notable one: good or bad.',
      buildsOn: 'n5:te-kara',
      bridge: 'てから marks a starting point. てからというもの says life changed there, and has stayed changed ever since.',
      before: { t: '日本に来てから、毎日忙しい。', r: 'にほん に きて から、 まいにち いそがしい。', e: 'Since I came to Japan, I have been busy every day.' },
      after: { t: '日本に来てからというもの、毎日忙しい。', r: 'にほん に きて から と いう もの、 まいにち いそがしい。', e: 'Ever since I came to Japan, I have been busy every day.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て form + からというもの', example: '来てからというもの' }
      ],
      examples: [
        { t: 'マリアは子どもが生まれてからというもの、夫婦で出かける時間がなくなった。', r: 'まりあ わ こども が うまれて から と いう もの、 ふうふ で でかける じかん が なく なった。', e: 'Ever since her child was born, Maria and her husband have had no time to go out together.' },
        { t: '犬を飼い始めてからというもの、毎朝六時に起きている。', r: 'いぬ お かいはじめて から と いう もの、 まいあさ ろくじ に おきて いる。', e: 'Ever since I started keeping a dog, I have got up at six every morning.' },
        { t: 'あの話を聞いてからというもの、私は夜よく眠れない。', r: 'あの はなし お きいて から と いう もの、 わたし わ よる よく ねむれない。', e: 'Ever since I heard that story, I have not been able to sleep well at night.' },
        { t: '父は定年退職してからというもの、毎日散歩に出かけている。', r: 'ちち わ ていねん たいしょく して から と いう もの、 まいにち さんぽ に でかけて いる。', e: 'Ever since my father retired, he has gone for a walk every day.' }
      ],
      mistakes: [
        { wrong: '朝ごはんを食べてからというもの、歯をみがく。', right: '朝ごはんを食べてから、歯をみがく。', why: 'からというもの is for a lasting change in life. An ordinary order of actions takes plain てから.' },
        { wrong: '日本に来たからというもの、毎日忙しい。', right: '日本に来てからというもの、毎日忙しい。', why: 'からというもの follows the て form, not the た form.' }
      ],
      patterns: ['というもの']
    },
    {
      slug: 'to-iu-mono',
      title: '〜というもの',
      pattern: 'Length of time + というもの',
      category: 'expression',
      register: 'written',
      meaningShort: '"The whole stretch of": stressing how long a state has lasted.',
      explanation: `Your mother has been ill for a month, and you have been looking after her. You did not go out, you did not see anyone. If you say この一か月、ほとんど休んでいない, the sentence is true. But it counts days and does not feel them. You want to say that the whole month has been like this.

You know **てからというもの** from the last lesson: a turning point, and a life changed ever since. Now take away the てから. What is left is **というもの**, and what goes before it is a length of time. この一か月というもの、ほとんど休んでいない. "For the whole of this past month, I have hardly rested." The stretch is the star of the sentence. というもの says that you are looking at the stretch from end to end.

The time word is a span: この一か月, 三日間, 二週間, この数年. The sentence that follows is a state, and often a hard one, that has gone on through the entire span, and often is still going on. The negative is common: not eaten, not slept, not laughed.

Now you can stress how long a state has lasted, so that the listener feels the weight of the days.`,
      nuance: 'The time word must be a length, often with この, or a count like 三日間. A point in time such as 昨日 or 先月 does not work. というもの is written or formal speech, and the state it describes is felt as long.',
      buildsOn: 'te-kara-to-iu-mono',
      bridge: 'Take away てから and put a length of time in front. Now it stresses how long the state has lasted.',
      before: { t: '日本に来てからというもの、毎日忙しい。', r: 'にほん に きて から と いう もの、 まいにち いそがしい。', e: 'Ever since I came to Japan, I have been busy every day.' },
      after: { t: 'この一か月というもの、毎日忙しい。', r: 'この いっかげつ と いう もの、 まいにち いそがしい。', e: 'For the whole of this past month, I have been busy every day.' },
      formations: [
        { attachesTo: 'noun', rule: 'Length of time + というもの', example: 'この一か月というもの' }
      ],
      examples: [
        { t: '三日間というもの、何も食べていない。', r: 'みっかかん と いう もの、 なにも たべて いない。', e: 'For three whole days, I have eaten nothing.' },
        { t: '入院中の二週間というもの、アンナは一度も笑わなかった。', r: 'にゅういんちゅう の にしゅうかん と いう もの、 あんな わ いちど も わらわなかった。', e: 'For the whole two weeks in hospital, Anna did not laugh once.' },
        { t: 'この数年というもの、父は一日も休まず働いている。', r: 'この すうねん と いう もの、 ちち わ いちにち も やすまず はたらいて いる。', e: 'For the past few years, my father has worked without taking a single day off.' },
        { t: '試験の前のこの一週間というもの、ケンはほとんど眠っていない。', r: 'しけん の まえ の この いっしゅうかん と いう もの、 けん わ ほとんど ねむって いない。', e: 'For the whole week before the exam, Ken has hardly slept.' }
      ],
      mistakes: [
        { wrong: '昨日というもの、忙しかった。', right: 'この一か月というもの、忙しかった。', why: 'というもの needs a stretch of time. 昨日 is a point.' },
        { wrong: 'この一か月というもの、一度だけ旅行に行った。', right: 'この一か月というもの、どこにも行っていない。', why: 'というもの describes a state that fills the whole stretch, not a single event in it.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-kawakiri-ni',
      title: '〜を皮切りに',
      pattern: 'Noun + を皮切りに(して)',
      category: 'expression',
      register: 'written',
      meaningShort: '"Starting with": the first of a series that then spreads.',
      explanation: `A band plays its first concert of a tour in Tokyo, and the news says that more will follow in other cities. You want to say that Tokyo was the beginning and that many more are coming. 東京をきっかけに is wrong, because きっかけ means a trigger for a change, not the first of a list.

You know **をきっかけに** from N2: 東京での成功をきっかけに、彼は有名になった. The success is the trigger for a change. **を皮切りに** looks the same but has another job. 皮切り comes from an old word for the first moxa burn on the skin, which started a whole treatment. 東京を皮切りに、全国でコンサートが開かれる. "Starting with Tokyo, concerts will be held all over the country." The noun is the first of a series, and what follows must spread out: more cities, more shops, more matches.

An event with no sequel cannot be a 皮切り. The sentence that follows is usually plural or repeated, and the pattern is common in news, reports and announcements.

Now you can name the first step of a long run and say that the rest followed or will follow.`,
      nuance: 'The noun is often a place, an event or a match, and the sentence that follows must have a sequel: many, all over, one after another. The pattern is written. If nothing follows the first event, 皮切り does not fit.',
      buildsOn: 'n2:wo-kikkake-ni',
      bridge: 'きっかけ is the trigger for one change. 皮切り is the first in a series that then spreads.',
      before: { t: '東京での成功をきっかけに、彼は有名になった。', r: 'とうきょう で の せいこう お きっかけ に、 かれ わ ゆうめい に なった。', e: 'On the back of his success in Tokyo, he became famous.' },
      after: { t: '東京を皮切りに、全国でコンサートが開かれる。', r: 'とうきょう お かわきり に、 ぜんこく で こんさーと が ひらかれる。', e: 'Starting with Tokyo, concerts will be held all over the country.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を皮切りに', example: '東京を皮切りに' },
        { attachesTo: 'noun', rule: 'Noun + を皮切りにして', example: '東京を皮切りにして' }
      ],
      examples: [
        { t: 'この店を皮切りに、会社は海外に五つの支店を出した。', r: 'この みせ お かわきり に、 かいしゃ わ かいがい に いつつ の してん お だした。', e: 'Starting with this shop, the company opened five branches abroad.' },
        { t: '先週の大阪大会を皮切りに、各地で予選が始まった。', r: 'せんしゅう の おおさか たいかい お かわきり に、 かくち で よせん が はじまった。', e: 'Starting with last week\'s Osaka meet, qualifying rounds began in places all over.' },
        { t: '今回の発表を皮切りに、新しい商品が次々と出る予定だ。', r: 'こんかい の はっぴょう お かわきり に、 あたらしい しょうひん が つぎつぎ と でる よてい だ。', e: 'Starting with this announcement, new products are due out one after another.' },
        { t: 'この大会を皮切りに、多くの試合に出る。', r: 'この たいかい お かわきり に、 おおく の しあい に でる。', e: 'Starting with this tournament, I will play in many matches.' }
      ],
      mistakes: [
        { wrong: '留学を皮切りに、ケンは日本語が好きになった。', right: '留学をきっかけに、ケンは日本語が好きになった。', why: '皮切り needs a series that follows. One change set off by one event takes きっかけ.' },
        { wrong: '東京の皮切りに、全国でコンサートが開かれる。', right: '東京を皮切りに、全国でコンサートが開かれる。', why: 'The noun takes を before 皮切りに.' }
      ],
      patterns: ['を皮切りに']
    },
    {
      slug: 'wo-kagiri-ni',
      title: '〜を限りに',
      pattern: 'Noun + を限りに',
      category: 'expression',
      register: 'written',
      meaningShort: '"After this, no more": this is the last of it.',
      explanation: `An athlete announces that the match this weekend is her last. After that, she will no longer compete. You have just learned を皮切りに for a first step, and you want its mirror: the last step, after which nothing follows.

You know **を皮切りに** from the last lesson: the first of a series. この大会を皮切りに、多くの試合に出る. Now turn it round. **を限りに** says the noun is the limit, the last point. この大会を限りに、アンナは引退する. "This tournament is Anna's last: she will retire." 限り is "limit", the same word you know in other forms. The noun is the last time, and after it there is no more.

The noun is a date, an event or a moment: 今日, この大会, 来月末. What follows is something that stops: retire, close, quit. There is also a fixed phrase, 声を限りに, "at the top of one's voice", where the voice is stretched to its limit. Keep to those two uses.

Now you can say that something stops here, and can put the stop at a named point.`,
      nuance: 'The pair is not minimal: を皮切りに wants a series that begins, を限りに wants something that ends, so the sentence changes with it. The noun is a point that is understood to be final, and the phrase 声を限りに is a set expression for shouting with all your strength.',
      buildsOn: 'wo-kawakiri-ni',
      bridge: 'を皮切りに names the first of many. を限りに names the last: after this, no more.',
      before: { t: 'この大会を皮切りに、多くの試合に出る。', r: 'この たいかい お かわきり に、 おおく の しあい に でる。', e: 'Starting with this tournament, I will play in many matches.' },
      after: { t: 'この大会を限りに、引退する。', r: 'この たいかい お かぎり に、 いんたい する。', e: 'This tournament will be my last: I am retiring.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + を限りに', example: 'この大会を限りに' },
        { attachesTo: 'noun', rule: '声を限りに (set phrase)', example: '声を限りに叫ぶ' }
      ],
      examples: [
        { t: '今日を限りに、酒をやめる。', r: 'きょう お かぎり に、 さけ お やめる。', e: 'After today, I am giving up alcohol.' },
        { t: '来月末を限りに、この店は閉店する。', r: 'らいげつまつ お かぎり に、 この みせ わ へいてん する。', e: 'This shop will close at the end of next month.' },
        { t: '今年を限りに、きむら先生は教壇を退く。', r: 'ことし お かぎり に、 きむら せんせい わ きょうだん お しりぞく。', e: 'Professor Kimura will leave teaching at the end of this year.' },
        { t: '遭難した人は、声を限りに助けを呼んだ。', r: 'そうなん した ひと わ、 こえ お かぎり に たすけ お よんだ。', e: 'The stranded man called for help at the top of his voice.' }
      ],
      mistakes: [
        { wrong: '今日を限りに、毎月ライブを開く。', right: '今日を皮切りに、毎月ライブを開く。', why: 'を限りに ends something. A series that starts needs を皮切りに.' },
        { wrong: '今日限りに、酒をやめる。', right: '今日を限りに、酒をやめる。', why: '限りに needs を. Without を, the usual form is 今日限りで.' }
      ],
      patterns: ['を限りに']
    },
    {
      slug: 'wo-motte-means',
      title: '〜をもって (by means of)',
      pattern: 'Noun + をもって',
      category: 'particle',
      register: 'formal',
      meaningShort: '"By means of": で in official writing.',
      explanation: `You are writing a notice for a company. The results of the exam will be sent to every applicant, in writing. 書面で知らせる is fine for a message to a friend, but on a company letter it sounds too plain. A formal text asks for a more formal tool.

You know **で** from N5: it names a tool or a means, 鉛筆で書く. **をもって** is the same job in official writing. もって is the て form of 持つ, "holding". 書面をもってお知らせします. "We will inform you by letter." The noun is held, as it were, in the hand, and used. The sentence that follows is often humble or polite, and the mood is that of a notice, a speech or a contract.

The nouns that fit are formal: 書面, 誠意, 拍手, 全力. You will see 誠意をもって対応する, "to respond with sincerity", where the means is an attitude. In everyday sentences 持って still means holding: 車を持っている. Only in formal writing does をもって become "by means of", so a common tool like a pen stays with で.

Now you can read and write the tools of a notice: by letter, by interview, with sincerity.`,
      nuance: 'をもって is stiff. It fits letters, notices, speeches and contracts, and it is not a replacement for で in daily life. Handing a friend a pen, or taking a train, stays with で. It pairs well with humble verbs.',
      buildsOn: 'n5:de-means',
      bridge: 'で names the tool or the means. をもって is the same job in official writing.',
      before: { t: '結果は書面で知らせる。', r: 'けっか わ しょめん で しらせる。', e: 'We will tell you the result in writing.' },
      after: { t: '結果は書面をもってお知らせします。', r: 'けっか わ しょめん お もって おしらせ します。', e: 'We will inform you of the result in writing.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + をもって', example: '書面をもって' }
      ],
      examples: [
        { t: '審査は面接をもって行います。', r: 'しんさ わ めんせつ お もって おこないます。', e: 'The screening will be carried out by interview.' },
        { t: '当社は誠意をもって対応いたします。', r: 'とうしゃ わ せいい お もって たいおう いたします。', e: 'Our company will respond with sincerity.' },
        { t: '盛大な拍手をもってお迎えください。', r: 'せいだいな はくしゅ お もって おむかえ ください。', e: 'Please welcome them with a big round of applause.' },
        { t: '合格者の発表は、通知の郵送をもって代えさせていただきます。', r: 'ごうかくしゃ の はっぴょう わ、 つうち の ゆうそう お もって かえさせて いただきます。', e: 'In place of an announcement, successful applicants will be notified by post.' }
      ],
      mistakes: [
        { wrong: '鉛筆をもって書いてください。', right: '鉛筆で書いてください。', why: 'In daily life, a tool takes で. をもって is for official wording.' },
        { wrong: '電車をもって会社に行く。', right: '電車で会社に行く。', why: 'をもって does not suit ordinary means of travel. Use で.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-motte-end',
      title: '〜をもって (the last day)',
      pattern: 'Date / time noun + をもって',
      category: 'particle',
      register: 'formal',
      meaningShort: '"With this, it ends": the announcer\'s last point.',
      explanation: `A shop has been open for thirty years, and today is its last day. A sign goes up at the door. 今日を限りに、店を閉める is the shopkeeper's own voice: firm, personal, a little dramatic. A sign on a door is not a speech. It is a notice. It wants a calm, official tone.

You know **を限りに** from the last lesson: "after this, no more". You also know **をもって** from the lesson before: a means in official writing. When the noun in front of をもって is a date or a time, the meaning changes. 本日をもって、閉店いたします. "Today is our last day of business." The date is the point at which something ends, and the announcer says it with the voice of an institution.

The nouns are dates and times: 本日, 三月末, 今年度. What follows is something that stops, or a formal change: close, abolish, finish, retire. The verb is often humble or passive.

Now you can read the notices that mark the end of something, and write one yourself.`,
      nuance: 'This is the announcer\'s を限りに. It is official and impersonal, so it fits a notice, a letter from an institution, or a formal speech. The sentence that follows must be an ending or a formal change, and an ordinary event does not take it.',
      buildsOn: 'wo-kagiri-ni',
      bridge: 'With a date or time, をもって is the announcer\'s を限りに: with this day, it ends.',
      before: { t: '来月末を限りに、この店は閉店する。', r: 'らいげつまつ お かぎり に、 この みせ わ へいてん する。', e: 'This shop will close at the end of next month.' },
      after: { t: '本日をもって、閉店いたします。', r: 'ほんじつ お もって、 へいてん いたします。', e: 'Today is our last day of business.' },
      formations: [
        { attachesTo: 'noun', rule: 'Date / time + をもって', example: '本日をもって' }
      ],
      examples: [
        { t: '三月末をもって、この制度は廃止される。', r: 'さんがつまつ お もって、 この せいど わ はいし される。', e: 'This system will be abolished at the end of March.' },
        { t: '今年度をもって、きむら先生は退職なさいます。', r: 'こんねんど お もって、 きむら せんせい わ たいしょく なさいます。', e: 'Professor Kimura will retire at the end of this school year.' },
        { t: '本日をもって、受付を終了いたします。', r: 'ほんじつ お もって、 うけつけ お しゅうりょう いたします。', e: 'Reception closes at the end of today.' },
        { t: '来月一日をもって、社名を変更する。', r: 'らいげつ ついたち お もって、 しゃめい お へんこう する。', e: 'The company name will change on the first of next month.' }
      ],
      mistakes: [
        { wrong: '本日をもって、酒をやめる。(a private vow to yourself)', right: '今日を限りに、酒をやめる。', why: 'をもって is the voice of an institution. A private vow takes を限りに.' },
        { wrong: '本日をもって、ケンさんと遊ぶ。', right: '今日は、ケンさんと遊ぶ。', why: 'をもって marks an ending or an official change. An ordinary plan does not take it.' },
        { wrong: '本日にもって、営業を終える。', right: '本日をもって、営業を終える。', why: 'The date takes を before もって.' }
      ],
      patterns: ['をもって、']
    },
    {
      slug: 'tokoro-wo',
      title: '〜ところを',
      pattern: 'Plain form / Noun の + ところを',
      category: 'expression',
      register: 'formal',
      meaningShort: '"At a time when you are so busy": breaking in with an apology or thanks.',
      explanation: `You need to ask a favour of a busy professor. You know he has a lot on, and you are about to add to it. If you open with 先生、お願いがあります, the request arrives at once, and it feels abrupt. In Japanese, you first acknowledge that you are imposing.

You know **ところを** from N2: it names the moment someone was caught in the middle of something. 寝ているところを、友だちに見られた. Someone broke into your moment. Now the roles are turned round. You are the one breaking into someone else's moment, so you name it politely. お忙しいところを、すみません. "I am sorry to trouble you when you are so busy." The state is the listener's, and the speaker names it with respect: お忙しい, お休みの, ご多忙の.

The words that follow are thanks or apologies or a request: ありがとうございます, 申し訳ありません, お願いします. It is a set politeness, hard to overuse. Notice that the speaker never says it about their own state.

Now you can open a request or a thank-you in the courteous way a Japanese letter or a phone call expects.`,
      nuance: 'The speaker names the listener\'s situation in honorific form: お忙しい, ご多忙の, お足元の悪い. The pattern is a set courtesy, so it is right in letters, emails and on the phone.',
      buildsOn: 'n2:tokoro-wo-scene',
      bridge: 'You know ところを for being caught at a moment. Here you are the one breaking into someone else\'s moment, so it opens apologies and thanks.',
      before: { t: '寝ているところを、友だちに見られた。', r: 'ねて いる ところ お、 ともだち に みられた。', e: 'A friend saw me while I was asleep.' },
      after: { t: 'お忙しいところを、すみません。', r: 'おいそがしい ところ お、 すみません。', e: 'I am sorry to trouble you when you are busy.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'お + い-adjective + ところを', example: 'お忙しいところを' },
        { attachesTo: 'noun', rule: 'ご + noun + の + ところを', example: 'ご多忙のところを' }
      ],
      examples: [
        { t: 'お忙しいところを、お電話くださって、ありがとうございます。', r: 'おいそがしい ところ お、 おでんわ くださって、 ありがとう ございます。', e: 'Thank you for calling when you are so busy.' },
        { t: 'お休みのところを、失礼いたします。', r: 'おやすみ の ところ お、 しつれい いたします。', e: 'I apologise for disturbing you in your time off.' },
        { t: 'お足元の悪いところを、お越しくださって、ありがとうございます。', r: 'おあしもと の わるい ところ お、 おこし くださって、 ありがとう ございます。', e: 'Thank you for coming in such bad weather.' },
        { t: 'ご多忙のところを、ご出席くださって、ありがとうございました。', r: 'ごたぼう の ところ お、 ごしゅっせき くださって、 ありがとう ございました。', e: 'Thank you for attending when you are so busy.' }
      ],
      mistakes: [
        { wrong: '先生、お忙しいところに、すみません。', right: '先生、お忙しいところを、すみません。', why: 'This set phrase takes を, not に.' },
        { wrong: '私は忙しいところを、すみません。', right: 'お忙しいところを、すみません。', why: 'The phrase names the listener\'s state, with お or ご, never your own.' }
      ],
      patterns: []
    },
    {
      slug: 'ori-ni',
      title: '〜折に',
      pattern: 'Verb た form / dictionary form / Noun の + 折に',
      category: 'expression',
      register: 'formal',
      meaningShort: '"On the occasion of": とき in a letter-writer\'s voice.',
      explanation: `You are writing a formal letter to the head of your old school. You want to mention that you thanked your teacher when you met her last month. 先生に会ったとき、お礼を言った is correct, but in a letter it sounds like a child's diary. A letter asks for a gentler word.

You know **とき** from N5: "when". 先生に会ったとき、お礼を言った. **折** is とき in a letter-writer's voice. 折 means an occasion, and 折に says "on the occasion that". 先生にお会いした折に、お礼を申し上げました. "When I met my teacher, I offered her my thanks." The verbs turn humble too, because a word like 折 does not sit next to plain 会った. The word has a warm, polite tone, and it is used for occasions that are welcome: a visit, a meeting, a trip.

It follows the た form for something past, or the dictionary form or の for something to come: ご来訪の折には. A common closing phrase is また機会がありました折に, "when there is another occasion". Do not use 折に for bad news, such as an accident or a death.

Now you can mark an occasion politely, as a letter or a speech would.`,
      nuance: '折 is used for pleasant or neutral occasions. It does not suit bad events: 事故にあった折に is wrong. It belongs to letters, speeches and formal conversation. In casual talk, use とき.',
      buildsOn: 'n5:toki',
      bridge: '折 is とき in a letter-writer\'s voice: a welcome occasion. Not used for bad news.',
      before: { t: '先生に会ったとき、お礼を言った。', r: 'せんせい に あった とき、 おれい お いった。', e: 'When I met my teacher, I thanked her.' },
      after: { t: '先生にお会いした折に、お礼を申し上げました。', r: 'せんせい に おあい した おり に、 おれい お もうしあげました。', e: 'When I met my teacher, I offered her my thanks.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'た form + 折に', example: 'お会いした折に' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form + 折に', example: '参ります折に' },
        { attachesTo: 'noun', rule: 'Noun + の + 折に', example: 'ご来訪の折に' }
      ],
      examples: [
        { t: '京都にお越しの折には、ぜひお立ち寄りください。', r: 'きょうと に おこし の おり に わ、 ぜひ おたちより ください。', e: 'When you come to Kyoto, please do stop by.' },
        { t: '先日お目にかかった折にお話しした件ですが、その後どうなりましたでしょうか。', r: 'せんじつ おめに かかった おり に おはなし した けん です が、 そのご どう なりました でしょう か。', e: 'About the matter we discussed when we met the other day: how have things gone since?' },
        { t: 'また機会がありました折に、ご連絡いたします。', r: 'また きかい が ありました おり に、 ごれんらく いたします。', e: 'I will contact you when another occasion arises.' },
        { t: '昨年お訪ねした折に、マリアにも会いました。', r: 'さくねん おたずね した おり に、 まりあ に も あいました。', e: 'When I visited last year, I also met Maria.' }
      ],
      mistakes: [
        { wrong: '事故に遭った折に、病院へ行きました。', right: '事故に遭ったとき、病院へ行きました。', why: '折に is for welcome or neutral occasions. Bad news takes とき.' },
        { wrong: '友だちと遊んだ折に、映画を見た。', right: '友だちと遊んだとき、映画を見た。', why: '折に is a letter-writer\'s word. In casual talk, use とき.' }
      ],
      patterns: ['折に', '折には']
    }
  ]
}

export default chapter
