import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 19,
  title: 'The coat comes off: nouns and adjectives',
  arc: 'Everything you say is polite. You can\'t yet talk to a friend, and grammar itself will soon ask for plain forms.',
  lessons: [
    {
      slug: 'da',
      title: 'だ',
      pattern: 'Noun / な-adjective + だ',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "is": です without the polite coat.',
      explanation: `You are at a friend's flat, and the evening is going well. You have been saying 学生です, and そうです, and いいです. Every sentence is correct, and every one is a little too neat. To a friend, です starts to sound like a job interview.

You already know 学生です. です does two jobs at once. It says "is", and it says "I am being polite to you". Take the second job away and the first one is still there. That is **だ**. 学生です becomes 学生だ. The noun stays, the meaning stays, and only the politeness comes off, like a coat in a warm room.

It works the same way on な-adjectives, which have leaned on です exactly as nouns do since chapter 5. きれいです becomes きれいだ. しずかです becomes しずかだ. A noun or a な-adjective, then だ, and the sentence is complete.

Now you can state a fact in plain style, the way notes, diaries and your own thoughts do. Said aloud to a friend, a bare だ can sound blunt, so friends often soften it with よ or ね: 学生だよ. The rest of this chapter takes the coat off one form at a time, and later grammar will ask for these plain forms inside bigger sentences, so this is not only a matter of tone.`,
      nuance: 'A bare だ at the end can sound blunt. In talk, friends soften it with よ or ね (学生だよ, 学生だね) or leave it off. Bare だ is at home in writing and diaries. Keep です for anyone you do not know well.',
      buildsOn: 'desu',
      bridge: 'You know 学生です. だ is the same job said to a friend. な-adjectives use it too.',
      before: { t: 'ケンさんは学生です。', r: 'けん さん わ がくせい です。', e: 'Ken is a student.' },
      after: { t: 'ケンさんは学生だ。', r: 'けん さん わ がくせい だ。', e: 'Ken is a student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だ', example: '学生だ。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + だ', example: 'きれいだ。' }
      ],
      examples: [
        { t: 'これは本だ。', r: 'これ わ ほん だ。', e: 'This is a book.' },
        { t: 'あしたは休みだよ。', r: 'あした わ やすみ だ よ。', e: 'Tomorrow is a day off, you know.' },
        { t: 'この店はしずかだ。', r: 'この みせ わ しずか だ。', e: 'This shop is quiet.' },
        { t: 'マリアは元気だ。', r: 'まりあ わ げんき だ。', e: 'Maria is well.' }
      ],
      mistakes: [
        { wrong: 'わたしは学生だ。(to a teacher)', right: 'わたしは学生です。', why: 'だ is for friends. To a teacher, keep です.' },
        { wrong: 'この本は高いだ。', right: 'この本は高い。', why: 'い-adjectives never take だ. The next lesson shows how they go plain.' }
      ],
      patterns: ['だ']
    },
    {
      slug: 'i-adj-plain',
      title: 'い-adjectives without です',
      pattern: 'い-adjective (plain form)',
      category: 'construction',
      register: 'casual',
      meaningShort: 'An い-adjective is already plain once です comes off.',
      explanation: `You told a friend 学生だ, and it sounded right. Now you want to say that a book is expensive, and your hand reaches for だ again.

You know この本は高いです. In chapter 5 you learned that an い-adjective is a complete predicate on its own. です only added politeness. So nothing needs to replace it. Take です off and what is left is already plain: この本は高い. "This book is expensive."

Do not add だ. That is the one rule. 高いだ is wrong, because 高い has no gap for だ to fill. The same is true of every form you learned in chapter 5. 高くないです becomes 高くない. 高かったです becomes 高かった. 高くなかったです becomes 高くなかった. In each case the adjective already holds the meaning, and です only held the manners.

You can now describe things the way you would to a friend, and say "not" and "was" with nothing after the adjective.`,
      nuance: 'The polite and plain forms of い-adjectives differ only by です. That is why this is the easiest part of plain speech: nothing changes inside the adjective.',
      buildsOn: 'i-adjective',
      bridge: 'For い-adjectives, です was only ever politeness. Take it off and the sentence is already plain. Never add だ. The same goes for くない, かった and くなかった.',
      before: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      after: { t: 'この本は高い。', r: 'この ほん わ たかい。', e: 'This book is expensive.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective + です → い-adjective', example: '高い。' },
        { attachesTo: 'i-adj', rule: 'くないです → くない, かったです → かった, くなかったです → くなかった', example: '高くない。' }
      ],
      examples: [
        { t: 'このコーヒーはおいしい。', r: 'この こーひー わ おいしい。', e: 'This coffee is good.' },
        { t: 'この本は高くない。', r: 'この ほん わ たかく ない。', e: 'This book is not expensive.' },
        { t: 'きのうはさむかった。', r: 'きのう わ さむかった。', e: 'Yesterday was cold.' },
        { t: 'あの店は安くなかった。', r: 'あの みせ わ やすく なかった。', e: 'That shop was not cheap.' }
      ],
      mistakes: [
        { wrong: 'この本は高いだ。', right: 'この本は高い。', why: 'だ belongs to nouns and な-adjectives. An い-adjective ends on its own.' }
      ],
      patterns: []
    },
    {
      slug: 'ja-nai',
      title: '〜じゃない',
      pattern: 'Noun / な-adjective + じゃない',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "is not".',
      explanation: `A friend thinks you are still a student. You are not, and you want to say so without your polite coat on.

You know わたしは学生じゃありません. です came off to give だ. Now take the coat off じゃありません. The politeness lived in ありません, the part that says "not", and its plain form is **ない**. So じゃありません becomes じゃない: 学生じゃない. "I am not a student." The じゃ stays, because it still stands in for the "is".

Notice that ない looks like an い-adjective, like 高い or おいしい. It is shaped like one, and it behaves like one. That matters in the next lessons, because it will take く and かった the way 高い does.

The negative works on nouns and on な-adjectives alike: しずかじゃない, "it is not quiet". Now you can say what something is not, to a friend.`,
      nuance: 'There is a formal twin, ではない, which you will meet in writing and news reports. In speech, じゃない is the form everyone uses.',
      buildsOn: 'ja-arimasen',
      bridge: 'ありません with the coat off is ない, so じゃありません becomes じゃない. This ない is shaped like an い-adjective, which matters in a moment.',
      before: { t: 'わたしは学生じゃありません。', r: 'わたし わ がくせい じゃ ありません。', e: 'I am not a student.' },
      after: { t: 'わたしは学生じゃない。', r: 'わたし わ がくせい じゃ ない。', e: 'I am not a student.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + じゃない', example: '学生じゃない。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + じゃない', example: 'しずかじゃない。' }
      ],
      examples: [
        { t: 'これはわたしの本じゃない。', r: 'これ わ わたし の ほん じゃ ない。', e: 'This is not my book.' },
        { t: 'ケンは先生じゃない。', r: 'けん わ せんせい じゃ ない。', e: 'Ken is not a teacher.' },
        { t: 'あの人はマリアじゃない。', r: 'あの ひと わ まりあ じゃ ない。', e: 'That person is not Maria.' },
        { t: 'この店はしずかじゃない。', r: 'この みせ わ しずか じゃ ない。', e: 'This shop is not quiet.' }
      ],
      mistakes: [
        { wrong: '学生じゃありません。(to a friend)', right: '学生じゃない。', why: 'じゃありません keeps the coat on. Between friends, じゃない.' },
        { wrong: 'この本は高いじゃない。(meaning "not expensive")', right: 'この本は高くない。', why: 'じゃない follows nouns and な-adjectives. An い-adjective makes its own negative, 高くない. 高いじゃない means "isn\'t it expensive?"' }
      ],
      patterns: ['じゃない']
    },
    {
      slug: 'datta',
      title: '〜だった',
      pattern: 'Noun / な-adjective + だった',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "was".',
      explanation: `You are telling a friend about yesterday. It was a day off, and you want to say so in the same relaxed way you say 学生だ.

You know きのうは休みでした. でした made the past of です in chapter 4. The same swap happens on the plain side. です became だ, and でした becomes **だった**: きのうは休みだった. "Yesterday was a day off." Nothing else moves. The noun, the は and the time word all stay where they were.

It works on な-adjectives too, because they lean on です exactly as a noun does. きのうはひまだった. "I was free yesterday."

An い-adjective does not use だった. Its past is built into the adjective, as you saw: 高かった. So だった belongs to nouns and な-adjectives only. You can now speak about the past with friends.`,
      buildsOn: 'deshita',
      bridge: 'でした with the coat off is だった.',
      before: { t: 'きのうは休みでした。', r: 'きのう わ やすみ でした。', e: 'Yesterday was a day off.' },
      after: { t: 'きのうは休みだった。', r: 'きのう わ やすみ だった。', e: 'Yesterday was a day off.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だった', example: '休みだった。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + だった', example: 'ひまだった。' }
      ],
      examples: [
        { t: 'きのうは雨だった。', r: 'きのう わ あめ だった。', e: 'It rained yesterday.' },
        { t: 'あの人はわたしの先生だった。', r: 'あの ひと わ わたし の せんせい だった。', e: 'That person was my teacher.' },
        { t: 'きのうはひまだった。', r: 'きのう わ ひま だった。', e: 'I was free yesterday.' },
        { t: 'この店はしずかだった。', r: 'この みせ わ しずか だった。', e: 'This shop was quiet.' }
      ],
      mistakes: [
        { wrong: 'きのうは休みだったです。', right: 'きのうは休みだった。', why: 'だった replaces でした. Do not stack them.' },
        { wrong: 'この本は高いだった。', right: 'この本は高かった。', why: 'An い-adjective carries its own past. だった is for nouns and な-adjectives.' }
      ],
      patterns: ['だった']
    },
    {
      slug: 'ja-nakatta',
      title: '〜じゃなかった',
      pattern: 'Noun / な-adjective + じゃなかった',
      category: 'auxiliary',
      register: 'casual',
      meaningShort: 'The plain "was not".',
      explanation: `You want to say that yesterday was not a day off, to a friend, and you have the plain "is not" ready: 休みじゃない. It needs a past.

You know 休みじゃない, and you know that ない is shaped like an い-adjective. An い-adjective makes its past by swapping the final い for かった: 高い becomes 高かった. ない does the same: ない becomes **なかった**. So 休みじゃない becomes 休みじゃなかった. "It was not a day off."

You do not add だった here, and nothing else changes. じゃ is still there, and only the end of the word has moved into the past. The same works for な-adjectives: ひまじゃなかった, "I was not free".

Now you have all four plain forms for nouns: だ, じゃない, だった and じゃなかった. This is also the pattern for くなかった in 高くなかった, which you met earlier in this chapter.`,
      nuance: 'In writing you will see the formal twin, ではなかった.',
      buildsOn: 'ja-nai',
      bridge: 'ない makes its past as 高い does: なかった. So じゃない becomes じゃなかった.',
      before: { t: 'この店はしずかじゃない。', r: 'この みせ わ しずか じゃ ない。', e: 'This shop is not quiet.' },
      after: { t: 'この店はしずかじゃなかった。', r: 'この みせ わ しずか じゃ なかった。', e: 'This shop was not quiet.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + じゃなかった', example: '休みじゃなかった。' },
        { attachesTo: 'na-adj', rule: 'な-adjective + じゃなかった', example: 'ひまじゃなかった。' }
      ],
      examples: [
        { t: 'きのうは雨じゃなかった。', r: 'きのう わ あめ じゃ なかった。', e: 'It did not rain yesterday.' },
        { t: 'ケンは先生じゃなかった。', r: 'けん わ せんせい じゃ なかった。', e: 'Ken was not a teacher.' },
        { t: 'きのうはひまじゃなかった。', r: 'きのう わ ひま じゃ なかった。', e: 'I was not free yesterday.' },
        { t: 'これはわたしの本じゃなかった。', r: 'これ わ わたし の ほん じゃ なかった。', e: 'This was not my book.' }
      ],
      mistakes: [
        { wrong: 'きのうは休みじゃない。', right: 'きのうは休みじゃなかった。', why: 'きのう is past, so ない takes its past too: なかった.' },
        { wrong: '休みじゃないだった。', right: '休みじゃなかった。', why: 'ない changes itself, like an い-adjective, so there is no だった to add.' }
      ],
      patterns: ['じゃなかった']
    },
    {
      slug: 'plain-question',
      title: 'Plain questions',
      pattern: 'Plain sentence with a rising voice',
      category: 'construction',
      register: 'casual',
      meaningShort: 'Friends ask by raising the voice, with no か.',
      explanation: `You want to ask a friend whether she is a student, and again you notice that 学生ですか sounds like a form to be filled in.

You know 学生ですか. In chapter 2 か turned a statement into a question. With the coat off, there are two changes. First, the か goes. Second, the voice does the work: you say 学生 and let the tone rise at the end. In writing, a question mark ？ shows the rise. 学生？ "A student?" is already a full question.

When the sentence ends in a noun or a な-adjective, だ drops as well. You do not say 学生だ？ You say 学生？ Only だ drops. だった stays, because it carries the past: きのう、雨だった？ "Did it rain yesterday?" An い-adjective rises as it is: この本、高い？ "Is this book expensive?" Friends often drop は in a question as well, and a short pause takes its place: この本、高い？

You can now ask a friend a question as lightly as you would in English.`,
      nuance: 'Written down, a question without か needs the ？ mark, because there is no other clue. Bare か at the end of a plain sentence, as in 学生か。, sounds gruff, like a challenge, so friends rarely use it.',
      buildsOn: 'ka-question',
      bridge: 'Polite questions end in か. Plain ones drop it and let the voice rise. With a noun or な-adjective, だ drops too.',
      before: { t: 'ケンさんは学生ですか。', r: 'けん さん わ がくせい です か。', e: 'Is Ken a student?' },
      after: { t: 'ケンさんは学生？', r: 'けん さん わ がくせい？', e: 'Is Ken a student?' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (no だ) + ？', example: '学生？' },
        { attachesTo: 'na-adj', rule: 'な-adjective (no だ) + ？', example: '元気？' },
        { attachesTo: 'i-adj', rule: 'い-adjective + ？', example: '高い？' }
      ],
      examples: [
        { t: 'あした、休み？', r: 'あした、 やすみ？', e: 'Is tomorrow a day off?' },
        { t: 'これ、ケンの本？', r: 'これ、 けん の ほん？', e: 'Is this Ken\'s book?' },
        { t: 'きのう、雨だった？', r: 'きのう、 あめ だった？', e: 'Did it rain yesterday?' },
        { t: 'この本、高い？', r: 'この ほん、 たかい？', e: 'Is this book expensive?' }
      ],
      mistakes: [
        { wrong: '学生か。(asking a friend lightly)', right: '学生？', why: 'A bare か at the end of a plain sentence sounds gruff. Friends let the voice rise instead.' },
        { wrong: '学生だ？', right: '学生？', why: 'After a noun, だ drops in a question. Only the voice asks.' }
      ],
      patterns: []
    },
    {
      slug: 'un-uun',
      title: 'うん / ううん',
      pattern: 'うん / ううん + sentence',
      category: 'expression',
      register: 'casual',
      meaningShort: 'Yes and no, the way friends say them.',
      explanation: `A friend asks you, ケンは学生？ You know the answer, and your first instinct is はい、学生です. It is right, but it sounds as if you are answering a teacher.

You know はい and いいえ from chapter 2: はい says "that is right", いいえ says "that is not right", and each is followed by a sentence. Take the coat off both and you get **うん** and **ううん**. うん is "yeah". ううん is "no". Both are followed by the plain sentences you now have.

So はい、学生です becomes うん、学生だよ. And いいえ、学生じゃありません becomes ううん、学生じゃない. The first half agrees or disagrees, and the second half says what is true. That is the same pattern as before, in plain clothes.

You can now answer a friend's question the way a friend would.`,
      nuance: 'うん is one short beat. ううん has two, with the voice moving between them, and that is what makes it "no". いや is a firmer no. Do not use any of them with teachers, bosses or strangers. はい and いいえ are always safe.',
      buildsOn: 'hai-iie',
      bridge: 'はい and いいえ with the coat off.',
      before: { t: 'はい、学生です。', r: 'はい、 がくせい です。', e: 'Yes, I am a student.' },
      after: { t: 'うん、学生だよ。', r: 'うん、 がくせい だ よ。', e: 'Yeah, I am a student.' },
      formations: [
        { attachesTo: 'sentence', rule: 'うん + 、 + plain statement', example: 'うん、学生だよ。' },
        { attachesTo: 'sentence', rule: 'ううん + 、 + plain negative', example: 'ううん、学生じゃない。' }
      ],
      examples: [
        { t: 'うん、そうだよ。', r: 'うん、 そう だ よ。', e: 'Yeah, that is right.' },
        { t: 'うん、おいしいよ。', r: 'うん、 おいしい よ。', e: 'Yeah, it is good.' },
        { t: 'ううん、学生じゃない。', r: 'ううん、 がくせい じゃ ない。', e: 'No, I am not a student.' },
        { t: 'ううん、休みじゃなかった。', r: 'ううん、 やすみ じゃ なかった。', e: 'No, it was not a day off.' }
      ],
      mistakes: [
        { wrong: 'うん、学生です。(to a teacher)', right: 'はい、学生です。', why: 'うん is for friends. With a teacher or a stranger, keep はい.' }
      ],
      patterns: ['うん', 'ううん']
    },
    {
      slug: 'kedo',
      title: '〜けど',
      pattern: 'Plain or polite sentence + けど',
      category: 'conjunction',
      register: 'casual',
      meaningShort: '"But": the everyday way to join two halves.',
      explanation: `You are telling a friend about a restaurant. It is expensive, and it is good, and the two facts pull against each other. In polite speech you know how to join them.

You know 高いですが、おいしいです. が joined two polite halves with "but". It sounds right in a letter or to a teacher. To a friend it is stiff. The everyday word is **けど**. It sits in the same place, straight after the first half, and the second half follows: 高いけど、おいしい. "It's expensive, but it's good."

Because the plain forms now exist, けど joins them without trouble. It follows い-adjectives (高いけど), nouns and な-adjectives with だ (学生だけど, きれいだけど) and the negatives and pasts you have learned (高くなかったけど, 休みじゃなかったけど). It can follow です too: 高いですけど.

You can now give both sides of a thing in one easy sentence.`,
      nuance: 'Like が, けど often only softens a sentence. 行きたいけど、... leaves the objection unsaid, which is often the polite thing to do. The longer forms けれど and けれども are progressively more formal.',
      buildsOn: 'ga-but',
      bridge: 'が joins two polite halves with "but". けど is the everyday form, and it sits happily on plain forms.',
      before: { t: 'この店は高いですが、おいしいです。', r: 'この みせ わ たかい です が、 おいしい です。', e: 'This restaurant is expensive, but the food is good.' },
      after: { t: 'この店は高いけど、おいしい。', r: 'この みせ わ たかい けど、 おいしい。', e: 'This restaurant is expensive, but the food is good.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective + けど', example: '高いけど' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + けど', example: '学生だけど' }
      ],
      examples: [
        { t: 'この本は高いけど、おもしろい。', r: 'この ほん わ たかい けど、 おもしろい。', e: 'This book is expensive, but it is interesting.' },
        { t: '今日は日曜日だけど、ひまじゃない。', r: 'きょう わ にちようび だ けど、 ひま じゃ ない。', e: 'It is Sunday today, but I am not free.' },
        { t: 'きのうは雨だったけど、さむくなかった。', r: 'きのう わ あめ だった けど、 さむく なかった。', e: 'It rained yesterday, but it was not cold.' },
        { t: 'この店はしずかだけど、べんりじゃない。', r: 'この みせ わ しずか だ けど、 べんり じゃ ない。', e: 'This shop is quiet, but it is not convenient.' }
      ],
      mistakes: [
        { wrong: 'この店は高いが、おいしい。(to a friend)', right: 'この店は高いけど、おいしい。', why: 'が sounds stiff or written in plain speech. Friends say けど.' }
      ],
      patterns: ['けど']
    },
    {
      slug: 'dakara',
      title: 'だから / ですから',
      pattern: 'Sentence。 だから + result',
      category: 'conjunction',
      register: 'casual',
      meaningShort: '"So": opens the next sentence with the result.',
      explanation: `A friend asks whether you are buying the coat. It is expensive, and you want to say so in two short sentences, not one long one.

You know 高いですから、買いません. In chapter 15 から joined a reason onto its result inside one sentence. Now stop after the reason. Finish it with です, a full stop, and start the next sentence by picking the reason up: 高いです。だから、買いません。 "It is expensive. So I won't buy it." **だから** is だ plus から, "that is how it is, so". The だ stands in for the whole sentence before it. It opens the sentence that holds the result.

With a friend, the first sentence comes off its coat too: この店は安い。だから、好きだ。 "This shop is cheap. So I like it." The polite twin, ですから, opens a polite result in the same way. The inside-one-sentence から also follows plain forms: 今日は雨だから、さむい. "It's raining today, so it's cold."

You can now give a reason first and a conclusion straight after it.`,
      nuance: 'だから comes first in the second sentence, never after the first. Said alone as a reply, a sharp だから can sound impatient, as in "I told you so". With someone you do not know well, use ですから.',
      buildsOn: 'kara-reason',
      bridge: 'から joins a reason onto its result in one sentence. Stop after the reason, and だから picks it up at the start of the next sentence: "so". It is だ plus から.',
      before: { t: '高いですから、買いません。', r: 'たかい です から、 かいません。', e: 'It is expensive, so I will not buy it.' },
      after: { t: '高いです。だから、買いません。', r: 'たかい です。 だから、 かいません。', e: 'It is expensive. So I will not buy it.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Reason。+ だから + result', example: '高い。だから、買いません。' },
        { attachesTo: 'sentence', rule: 'Reason。+ ですから + result (polite)', example: '高いです。ですから、買いません。' }
      ],
      examples: [
        { t: 'あしたは雨です。だから、行きません。', r: 'あした わ あめ です。 だから、 いきません。', e: 'It will rain tomorrow. So I will not go.' },
        { t: 'この店は安い。だから、好きだ。', r: 'この みせ わ やすい。 だから、 すき だ。', e: 'This shop is cheap. So I like it.' },
        { t: 'きのうは日曜日だった。だから、店は休みだった。', r: 'きのう わ にちようび だった。 だから、 みせ わ やすみ だった。', e: 'Yesterday was Sunday. So the shop was closed.' },
        { t: '今日は雨だから、さむい。', r: 'きょう わ あめ だから、 さむい。', e: 'It is raining today, so it is cold.' }
      ],
      mistakes: [
        { wrong: '高いです。から、買いません。', right: '高いです。だから、買いません。', why: 'から joins inside a sentence. To start a new sentence with the result, だから carries it.' }
      ],
      patterns: ['だから']
    },
    {
      slug: 'toka',
      title: '〜とか',
      pattern: 'Noun + とか + Noun + とか',
      category: 'particle',
      register: 'casual',
      meaningShort: '"And things like": examples in casual speech.',
      explanation: `A friend asks what food you like. You like a few things, and you do not want to give a complete list, only a taste of it.

You know すしやケーキが好きです. や gives two examples from a longer list, and it hints that there is more. It is neutral, and it works in a speech or a letter. In casual talk the usual word is **とか**. It does the same job: すしとかケーキとか. "Things like sushi and cake."

The difference is where it sits. や goes between the items. とか can follow every item, including the last one, so the list ends on とか and the particle that comes next sits behind it: すしとかケーキとかが好き. The final とか is what makes it sound open-ended, like "and so on".

You can now give a loose list of examples the way people do over a meal.`,
      nuance: 'とか is casual. In a letter, an interview or a speech, use や instead. Dropping the last とか is also common: すしとかケーキ is fine, and the open list is still implied.',
      buildsOn: 'ya-particle',
      bridge: 'や gives examples in neutral speech. とか does it in casual speech, and it can follow every item.',
      before: { t: 'すしやケーキが好きです。', r: 'すし や けーき が すき です。', e: 'I like sushi and cake and so on.' },
      after: { t: 'すしとかケーキとかが好きです。', r: 'すし とか けーき とか が すき です。', e: 'I like things like sushi and cake.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + とか + Noun + とか', example: 'すしとかケーキとか' }
      ],
      examples: [
        { t: 'わたしはすしとかケーキとかが好きだ。', r: 'わたし わ すし とか けーき とか が すき だ。', e: 'I like things like sushi and cake.' },
        { t: 'この店はコーヒーとかパンとかがおいしい。', r: 'この みせ わ こーひー とか ぱん とか が おいしい。', e: 'This shop is good for things like coffee and bread.' },
        { t: 'コーヒーとかお茶とか、どう？', r: 'こーひー とか おちゃ とか、 どう？', e: 'How about coffee or tea or something?' },
        { t: 'アンナはケーキとかパンとかが好きだ。', r: 'あんな わ けーき とか ぱん とか が すき だ。', e: 'Anna likes things like cake and bread.' }
      ],
      mistakes: [
        { wrong: 'わたしはすしとかケーキとかが好きです。(in a formal letter)', right: 'わたしはすしやケーキが好きです。', why: 'とか is casual. In a letter or a speech, や is the safer particle.' }
      ],
      patterns: ['とか']
    }
  ]
}

export default chapter
