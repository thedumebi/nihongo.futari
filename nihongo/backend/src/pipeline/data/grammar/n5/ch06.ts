import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 6,
  title: 'Reacting and joining',
  arc: 'Your sentences are correct but each one stands alone. You can\'t yet share a feeling or join two thoughts.',
  lessons: [
    {
      slug: 'ne-particle',
      title: 'ね',
      pattern: 'Sentence + ね',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Shares what you both can see: "isn\'t it".',
      explanation: `You are standing at a bus stop with a stranger. It is freezing. You want to say something, but not a question, because you already know the answer. You want her to agree with you.

You know か. It goes on the end of a sentence and asks, because you do not know. 今日は寒いですか。 asks whether it is cold. **ね** also goes on the end, but it does the opposite job. 今日は寒いですね。 says "it's cold today, isn't it". The sentence is the same and the tail is different.

か says "tell me". ね says "we both know this, don't we". It does not ask for information. It asks for a nod. That makes it the smallest way to be friendly in Japanese: you say what is in front of you both, and the other person says it back.

You can now comment on the weather, the food or the room, and the comment invites an answer. Nobody needs to be told anything.`,
      nuance: 'ね only works for things the listener can also see or feel. About something only you could know, it sounds strange, because there is nothing for them to agree with. With a rising voice it checks a fact; with a falling voice it shares.',
      buildsOn: 'ka-question',
      bridge: 'か at the end asks because you don\'t know. ね at the end shares what you both can see, and invites a nod.',
      before: { t: '今日は寒いですか。', r: 'きょう わ さむい です か。', e: 'Is it cold today?' },
      after: { t: '今日は寒いですね。', r: 'きょう わ さむい です ね。', e: 'It is cold today, isn\'t it.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Statement + ね', example: '今日は寒いですね。' }
      ],
      examples: [
        { t: '今日は寒いですね。', r: 'きょう わ さむい です ね。', e: 'It is cold today, isn\'t it.' },
        { t: 'いい天気ですね。', r: 'いい てんき です ね。', e: 'Lovely weather, isn\'t it.' },
        { t: 'この店は安いですね。', r: 'この みせ わ やすい です ね。', e: 'This shop is cheap, isn\'t it.' },
        { t: 'この部屋はきれいですね。', r: 'この へや わ きれい です ね。', e: 'This room is clean, isn\'t it.' }
      ],
      mistakes: [
        { wrong: 'この部屋はきれいですか。(to a friend, when you can see it is)', right: 'この部屋はきれいですね。', why: 'か asks because you do not know. When you can both see it, ね shares it.' }
      ],
      patterns: ['ね']
    },
    {
      slug: 'sou-desu-ne',
      title: 'そうですね',
      pattern: 'そうですね',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Yes, isn\'t it" or "well, let me see".',
      explanation: `A stranger at the bus stop says 今日は寒いですね。 It is a nod waiting to happen, and you want to give it. Saying そうですか would sound as if she had told you something new.

You know そうですか from chapter 2: it takes in news, "I see". You also know ね, which shares what you both see. Put them together and swap the tail: **そうですね**. The words are the same as before, but ね has replaced か. Where か takes something in, ね agrees: "yes, it is, isn't it".

The same phrase has a second use. If someone asks you something and you need a moment, you can say そうですね… and stretch it out. It does not mean you agree. It means "let me think".

Now you can answer a ね with a ね, and a comment becomes a small conversation. Between そうですか and そうですね you can react to almost anything.`,
      nuance: 'Said with a long, falling そうですね…, it buys time and often leads to a hesitation or a polite no. Said short and bright, it agrees. Listen for the length.',
      buildsOn: 'sou-desu-ka',
      bridge: 'そうですか takes in news: "I see". そうですね agrees: "yes, isn\'t it". Drawn out, it also buys time to think.',
      before: { t: 'そうですか。', r: 'そう です か。', e: 'Oh, I see.' },
      after: { t: 'そうですね。', r: 'そう です ね。', e: 'Yes, isn\'t it.' },
      formations: [
        { attachesTo: 'set-phrase', rule: 'そう + です + ね', example: 'そうですね。' }
      ],
      examples: [
        { t: '今日は寒いですね。そうですね。', r: 'きょう わ さむい です ね。 そう です ね。', e: 'It is cold today. Yes, it is.' },
        { t: 'この店は安いですね。そうですね。', r: 'この みせ わ やすい です ね。 そう です ね。', e: 'This shop is cheap. Yes, it is.' },
        { t: '今、何時ですか。そうですね。三時ごろです。', r: 'いま、 なん じ です か。 そう です ね。 さんじ ごろ です。', e: 'What time is it now? Let me see. It is about three.' },
        { t: 'いい天気ですね。そうですね。', r: 'いい てんき です ね。 そう です ね。', e: 'Lovely weather. Yes, isn\'t it.' }
      ],
      mistakes: [
        { wrong: 'いい天気ですね。そうですか。', right: 'いい天気ですね。そうですね。', why: 'そうですか takes in news. To agree with something you can both see, say そうですね.' }
      ],
      patterns: ['そうですね']
    },
    {
      slug: 'yo-particle',
      title: 'よ',
      pattern: 'Sentence + よ',
      category: 'particle',
      register: 'polite',
      meaningShort: 'Tells the listener something they may not know.',
      explanation: `A friend is about to walk past a shop. You know it is cheap, and he does not. You want to tell him, not agree with him.

You know ね, which says "we both know this". The other small word on the end of a sentence goes the opposite way. **よ** says "you may not know this, so I am telling you". この本はおもしろいですね。 means "this book is interesting, isn't it", with the listener looking at it too. この本はおもしろいですよ。 means "this book is interesting, you know".

Both words sit in the same place, at the very end, after です. Only the feeling changes. ね reaches for the listener's nod. よ puts a fact into their hands.

Now you can recommend, warn and correct, always in the same gentle tone. The listener leaves the sentence with something new.`,
      nuance: 'Used too often, よ sounds pushy, because every sentence claims to be news the listener lacked. Keep it for things worth telling, such as a tip or a correction.',
      buildsOn: 'ne-particle',
      bridge: 'ね is for what you both know. よ is for what only you know: you are telling them.',
      before: { t: 'この本はおもしろいですね。', r: 'この ほん わ おもしろい です ね。', e: 'This book is interesting, isn\'t it.' },
      after: { t: 'この本はおもしろいですよ。', r: 'この ほん わ おもしろい です よ。', e: 'This book is interesting, you know.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Statement + よ', example: 'この本はおもしろいですよ。' }
      ],
      examples: [
        { t: 'この店は安いですよ。', r: 'この みせ わ やすい です よ。', e: 'This shop is cheap, you know.' },
        { t: 'あの先生はやさしいですよ。', r: 'あの せんせい わ やさしい です よ。', e: 'That teacher is kind, you know.' },
        { t: '今日は休みですよ。', r: 'きょう わ やすみ です よ。', e: 'Today is a day off, you know.' },
        { t: 'あそこは学校ですよ。', r: 'あそこ わ がっこう です よ。', e: 'That place over there is a school, you know.' }
      ],
      mistakes: [
        { wrong: 'この店は安いですね。(telling a friend who has never been there)', right: 'この店は安いですよ。', why: 'ね expects the listener to agree. For news they do not have, use よ.' }
      ],
      patterns: ['よ']
    },
    {
      slug: 'soshite',
      title: 'そして',
      pattern: 'Sentence。そして、Sentence。',
      category: 'conjunction',
      register: 'polite',
      meaningShort: '"And", "and also": adds a whole sentence.',
      explanation: `You want to say that a shop is cheap and that the food is good. That is two facts, and each one is already a full sentence.

You know と. It joins nouns as equals: パンとコーヒー. It cannot join two sentences, so it cannot help here. What you need is a word that sits at the start of the second sentence and says "add this to what I just said".

That word is **そして**. Finish the first sentence in full, with its です, and start the next one with そして: この店は安いです。そして、おいしいです。 "This place is cheap. And the food is good." The two facts point the same way, and そして ties them together.

You can now give a description longer than one sentence without stopping. A short list of good points is no longer out of reach.`,
      nuance: 'そして is for a second point that goes in the same direction. A comma usually follows it in writing. It joins sentences, not nouns, so it is no replacement for と between words.',
      buildsOn: 'to-and',
      bridge: 'と joins nouns and nothing else. To add a whole sentence, finish the first one and start the next with そして.',
      before: { t: 'パンとコーヒーです。', r: 'ぱん と こーひー です。', e: 'It is bread and coffee.' },
      after: { t: 'この店は安いです。そして、おいしいです。', r: 'この みせ わ やすい です。 そして、 おいしい です。', e: 'This place is cheap. And the food is good.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 + そして、 + Sentence。', example: '安いです。そして、おいしいです。' }
      ],
      examples: [
        { t: 'この店は安いです。そして、おいしいです。', r: 'この みせ わ やすい です。 そして、 おいしい です。', e: 'This place is cheap. And the food is good.' },
        { t: 'この部屋は大きいです。そして、きれいです。', r: 'この へや わ おおきい です。 そして、 きれい です。', e: 'This room is big. And it is clean.' },
        { t: 'あの先生はやさしいです。そして、おもしろいです。', r: 'あの せんせい わ やさしい です。 そして、 おもしろい です。', e: 'That teacher is kind. And he is funny.' },
        { t: 'マリアさんは学生です。そして、ケンさんも学生です。', r: 'まりあ さん わ がくせい です。 そして、 けん さん も がくせい です。', e: 'Maria is a student. And Ken is a student too.' }
      ],
      mistakes: [
        { wrong: 'この店は安いですと、おいしいです。', right: 'この店は安いです。そして、おいしいです。', why: 'と joins nouns only. To add a whole sentence, finish the first and start the next with そして.' }
      ],
      patterns: ['そして']
    },
    {
      slug: 'te-adjective',
      title: '〜くて (joining い-adjectives)',
      pattern: 'い-adj (drop い) + くて',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Joins two い-adjectives in one sentence: "and".',
      explanation: `そして works, but it stops you after every fact. Say three good things about a shop and you have said three sentences, with three です. It sounds like a list being read out.

You know そして, which joins two sentences from outside. The adjective can join from inside instead. Take an い-adjective, drop its final い, and add **くて**: 安い becomes 安くて. The word now leans forward, as if to say "cheap, and...". The next adjective follows, and です goes only at the end: この店は安くて、おいしいです。

It is the same idea as そして, with the joining built into the word. The one adjective that behaves differently on the surface is いい. It becomes よくて, because いい comes from the older form よい.

You can now chain descriptions in one breath. The sentence carries on until the last です.`,
      nuance: 'Both halves must lean the same way. 安くておいしい joins two good points. A good point and a bad one do not sit together with くて, and the next lessons give you words for turning against a sentence.',
      buildsOn: 'soshite',
      bridge: 'そして joins two sentences from outside. くて joins them from inside: い becomes くて and the sentence carries on. いい gives よくて.',
      before: { t: 'この店は安いです。そして、おいしいです。', r: 'この みせ わ やすい です。 そして、 おいしい です。', e: 'This place is cheap. And the food is good.' },
      after: { t: 'この店は安くて、おいしいです。', r: 'この みせ わ やすくて、 おいしい です。', e: 'This place is cheap and the food is good.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective (drop い) + くて', example: '安くて' },
        { attachesTo: 'i-adj-stem', rule: 'いい → よくて', example: 'よくて' }
      ],
      examples: [
        { t: 'この店は安くて、おいしいです。', r: 'この みせ わ やすくて、 おいしい です。', e: 'This place is cheap and the food is good.' },
        { t: 'この部屋は大きくて、新しいです。', r: 'この へや わ おおきくて、 あたらしい です。', e: 'This room is big and new.' },
        { t: 'あの先生はやさしくて、おもしろいです。', r: 'あの せんせい わ やさしくて、 おもしろい です。', e: 'That teacher is kind and funny.' },
        { t: 'この部屋は新しくて、きれいです。', r: 'この へや わ あたらしくて、 きれい です。', e: 'This room is new and clean.' }
      ],
      mistakes: [
        { wrong: 'この店は安いです、おいしいです。', right: 'この店は安くて、おいしいです。', why: 'Two full sentences need そして between them. To join inside one sentence, change い to くて.' },
        { wrong: 'この店は安いくて、おいしいです。', right: 'この店は安くて、おいしいです。', why: 'The い goes away: 安い becomes 安くて, not 安いくて.' }
      ],
      patterns: ['くて']
    },
    {
      slug: 'de-linking',
      title: '〜で (joining な-adjectives and nouns)',
      pattern: 'な-adj / Noun + で',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Joins な-adjectives and nouns in one sentence: "and".',
      explanation: `You can join い-adjectives now. But the shop is clean, not big, and きれい is a な-adjective. Where does くて go?

It does not. くて belongs to い-adjectives. For the rest, the joining shape is **で**. You already know です: it is the word that stands at the end of a noun or a な-adjective. When the sentence has to carry on, です takes its joining shape, which is で. この店はきれいです becomes この店はきれいで、おいしいです。 "This place is clean and the food is good."

Nouns join the same way, because nouns and な-adjectives have always leaned on です in the same way. すずきさんは先生で、マリアさんは学生です。 "Mr Suzuki is a teacher, and Maria is a student." The で here is a joining shape of です, not the particle you will meet later.

Now you can chain any description, whatever the word class. い-adjectives use くて, and everything else uses で.`,
      nuance: 'This で and the particle で (where something happens) look the same but are different words. After a noun or a な-adjective, at the point where the sentence carries on, it is the joining です.',
      buildsOn: 'te-adjective',
      bridge: 'い-adjectives link with くて. な-adjectives and nouns link with で, which is です in its joining shape.',
      before: { t: 'この店は安くて、おいしいです。', r: 'この みせ わ やすくて、 おいしい です。', e: 'This place is cheap and the food is good.' },
      after: { t: 'この店はきれいで、おいしいです。', r: 'この みせ わ きれい で、 おいしい です。', e: 'This place is clean and the food is good.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective + で', example: 'きれいで' },
        { attachesTo: 'noun', rule: 'Noun + で', example: '先生で' }
      ],
      examples: [
        { t: 'この店はきれいで、おいしいです。', r: 'この みせ わ きれい で、 おいしい です。', e: 'This place is clean and the food is good.' },
        { t: 'ケンさんは元気で、おもしろいです。', r: 'けん さん わ げんき で、 おもしろい です。', e: 'Ken is lively and funny.' },
        { t: 'この町はしずかで、きれいです。', r: 'この まち わ しずか で、 きれい です。', e: 'This town is quiet and pretty.' },
        { t: 'すずきさんは先生で、マリアさんは学生です。', r: 'すずき さん わ せんせい で、 まりあ さん わ がくせい です。', e: 'Mr Suzuki is a teacher, and Maria is a student.' }
      ],
      mistakes: [
        { wrong: 'この店はきれいくて、おいしいです。', right: 'この店はきれいで、おいしいです。', why: 'きれい is a な-adjective, so it joins with で. くて is only for い-adjectives.' }
      ],
      patterns: ['で']
    },
    {
      slug: 'demo',
      title: 'でも',
      pattern: 'Sentence。でも、Sentence。',
      category: 'conjunction',
      register: 'polite',
      meaningShort: '"But": starts a sentence that turns against the last.',
      explanation: `You want to say that a shop is expensive, and that you like it anyway. The second fact does not follow the first. It pushes against it.

You know そして, which adds a sentence that points the same way. この店は高いです。そして、せまいです。 says two bad things (dear and cramped). For a sentence that turns round, you need a different word. **でも** starts a new sentence that goes against the one before: この店は高いです。でも、おいしいです。 "This place is expensive. But the food is good."

The shape is the same as そして: finish the first sentence, then open the next one with the joining word. What changed is the direction of the second fact. そして keeps going. でも turns.

Now you can tell the whole truth, the bad and the good. A comma after でも is usual in writing.`,
      nuance: 'でも sits at the start of a sentence in everyday speech, and it is soft enough for any conversation. Keep くて for two points in the same direction, and use でも when the second point turns against the first.',
      buildsOn: 'soshite',
      bridge: 'そして adds a sentence that points the same way. でも starts a sentence that turns against the one before.',
      before: { t: 'この店は高いです。そして、せまいです。', r: 'この みせ わ たかい です。 そして、 せまい です。', e: 'This shop is expensive. And it is cramped.' },
      after: { t: 'この店は高いです。でも、おいしいです。', r: 'この みせ わ たかい です。 でも、 おいしい です。', e: 'This place is expensive. But the food is good.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence。 + でも、 + Sentence。', example: '高いです。でも、おいしいです。' }
      ],
      examples: [
        { t: 'この本は高いです。でも、おもしろいです。', r: 'この ほん わ たかい です。 でも、 おもしろい です。', e: 'This book is expensive. But it is interesting.' },
        { t: 'この店は小さいです。でも、きれいです。', r: 'この みせ わ ちいさい です。 でも、 きれい です。', e: 'This shop is small. But it is clean.' },
        { t: 'きのうは寒かったです。でも、今日は寒くないです。', r: 'きのう わ さむかった です。 でも、 きょう わ さむく ない です。', e: 'It was cold yesterday. But it is not cold today.' },
        { t: '日本語はむずかしいです。でも、おもしろいです。', r: 'にほんご わ むずかしい です。 でも、 おもしろい です。', e: 'Japanese is hard. But it is interesting.' }
      ],
      mistakes: [
        { wrong: 'この店は高いです。そして、おいしいです。(meaning "but")', right: 'この店は高いです。でも、おいしいです。', why: 'そして keeps going in the same direction. When the second fact turns against the first, use でも.' }
      ],
      patterns: ['でも']
    },
    {
      slug: 'ga-but',
      title: '〜が (but)',
      pattern: 'Sentence + が、Sentence',
      category: 'conjunction',
      register: 'polite',
      meaningShort: '"But": joins two sentences without stopping.',
      explanation: `でも is clear, but every time you use it the first sentence has to stop. In a real conversation you want to say "it is expensive but good" without a pause in the middle.

You know でも. It starts a fresh sentence that turns against the last one. **が** does the same job and stays inside one sentence: put it on the end of the first half, straight after です, and carry on. この店は高いですが、おいしいです。 "This place is expensive, but the food is good."

So the full stop and でも have been replaced by one small sound. The first half still ends in です, and が follows it. The second half is as it was.

Now you can turn a sentence around without a gap. が is the usual join in polite speech and in writing. でも is the everyday way to start a new sentence that turns.`,
      nuance: 'Often が only softens: すみませんが… opens a request by trailing off, with no contrast at all. The turn is a courtesy, not an objection. This が is a different word from the が that picks one thing out, which comes in the next chapter.',
      buildsOn: 'demo',
      bridge: 'でも starts a new sentence. が does the same job without stopping: it goes on the end of the first sentence, after です.',
      before: { t: 'この店は高いです。でも、おいしいです。', r: 'この みせ わ たかい です。 でも、 おいしい です。', e: 'This place is expensive. But the food is good.' },
      after: { t: 'この店は高いですが、おいしいです。', r: 'この みせ わ たかい です が、 おいしい です。', e: 'This place is expensive, but the food is good.' },
      formations: [
        { attachesTo: 'sentence', rule: 'Sentence (ending in です) + が、 + Sentence', example: '高いですが、おいしいです。' }
      ],
      examples: [
        { t: 'この本は高いですが、おもしろいです。', r: 'この ほん わ たかい です が、 おもしろい です。', e: 'This book is expensive, but it is interesting.' },
        { t: 'この店は小さいですが、きれいです。', r: 'この みせ わ ちいさい です が、 きれい です。', e: 'This shop is small, but it is clean.' },
        { t: 'この本は新しいですが、安いです。', r: 'この ほん わ あたらしい です が、 やすい です。', e: 'This book is new, but it is cheap.' },
        { t: 'この部屋はせまいですが、きれいです。', r: 'この へや わ せまい です が、 きれい です。', e: 'This room is small, but it is clean.' }
      ],
      mistakes: [
        { wrong: 'この店は高いです。が、おいしいです。', right: 'この店は高いですが、おいしいです。', why: 'This が does not start a sentence. It sits on the end of the first half, with no full stop before it.' },
        { wrong: 'この店は高くて、おいしいです。(meaning "but")', right: 'この店は高いですが、おいしいです。', why: 'くて joins points that lean the same way. To turn against the first half, use が.' }
      ],
      patterns: ['が']
    }
  ]
}

export default chapter
