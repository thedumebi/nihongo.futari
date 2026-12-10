import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N5',
  number: 16,
  title: 'How, and how things change',
  arc: 'You can describe things, but not actions, and nothing in your sentences ever changes.',
  lessons: [
    {
      slug: 'adverb-ku',
      title: '〜く (adverbs from い-adjectives)',
      pattern: 'い-adjective (drop い) + く + verb',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Turns an い-adjective into "how": 早い becomes 早く.',
      explanation: `A friend asks when you get up. You do not only get up. You get up early, and you want to say so. Up to now an adjective could only describe a thing: 早い朝, "an early morning". It could not describe an action.

You have met the く shape already, inside 早くないです and 高くて. Drop the final い from an い-adjective and add く, and the adjective turns towards the verb: 早く起きます。 "I get up early." The word still means "early", but now it says how the action is done.

The one irregular adjective follows the pattern in its own way: いい becomes よく, as it did in よくないです. よく分かります。 "I understand well."

Now you can say how you do things: early, big, cheaply, well.`,
      nuance: 'The adverb goes straight in front of the verb it describes. 早く is "early" or "quickly", and the sense depends on the verb. Some words you know already are adverbs, such as とても and もっと. They are not made from adjectives, so they do not need く.',
      buildsOn: 'i-adj-negative',
      bridge: 'You met the く shape inside くない and くて. On its own, く turns the adjective towards a verb: it says how the action is done. いい gives よく.',
      before: { t: '朝は早くないです。', r: 'あさ わ はやく ない です。', e: 'My mornings are not early.' },
      after: { t: '朝、早く起きます。', r: 'あさ、 はやく おきます。', e: 'I get up early in the morning.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective: drop い, add く', example: '早い → 早く' },
        { attachesTo: 'i-adj-stem', rule: 'いい → よく', example: 'よく分かります。' }
      ],
      examples: [
        { t: '朝、早く起きます。', r: 'あさ、 はやく おきます。', e: 'I get up early in the morning.' },
        { t: '大きく書きます。', r: 'おおきく かきます。', e: 'I write big.' },
        { t: 'やすく買いました。', r: 'やすく かいました。', e: 'I bought it cheaply.' },
        { t: 'よく分かります。', r: 'よく わかります。', e: 'I understand well.' }
      ],
      mistakes: [
        { wrong: '早い起きます。', right: '早く起きます。', why: 'The plain 早い describes a noun. In front of a verb it needs く.' },
        { wrong: 'いく分かります。', right: 'よく分かります。', why: 'いい is irregular. It becomes よく, never いく.' }
      ],
      patterns: []
    },
    {
      slug: 'adverb-ni',
      title: '〜に (adverbs from な-adjectives)',
      pattern: 'な-adjective + に + verb',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Turns a な-adjective into "how": しずか becomes しずかに.',
      explanation: `You are in a library, and you want to say that you walk quietly. しずか is a な-adjective, so the く from the last lesson does not fit it.

い-adjectives became adverbs with く. な-adjectives do the same job with **に**. Keep the adjective as it is, and put に after it: しずかに歩きます。 "I walk quietly." This に is new. Treat it as the な-adjective's own adverb ending, the partner of く.

きれいに書きます。 "I write neatly." 元気に話します。 "I talk cheerfully." The adjective does not change. Only に is added.

Now every adjective you know, of either kind, can say how an action is done.`,
      nuance: 'Do not mix the two endings up. い-adjectives take く and な-adjectives take に. きれい ends in い, but it is a な-adjective, so it says きれいに.',
      buildsOn: 'adverb-ku',
      bridge: 'い-adjectives become adverbs with く. な-adjectives do it with に.',
      before: { t: '大きく書きます。', r: 'おおきく かきます。', e: 'I write big.' },
      after: { t: 'きれいに書きます。', r: 'きれい に かきます。', e: 'I write neatly.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective + に', example: 'しずかに歩きます。' }
      ],
      examples: [
        { t: 'しずかに歩きます。', r: 'しずか に あるきます。', e: 'I walk quietly.' },
        { t: 'ケンさんはしずかに食べます。', r: 'けん さん わ しずか に たべます。', e: 'Ken eats quietly.' },
        { t: 'マリアさんはきれいに書きます。', r: 'まりあ さん わ きれい に かきます。', e: 'Maria writes neatly.' },
        { t: 'すずきさんは元気に話します。', r: 'すずき さん わ げんき に はなします。', e: 'Mr Suzuki talks cheerfully.' }
      ],
      mistakes: [
        { wrong: 'しずかく歩きます。', right: 'しずかに歩きます。', why: 'く belongs to い-adjectives. しずか is a な-adjective, so it takes に.' },
        { wrong: 'きれいく書きます。', right: 'きれいに書きます。', why: 'きれい looks like an い-adjective but is a な-adjective. Keep the whole word and add に.' }
      ],
      patterns: []
    },
    {
      slug: 'naru',
      title: '〜くなります',
      pattern: 'い-adjective (drop い) + くなります',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Become: says what something turns into.',
      explanation: `Yesterday was warm. Today the wind is up, and you want to say that it has got cold. So far every sentence you have built says how things are. None says that something has changed.

You know 早く from 早く起きます. It describes how you do something. The same く before **なります** describes what something turns into. 今日はさむいです。 becomes さむくなりました。 "It has got cold." なります is "become", and the adjective in front of it says what it becomes.

The past, なりました, says the change has happened. なります looks ahead: あしたはあつくなります。 "It will get hot tomorrow."

Now you can describe change: getting cold, getting big, getting dark.`,
      nuance: 'Japanese prefers to describe a change as something that happens, with なります. English often says "gets" or "turns". Nobody has to be the cause. The sentence states that things are different now.',
      buildsOn: 'adverb-ku',
      bridge: '早く describes how you do something. The same く before なります describes what something turns into.',
      before: { t: '今日はさむいです。', r: 'きょう わ さむい です。', e: 'It is cold today.' },
      after: { t: '今日はさむくなりました。', r: 'きょう わ さむく なりました。', e: 'It has got cold today.' },
      formations: [
        { attachesTo: 'i-adj-stem', rule: 'い-adjective: drop い, add く + なります', example: 'さむくなります。' }
      ],
      examples: [
        { t: 'さむくなりました。', r: 'さむく なりました。', e: 'It has got cold.' },
        { t: 'ねこが大きくなりました。', r: 'ねこ が おおきく なりました。', e: 'The cat has got big.' },
        { t: 'よるはくらくなります。', r: 'よる わ くらく なります。', e: 'It gets dark at night.' },
        { t: 'あしたはさむくなります。', r: 'あした わ さむく なります。', e: 'It will get cold tomorrow.' }
      ],
      mistakes: [
        { wrong: 'さむいなりました。', right: 'さむくなりました。', why: 'Before なります the adjective needs く, as it does before any verb.' }
      ],
      patterns: ['くなる', 'くなります', 'くなりました', 'くなって']
    },
    {
      slug: 'ni-naru',
      title: '〜になります',
      pattern: 'Noun / な-adjective + になります',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Become: for nouns and な-adjectives.',
      explanation: `You were ill last week. Now you are well again, and you want to say so. 元気 is a な-adjective, so the くなります shape does not fit.

い-adjectives change with くなります. Nouns and な-adjectives change with **になります**. Keep the word as it is, add に, and then なります: 元気になりました。 "I am better now." It is the に of しずかに, now sitting in front of なります.

Nouns work in the same way. ケンさんは先生になりました。 "Ken became a teacher." The noun says what he turned into.

Now you can say that something has become well, or quiet, or a teacher, or anything else you have a noun or an adjective for.`,
      nuance: 'There are two ways to say "become" and they depend on the word in front: い-adjectives take くなります, and nouns and な-adjectives take になります. Learners often mix them up when a な-adjective ends in い, such as きれい.',
      buildsOn: 'naru',
      bridge: 'い-adjectives change with くなります. な-adjectives and nouns change with になります.',
      before: { t: 'さむくなりました。', r: 'さむく なりました。', e: 'It has got cold.' },
      after: { t: '元気になりました。', r: 'げんき に なりました。', e: 'I am better now.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective + に + なります', example: '元気になりました。' },
        { attachesTo: 'noun', rule: 'Noun + に + なります', example: '先生になりました。' }
      ],
      examples: [
        { t: '元気になりました。', r: 'げんき に なりました。', e: 'I am better now.' },
        { t: 'ケンさんは先生になりました。', r: 'けん さん わ せんせい に なりました。', e: 'Ken became a teacher.' },
        { t: '部屋がきれいになりました。', r: 'へや が きれい に なりました。', e: 'The room has become tidy.' },
        { t: 'あしたは雨になります。', r: 'あした わ あめ に なります。', e: 'It will turn to rain tomorrow.' }
      ],
      mistakes: [
        { wrong: 'さむいになりました。', right: 'さむくなりました。', why: 'い-adjectives use く, not に.' },
        { wrong: '先生くなりました。', right: '先生になりました。', why: 'く is only for い-adjectives. A noun takes に.' }
      ],
      patterns: ['になります', 'になりました']
    },
    {
      slug: 'ni-suru',
      title: '〜にします (deciding)',
      pattern: 'Noun + にします',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Decide on: chooses one from a set.',
      explanation: `You are at a café and the waiter is waiting. There are three drinks on the menu, and you have to pick one. You know how to say that something becomes a thing: 先生になります. That is not what you want, because you are not waiting for the drink to become anything.

なります is for what turns out by itself. **します** is for what someone makes so. You know します as "do". With に and a noun it means "make it that one", which is how you choose from a menu: わたしはコーヒーにします。 "I will have coffee." The noun is the thing you pick.

You can use it for any choice: これにします。 "I will take this one." ひるごはんはすしにしました。 "I decided on sushi for lunch."

Now you can choose, as well as describe what happens.`,
      nuance: 'The choice is made by you, and that is the difference from になります. 先生になります is something that comes about. コーヒーにします is something you decide. When someone asks どれにしますか, they want you to pick.',
      buildsOn: 'ni-naru',
      bridge: 'なります is for what turns out by itself. します is for what someone makes so. With a noun, it is how you choose from a menu.',
      before: { t: '先生になります。', r: 'せんせい に なります。', e: 'I will become a teacher.' },
      after: { t: 'わたしはコーヒーにします。', r: 'わたし わ こーひー に します。', e: 'I will have coffee.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + に + します', example: 'コーヒーにします。' }
      ],
      examples: [
        { t: 'わたしはコーヒーにします。', r: 'わたし わ こーひー に します。', e: 'I will have coffee.' },
        { t: 'これにします。', r: 'これ に します。', e: 'I will take this one.' },
        { t: 'ひるごはんはすしにしました。', r: 'ひるごはん わ すし に しました。', e: 'I decided on sushi for lunch.' },
        { t: 'どれにしますか。', r: 'どれ に します か。', e: 'Which one will you have?' }
      ],
      mistakes: [
        { wrong: 'わたしはコーヒーになります。(meaning "I will have coffee")', right: 'わたしはコーヒーにします。', why: 'なります says that you turn into coffee. To choose it, use します.' },
        { wrong: 'コーヒーをします。', right: 'コーヒーにします。', why: 'に marks the thing you pick. を would mean you do something to coffee.' }
      ],
      patterns: ['にします', 'にしました']
    },
    {
      slug: 'mada',
      title: 'まだ',
      pattern: 'まだ + negative / state',
      category: 'adverb',
      register: 'polite',
      meaningShort: 'Not yet, still.',
      explanation: `A friend asks if you have eaten. You have not. So far you can only say it with a bare いいえ, and that answers the wrong thing.

You know もう from the past: もう食べました, "I have already eaten". It says the change has happened. **まだ** says it has not: things are still as they were. In a question, the answer is short: もう食べましたか。 いいえ、まだです。 "Have you eaten yet? No, not yet."

まだ also works in a sentence. まだ行きません。 "I am not going yet." With a verb, that is all it says. Saying that something has not happened needs a form from chapter 18. And it works with a state: まださむいです。 "It is still cold."

Now you can answer "not yet", and say that something is still going on.`,
      nuance: 'まだです is a complete answer, and it is more helpful than いいえ because it says "not yet, but I expect to". With a negative verb, まだ looks forward to the day it will happen. With a state, it says the old state goes on.',
      buildsOn: 'mou',
      bridge: 'もう says the change has happened. まだ says it hasn\'t: things are still as they were. As a short answer, まだです is "not yet".',
      before: { t: 'もう食べましたか。', r: 'もう たべました か。', e: 'Have you eaten already?' },
      after: { t: 'いいえ、まだです。', r: 'いいえ、 まだ です。', e: 'No, not yet.' },
      formations: [
        { attachesTo: 'answer', rule: 'まだ + です', example: 'いいえ、まだです。' },
        { attachesTo: 'verb-masu', rule: 'まだ + ません', example: 'まだ行きません。' },
        { attachesTo: 'adjective', rule: 'まだ + adjective + です', example: 'まださむいです。' }
      ],
      examples: [
        { t: 'いいえ、まだです。', r: 'いいえ、 まだ です。', e: 'No, not yet.' },
        { t: 'まだ行きません。', r: 'まだ いきません。', e: 'I am not going yet.' },
        { t: 'まださむいです。', r: 'まだ さむい です。', e: 'It is still cold.' },
        { t: 'まだ九時です。', r: 'まだ くじ です。', e: 'It is still nine o\'clock.' }
      ],
      mistakes: [
        { wrong: 'いいえ、もうです。', right: 'いいえ、まだです。', why: 'もう says it has already happened. For "not yet", the word is まだ.' },
        { wrong: 'まだ食べました。', right: 'もう食べました。', why: 'まだ goes with something that has not happened. For something done, use もう.' }
      ],
      patterns: ['まだ']
    },
    {
      slug: 'mou-sugu',
      title: 'もうすぐ / これから',
      pattern: 'もうすぐ + verb',
      category: 'adverb',
      register: 'polite',
      meaningShort: 'Soon; from now.',
      explanation: `It is almost spring. The shops are full of flowers, and you want to say that it is nearly here. You can say what has already happened, and what has not happened yet. You cannot yet say that something is about to happen.

You know もう with the past: もう春になりました, "it has already become spring". もう looks back. **もうすぐ** looks the other way: the change is close. もうすぐ春になります。 "It will soon be spring." The verb stays non-past, because the thing has not happened yet.

**これから** is a different word with a similar job: it marks the starting line. It means "from now": これから学校に行きます。 "I am going to school now." It says that this is the moment when the next thing begins.

Now you can say that something is close, and that you are about to start.`,
      nuance: 'もうすぐ is about something near in time, such as a bus about to come. Both are used with a non-past verb, never with the past.',
      buildsOn: 'mou',
      bridge: 'もう with the past is "already". もうすぐ looks the other way: the change is close. これから marks the starting line: "from now".',
      before: { t: 'もう春になりました。', r: 'もう はる に なりました。', e: 'It has already become spring.' },
      after: { t: 'もうすぐ春になります。', r: 'もうすぐ はる に なります。', e: 'It will soon be spring.' },
      formations: [
        { attachesTo: 'verb-masu', rule: 'もうすぐ + ます-form', example: 'もうすぐバスが来ます。' },
        { attachesTo: 'verb-masu', rule: 'これから + ます-form', example: 'これから学校に行きます。' }
      ],
      examples: [
        { t: 'もうすぐ春になります。', r: 'もうすぐ はる に なります。', e: 'It will soon be spring.' },
        { t: 'もうすぐ九時です。', r: 'もうすぐ くじ です。', e: 'It will soon be nine o\'clock.' },
        { t: 'もうすぐバスが来ます。', r: 'もうすぐ ばす が きます。', e: 'The bus will soon come.' },
        { t: 'これから学校に行きます。', r: 'これから がっこう に いきます。', e: 'I am going to school now.' }
      ],
      mistakes: [
        { wrong: 'もうすぐ春になりました。', right: 'もうすぐ春になります。', why: 'もうすぐ looks ahead, so the verb stays non-past.' },
        { wrong: 'これから食べました。', right: 'これから食べます。', why: 'これから looks ahead from now, so the verb is not in the past.' }
      ],
      patterns: ['もうすぐ', 'これから']
    }
  ]
}

export default chapter
