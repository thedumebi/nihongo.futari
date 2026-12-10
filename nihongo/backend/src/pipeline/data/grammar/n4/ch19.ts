import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 19,
  title: 'Finer measures',
  arc: 'You can compare with より and count things. You can\'t yet say "not as much as", "as many as" or "anyone at all".',
  lessons: [
    {
      slug: 'hodo-nai',
      title: '〜ほど〜ない',
      pattern: 'A は B ほど + negative',
      category: 'particle',
      meaningShort: '"Not as ... as": B sets the measure, A falls short of it.',
      explanation: `You are comparing two shops. One is dearer than the other, and you want to describe the cheaper one: it is not as expensive as the first. You can already say which one is dearer. You cannot yet say how the other one falls short.

You know この店はあの店より高いです. より marks the shop you measure against, and the sentence says the first shop is more. **ほど** turns the comparison round. The shop you measure against comes first, then ほど, and the sentence ends in a negative: あの店はこの店ほど高くないです. "That shop is not as expensive as this one." The thing you measure against is the one that reaches the mark, and the subject is the one that does not.

The negative is the whole point. ほど with a positive ending does not make this meaning. Think of it as: this much, and the subject does not get there.

You can now say that something does not match something else, which is a gentler way to compare than saying it is smaller or cheaper.`,
      nuance: 'ほど sits where より sat, but it needs a negative ending. For "A is more than B" you still use より. ほど〜ない is the polite way to say that A falls short, because you do not have to say "less".',
      buildsOn: 'n5:yori',
      bridge: 'より says A is more than B. ほど with a negative tells it from the other side: A is not as much as B.',
      before: { t: 'この店はあの店より高いです。', r: 'この みせ わ あの みせ より たかい です。', e: 'This shop is more expensive than that shop.' },
      after: { t: 'あの店はこの店ほど高くないです。', r: 'あの みせ わ この みせ ほど たかく ない です。', e: 'That shop is not as expensive as this shop.' },
      formations: [
        { attachesTo: 'noun', rule: 'A は B ほど + い-adjective (negative)', example: 'あの店はこの店ほど高くない。' },
        { attachesTo: 'noun', rule: 'A は B ほど + na-adjective / verb (negative)', example: '私はケンさんほど上手じゃない。' }
      ],
      examples: [
        { t: '今日はきのうほどさむくないです。', r: 'きょう わ きのう ほど さむく ない です。', e: 'Today is not as cold as yesterday.' },
        { t: 'わたしはケンさんほど上手じゃありません。', r: 'わたし わ けん さん ほど じょうず じゃ ありません。', e: 'I am not as good as Ken.' },
        { t: '今年の夏は去年ほどあつくなかった。', r: 'ことし の なつ わ きょねん ほど あつく なかった。', e: 'This summer was not as hot as last year.' },
        { t: 'この店はあの店ほど人が多くないです。', r: 'この みせ わ あの みせ ほど ひと が おおく ない です。', e: 'This shop is not as crowded as that shop.' }
      ],
      mistakes: [
        { wrong: 'あの店はこの店ほど高いです。(you mean "not as expensive")', right: 'あの店はこの店ほど高くないです。', why: 'ほど needs a negative ending. To say one is more than the other, use より.' },
        { wrong: 'この店はあの店ほど高くないです。(this shop is the dearer one)', right: 'あの店はこの店ほど高くないです。', why: 'The one after ほど is the one that reaches the mark. The topic is the one that falls short.' }
      ],
      patterns: ['ほど']
    },
    {
      slug: 'mo-amount',
      title: 'Number + も',
      pattern: 'Number / amount + も',
      category: 'particle',
      meaningShort: 'After an amount, も means "as many as": you find it a lot.',
      explanation: `You waited for a bus, and you waited a long time. You want your friend to hear how long. 三時間待ちました gives the fact, and it sounds flat. It does not say that you found it too much.

You know も from N5: マリアさんも学生です, "Maria is a student too". も means "also" after a noun. After a number or an amount, the same も does something else. 三時間も待ちました. "I waited as long as three hours." The speaker is saying that the number is more than expected. The も stretches from "also" to "on top of what I thought would be enough".

Nothing else in the sentence changes. The number stands where it stood, and も comes straight after it. When the amount is a count, the counter comes first: 五つも, 二十人も.

You can now tell a friend that something was a lot, without adding a word like たくさん.`,
      nuance: 'も after an amount always carries your feeling about it: surprise, complaint or admiration. It does not work for amounts you find small. For "only", use しか with a negative. With a negative, one plus a counter and も is "not even one": 一人も来ませんでした.',
      buildsOn: 'n5:mo-particle',
      bridge: 'も after a noun means "also". After a number or amount it means you find that amount a lot.',
      before: { t: '三時間待ちました。', r: 'さん じかん まちました。', e: 'I waited for three hours.' },
      after: { t: '三時間も待ちました。', r: 'さん じかん も まちました。', e: 'I waited for as long as three hours.' },
      formations: [
        { attachesTo: 'number', rule: 'Number + counter + も', example: '三時間も' },
        { attachesTo: 'amount', rule: 'Amount (a noun with a number) + も', example: '千円も' }
      ],
      examples: [
        { t: 'きのう、ケーキを五つも食べました。', r: 'きのう、 けーき お いつつ も たべました。', e: 'Yesterday I ate as many as five cakes.' },
        { t: '友だちが二十人も来ました。', r: 'ともだち が にじゅう にん も きました。', e: 'As many as twenty friends came.' },
        { t: '今日は五時間も勉強しました。', r: 'きょう わ ご じかん も べんきょう しました。', e: 'Today I studied for as long as five hours.' },
        { t: 'この本は三千円もしました。', r: 'この ほん わ さん ぜん えん も しました。', e: 'This book cost as much as three thousand yen.' }
      ],
      mistakes: [
        { wrong: 'わたしも三時間待ちました。(you mean "as long as three hours")', right: '三時間も待ちました。', why: 'も after a person means "also". After a number it shows that the amount is a lot.' },
        { wrong: 'お金が百円もあります。(you have only a little)', right: 'お金が百円しかありません。', why: 'も shows that the amount is large. For a small amount, use しか with a negative.' }
      ],
      patterns: []
    },
    {
      slug: 'nakanaka',
      title: 'なかなか〜ない',
      pattern: 'なかなか + negative',
      category: 'adverb',
      meaningShort: '"Not readily": it takes a long time, or does not happen at all.',
      explanation: `You are waiting for a bus. You have waited a long time, and it still has not come. あまり来ません is not strong enough: it says that the bus comes seldom, as a general fact. You want to say that it has not come yet, in spite of your waiting.

You know バスがあまり来ません. あまり with a negative means "not much", and it describes how things usually are. **なかなか** with a negative looks at one stretch of time instead. バスがなかなか来ません. "The bus will not come." Something is taking longer than you hoped, and you are tired of it. The negative stays at the end, as it did with あまり.

You will hear it with things you try to do too: 漢字がなかなか書けません, "I cannot write the kanji well, however hard I try". It always has the sense of effort that has not paid off yet.

You can now describe a wait, or an effort, that is not paying off.`,
      nuance: 'なかなか with a positive ending is a different, friendly use: なかなかおいしいです means "quite good". With a negative, it always means "not readily".',
      buildsOn: 'n5:amari',
      bridge: 'あまり〜ない: not much, as a general fact. なかなか〜ない: not readily, in spite of waiting or trying.',
      before: { t: 'バスがあまり来ません。', r: 'ばす が あまり きません。', e: 'The bus does not come often.' },
      after: { t: 'バスがなかなか来ません。', r: 'ばす が なかなか きません。', e: 'The bus does not come, however long I wait.' },
      formations: [
        { attachesTo: 'verb', rule: 'なかなか + verb (negative)', example: 'なかなか来ません。' }
      ],
      examples: [
        { t: '漢字がなかなか書けません。', r: 'かんじ が なかなか かけません。', e: 'I cannot write the kanji well, however hard I try.' },
        { t: 'ねつがなかなか下がりません。', r: 'ねつ が なかなか さがりません。', e: 'The fever will not go down.' },
        { t: 'ケンさんからなかなか電話が来ません。', r: 'けん さん から なかなか でんわ が きません。', e: 'Ken still has not called.' },
        { t: '朝、なかなか起きられません。', r: 'あさ、 なかなか おきられません。', e: 'I find it hard to get up in the morning.' }
      ],
      mistakes: [
        { wrong: 'バスがあまり来ません。(you have waited an hour and want to complain)', right: 'バスがなかなか来ません。', why: 'あまり describes how often something happens. For something that is not coming in spite of waiting, use なかなか.' }
      ],
      patterns: ['なかなか']
    },
    {
      slug: 'demo-example',
      title: '〜でも (or something)',
      pattern: 'Noun + でも',
      category: 'particle',
      meaningShort: 'で + も: offers a noun as one example among others.',
      explanation: `You want to invite a friend for a drink, and you do not mind what it is. If you say お茶を飲みませんか, you sound as if you have already decided on tea. A friend who prefers coffee has to say no to your plan.

You know お茶を飲みませんか. In the question, を marks one particular thing. Put **でも** in its place and the thing becomes only an example: お茶でも飲みませんか. "Shall we have tea or something?" You are giving the idea of a drink, and tea is only the first thing that comes to mind. Your friend can answer with coffee without saying no to you.

でも replaces を, so you do not write both. It goes straight after the noun, as を did. It is also at home in other sentences: ひまなときは、本でも読みます, "when I am free I read a book or something".

You can now make an invitation lighter, and easier to turn down.`,
      nuance: 'You have met でも at the start of a sentence, where it means "but". This でも comes behind a noun and means "or something". It is only used for things you are suggesting or doing loosely. For something you really did, use を.',
      buildsOn: 'n5:masen-ka',
      bridge: 'ませんか invites. Put でも in place of を and the thing becomes only an example, which makes the offer lighter and easier to turn down.',
      before: { t: 'お茶を飲みませんか。', r: 'おちゃ お のみません か。', e: 'Would you like to drink some tea?' },
      after: { t: 'お茶でも飲みませんか。', r: 'おちゃ でも のみません か。', e: 'Would you like some tea or something?' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + でも (in place of を) + verb', example: 'お茶でも飲みませんか。' }
      ],
      examples: [
        { t: '日曜日に、映画でも見ませんか。', r: 'にちようび に、 えいが でも みません か。', e: 'Shall we see a film or something on Sunday?' },
        { t: 'コーヒーでも飲みながら、話しましょう。', r: 'こーひー でも のみ ながら、 はなしましょう。', e: 'Let\'s talk over a coffee or something.' },
        { t: 'ひまなときは、本でも読みます。', r: 'ひま な とき わ、 ほん でも よみます。', e: 'When I am free, I read a book or something.' },
        { t: 'つかれたでしょう。お茶でも飲んで、休んでください。', r: 'つかれた でしょう。 おちゃ でも のんで、 やすんで ください。', e: 'You must be tired. Have some tea or something, and rest.' }
      ],
      mistakes: [
        { wrong: 'お茶でも飲みました。(you did drink tea)', right: 'お茶を飲みました。', why: 'でも makes the thing vague. For something that really happened, keep を.' },
        { wrong: 'お茶でもを飲みませんか。', right: 'お茶でも飲みませんか。', why: 'でも takes the place of を. Do not write both.' }
      ],
      patterns: ['でも']
    },
    {
      slug: 'gimonshi-demo',
      title: '疑問詞 + でも (any)',
      pattern: 'Question word + でも',
      category: 'expression',
      meaningShort: 'A question word with でも means "any": anything, anyone, any time.',
      explanation: `A friend asks what you would like to eat. You do not mind, and you want one short word for "anything".

You know どこへ行っても、人が多いです from the lesson on ても. The question word どこ plus a verb in ても means "no matter where I go". Shrink the whole thing. Take the verb away, and put でも straight after the question word: どこでも人が多いです. "There are lots of people everywhere." The same shrinking works on every question word you have: だれでも is "anyone", いつでも is "any time", どこでも is "anywhere".

Notice that these words are positive. 何でも食べます is "I eat anything". The negative is a different word: 何も食べません means "I eat nothing".

You can now say that anything, anyone, any time or any place will do.`,
      nuance: 'Other particles sit between the question word and でも: だれにでも (to anyone), どこへでも (to anywhere). が and を are dropped, so you say 何でも食べます, not 何をでも. For "nothing", "no one" and "nowhere", use も with a negative.',
      buildsOn: 'gimonshi-temo',
      bridge: 'どこへ行っても is "no matter where I go". Shrink it to a question word plus でも and you get "anything", "anyone", "any time".',
      before: { t: 'どこへ行っても、人が多いです。', r: 'どこ え いって も、 ひと が おおい です。', e: 'Wherever I go, there are lots of people.' },
      after: { t: 'どこでも人が多いです。', r: 'どこ でも ひと が おおい です。', e: 'There are lots of people everywhere.' },
      formations: [
        { attachesTo: 'question-word', rule: '何 / だれ / いつ / どこ + でも', example: '何でも' }
      ],
      examples: [
        { t: '何でもいいです。', r: 'なん でも いい です。', e: 'Anything is fine.' },
        { t: 'わたしは何でも食べます。', r: 'わたし わ なん でも たべます。', e: 'I eat anything.' },
        { t: 'この店はだれでも入れます。', r: 'この みせ わ だれ でも はいれます。', e: 'Anyone can go into this shop.' },
        { t: 'いつでも電話してください。', r: 'いつ でも でんわ して ください。', e: 'Please phone me any time.' },
        { t: 'このカードはどこでも使えます。', r: 'この かーど わ どこ でも つかえます。', e: 'You can use this card anywhere.' }
      ],
      mistakes: [
        { wrong: '何を食べても好きです。(you mean "I like any food")', right: '何でも好きです。', why: '何を食べても needs a second half about the eating. For a plain "any", shrink it to 何でも.' },
        { wrong: 'だれでも来ませんでした。(you mean "nobody came")', right: 'だれも来ませんでした。', why: 'でも with a question word is "any". For "no one", use も with a negative.' }
      ],
      patterns: ['何でも', 'だれでも', 'いつでも', 'どこでも']
    },
    {
      slug: 'ga-suru',
      title: '〜がする',
      pattern: 'Noun + が + する',
      category: 'construction',
      meaningShort: 'A sound, smell or taste is there to be noticed.',
      explanation: `You are alone in the flat, and there is a noise from the next room. You also have an odd feeling that something is wrong. 聞こえる only works for sounds, and in any case there is no one in your sentence doing the hearing.

You know 変な音が聞こえます. The thing you can hear is the subject, and 聞こえる says it reaches your ears. **する** can do the same job for more than sounds. Put a noun before がする and you say that the noun is there to be noticed: 変な音がします, "there is a strange noise". いやな気がします, "I have a bad feeling".

Nobody is in the sentence, and the speaker is not named. A sense catches something, and the sentence reports it. Sounds, smells and tastes fit here, and so do feelings such as 気がする. The thing noticed always takes が.

You can now describe what reaches your ears or your senses, without a word for who does the sensing.`,
      nuance: 'The する here is the ordinary する. Only a few nouns go before がする: 音, 声, におい, あじ, 気. Learn them as a set.',
      buildsOn: 'mieru-kikoeru',
      bridge: '聞こえる says a sound reaches you. がする says a sound, smell or taste is there to be noticed, with no listener in the sentence at all.',
      before: { t: '変な音が聞こえます。', r: 'へん な おと が きこえます。', e: 'I can hear a strange noise.' },
      after: { t: '変な音がします。', r: 'へん な おと が します。', e: 'There is a strange noise.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (音, 声, におい, あじ) + が + する', example: '音がします。' }
      ],
      examples: [
        { t: 'いやな気がします。', r: 'いや な き が します。', e: 'I have a bad feeling.' },
        { t: 'ゆうべ、ドアの音がしました。', r: 'ゆうべ、 どあ の おと が しました。', e: 'Last night there was the sound of a door.' },
        { t: '外で人の声がします。', r: 'そと で ひと の こえ が します。', e: 'There is the sound of someone\'s voice outside.' },
        { t: 'このスープは、へんなあじがします。', r: 'この すーぷ わ、 へん な あじ が します。', e: 'This soup tastes odd.' }
      ],
      mistakes: [
        { wrong: '変な音があります。(you hear it from the next room)', right: '変な音がします。', why: 'ある says a thing exists. A sound, smell or taste that you notice is がする.' },
        { wrong: '変な音をします。', right: '変な音がします。', why: 'The thing you notice takes が, not を.' }
      ],
      patterns: ['がします', 'がしました']
    },
    {
      slug: 'ni-tsuite',
      title: '〜について',
      pattern: 'Noun + について',
      category: 'expression',
      meaningShort: '"About": the subject of a book, a talk or a question.',
      explanation: `You want to say that you read a book about Japan. 日本の本を読みました can mean that, and it can also mean a book made in Japan. A listener cannot tell which you meant.

You know の from N5: 日本の本 joins two nouns, and the relation between them is left for the listener to guess. It could be a book from Japan or a book about Japan. To say "about", use **について** after the noun. 日本についての本. "A book about Japan." The について fixes the relation, and の joins it to the noun that follows.

When the sentence ends on a verb, について comes before it and no の is needed: 先生に、仕事について聞きました. "I asked the teacher about work." In both places it names the thing being talked about, written about or asked about.

You can now say exactly what a book, a talk or a question is about.`,
      nuance: 'Before a noun, について needs の: 日本についての本. Before a verb, it stands alone: 日本について話します.',
      buildsOn: 'n5:no-possessive',
      bridge: '日本の本 could be a book from Japan or a book about Japan. について pins it to "about".',
      before: { t: '日本の本を読みました。', r: 'にほん の ほん お よみました。', e: 'I read a Japanese book.' },
      after: { t: '日本についての本を読みました。', r: 'にほん について の ほん お よみました。', e: 'I read a book about Japan.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + について + verb', example: '家族について話します。' },
        { attachesTo: 'noun', rule: 'Noun + についての + noun', example: '日本についての本' }
      ],
      examples: [
        { t: '先生に、仕事について聞きました。', r: 'せんせい に、 しごと について ききました。', e: 'I asked the teacher about work.' },
        { t: '家族について話しましょう。', r: 'かぞく について はなしましょう。', e: 'Let\'s talk about our families.' },
        { t: 'この町について、何か知っていますか。', r: 'この まち について、 なに か しって います か。', e: 'Do you know anything about this town?' },
        { t: '日本の食べものについて、ケンさんに聞きました。', r: 'にほん の たべもの について、 けん さん に ききました。', e: 'I asked Ken about Japanese food.' }
      ],
      mistakes: [
        { wrong: '日本の本を読みました。(the book explains Japanese history)', right: '日本についての本を読みました。', why: '日本の本 could also be a book made in Japan. について says "about".' },
        { wrong: '日本についてを話しました。', right: '日本について話しました。', why: 'について joins straight on to the verb. Do not add を.' }
      ],
      patterns: ['について']
    }
  ]
}

export default chapter
