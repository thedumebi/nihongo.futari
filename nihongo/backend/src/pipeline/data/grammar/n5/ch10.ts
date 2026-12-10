import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 10,
  title: 'Going places',
  arc: 'You can act, but you can\'t say where to, where, how, or with whom.',
  lessons: [
    {
      slug: 'ni-destination',
      title: 'に / へ (destination)',
      pattern: 'Place + に / へ + 行きます',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks where a movement ends up.',
      explanation: `You are leaving the house, and someone asks where you are off to. You know how to say what you eat. You do not yet know how to say where you go.

You already know パンを食べます. The bread is what the eating lands on, so it takes を. Going is different. Nothing is eaten, drunk or read. A person moves, and the question is where the movement ends. **に** marks that point: 学校に行きます. "(I) go to school."

に marks an end point, and 行きます, "go", is the first verb that needs one. The word order is as steady as before: the place, then に, then the verb last.

There is a second particle for the same job. **へ** marks the direction you set off in: 学校へ行きます. "(I) go to school." With 行きます, 来ます, "come", and 帰ります, "go home", either particle works, and you arrive all the same. に looks at the arrival, the spot where you stop. へ looks at the road, the way you face. It is written へ and said "e", as は is said "wa".

Now you can say where you are heading: 日本に行きます, うちへ帰ります. Other verbs of movement take the same に, and the next lessons add them one at a time.`,
      nuance: 'に says that the place is where you end up. へ looks at the road instead, though with 行きます it arrives as に does. In everyday speech use whichever you like, but choose one, never both. Neither says how you get there or what you do on arrival. Both of those come in later lessons.',
      buildsOn: 'wo-object',
      bridge: 'を marks what an action lands on. Verbs of movement have no such thing. They have an end point, and に marks it. へ, said "e", marks the same end from the road side.',
      before: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      after: { t: '学校に行きます。', r: 'がっこう に いきます。', e: 'I go to school.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + に + 行きます', example: '学校に行きます。' },
        { attachesTo: 'noun', rule: 'Place + へ + 行きます / 来ます / 帰ります', example: '学校へ行きます。' }
      ],
      examples: [
        { t: '学校に行きます。', r: 'がっこう に いきます。', e: 'I go to school.' },
        { t: 'あした、日本に行きます。', r: 'あした、 にほん に いきます。', e: 'I am going to Japan tomorrow.' },
        { t: '図書館に行きます。', r: 'としょかん に いきます。', e: 'I go to the library.' },
        { t: '学校へ行きます。', r: 'がっこう え いきます。', e: 'I go to school.' },
        { t: 'マリアさんはアメリカへ帰ります。', r: 'まりあ さん わ あめりか え かえります。', e: 'Maria is going back to America.' }
      ],
      mistakes: [
        { wrong: '学校を行きます。', right: '学校に行きます。', why: 'を marks what an action lands on. 行きます lands on nothing: it ends at a place, and that is に.' },
        { wrong: '学校え行きます。', right: '学校へ行きます。', why: 'Said "e", written へ.' }
      ],
      patterns: ['に', 'へ']
    },
    {
      slug: 'ni-time',
      title: 'に (point in time)',
      pattern: 'Time + に + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the exact time something happens.',
      explanation: `Your friend asks when you leave for school. You know 学校に行きます, and you know how to say seven o'clock. You need to put them together.

に marked a point in space where a movement ends. A time is a point too, on the clock or on the calendar, and the action happens at it. So the same **に** goes straight after the time: 七時に学校に行きます. "(I) go to school at seven." Time first, then に, and the rest of the sentence follows.

Here one particle is doing two jobs, in a way that grows out of the first. に marks a point, and the point can be a place or a time. It is the old piece stretched to a new job.

Now you can say when you do things: 七時におきます, 日曜日に本を読みます. Words like 今日, あした and 毎日 are not points on the clock, and they take no に.`,
      nuance: 'Clock times, days of the week and dates take に. Relative words such as 今日, あした, きのう and 毎日 do not: あした学校に行きます, never あしたに学校に行きます.',
      buildsOn: 'ni-destination',
      bridge: 'に marks a point in space where movement ends. It also marks a point on the clock or calendar where an action happens. Words like 今日, あした and 毎日 take no に.',
      before: { t: '学校に行きます。', r: 'がっこう に いきます。', e: 'I go to school.' },
      after: { t: '七時に学校に行きます。', r: 'しちじ に がっこう に いきます。', e: 'I go to school at seven.' },
      formations: [
        { attachesTo: 'noun', rule: 'Time + に + Verb', example: '七時におきます。' }
      ],
      examples: [
        { t: '七時に学校に行きます。', r: 'しちじ に がっこう に いきます。', e: 'I go to school at seven.' },
        { t: '七時におきます。', r: 'しちじ に おきます。', e: 'I get up at seven.' },
        { t: '十一時にねます。', r: 'じゅういちじ に ねます。', e: 'I go to bed at eleven.' },
        { t: '日曜日に本を読みます。', r: 'にちようび に ほん お よみます。', e: 'I read a book on Sunday.' }
      ],
      mistakes: [
        { wrong: '今日に学校に行きます。', right: '今日、学校に行きます。', why: '今日 is not a point on the clock. Words like 今日, あした and 毎日 take no に.' }
      ],
      patterns: []
    },
    {
      slug: 'kara-place',
      title: 'から (from a place)',
      pattern: 'Place + から + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the place something starts from.',
      explanation: `You meet someone at a party, and she asks where you are from. You know アメリカ, and you know 来ました, "came". You need the piece that says "from".

You already know から. In chapter 4 it marked the time something starts: 九時から. A place can be a starting point in the same way. Put **から** after the place: アメリカから来ました. "(I) came from America."

It is the same から and the same idea. Only what stands before it has changed, from a time to a place. It marks the start, wherever the start is.

Now you can say where you have come from, which is the first thing every new classmate will ask you.`,
      nuance: 'に and から point opposite ways with 来ます. 日本に来ました says you arrived in Japan. 日本から来ました says you set off from it. Keep から for the start and に for the arrival.',
      buildsOn: 'kara-from',
      bridge: 'から marked the time something starts. It marks the place something starts from in the same way.',
      before: { t: '学校は九時からです。', r: 'がっこう わ くじ から です。', e: 'School starts at nine.' },
      after: { t: 'わたしはアメリカから来ました。', r: 'わたし わ あめりか から きました。', e: 'I came from America.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + から + Verb', example: '日本から来ました。' }
      ],
      examples: [
        { t: 'きむらさんは日本から来ました。', r: 'きむら さん わ にほん から きました。', e: 'Ms Kimura came from Japan.' },
        { t: 'わたしはアメリカから来ました。', r: 'わたし わ あめりか から きました。', e: 'I came from America.' },
        { t: 'マリアさんはアメリカから来ました。', r: 'まりあ さん わ あめりか から きました。', e: 'Maria came from America.' },
        { t: '学校から来ました。', r: 'がっこう から きました。', e: 'I came from school.' }
      ],
      mistakes: [
        { wrong: '日本に来ました。(meaning "I came from Japan")', right: '日本から来ました。', why: 'に marks where you arrive. 日本に来ました says that you came to Japan.' }
      ],
      patterns: []
    },
    {
      slug: 'kara-made',
      title: '〜から〜まで (places)',
      pattern: 'Place + から + Place + まで',
      category: 'particle',
      register: 'polite',
      meaningShort: 'From one place to another: the stretch between.',
      explanation: `You are asked how far the walk to school is. You know where you start, and you know where you stop. You need to hold both in one sentence.

You already know から and まで as a pair. In chapter 4 they fenced off a stretch of time: 九時から三時まで. The fence works on space too. から names where it begins, and まで names where it ends: うちから学校まで歩きます. "(I) walk from home to school." 歩きます is "walk".

Nothing about the pair has changed. から comes first, まで comes second, and the verb finishes the sentence. You can use them one at a time as well: 学校まで歩きます, "(I) walk as far as school".

Now you can describe a journey by its two ends. Put a length of time after the pair and you can say how far apart two places are: うちから学校まで十分です。`,
      nuance: 'まで means "as far as", and it can stand without から. When you use the pair, から always comes first. It is the place the movement begins that is named first.',
      buildsOn: 'made-time',
      bridge: 'から and まで fenced off a stretch of time. The same pair fences off a stretch of space.',
      before: { t: '学校は九時から三時までです。', r: 'がっこう わ くじ から さんじ まで です。', e: 'School is from nine to three.' },
      after: { t: 'うちから駅まで歩きます。', r: 'うち から えき まで あるきます。', e: 'I walk from home to the station.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + から + Place + まで + Verb', example: 'うちから学校まで歩きます。' }
      ],
      examples: [
        { t: 'うちから駅まで歩きます。', r: 'うち から えき まで あるきます。', e: 'I walk from home to the station.' },
        { t: 'うちから学校まで歩きます。', r: 'うち から がっこう まで あるきます。', e: 'I walk from home to school.' },
        { t: '学校まで歩きます。', r: 'がっこう まで あるきます。', e: 'I walk as far as school.' },
        { t: 'うちから学校まで十分です。', r: 'うち から がっこう まで じゅっぷん です。', e: 'It is ten minutes from home to school.' }
      ],
      mistakes: [
        { wrong: 'うちから学校に歩きます。', right: 'うちから学校まで歩きます。', why: '歩きます describes the walking, not an arrival, so it does not take に. まで says how far the walk goes.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-leaving',
      title: 'を (place you leave)',
      pattern: 'Place + を + 出ます',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the place you leave behind.',
      explanation: `It is morning, and someone asks when you set out. You know 学校に行きます, where you arrive. Now you want the place you leave.

You already know を. It marked the thing an action lands on: パンを食べます. Verbs of leaving, such as 出ます, "leave", and おります, "get off", work on a place in the same way. The place is what you act on, and the action is leaving it. So the place takes **を**: 八時にうちを出ます. "(I) leave home at eight."

This is the same を, stretched. The bread was what you ate. The house is what you leave. In both, the verb has something it acts on, and を marks it.

Now you can say what you leave: うちを出ます, 学校を出ます, 電車をおります. Add a time with に as before, and you can describe the start of any trip.`,
      nuance: 'から also works with 出ます: うちから出ます. Both are natural. から looks at the place as a starting point, as in the last lessons. を looks at it as the thing you leave. In everyday sentences such as うちを出ます, を is the usual choice.',
      buildsOn: 'wo-object',
      bridge: 'を marks what an action lands on. With verbs of leaving, such as 出ます and おります, it marks the place left behind.',
      before: { t: 'パンを食べます。', r: 'ぱん お たべます。', e: 'I eat bread.' },
      after: { t: 'うちを出ます。', r: 'うち お でます。', e: 'I leave home.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + を + 出ます / おります', example: 'うちを出ます。' }
      ],
      examples: [
        { t: '八時にうちを出ます。', r: 'はちじ に うち お でます。', e: 'I leave home at eight.' },
        { t: '三時に学校を出ます。', r: 'さんじ に がっこう お でます。', e: 'I leave school at three.' },
        { t: 'マリアさんは七時にうちを出ます。', r: 'まりあ さん わ しちじ に うち お でます。', e: 'Maria leaves home at seven.' },
        { t: '電車をおります。', r: 'でんしゃ お おります。', e: 'I get off the train.' }
      ],
      mistakes: [
        { wrong: 'うちに出ます。', right: 'うちを出ます。', why: 'に marks where you arrive. The place you leave behind is what 出ます acts on, so it takes を.' }
      ],
      patterns: []
    },
    {
      slug: 'wo-path',
      title: 'を (place you pass through)',
      pattern: 'Place + を + 歩きます',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the space you move across.',
      explanation: `You are telling a friend about your evening. You walked in the park. You did not arrive at the park or leave it. You moved through it.

You have just seen を mark the place you leave: うちを出ます. Another group of verbs uses を in a related way. With 歩きます, "walk", and わたります, "cross", the verb does not start at the place or end at it. It sweeps across it. So the place takes **を** again: 公園を歩きます. "(I) walk through the park."

に marked the end of a movement. A place with を is the whole space that the movement covers. When the park is where you finish, it is 公園に行きます. When it is what you move across, it is 公園を歩きます.

Now you can describe a walk by where it runs: 公園を歩きます, このみちを歩きます, はしをわたります. It is the third job を has taken, and still the same idea of what the verb works on.`,
      nuance: 'Leaving and passing through are the two senses of を with movement verbs. In both, the verb acts on the place itself. If you only need to say where you arrive, use に.',
      buildsOn: 'wo-leaving',
      bridge: 'With verbs of leaving, を marks the place you leave. With verbs like 歩きます and わたります it marks the space you move across.',
      before: { t: 'うちを出ます。', r: 'うち お でます。', e: 'I leave home.' },
      after: { t: '公園を歩きます。', r: 'こうえん お あるきます。', e: 'I walk through the park.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + を + 歩きます / わたります', example: '公園を歩きます。' }
      ],
      examples: [
        { t: '公園を歩きます。', r: 'こうえん お あるきます。', e: 'I walk through the park.' },
        { t: 'はしをわたります。', r: 'はし お わたります。', e: 'I cross the bridge.' },
        { t: '山を歩きます。', r: 'やま お あるきます。', e: 'I walk in the mountains.' },
        { t: 'このみちを歩きます。', r: 'この みち お あるきます。', e: 'I walk along this road.' }
      ],
      mistakes: [
        { wrong: '公園に歩きます。', right: '公園を歩きます。', why: 'に marks where a movement ends. With 歩きます the park is the space you cover, so it takes を.' }
      ],
      patterns: []
    },
    {
      slug: 'ni-onto',
      title: 'に (getting in or on)',
      pattern: 'Place + に + 乗ります / 入ります',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the thing you end up on or in.',
      explanation: `You are at the station, and the train has arrived. You want to say that you get on. You know 駅に行きます, where に marks the place you reach.

The same に fits here, once you notice what the verb is doing. 乗ります, "get on", and 入ります, "enter", both end with you somewhere: on the train, in the room. That is an end point of a movement. So the end point takes **に**: 電車に乗ります. "(I) get on the train."

English says "get on the train", with the train as an object in some sense. Japanese does not. The train is where you finish, and に marks it, as it marked the school. A train is not like bread. You do not act on it. You end up in it.

Now you can say 電車に乗ります and 車に乗ります. These are the everyday verbs of getting in and getting on.`,
      nuance: 'Getting off is different: 電車をおります takes を, because you leave it behind. So in 乗ります the vehicle is where you end up and takes に, and in おります it is what you leave and takes を.',
      buildsOn: 'ni-destination',
      bridge: 'に is where movement ends. That holds when the end point is a seat, a train or a room: 乗ります, 入ります and すわります all take に.',
      before: { t: '駅に行きます。', r: 'えき に いきます。', e: 'I go to the station.' },
      after: { t: '電車に乗ります。', r: 'でんしゃ に のります。', e: 'I get on the train.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place / vehicle + に + 乗ります / 入ります', example: '電車に乗ります。' }
      ],
      examples: [
        { t: '電車に乗ります。', r: 'でんしゃ に のります。', e: 'I get on the train.' },
        { t: '部屋に入ります。', r: 'へや に はいります。', e: 'I enter the room.' },
        { t: '車に乗ります。', r: 'くるま に のります。', e: 'I get in the car.' },
        { t: 'いすにすわります。', r: 'いす に すわります。', e: 'I sit on the chair.' }
      ],
      mistakes: [
        { wrong: '電車を乗ります。', right: '電車に乗ります。', why: 'You do not act on the train. You end up on it, and the end point is marked by に.' }
      ],
      patterns: []
    },
    {
      slug: 'de-location',
      title: 'で (place of action)',
      pattern: 'Place + で + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks the place where an action happens.',
      explanation: `You arrive at the library, and then you do something there. You want to say what. 図書館に行きます gets you through the door and stops, because に marks only where you end up.

You already know 本を読みます. To say where you read, you need a particle for the place where an action happens, once you are there. That is **で**: 図書館で本を読みます. "(I) read a book at the library."

に is the point you move to. で is the place in which you do something. A movement has an end, so に. A reading has a setting, so で. Notice that を is still there, marking the book. Each particle gives each phrase its own job.

Now you can say what you do and where: 学校で日本語を勉強します, 公園でテニスをします. Each phrase carries its own label, and the verb waits at the end.`,
      nuance: 'This で only sounds like the で that joins sentences (この店はきれいで、…), which is です in its joining shape. Here it follows a place and marks where an action happens. When a verb is one of movement, the place you move to takes に, not で.',
      buildsOn: 'ni-destination',
      bridge: 'に is the point you move to. で is the place where you do something once you are there.',
      before: { t: '図書館に行きます。', r: 'としょかん に いきます。', e: 'I go to the library.' },
      after: { t: '図書館で本を読みます。', r: 'としょかん で ほん お よみます。', e: 'I read a book at the library.' },
      formations: [
        { attachesTo: 'noun', rule: 'Place + で + Verb', example: '図書館で本を読みます。' }
      ],
      examples: [
        { t: '図書館で本を読みます。', r: 'としょかん で ほん お よみます。', e: 'I read a book at the library.' },
        { t: '学校で日本語を勉強します。', r: 'がっこう で にほんご お べんきょう します。', e: 'I study Japanese at school.' },
        { t: '公園でテニスをします。', r: 'こうえん で てにす お します。', e: 'I play tennis in the park.' },
        { t: 'うちでテレビを見ます。', r: 'うち で てれび お みます。', e: 'I watch television at home.' }
      ],
      mistakes: [
        { wrong: '図書館に本を読みます。', right: '図書館で本を読みます。', why: 'に marks where you arrive. Reading is something you do once you are there, so the place takes で.' }
      ],
      patterns: ['で']
    },
    {
      slug: 'word-order',
      title: 'Word order',
      pattern: 'Time + Place + Object + Verb',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The verb goes last. The rest can move.',
      explanation: `Your sentences now carry several parts at once: a time, a place, a thing, an action. Ken asks 本はどこで読みますか. The book is already in the air, so it comes first: 本を図書館で読みます.

Look at what you have built. 七時に図書館で本を読みます. Every phrase ends in a particle: に for the time, で for the place, を for the book. The particles are labels, and they tell the listener what each phrase is doing. That is why the order can bend. 本を図書館で読みます says the same thing as 図書館で本を読みます, because the labels have not moved.

One position is fixed. The verb always goes last, and nothing may follow it except an ending such as か, ね or よ. Beyond that, the usual order is time, place, object, verb. You can shift a phrase to the front to stress it, but the verb stays at the end.

With this you can build sentences as long as you like. Put each part in its place with its label, and finish with the verb.`,
      nuance: 'Words that are not marked, such as 今日 and あした, tend to come first. A topic marked with は also comes early. The rest is free, but the usual order sounds the most natural.',
      buildsOn: 'de-location',
      bridge: 'With several marked phrases in one sentence, the rule appears: the verb goes last, and because particles carry the roles, the rest can move. The usual order is time, place, object, verb.',
      before: { t: '図書館で本を読みます。', r: 'としょかん で ほん お よみます。', e: 'I read a book at the library.' },
      after: { t: '本を図書館で読みます。', r: 'ほん お としょかん で よみます。', e: 'I read a book at the library.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Time + Place + Object + Verb (verb always last)', example: '七時に図書館で本を読みます。' }
      ],
      examples: [
        { t: '七時に図書館で本を読みます。', r: 'しちじ に としょかん で ほん お よみます。', e: 'I read a book at the library at seven.' },
        { t: '本を図書館で読みます。', r: 'ほん お としょかん で よみます。', e: 'I read a book at the library.' },
        { t: '今日、うちでテレビを見ます。', r: 'きょう、 うち で てれび お みます。', e: 'I am going to watch television at home today.' },
        { t: 'うちでパンを食べます。', r: 'うち で ぱん お たべます。', e: 'I eat bread at home.' }
      ],
      mistakes: [
        { wrong: '読みます図書館で本を。', right: '図書館で本を読みます。', why: 'The verb always goes last. Everything else comes before it.' }
      ],
      patterns: []
    },
    {
      slug: 'de-means',
      title: 'で (means)',
      pattern: 'Means + で + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks what you use: a vehicle, a tool, a language.',
      explanation: `You want to tell someone how you get to the library. You know 図書館に行きます. You know that で marks the place where you do something. But the bus is not a place where you do anything. You ride it.

Look again at what で does. In 図書館で読みます, the library is the setting that the action runs in. Stretch it one step, and で marks the thing the action runs on: バスで図書館に行きます. "(I) go to the library by bus." The bus carries the action along.

The same で fits a tool, ペンで書きます, "(I) write with a pen", and a language, 日本語で話します, "(I) speak in Japanese". In each case the action goes by way of that thing.

Now you can say how you do things. 話します is "speak", and 書きます is "write". With で you can say how you travel, with what you write and in which language you speak.`,
      nuance: 'Do not confuse で with に after a vehicle. 電車に乗ります, "get on the train", uses に because the train is where you end up. 電車で行きます, "go by train", uses で because the train is the means.',
      buildsOn: 'de-location',
      bridge: 'で marks the place an action runs in. Stretch it one step and it marks the thing the action runs on: a vehicle, a tool, a language.',
      before: { t: '図書館で本を読みます。', r: 'としょかん で ほん お よみます。', e: 'I read a book at the library.' },
      after: { t: 'バスで図書館に行きます。', r: 'ばす で としょかん に いきます。', e: 'I go to the library by bus.' },
      formations: [
        { attachesTo: 'noun', rule: 'Vehicle / tool / language + で + Verb', example: 'バスで行きます。' }
      ],
      examples: [
        { t: 'バスで図書館に行きます。', r: 'ばす で としょかん に いきます。', e: 'I go to the library by bus.' },
        { t: '電車で学校に来ました。', r: 'でんしゃ で がっこう に きました。', e: 'I came to school by train.' },
        { t: 'ペンで書きます。', r: 'ぺん で かきます。', e: 'I write with a pen.' },
        { t: '日本語で話します。', r: 'にほんご で はなします。', e: 'I speak in Japanese.' }
      ],
      mistakes: [
        { wrong: 'バスに学校に行きます。', right: 'バスで学校に行きます。', why: 'に is where you end up, and a bus is not where you end up. It is what you ride, so it takes で.' }
      ],
      patterns: []
    },
    {
      slug: 'douyatte',
      title: 'どうやって / 何で',
      pattern: 'どうやって + Verb ／ 何で + Verb',
      category: 'expression',
      register: 'polite',
      meaningShort: 'How? By what means?',
      explanation: `Your friend says she goes to the library, and you wonder how she gets there. In the last lesson you learned to answer: バスで行きます. The answer is ready, but you cannot ask the question yet.

You already know that a question word goes where the answer will go. 何ですか gave you the thing. Here **どうやって** asks "how", in general, and the answer takes the means: どうやって行きますか。 バスで行きます。 "How do you go? By bus."

Another way to ask is **何で**, read なにで, which is 何 with the で you just learned. 何で行きますか asks "by what do you go?", and the answer is the same: バスで行きます.

Now you can ask how anyone does anything, and you can answer in return. The question and its answer line up, one slot for one slot.`,
      nuance: 'どうやって asks about the way or the method, and 何で asks about the means: a vehicle, a tool. For a trip the two overlap, and either is fine. Say なにで for "by what". なんで usually means "why".',
      buildsOn: 'de-means',
      bridge: 'バスで answers a question you could not ask yet. どうやって asks how in general, and 何で asks by what means.',
      before: { t: 'バスで行きます。', r: 'ばす で いきます。', e: 'I go by bus.' },
      after: { t: 'どうやって行きますか。', r: 'どうやって いきます か。', e: 'How do you go?' },
      formations: [
        { attachesTo: 'sentence', rule: 'どうやって + Verb + ますか', example: 'どうやって行きますか。' },
        { attachesTo: 'sentence', rule: '何で + Verb + ますか', example: '何で来ましたか。' }
      ],
      examples: [
        { t: 'どうやって行きますか。', r: 'どうやって いきます か。', e: 'How do you go?' },
        { t: 'どうやって学校に行きますか。', r: 'どうやって がっこう に いきます か。', e: 'How do you go to school?' },
        { t: '何で来ましたか。', r: 'なに で きました か。', e: 'By what did you come?' },
        { t: '電車で来ました。', r: 'でんしゃ で きました。', e: 'I came by train.' }
      ],
      mistakes: [
        { wrong: 'どうやってバスで行きますか。', right: 'どうやって行きますか。', why: 'どうやって already asks for the means. The answer, バスで, belongs in the reply.' }
      ],
      patterns: ['どうやって']
    },
    {
      slug: 'to-together',
      title: 'と (together with) / といっしょに',
      pattern: 'Person + と + Verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Marks who you do something with.',
      explanation: `You went to the library, but not alone. You want to say who came with you.

You already know と. In chapter 3 it joined two nouns as equals: パンとたまご. Now put a person in front of it and a verb after: 友だちとパンを食べます. "(I) eat bread with a friend." The friend and I are partners in the one action, and と marks the partner.

The meaning grows from the old one. と joined things that stood side by side. Here it joins a person to the doer, and the two do the action side by side. Add **いっしょに** if you want to stress it: 友だちといっしょに学校に行きます. "(I) go to school together with a friend."

Now you can say who you do things with: マリアさんと学校に行きます, すずきさんとテニスをします. The partner takes と, and the rest of the sentence stays the same.`,
      nuance: 'と needs a partner who also does the action. If the action is aimed at someone, such as giving them something, a different particle is needed, and that comes later. いっしょに is optional and adds warmth.',
      buildsOn: 'to-and',
      bridge: 'と joined two nouns as equals. Joined to a person and followed by a verb, it marks who you do the action with. いっしょに often follows, and 〜といっしょに is taught here as the full phrase.',
      before: { t: 'パンとたまごを食べます。', r: 'ぱん と たまご お たべます。', e: 'I eat bread and eggs.' },
      after: { t: '友だちとパンを食べます。', r: 'ともだち と ぱん お たべます。', e: 'I eat bread with a friend.' },
      formations: [
        { attachesTo: 'noun', rule: 'Person + と + Verb', example: '友だちとパンを食べます。' },
        { attachesTo: 'noun', rule: 'Person + といっしょに + Verb', example: '友だちといっしょに学校に行きます。' }
      ],
      examples: [
        { t: '友だちとパンを食べます。', r: 'ともだち と ぱん お たべます。', e: 'I eat bread with a friend.' },
        { t: 'マリアさんと学校に行きます。', r: 'まりあ さん と がっこう に いきます。', e: 'I go to school with Maria.' },
        { t: 'すずきさんとテニスをします。', r: 'すずき さん と てにす お します。', e: 'I play tennis with Mr Suzuki.' },
        { t: '友だちといっしょに学校に行きます。', r: 'ともだち と いっしょ に がっこう に いきます。', e: 'I go to school together with a friend.' }
      ],
      mistakes: [
        { wrong: '友だちにテニスをします。', right: '友だちとテニスをします。', why: 'に marks an end point. The person who plays with you is a partner in the action, and と marks a partner.' }
      ],
      patterns: ['といっしょに']
    },
    {
      slug: 'to-iimasu',
      title: '〜と言います',
      pattern: 'Name + と言います',
      category: 'expression',
      register: 'polite',
      meaningShort: '"I am called ...": と marks the words said.',
      explanation: `You are introducing yourself, and you want to sound a little less like a textbook. You know はじめまして。マリアです。 It is correct, and it is how everyone starts.

Here is another way to give your name. 言います means "say". Put the name in front, with **と**: マリアと言います. "(I) am called Maria." Literally, "(people) say 'Maria'". と marks the exact words that are said. It works like the quotation marks in English.

This is a new job for と. The rule about さん still holds. Your own name goes bare: マリアと言います, never マリアさんと言います.

The same と lets you ask what anything is called. これは何と言いますか. "What is this called?" Now you have a second, more graceful way to introduce yourself, and a way to learn every word you do not know.`,
      nuance: 'マリアです is a plain statement. マリアと言います is a little more formal, and many people use it for the first introduction. Both are polite and both are correct.',
      buildsOn: 'hajimemashite',
      bridge: 'マリアです gives your name as a fact. マリアと言います says "I am called Maria": と marks the exact words, and 言います is "say". The same と lets you ask what anything is called.',
      before: { t: 'はじめまして。マリアです。', r: 'はじめまして。 まりあ です。', e: 'How do you do. I am Maria.' },
      after: { t: 'はじめまして。マリアと言います。', r: 'はじめまして。 まりあ と いいます。', e: 'How do you do. I am called Maria.' },
      formations: [
        { attachesTo: 'noun', rule: 'Name + と言います', example: 'マリアと言います。' },
        { attachesTo: 'noun', rule: 'Word + と言います', example: 'これは何と言いますか。' }
      ],
      examples: [
        { t: 'マリアと言います。', r: 'まりあ と いいます。', e: 'I am called Maria.' },
        { t: 'ケンと言います。', r: 'けん と いいます。', e: 'I am called Ken.' },
        { t: 'あの人はすずきさんと言います。', r: 'あの ひと わ すずき さん と いいます。', e: 'That person is called Mr Suzuki.' },
        { t: 'これは何と言いますか。', r: 'これ わ なん と いいます か。', e: 'What is this called?' }
      ],
      mistakes: [
        { wrong: 'マリアを言います。', right: 'マリアと言います。', why: 'を marks what an action lands on. The exact words you say are marked by と.' },
        { wrong: 'マリアさんと言います。', right: 'マリアと言います。', why: 'Your own name goes bare. さん belongs on other people\'s names.' }
      ],
      patterns: ['と言います']
    }
  ]
}

export default chapter
