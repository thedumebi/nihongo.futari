import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 8,
  title: 'Comparing',
  arc: 'You can describe one thing, but you can\'t weigh it against another.',
  lessons: [
    {
      slug: 'yori',
      title: '〜より',
      pattern: 'A は B より + Adjective',
      category: 'particle',
      register: 'polite',
      meaningShort: '"Than": marks the thing you measure against.',
      explanation: `You are in a bookshop with two books in your hands. One costs more than the other, and you want to say so. 高いです says that a book is expensive, but not compared with what.

You know この本は高いです。 English would reach for "more expensive" here, a new form of the adjective. Japanese does not. 高い stays exactly as it is. What you add is a word that names the thing you are measuring against: **より**. この本はあの本より高いです。 "This book is more expensive than that book."

より goes straight after the thing you are measuring against, and the adjective stays at the end, unchanged. The one that loses the comparison carries より. The word order is easy: topic は, the loser より, adjective です.

Now you can compare any two things you can describe. Because the adjective never changes, there is nothing new to memorise with each one.`,
      nuance: 'より marks the same noun as English "than", the thing you measure against. It only comes after that noun, not before it: あの本より, "than that book". Swap the two nouns and the sentence turns upside down.',
      buildsOn: 'i-adjective',
      bridge: 'Japanese adjectives have no "-er" form. The adjective stays as it is, and より marks the thing you are measuring against.',
      before: { t: 'この本は高いです。', r: 'この ほん わ たかい です。', e: 'This book is expensive.' },
      after: { t: 'この本はあの本より高いです。', r: 'この ほん わ あの ほん より たかい です。', e: 'This book is more expensive than that book.' },
      formations: [
        { attachesTo: 'noun', rule: 'A は + B より + adjective + です', example: 'この本はあの本より高いです。' }
      ],
      examples: [
        { t: 'この本はあの本より高いです。', r: 'この ほん わ あの ほん より たかい です。', e: 'This book is more expensive than that book.' },
        { t: '今日はきのうより寒いです。', r: 'きょう わ きのう より さむい です。', e: 'Today is colder than yesterday.' },
        { t: 'この店はあの店より安いです。', r: 'この みせ わ あの みせ より やすい です。', e: 'This shop is cheaper than that shop.' },
        { t: 'この部屋はあの部屋より大きいです。', r: 'この へや わ あの へや より おおきい です。', e: 'This room is bigger than that room.' }
      ],
      mistakes: [
        { wrong: 'この本より、あの本は高いです。(meaning this one is dearer)', right: 'この本はあの本より高いです。', why: 'より goes on the thing you measure against, the loser. The winner is the topic.' }
      ],
      patterns: ['より']
    },
    {
      slug: 'hou-ga',
      title: '〜のほうが',
      pattern: 'B より A のほうが + Adjective',
      category: 'construction',
      register: 'polite',
      meaningShort: '"The X side is more": marks the winner of a comparison.',
      explanation: `Ken is holding two books and says あの本が高いですね. He has it the wrong way round, and you want to point at the winner.

You know より, which marks the loser: あの本より. The winner can take its own marker too. **のほうが** goes after the winner. ほう means "side", so the phrase is "the this-book side". The の joins the noun to ほう as it joins any two nouns, and が picks the winner out, as it did in the last chapter.

Put it together: この本のほうがあの本より高いです。 "This book's side is more expensive than that book." It reads as "this book is the more expensive one". Only は became のほうが. The より-first order is equally natural: あの本よりこの本のほうが高いです。

Now you can say which one wins, and the two markers together make the comparison clear from both ends.`,
      nuance: 'ほう literally means "side" or "direction". Japanese compares by pointing at a side rather than by changing the adjective. The より half is often left out when both speakers know the other candidate.',
      buildsOn: 'yori',
      bridge: 'より marks the loser. のほうが marks the winner. ほう means "side", so it is joined with の, and it takes が because it is the one picked out.',
      before: { t: 'この本はあの本より高いです。', r: 'この ほん わ あの ほん より たかい です。', e: 'This book is more expensive than that book.' },
      after: { t: 'この本のほうがあの本より高いです。', r: 'この ほん の ほう が あの ほん より たかい です。', e: 'This book is the one that is more expensive than that book.' },
      formations: [
        { attachesTo: 'noun', rule: 'A のほうが + B より + adjective + です', example: 'この本のほうがあの本より高いです。' },
        { attachesTo: 'noun', rule: 'B より + A のほうが + adjective + です', example: 'あの本よりこの本のほうが高いです。' }
      ],
      examples: [
        { t: 'あの本よりこの本のほうが高いです。', r: 'あの ほん より この ほん の ほう が たかい です。', e: 'This book is more expensive than that one.' },
        { t: 'コーヒーよりお茶のほうがいいです。', r: 'こーひー より おちゃ の ほう が いい です。', e: 'Tea is better than coffee.' },
        { t: '今日よりきのうのほうが寒かったです。', r: 'きょう より きのう の ほう が さむかった です。', e: 'Yesterday was colder than today.' },
        { t: 'この店よりあの店のほうが安いです。', r: 'この みせ より あの みせ の ほう が やすい です。', e: 'That shop is cheaper than this one.' }
      ],
      mistakes: [
        { wrong: 'この本よりあの本のほうが高いです。(meaning this one is dearer)', right: 'あの本よりこの本のほうが高いです。', why: 'より marks the loser and のほうが marks the winner. Swap them and the sentence flips.' }
      ],
      patterns: ['のほうが']
    },
    {
      slug: 'dochira',
      title: 'どちら / どっち',
      pattern: 'A と B と、どちらが + Adjective',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Which of the two?": asks for the winner.',
      explanation: `You have two books and you do not know which is dearer. You want to ask. 何が高いですか would ask about everything in the world. You want to ask about these two.

You know のほうが, which is the answer: the winner of a comparison. The question that asks for it is **どちら**, "which of the two". List the two candidates with と, as you did for nouns in chapter 3, then add another と before the question: この本とあの本と、どちらが高いですか。 "Of this book and that book, which is more expensive?" The が is the one a question word takes when it is the thing being picked out.

The answer is the sentence from the last lesson: この本のほうが高いです。 The question and the answer fit together, one asking for the winner and the other naming it.

Now you can ask people to choose. In everyday speech, **どっち** is the casual form of どちら, and it means the same.`,
      nuance: 'どちら is also the polite word for "where" and "who", which is why a formal enquiry asks どちらさま rather than だれ. For two options, どちら. For three or more, どれ.',
      buildsOn: 'hou-ga',
      bridge: 'のほうが is the answer. どちらが is the question that asks for it, with both candidates listed by と. どっち is the casual form.',
      before: { t: 'この本のほうが高いです。', r: 'この ほん の ほう が たかい です。', e: 'This book is the more expensive one.' },
      after: { t: 'この本とあの本と、どちらが高いですか。', r: 'この ほん と あの ほん と、 どちら が たかい です か。', e: 'Which is more expensive, this book or that book?' },
      formations: [
        { attachesTo: 'noun', rule: 'A と B と、どちらが + adjective + ですか', example: 'この本とあの本と、どちらが高いですか。' },
        { attachesTo: 'noun', rule: 'A と B と、どっちが + adjective + ですか (casual)', example: 'コーヒーとお茶と、どっちがいいですか。' }
      ],
      examples: [
        { t: 'この本とあの本と、どちらが高いですか。', r: 'この ほん と あの ほん と、 どちら が たかい です か。', e: 'Which is more expensive, this book or that book?' },
        { t: 'コーヒーとお茶と、どちらがいいですか。', r: 'こーひー と おちゃ と、 どちら が いい です か。', e: 'Which is better, coffee or tea?' },
        { t: '今日ときのうと、どちらが寒いですか。', r: 'きょう と きのう と、 どちら が さむい です か。', e: 'Which is colder, today or yesterday?' },
        { t: 'この店とあの店と、どっちが安いですか。', r: 'この みせ と あの みせ と、 どっち が やすい です か。', e: 'Which is cheaper, this shop or that shop?' }
      ],
      mistakes: [
        { wrong: 'この本とあの本と、何が高いですか。', right: 'この本とあの本と、どちらが高いですか。', why: '何 asks about anything. When you have named two candidates, どちら asks which of them.' }
      ],
      patterns: ['どちら', 'どっち']
    },
    {
      slug: 'ichiban',
      title: '一番',
      pattern: 'Noun が + 一番 + Adjective',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"Number one": the most, out of three or more.',
      explanation: `Three books lie on the table, and you want to say which one is the dearest. のほうが picks the winner of two. It does not fit three.

You know のほうが, which goes after the winner. For the top of a group, Japanese uses a different word: **一番**, literally "number one". Put it straight in front of the adjective: この本が一番高いです。 "This book is the most expensive." The winner takes が, as it did in the last lessons, and 一番 sits between that and the adjective.

一番 does not change the adjective. It works as とても did: a word in front, nothing altered. Now you can name the best, the cheapest or the biggest. And a question uses the same word: だれが一番上手ですか。 "Who is the best?"`,
      nuance: 'Japanese has no "-est" ending. 一番 does the job, and it works with any adjective. To name the group, put 〜の中で in front as a fixed phrase: くだものの中で何が一番好きですか。 (くだもの の なか で なに が いちばん すき です か。) "Which fruit do you like best?" When everyone knows the group, it is left out.',
      buildsOn: 'hou-ga',
      bridge: 'のほうが picks the winner of two. With three or more, 一番, "number one", goes in front of the adjective.',
      before: { t: 'この本のほうが高いです。', r: 'この ほん の ほう が たかい です。', e: 'This book is the more expensive one.' },
      after: { t: 'この本が一番高いです。', r: 'この ほん が いちばん たかい です。', e: 'This book is the most expensive.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun が + 一番 + adjective + です', example: 'この本が一番高いです。' }
      ],
      examples: [
        { t: 'この本が一番高いです。', r: 'この ほん が いちばん たかい です。', e: 'This book is the most expensive.' },
        { t: 'この店が一番安いです。', r: 'この みせ が いちばん やすい です。', e: 'This shop is the cheapest.' },
        { t: 'マリアさんは料理が一番上手です。', r: 'まりあ さん わ りょうり が いちばん じょうず です。', e: 'Maria is the best at cooking.' },
        { t: 'だれが一番大きいですか。', r: 'だれ が いちばん おおきい です か。', e: 'Who is the biggest?' }
      ],
      mistakes: [
        { wrong: 'この本のほうが高いです。(of three books)', right: 'この本が一番高いです。', why: 'のほうが is for the winner of two. With three or more, use 一番.' }
      ],
      patterns: ['一番']
    },
    {
      slug: 'motto',
      title: 'もっと',
      pattern: 'もっと + Adjective',
      category: 'adverb',
      register: 'polite',
      meaningShort: '"More": more than what you have just seen.',
      explanation: `You are looking at a book, and it is already expensive. Then you see another one, dearer still. You want to say so without a whole comparison.

You know とても, which turns an adjective up: この本はとても高いです。 It measures against nothing in particular. If you only want to say "very", that is enough. **もっと** is different. It measures against what is already in front of you: more than that.

Put it where とても sat: あの本はもっと高いです。 "That book is even more expensive." Nothing else changes. If you want the comparison named, より can come back too: この本より、あの本はもっと高いです。

Now you can push past a thing you have just said. For a short reaction, もっと is lighter than the full より and のほうが pattern.`,
      nuance: 'In a later chapter you will hear もっと with verbs as well.',
      buildsOn: 'totemo',
      bridge: 'とても measures against nothing in particular. もっと measures against what you have just seen: more than that.',
      before: { t: 'この本はとても高いです。', r: 'この ほん わ とても たかい です。', e: 'This book is very expensive.' },
      after: { t: 'あの本はもっと高いです。', r: 'あの ほん わ もっと たかい です。', e: 'That book is even more expensive.' },
      formations: [
        { attachesTo: 'adjective', rule: 'もっと + adjective + です', example: 'もっと高いです。' }
      ],
      examples: [
        { t: 'あの本はもっと高いです。', r: 'あの ほん わ もっと たかい です。', e: 'That book is even more expensive.' },
        { t: 'この店より、あの店はもっと安いです。', r: 'この みせ より、 あの みせ わ もっと やすい です。', e: 'That shop is even cheaper than this one.' },
        { t: 'きのうはもっと寒かったです。', r: 'きのう わ もっと さむかった です。', e: 'Yesterday was even colder.' },
        { t: 'あの部屋はもっと大きいです。', r: 'あの へや わ もっと おおきい です。', e: 'That room is even bigger.' }
      ],
      mistakes: [
        { wrong: 'あの本はとても高いです。(it is dearer than the one you just saw)', right: 'あの本はもっと高いです。', why: 'とても only turns the adjective up. To say "more than that one", use もっと.' }
      ],
      patterns: ['もっと']
    },
    {
      slug: 'onaji',
      title: '同じ',
      pattern: 'A と B は同じです / 同じ + Noun',
      category: 'expression',
      register: 'polite',
      meaningShort: '"Same": says that two things match.',
      explanation: `You are comparing two books, and neither beats the other. They are the same price. All of the comparisons so far name a winner, and this time there is none.

You know と, which joins two nouns into one topic: この本とあの本は. Add **同じ**, "the same": この本とあの本は同じです。 "This book and that book are the same." The two nouns share one sentence, and 同じ says that they match.

同じ also sits in front of a noun, as an adjective does: 同じ本 is "the same book". And here is the one rule: unlike きれいな本, 同じ takes **no な** and no の. It joins the noun directly.

Now you can say when two things match. The comparisons of this chapter cover "more", "most" and "the same".`,
      nuance: '同じ looks like a な-adjective and does not behave like one: no な before a noun. At the end of a sentence it changes like a noun: 同じじゃありません, 同じでした.',
      buildsOn: 'to-and',
      bridge: 'と puts two nouns side by side. 同じ says that the two match. It joins a noun directly: 同じ本, with no な and no の.',
      before: { t: 'この本とあの本は高いです。', r: 'この ほん と あの ほん わ たかい です。', e: 'This book and that book are expensive.' },
      after: { t: 'この本とあの本は同じです。', r: 'この ほん と あの ほん わ おなじ です。', e: 'This book and that book are the same.' },
      formations: [
        { attachesTo: 'noun', rule: 'A と B は + 同じ + です', example: 'この本とあの本は同じです。' },
        { attachesTo: 'noun', rule: '同じ + Noun (no な, no の)', example: '同じ本' }
      ],
      examples: [
        { t: 'この本とあの本は同じです。', r: 'この ほん と あの ほん わ おなじ です。', e: 'This book and that book are the same.' },
        { t: 'これとそれは同じ本です。', r: 'これ と それ わ おなじ ほん です。', e: 'This and that are the same book.' },
        { t: 'わたしとケンさんは同じ学校です。', r: 'わたし と けん さん わ おなじ がっこう です。', e: 'Ken and I are at the same school.' },
        { t: 'マリアさんとケンさんは先生が同じです。', r: 'まりあ さん と けん さん わ せんせい が おなじ です。', e: 'Maria and Ken have the same teacher.' }
      ],
      mistakes: [
        { wrong: 'これは同じな本です。', right: 'これは同じ本です。', why: '同じ goes straight before a noun, with no な and no の.' }
      ],
      patterns: ['同じ']
    }
  ]
}

export default chapter
