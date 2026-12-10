import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 4,
  title: 'Numbers, clocks and calendars',
  arc: 'You can\'t yet say a price, an age, a time or a date.',
  lessons: [
    {
      slug: 'numbers',
      title: 'Numbers 1 to 9,999 / 何番',
      pattern: 'Number + 番',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Counting from one to nine thousand nine hundred and ninety-nine.',
      explanation: `You are at a counter, and the clerk asks for your number. You know the word for "what", and the clerk wants an answer you cannot give yet.

You know 何 sits in the slot where the answer will go. Add the word 番, "number", and 何 asks for a number instead of a thing: 何番ですか. The answer is the number in the same slot: 十二番です. "It is number twelve."

Numbers are built from a few blocks. 一 二 三 四 五 六 七 八 九 十 are one to ten. Past ten you stack them, big to small: 十二 is ten-two, twelve. 二十 is two-tens, twenty. 二十五 is twenty-five. 百 is a hundred, 千 a thousand, and 万 ten thousand. 三百四十五 is three-hundred, four-ten, five.

You can now say any number up to nine thousand nine hundred and ninety-nine, and ask someone else for theirs.`,
      nuance: 'Four, seven and nine each have two readings: し or よん, しち or なな, く or きゅう. Which one you use depends on what follows. The hundreds and thousands also bend: さんびゃく, ろっぴゃく, はっぴゃく, さんぜん, はっせん. Zero is ゼロ or れい.',
      buildsOn: 'nan-desu-ka',
      bridge: '何 asked for a thing. 何 plus a unit asks for a number, and the number sits in the same slot. Numbers stack from big to small: 十二 is ten-two, 二十 is two-tens.',
      before: { t: 'これは何ですか。', r: 'これ わ なん です か。', e: 'What is this?' },
      after: { t: '何番ですか。十二番です。', r: 'なん ばん です か。 じゅうに ばん です。', e: 'What number is it? It is number twelve.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 番', example: '十二番' }
      ],
      examples: [
        { t: '何番ですか。', r: 'なん ばん です か。', e: 'What number is it?' },
        { t: '十二番です。', r: 'じゅうに ばん です。', e: 'It is number twelve.' },
        { t: 'ケンさんは二十五番です。', r: 'けん さん わ にじゅうご ばん です。', e: 'Ken is number twenty-five.' },
        { t: 'マリアさんは百三番です。', r: 'まりあ さん わ ひゃく さん ばん です。', e: 'Maria is number one hundred and three.' }
      ],
      mistakes: [
        { wrong: 'これは何ですか。(you want the number)', right: '何番ですか。', why: 'Plain 何 asks what a thing is. Add 番 to ask for its number.' },
        { wrong: '一十二番です。', right: '十二番です。', why: 'Ten on its own needs no 一. You say 二十 for twenty, but plain 十 for ten.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-en',
      title: '〜円 / いくら',
      pattern: 'Number + 円',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Yen, and how to ask the price.',
      explanation: `You want to buy a pen, and you want to know what it costs. A bare number is not enough. "A hundred" of what?

You know 十二番 is a number with 番 after it. Japanese works this way throughout: a number rarely stands alone, and it carries a unit word after it, called a counter. 番 was one. **円** is another, the yen, read えん, and it is the easiest to start with. 百二十円 is "a hundred and twenty yen". これは百二十円です. "This is 120 yen."

何円 works, but the everyday question is **いくら**. It means "how much?" and sits in the slot where the answer goes. このペンはいくらですか. "How much is this pen?"

The shape of the sentence is the one you had. It is only the word on the end that changed, and now you can ask what things cost.`,
      nuance: 'Ten thousand needs 一: 一万円 is いちまんえん, never 万円 on its own. 四円 is よえん, as four o\'clock will be よじ.',
      buildsOn: 'numbers',
      bridge: 'A number rarely stands alone. It carries a unit word, called a counter. 円 is the easiest one, and いくら asks the price.',
      before: { t: '十二番です。', r: 'じゅうに ばん です。', e: 'It is number twelve.' },
      after: { t: 'これは百二十円です。', r: 'これ わ ひゃく にじゅう えん です。', e: 'This is 120 yen.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 円', example: '百二十円' }
      ],
      examples: [
        { t: 'これは百二十円です。', r: 'これ わ ひゃく にじゅう えん です。', e: 'This is 120 yen.' },
        { t: 'この本は五百円です。', r: 'この ほん わ ごひゃく えん です。', e: 'This book is 500 yen.' },
        { t: 'それは三百五十円です。', r: 'それ わ さんびゃく ごじゅう えん です。', e: 'That is 350 yen.' },
        { t: 'いくらですか。', r: 'いくら です か。', e: 'How much is it?' }
      ],
      mistakes: [
        { wrong: 'これは百二十番です。(a price)', right: 'これは百二十円です。', why: '番 gives a number in a line. For money, the unit is 円.' },
        { wrong: 'これは百二十です。', right: 'これは百二十円です。', why: 'A price without its unit is only a number. Say 円.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-sai',
      title: '〜歳 (age)',
      pattern: 'Number + 歳',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Years of age, and how to ask it.',
      explanation: `You are talking about someone's family, and you want to say how old a younger sister is. You have the numbers, and now you need a unit for years of life.

You know the pattern from 円: a number and a counter. Years of age have their own counter, **歳**. 妹は八歳です. "My younger sister is eight." The sentence is the one you know, and only the unit is new.

This time the join changes some sounds. One year old is いっさい, eight is はっさい, and ten is じゅっさい. Twenty is a special word, はたち, written 二十歳. Learn those as they come, and the rest are regular: ごさい, ろくさい, ななさい.

To ask, put 何 in front: 何歳ですか. It is the usual question for children, and for friends of your own age.`,
      nuance: 'With adults, asking an age directly can feel abrupt, so most people ask only when it matters. To an adult, the polite question is おいくつですか. It wears the お you met in chapter 3. A child will tell you their age proudly and without being asked.',
      buildsOn: 'counter-en',
      bridge: 'Same pattern, new unit. This time the join changes some sounds: いっさい, はっさい, じゅっさい, and twenty is はたち. 何歳 asks.',
      before: { t: 'これは百二十円です。', r: 'これ わ ひゃく にじゅう えん です。', e: 'This is 120 yen.' },
      after: { t: '妹は八歳です。', r: 'いもうと わ はっさい です。', e: 'My younger sister is eight.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 歳', example: '八歳' },
        { attachesTo: 'number', rule: '何 + 歳 + ですか', example: '何歳ですか。' }
      ],
      examples: [
        { t: '妹は八歳です。', r: 'いもうと わ はっさい です。', e: 'My younger sister is eight.' },
        { t: 'ケンさんは二十歳です。', r: 'けん さん わ はたち です。', e: 'Ken is twenty.' },
        { t: 'マリアさんは十九歳です。', r: 'まりあ さん わ じゅうきゅう さい です。', e: 'Maria is nineteen.' },
        { t: 'すずきさんは何歳ですか。', r: 'すずき さん わ なん さい です か。', e: 'How old is Mr Suzuki?' }
      ],
      mistakes: [
        { wrong: '妹は八円です。', right: '妹は八歳です。', why: '円 is for money. Age has its own unit, 歳.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-ji',
      title: '〜時 / 半',
      pattern: 'Number + 時 / Number + 時半',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The hour on the clock, and the half hour.',
      explanation: `A friend asks if you can meet today, and you want to say when. Ages and prices are no help. You need the clock.

You know a counter goes after a number. The hour has its own counter, **時**. 四時 is "four o'clock". 今、四時です. "It is four o'clock now." 今 is "now", and the question is 今、何時ですか. "What time is it?"

Three hours are irregular, and you have to learn them as they are: four is よじ (not よんじ), seven is しちじ, nine is くじ. The rest follow the numbers.

For the half hour, add **半** after the hour: 四時半 is "half past four". You can now give any time on the hour or the half, and ask for one.`,
      nuance: '時 names a moment on the clock. How long something takes is a different word, and it comes later. 十二時 is both noon and midnight: say which part of the day you mean.',
      buildsOn: 'counter-sai',
      bridge: '歳 counts years lived. 時 names the hour on the clock. Three hours are irregular: よじ, しちじ, くじ. 半 adds the half.',
      before: { t: '妹は何歳ですか。', r: 'いもうと わ なん さい です か。', e: 'How old is your younger sister?' },
      after: { t: '今、何時ですか。四時半です。', r: 'いま、 なん じ です か。 よじ はん です。', e: 'What time is it now? It is half past four.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 時', example: '四時' },
        { attachesTo: 'number', rule: 'Number + 時 + 半', example: '四時半' }
      ],
      examples: [
        { t: '今、何時ですか。', r: 'いま、 なん じ です か。', e: 'What time is it now?' },
        { t: '今、四時です。', r: 'いま、 よじ です。', e: 'It is four o\'clock now.' },
        { t: '七時半です。', r: 'しちじ はん です。', e: 'It is half past seven.' },
        { t: '学校は九時です。', r: 'がっこう わ くじ です。', e: 'School is at nine.' }
      ],
      mistakes: [
        { wrong: '今、四歳です。', right: '今、四時です。', why: '歳 counts years of age. For the hour on the clock, use 時.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-fun',
      title: '〜分',
      pattern: 'Number + 時 + Number + 分',
      category: 'expression',
      register: 'polite',
      meaningShort: 'Minutes after the hour.',
      explanation: `The meeting is at ten past four. 四時 is exact, and 四時半 covers only the half hour. You need something in between.

You know 四時 for the hour. Minutes come straight after it, with the counter **分**: 四時十分. "Ten past four." The order is the order you would read the clock: hour first, then minutes. 今、四時十分です.

分 changes its sound depending on the number in front of it. One is いっぷん, three is さんぷん, five is ごふん, ten is じゅっぷん. The two sounds ふん and ぷん share one spelling, 分, and the number in front decides which you say.

With 時 and 分 together, you can give any time on the clock, down to the minute.`,
      nuance: 'Reading from the clock, 四時三十分 means exactly the same as 四時半. 半 is shorter, so people prefer it. Say 十五分 for a quarter past, and no special word is needed.',
      buildsOn: 'counter-ji',
      bridge: 'The hour comes first, then the minutes. 分 is ふん or ぷん depending on the number before it.',
      before: { t: '今、四時です。', r: 'いま、 よじ です。', e: 'It is four o\'clock now.' },
      after: { t: '今、四時十分です。', r: 'いま、 よじ じゅっぷん です。', e: 'It is ten past four now.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 時 + Number + 分', example: '四時十分' }
      ],
      examples: [
        { t: '今、四時十分です。', r: 'いま、 よじ じゅっぷん です。', e: 'It is ten past four now.' },
        { t: '五時五分です。', r: 'ごじ ごふん です。', e: 'It is five past five.' },
        { t: '八時三十分です。', r: 'はちじ さんじゅっぷん です。', e: 'It is eight thirty.' },
        { t: '学校は九時十五分です。', r: 'がっこう わ くじ じゅうごふん です。', e: 'School is at quarter past nine.' }
      ],
      mistakes: [
        { wrong: '今、四時十です。', right: '今、四時十分です。', why: 'After the hour, the minutes need their own counter, 分.' }
      ],
      patterns: []
    },
    {
      slug: 'goro',
      title: '〜ごろ',
      pattern: 'Time + ごろ',
      category: 'particle',
      register: 'polite',
      meaningShort: '"Around": loosens a point in time.',
      explanation: `A friend asks when you get home. You do not know the exact minute, and saying 四時十分 would be a promise you cannot keep.

You know 四時 is a precise time. **ごろ** after a point in time loosens it: 四時ごろ, "around four o'clock". The time stays where it is. Only the sound on the end changes, and the listener hears a rough time, not an exact one.

You can attach it to any time you can say: 七時半ごろ is "around half past seven". It follows the whole time, minutes included, and nothing sits between.

Now you can be vague on purpose, which is as useful as being exact. In Japan a time given with ごろ is the normal way to arrange things you cannot time perfectly.`,
      nuance: 'ごろ is only for a point in time, never for a stretch of time. "About three hours" is a different word, and it comes later.',
      buildsOn: 'counter-ji',
      bridge: '四時 is exact. ごろ after a point in time loosens it to "around".',
      before: { t: '四時です。', r: 'よじ です。', e: 'It is four o\'clock.' },
      after: { t: '四時ごろです。', r: 'よじ ごろ です。', e: 'It is around four o\'clock.' },
      formations: [
        { attachesTo: 'time', rule: 'Time + ごろ', example: '四時ごろ' }
      ],
      examples: [
        { t: '四時ごろです。', r: 'よじ ごろ です。', e: 'It is around four o\'clock.' },
        { t: '学校は八時ごろです。', r: 'がっこう わ はちじ ごろ です。', e: 'School is around eight.' },
        { t: '七時半ごろです。', r: 'しちじ はん ごろ です。', e: 'It is around half past seven.' },
        { t: 'ひるごはんは十二時ごろです。', r: 'ひるごはん わ じゅうにじ ごろ です。', e: 'Lunch is around twelve.' }
      ],
      mistakes: [
        { wrong: 'ごろ四時です。', right: '四時ごろです。', why: 'ごろ follows the time. English puts "around" first. Japanese puts it last.' },
        { wrong: '四時ごろです。(you know it is exactly four)', right: '四時です。', why: 'ごろ makes a time vague. When you are sure, say the time without it.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-youbi',
      title: '〜曜日 (weekdays)',
      pattern: 'Day name + 曜日',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The seven days of the week, and how to ask which.',
      explanation: `You are making a plan for the week. A clock tells you the hour, and it does not tell you the day.

You know 何時 asks the hour, with 何 in the slot. The day of the week works the same way with **曜日**, "day of the week". 今日は月曜日です. "Today is Monday." Here the slot is filled by seven names, and each one is a kanji you may know: 月 moon, 火 fire, 水 water, 木 tree, 金 gold, 土 earth, 日 sun.

To ask, put 何 in front: 今日は何曜日ですか. "What day is it today?" You get 今日 (today) here, together with あした (tomorrow) and きのう (yesterday).

You can now place any plan on the week, and say what today and tomorrow are.`,
      nuance: 'The names come from the seven heavenly bodies of the old astronomy: the sun, the moon, and Mars, Mercury, Jupiter, Venus and Saturn, which China named after fire, water, wood, metal and earth. The European week grew from the same seven, which is why 日曜日 is Sunday, 月曜日 is Monday and 土曜日 is Saturday. 日曜日 starts the week on a Japanese calendar.',
      buildsOn: 'counter-ji',
      bridge: '何時 asks the hour, 何曜日 asks the day. Here the slot is filled by seven names, not numbers. 今日, あした and きのう arrive with them.',
      before: { t: '今、四時です。', r: 'いま、 よじ です。', e: 'It is four o\'clock now.' },
      after: { t: '今日は月曜日です。', r: 'きょう わ げつようび です。', e: 'Today is Monday.' },
      formations: [
        { attachesTo: 'noun', rule: 'Day name + 曜日', example: '月曜日' }
      ],
      examples: [
        { t: '今日は月曜日です。', r: 'きょう わ げつようび です。', e: 'Today is Monday.' },
        { t: 'あしたは火曜日です。', r: 'あした わ かようび です。', e: 'Tomorrow is Tuesday.' },
        { t: 'あしたは日曜日です。', r: 'あした わ にちようび です。', e: 'Tomorrow is Sunday.' },
        { t: '今日は何曜日ですか。', r: 'きょう わ なん ようび です か。', e: 'What day is it today?' }
      ],
      mistakes: [
        { wrong: '今日は何時ですか。(asking the day)', right: '今日は何曜日ですか。', why: '何時 asks the hour on the clock. To ask the day of the week, use 何曜日.' }
      ],
      patterns: []
    },
    {
      slug: 'ka-or',
      title: 'か (or)',
      pattern: 'Noun + か + Noun',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Between two nouns: "A or B".',
      explanation: `Your day off is on the weekend, and you are not sure which day. You can say 休みは土曜日ですか, which is a question. You cannot yet say "it is Saturday or Sunday".

You know か at the end of a sentence marks doubt about the whole thing: a question. Between two nouns, the same か keeps the doubt, but now it is only about which one. 休みは土曜日か日曜日です. "The day off is Saturday or Sunday." Both options sit in the slot, and か stands between them.

It is the same か in a new position. At the end it asks. In the middle it offers two possibilities. In both cases the speaker does not know for certain.

Now you can give two options, and plans do not have to be exact to be useful.`,
      nuance: 'You can also put the choice to someone as two questions: 土曜日ですか、日曜日ですか.',
      buildsOn: 'ka-question',
      bridge: 'か at the end of a sentence marks doubt about the whole sentence. Between two nouns the doubt is only about which one.',
      before: { t: '休みは土曜日ですか。', r: 'やすみ わ どようび です か。', e: 'Is the day off Saturday?' },
      after: { t: '休みは土曜日か日曜日です。', r: 'やすみ わ どようび か にちようび です。', e: 'The day off is Saturday or Sunday.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + か + Noun', example: '土曜日か日曜日' }
      ],
      examples: [
        { t: '休みは土曜日か日曜日です。', r: 'やすみ わ どようび か にちようび です。', e: 'The day off is Saturday or Sunday.' },
        { t: 'テストは月曜日か火曜日です。', r: 'てすと わ げつようび か かようび です。', e: 'The test is on Monday or Tuesday.' },
        { t: 'あの人は先生か学生です。', r: 'あの ひと わ せんせい か がくせい です。', e: 'That person is a teacher or a student.' },
        { t: 'ばんごはんは七時か八時です。', r: 'ばんごはん わ しちじ か はちじ です。', e: 'Dinner is at seven or eight.' }
      ],
      mistakes: [
        { wrong: '休みは土曜日と日曜日です。(unsure which)', right: '休みは土曜日か日曜日です。', why: 'と says both. If you are only unsure which of two, か offers them as a choice.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-gatsu',
      title: '〜月 / 〜年',
      pattern: 'Number + 月 / Number + 年',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The twelve months and the year.',
      explanation: `You want to say what month it is, or when something happens. The weekday is not enough.

You know the seven weekday names, each with its own kanji. Months do not have names. They are numbered: **月** after a number, from one to twelve. 四月 is "April", the fourth month. 今は四月です. "It is April now." To ask, put 何 in front: 今は何月ですか.

Three of them need care. Seven and nine are read as on the clock: しちがつ, くがつ. Four is not: the clock says よじ, but the month is しがつ.

Years work the same way with **年**: 二千二十六年 is the year 2026. Numbers have taken you from the hour, through the day and the month, to the year.`,
      nuance: 'Apart from those three, the months use the plain number: 一月 is いちがつ and 十二月 is じゅうにがつ. 年 has no irregular readings, apart from the one for four years, よねん.',
      buildsOn: 'counter-youbi',
      bridge: 'Weekdays have names. Months are numbered, one to twelve. Watch しがつ, しちがつ and くがつ. Years work the same way with 年.',
      before: { t: '今日は月曜日です。', r: 'きょう わ げつようび です。', e: 'Today is Monday.' },
      after: { t: '今は四月です。', r: 'いま わ しがつ です。', e: 'It is April now.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + 月', example: '四月' },
        { attachesTo: 'number', rule: 'Number + 年', example: '二千二十六年' }
      ],
      examples: [
        { t: '今は四月です。', r: 'いま わ しがつ です。', e: 'It is April now.' },
        { t: '今は十二月です。', r: 'いま わ じゅうにがつ です。', e: 'It is December now.' },
        { t: '休みは八月です。', r: 'やすみ わ はちがつ です。', e: 'The holiday is in August.' },
        { t: '今は何月ですか。', r: 'いま わ なんがつ です か。', e: 'What month is it now?' }
      ],
      mistakes: [
        { wrong: '今はよんがつです。', right: '今は四月です。', why: 'April is しがつ. よん never appears in a month.' }
      ],
      patterns: []
    },
    {
      slug: 'counter-nichi',
      title: '〜日 (dates)',
      pattern: 'Month + Number + 日',
      category: 'expression',
      register: 'polite',
      meaningShort: 'The day of the month.',
      explanation: `You can say the month. Someone asks for the date, and "April" is not an answer.

You know the month is a plain number with 月. The day of the month goes after it, with **日**: 四月三日. "April the third." 今日は四月三日です. The month comes first, then the day, so a date reads from large to small, the way a time does.

The first ten days keep old readings, and you learn them as words: ついたち (1st), ふつか (2nd), みっか (3rd), よっか (4th), いつか (5th), むいか, なのか, ようか, ここのか, とおか (10th). After that the plain numbers come back, except for 十四日, 二十日 and 二十四日, which keep their old sounds.

To ask the date, 何月何日ですか. Now you have the month, the day and the weekday in one place.`,
      nuance: 'The old readings for the first ten days are worth learning early, because they are the dates you hear most. 二十日 is はつか, and it shares its old root with はたち, twenty years of age.',
      buildsOn: 'counter-gatsu',
      bridge: 'The month takes a plain number. The day does not always: the first ten days keep old readings (ついたち, ふつか, みっか), as do 十四日, 二十日 and 二十四日.',
      before: { t: '今は四月です。', r: 'いま わ しがつ です。', e: 'It is April now.' },
      after: { t: '今日は四月三日です。', r: 'きょう わ しがつ みっか です。', e: 'Today is April the third.' },
      formations: [
        { attachesTo: 'number', rule: 'Month + Number + 日', example: '四月三日' }
      ],
      examples: [
        { t: '今日は四月三日です。', r: 'きょう わ しがつ みっか です。', e: 'Today is April the third.' },
        { t: 'あしたは五月一日です。', r: 'あした わ ごがつ ついたち です。', e: 'Tomorrow is May the first.' },
        { t: '休みは七月二十日です。', r: 'やすみ わ しちがつ はつか です。', e: 'The holiday is on July the twentieth.' },
        { t: '今日は何月何日ですか。', r: 'きょう わ なんがつ なんにち です か。', e: 'What is the date today?' }
      ],
      mistakes: [
        { wrong: '今日は四月です。(asked for the date)', right: '今日は四月三日です。', why: 'A month alone does not give the day. Add the number and 日.' }
      ],
      patterns: []
    },
    {
      slug: 'itsu',
      title: 'いつ',
      pattern: 'いつ + ですか',
      category: 'expression',
      register: 'polite',
      meaningShort: '"When?": a question that does not choose a unit.',
      explanation: `You want to know when your friend's birthday is. You could ask the month, and then the day, and then the weekday. All you want is the answer.

You know 何時, 何曜日, 何月 and 何日 each ask for one unit. **いつ** asks "when?" and does not choose a unit. 誕生日はいつですか. "When is your birthday?" The reply can be a date, a month, a day of the week or a time. The speaker picks whichever fits.

It sits in the slot where the answer goes, like every question word before it. 誕生日は四月三日です.

You now have a question for every part of time, and one for time at large. It is the one to reach for when you do not yet know how precise the answer should be.`,
      buildsOn: 'counter-nichi',
      bridge: '何時, 何曜日 and 何月何日 each ask for one unit. いつ asks "when" without choosing a unit.',
      before: { t: '誕生日は四月三日です。', r: 'たんじょうび わ しがつ みっか です。', e: 'My birthday is April the third.' },
      after: { t: '誕生日はいつですか。', r: 'たんじょうび わ いつ です か。', e: 'When is your birthday?' },
      formations: [
        { attachesTo: 'noun', rule: 'Topic + は + いつ + ですか', example: '誕生日はいつですか。' }
      ],
      examples: [
        { t: '誕生日はいつですか。', r: 'たんじょうび わ いつ です か。', e: 'When is your birthday?' },
        { t: '誕生日は四月三日です。', r: 'たんじょうび わ しがつ みっか です。', e: 'My birthday is April the third.' },
        { t: '休みはいつですか。', r: 'やすみ わ いつ です か。', e: 'When is the holiday?' },
        { t: '休みは土曜日です。', r: 'やすみ わ どようび です。', e: 'The holiday is on Saturday.' }
      ],
      mistakes: [
        { wrong: '誕生日は何ですか。(you want the date)', right: '誕生日はいつですか。', why: '何 asks what something is. To ask when, use いつ.' }
      ],
      patterns: []
    },
    {
      slug: 'deshita',
      title: '〜でした',
      pattern: 'Noun + でした',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite "was".',
      explanation: `You can say today and tomorrow. You also have きのう, yesterday. Now you want to say what it was, and everything you can say so far is present.

You know です says "is". The past of です is **でした**. Swap it, and leave everything else: 今日は休みです. "Today is a day off." きのうは休みでした. "Yesterday was a day off." Nothing else moves. The noun, the topic and the は are all as they were.

Past in Japanese is not a separate tense you build from scratch. It sits on the end of the sentence, in the same place as です. The question works the same way: きのうは休みでしたか. "Was yesterday a day off?"

Now you can talk about the day before, and the same ending carries any past noun sentence.`,
      nuance: 'です and でした tell the time of the sentence, and they also keep it polite. A sentence in the past can still be polite. The negative past is a separate step, and it comes next.',
      buildsOn: 'desu',
      bridge: 'Now that you can say "yesterday", you need a past. です becomes でした, and nothing else in the sentence moves.',
      before: { t: '今日は休みです。', r: 'きょう わ やすみ です。', e: 'Today is a day off.' },
      after: { t: 'きのうは休みでした。', r: 'きのう わ やすみ でした。', e: 'Yesterday was a day off.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + でした', example: '休みでした。' }
      ],
      examples: [
        { t: 'きのうは休みでした。', r: 'きのう わ やすみ でした。', e: 'Yesterday was a day off.' },
        { t: 'きのうは日曜日でした。', r: 'きのう わ にちようび でした。', e: 'Yesterday was Sunday.' },
        { t: 'あの人は先生でした。', r: 'あの ひと わ せんせい でした。', e: 'That person was a teacher.' },
        { t: 'きのうは休みでしたか。', r: 'きのう わ やすみ でした か。', e: 'Was yesterday a day off?' }
      ],
      mistakes: [
        { wrong: 'きのうは休みです。', right: 'きのうは休みでした。', why: 'です is the present. For something already over, use でした.' }
      ],
      patterns: ['でした']
    },
    {
      slug: 'ja-arimasen-deshita',
      title: '〜じゃありませんでした',
      pattern: 'Noun + じゃありませんでした',
      category: 'auxiliary',
      register: 'polite',
      meaningShort: 'The polite "was not".',
      explanation: `Your friend asks if yesterday was a day off. It was not, and you want to say so.

You know two pieces. じゃありません says "is not", and でした says "was". The "was not" is the two together: じゃありません keeps the sentence negative, and でした is added after it for the past. 今日は休みじゃありません. "Today is not a day off." きのうは休みじゃありませんでした. "Yesterday was not a day off."

You are not learning a new word. You are stacking two you already have. The noun stays first, the negative comes next, and the past goes last.

With this you can say what was, and what was not. The same ending works for a question: きのうは休みじゃありませんでしたか.`,
      nuance: 'The longer written form is ではありませんでした. Like ではありません, it means the same as the spoken form and appears in writing and formal speech.',
      buildsOn: 'ja-arimasen',
      bridge: 'The negative and the past stack. Keep じゃありません and add でした after it.',
      before: { t: '今日は休みじゃありません。', r: 'きょう わ やすみ じゃ ありません。', e: 'Today is not a day off.' },
      after: { t: 'きのうは休みじゃありませんでした。', r: 'きのう わ やすみ じゃ ありません でした。', e: 'Yesterday was not a day off.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + じゃありませんでした', example: '休みじゃありませんでした。' }
      ],
      examples: [
        { t: 'きのうは休みじゃありませんでした。', r: 'きのう わ やすみ じゃ ありません でした。', e: 'Yesterday was not a day off.' },
        { t: 'きのうは日曜日じゃありませんでした。', r: 'きのう わ にちようび じゃ ありません でした。', e: 'Yesterday was not Sunday.' },
        { t: 'あの人は先生じゃありませんでした。', r: 'あの ひと わ せんせい じゃ ありません でした。', e: 'That person was not a teacher.' },
        { t: 'きのうは休みじゃありませんでしたか。', r: 'きのう わ やすみ じゃ ありません でした か。', e: 'Was yesterday not a day off?' }
      ],
      mistakes: [
        { wrong: 'きのうは休みじゃありません。(meaning "was not")', right: 'きのうは休みじゃありませんでした。', why: 'じゃありません is the present negative. Add でした for the past.' }
      ],
      patterns: ['ありませんでした']
    },
    {
      slug: 'kara-from',
      title: 'から (from a time)',
      pattern: 'Time + から',
      category: 'particle',
      register: 'polite',
      meaningShort: '"From": marks where a time starts.',
      explanation: `Someone asks when school begins. 九時です is right, and it leaves out something: school does not stop at nine. It starts there.

You know 九時 names a time. **から** after it turns the time into a starting point: 学校は九時からです. "School starts at nine." The time is the same, and から says that something begins at it and carries on.

The same word works with a day or a month, since they are all points in time. 休みは月曜日からです. "The holiday starts on Monday."

You can now say not only when something is, but when it begins. It is the first half of a pair. The second half has its own small word, and it comes next.`,
      nuance: 'から is for a point where something begins, and in the next lesson its partner marks where the same thing ends. The same から will also later mean "because". The idea is the same: a reason is where an action starts.',
      buildsOn: 'counter-ji',
      bridge: '九時です names a time. から after it turns the time into a starting point.',
      before: { t: '学校は九時です。', r: 'がっこう わ くじ です。', e: 'School is at nine.' },
      after: { t: '学校は九時からです。', r: 'がっこう わ くじ から です。', e: 'School starts at nine.' },
      formations: [
        { attachesTo: 'time', rule: 'Time + から + です', example: '九時からです。' }
      ],
      examples: [
        { t: '学校は九時からです。', r: 'がっこう わ くじ から です。', e: 'School starts at nine.' },
        { t: '休みは月曜日からです。', r: 'やすみ わ げつようび から です。', e: 'The holiday starts on Monday.' },
        { t: '学校は四月からです。', r: 'がっこう わ しがつ から です。', e: 'School starts in April.' },
        { t: '学校は何時からですか。', r: 'がっこう わ なん じ から です か。', e: 'What time does school start?' }
      ],
      mistakes: [
        { wrong: '学校は九時です。(meaning "from nine")', right: '学校は九時からです。', why: 'Nine alone names a moment. から says that it is where things start.' }
      ],
      patterns: ['から']
    },
    {
      slug: 'made-time',
      title: 'まで (until)',
      pattern: 'Time + から + Time + まで',
      category: 'particle',
      register: 'polite',
      meaningShort: '"Until": marks where a stretch of time ends.',
      explanation: `School starts at nine, and a friend asks how long it goes on. 九時からです only gives the beginning.

You know から marks where something starts. **まで** marks where it stops. 学校は九時から三時までです. "School is from nine until three." Put the two together, and you have fenced off a stretch of time with a start and an end.

Each particle follows its own time. Nothing else is needed. Either one can stand alone: 三時までです says only that it ends at three. But side by side they give the whole stretch.

With から and まで you can now describe when anything starts, ends, and the time in between: school, work, a holiday.`,
      nuance: 'まで also marks where a distance ends, which comes later. まで means "until", not "by". "By three" is a different word, met at N4.',
      buildsOn: 'kara-from',
      bridge: 'から marks where something starts. まで marks where it stops. Together they fence off a stretch of time.',
      before: { t: '学校は九時からです。', r: 'がっこう わ くじ から です。', e: 'School starts at nine.' },
      after: { t: '学校は九時から三時までです。', r: 'がっこう わ くじ から さんじ まで です。', e: 'School is from nine until three.' },
      formations: [
        { attachesTo: 'time', rule: 'Time + から + Time + まで', example: '九時から三時まで' }
      ],
      examples: [
        { t: '学校は九時から三時までです。', r: 'がっこう わ くじ から さんじ まで です。', e: 'School is from nine until three.' },
        { t: '休みは土曜日から日曜日までです。', r: 'やすみ わ どようび から にちようび まで です。', e: 'The holiday is from Saturday until Sunday.' },
        { t: '学校は何時までですか。', r: 'がっこう わ なん じ まで です か。', e: 'Until what time is school?' },
        { t: '休みは八月までです。', r: 'やすみ わ はちがつ まで です。', e: 'The holiday is until August.' }
      ],
      mistakes: [
        { wrong: '学校は九時から三時からです。', right: '学校は九時から三時までです。', why: 'から marks the start. The end of the stretch is marked by まで.' }
      ],
      patterns: ['まで']
    }
  ]
}

export default chapter
