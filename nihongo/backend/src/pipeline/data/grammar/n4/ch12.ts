import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 12,
  title: 'If and whenever',
  arc: 'たら covers one occasion. You can\'t yet state a law of nature, set a general condition, or answer "if that\'s the case".',
  lessons: [
    {
      slug: 'to-conditional',
      title: '〜と (whenever)',
      pattern: 'Plain form + と + result',
      category: 'conjunction',
      meaningShort: '"Whenever A, B follows": a result that comes by itself.',
      explanation: `You are explaining how a thing works. Every time spring comes, the flowers open. That is not one occasion, and it is not a plan. It is how the world goes, and you want to say so.

You know 春になったら、花見をします. たら looks at one occasion: once spring has come, this is what I will do. It is a good tool for plans, and for anything you decide. But a law of nature, a machine or a set of directions is not about one occasion. For those, drop the たら and put **と** straight after the plain form: 春になると、花がさきます. "When spring comes, the flowers open." Every time.

The second half follows by itself, with nobody deciding it. That is why it cannot be a request, an invitation or an intention. 春になると、花見をしましょう does not work, because someone is choosing. Choose たら for those.

Now you can say how things work: what a button does, what a road leads to, what a season brings.`,
      nuance: 'と follows the plain form. For habits and laws, the first half is usually in the dictionary form. If the second half is a request or an intention, use たら instead.',
      buildsOn: 'n5:tara',
      bridge: 'たら is one occasion: once A has happened. と is every time: A, and B follows by itself. So B cannot be a request, an invitation or an intention.',
      before: { t: '春になったら、花見をします。', r: 'はる に なったら、 はなみ お します。', e: 'When spring comes, I will go to see the blossom.' },
      after: { t: '春になると、花がさきます。', r: 'はる に なる と、 はな が さきます。', e: 'When spring comes, the flowers open.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + と', example: '春になると' },
        { attachesTo: 'i-adjective', rule: 'い-adjective + と', example: '高いと' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + だ + と', example: '雨だと' }
      ],
      examples: [
        { t: '春になると、花がさきます。', r: 'はる に なる と、 はな が さきます。', e: 'When spring comes, the flowers open.' },
        { t: 'このドアは押すと、開きます。', r: 'この どあ わ おす と、 あきます。', e: 'When you push this door, it opens.' },
        { t: '右に曲がると、駅があります。', r: 'みぎ に まがる と、 えき が あります。', e: 'If you turn right, there is a station.' },
        { t: '夜になると、さむくなります。', r: 'よる に なる と、 さむく なります。', e: 'When night comes, it gets cold.' },
        { t: '晴れると、山が見えます。', r: 'はれる と、 やま が みえます。', e: 'When it is clear, you can see the mountains.' }
      ],
      mistakes: [
        { wrong: '駅に着くと、電話してください。(you are asking a friend to call)', right: '駅に着いたら、電話してください。', why: 'と reports what follows by itself, so no request can come after it. For a request, use たら.' }
      ],
      patterns: []
    },
    {
      slug: 'ba-conditional',
      title: '〜ば (verbs)',
      pattern: 'Verb + ば (え row + ば, る-verbs + れば)',
      category: 'conjunction',
      meaningShort: '"If" with verbs: the condition B needs.',
      explanation: `You are showing a visitor the way in. The door opens if you push it, and you want to say what it takes, not only what happens.

You know このドアは押すと、開きます. と reports what follows automatically. Now name the condition itself: "if you push it, then, and only then". That is **ば**. The first half is the thing B needs, and ば marks it: このドアは押せば、開きます.

To build it, slide the last sound of an う-verb to the え row and add ば: 押す becomes 押せば, 飲む becomes 飲めば, 行く becomes 行けば. A る-verb drops る and takes れば: 起きる becomes 起きれば. The two irregular verbs go their own way: する becomes すれば, and 来る becomes 来れば (くれば). The え row will feel familiar from the potential form, and it is the same sound at work.

You can now say what it takes to get something: if you do this, that will follow.`,
      nuance: 'With a verb that does an action before ば, the second half is usually a state or something that follows on, not a request or your own intention. The exact limits are debated even by teachers, so keep to simple sentences such as the ones here.',
      buildsOn: 'to-conditional',
      bridge: 'と reports what follows automatically. ば names the condition that B needs: "provided that". Slide to the え row and add ば.',
      before: { t: 'このドアは押すと、開きます。', r: 'この どあ わ おす と、 あきます。', e: 'When you push this door, it opens.' },
      after: { t: 'このドアは押せば、開きます。', r: 'この どあ わ おせば、 あきます。', e: 'If you push this door, it opens.' },
      formations: [
        { attachesTo: 'verb-u', rule: 'う-verb: last sound to the え row + ば', example: '押す → 押せば' },
        { attachesTo: 'verb-ru', rule: 'る-verb: る → れば', example: '起きる → 起きれば' },
        { attachesTo: 'verb-irregular', rule: 'する → すれば, 来る → 来れば', example: 'すれば' }
      ],
      examples: [
        { t: 'この薬を飲めば、よくなります。', r: 'この くすり お のめば、 よく なります。', e: 'If you take this medicine, you will get better.' },
        { t: '走れば、間に合います。', r: 'はしれば、 まにあいます。', e: 'If you run, you will be in time.' },
        { t: 'この道を行けば、駅があります。', r: 'この みち お いけば、 えき が あります。', e: 'If you go along this road, there is a station.' },
        { t: '練習すれば、上手になります。', r: 'れんしゅう すれば、 じょうず に なります。', e: 'If you practise, you will get good.' }
      ],
      mistakes: [
        { wrong: '早く起きるば、間に合います。', right: '早く起きれば、間に合います。', why: 'と sits after the dictionary form, but ば does not. A る-verb drops る and takes れば.' },
        { wrong: '勉強しれば、分かります。', right: '勉強すれば、分かります。', why: 'する is irregular: すれば.' }
      ],
      patterns: ['押せば', '行けば', '飲めば', '走れば', 'すれば', '起きれば']
    },
    {
      slug: 'ba-adjective',
      title: '〜ければ / 〜なら (adjectives and nouns)',
      pattern: 'い-adjective: い → ければ / Noun, な-adjective + なら',
      category: 'conjunction',
      meaningShort: '"If" for adjectives and nouns.',
      explanation: `You are in a shop and the price is the whole question. You want to say "if it is cheap, I will buy it". The verb ば you have only works on verbs.

You know 飲めば, where the え row did the work. An い-adjective has no such row, but it does end in い, and the same trick works at the end: swap い for **ければ**. 安い becomes 安ければ, おいしい becomes おいしければ. いい is the odd one, and becomes よければ, just as it does in よくない.

Nouns and な-adjectives lean on だ, and the ば-form of だ is **なら**: しずかなら, 雨なら, 学生なら. Do not add だ before it. なら follows the bare noun or the bare な-adjective: "if it is X".

Now every kind of word can sit in the "if" slot. That includes よければ, a phrase you will hear whenever someone offers you something politely.`,
      nuance: 'よければ is the polite offer: よければ、どうぞ. It means "if you like". The なら of this lesson sits directly after a noun. You will meet a second use of なら after a whole sentence soon.',
      buildsOn: 'ba-conditional',
      bridge: 'い-adjectives swap い for ければ, and いい becomes よければ. な-adjectives and nouns take なら.',
      before: { t: 'この薬を飲めば、よくなります。', r: 'この くすり お のめば、 よく なります。', e: 'If you take this medicine, you will get better.' },
      after: { t: '安ければ、買います。', r: 'やすければ、 かいます。', e: 'If it is cheap, I will buy it.' },
      formations: [
        { attachesTo: 'i-adjective', rule: 'い-adjective: い → ければ (いい → よければ)', example: '安い → 安ければ' },
        { attachesTo: 'na-adjective', rule: 'な-adjective + なら', example: 'しずかなら' },
        { attachesTo: 'noun', rule: 'Noun + なら', example: '雨なら' }
      ],
      examples: [
        { t: 'おいしければ、また来ます。', r: 'おいしければ、 また きます。', e: 'If it is good, I will come again.' },
        { t: 'よければ、いっしょに行きましょう。', r: 'よければ、 いっしょ に いきましょう。', e: 'If you like, let\'s go together.' },
        { t: 'あした休みなら、手伝ってください。', r: 'あした やすみ なら、 てつだって ください。', e: 'If you are off tomorrow, please help me.' },
        { t: 'あした雨なら、行きません。', r: 'あした あめ なら、 いきません。', e: 'If it rains tomorrow, I will not go.' },
        { t: '明日なら、大丈夫です。', r: 'あした なら、 だいじょうぶ です。', e: 'If it is tomorrow, that is fine.' }
      ],
      mistakes: [
        { wrong: '安いば、買います。', right: '安ければ、買います。', why: 'ば does not sit after い directly. An い-adjective swaps い for ければ.' },
        { wrong: 'いいければ、行きましょう。', right: 'よければ、行きましょう。', why: 'いい becomes よければ, as it becomes よくない.' },
        { wrong: '雨だなら、行きません。', right: '雨なら、行きません。', why: 'なら follows the bare noun, with no だ.' }
      ],
      patterns: ['安ければ', 'おいしければ', 'よければ', 'なら']
    },
    {
      slug: 'nakereba',
      title: '〜なければ',
      pattern: 'Verb + ない stem + なければ / Adjective + くなければ',
      category: 'conjunction',
      meaningShort: '"If not": the ば-form of ない.',
      explanation: `You can say what happens if something is the case. Now you want the opposite: what happens if it is not.

You know 安ければ, "if it is cheap". ない is shaped like an い-adjective, and an い-adjective makes its ば-form by swapping い for ければ. So ない becomes **なければ**: 行かなければ, "if I do not go". 安くなければ, "if it is not cheap". Nouns and な-adjectives, which lean on でない in this slot, become でなければ: 元気でなければ, "if you are not well". In speech, じゃなければ: 元気じゃなければ.

You have been saying this since N5, in なければなりません. You learnt it as one chunk, "I must". Now you can open it up. 行かなければなりません is "if I do not go, it will not do": it is not allowed to not go. The ば-clause is the "if I do not" half. なりません, "it will not do", is the other half. The chunk was a conditional all along.

Now you can say what happens if something does not happen. The plain form of the chunk, なければならない, follows from it.`,
      nuance: 'なければ on its own works as an ordinary "if not" clause. Nothing about it means "must" until なりません or ならない follows. In speech, the whole second half is often left unsaid.',
      buildsOn: 'ba-adjective',
      bridge: 'ない bends like an い-adjective, so its ば-form is なければ. This is the なければ you have been saying since N5 in なければなりません: "if I don\'t, it won\'t do".',
      before: { t: '安ければ、買います。', r: 'やすければ、 かいます。', e: 'If it is cheap, I will buy it.' },
      after: { t: '安くなければ、買いません。', r: 'やすく なければ、 かいません。', e: 'If it is not cheap, I will not buy it.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'ない-form: ない → なければ', example: '行かない → 行かなければ' },
        { attachesTo: 'i-adjective', rule: 'い-adjective: くなければ', example: '安くなければ' },
        { attachesTo: 'na-adjective', rule: 'Noun / な-adjective + でなければ', example: '元気でなければ' }
      ],
      examples: [
        { t: '安くなければ、買いません。', r: 'やすく なければ、 かいません。', e: 'If it is not cheap, I will not buy it.' },
        { t: '早く行かなければ、間に合いません。', r: 'はやく いかなければ、 まにあいません。', e: 'If we do not go soon, we will not be in time.' },
        { t: '食べなければ、元気になりません。', r: 'たべなければ、 げんき に なりません。', e: 'If you do not eat, you will not get your strength back.' },
        { t: '薬を飲まなければ、治りません。', r: 'くすり お のまなければ、 なおりません。', e: 'If you do not take the medicine, you will not get well.' }
      ],
      mistakes: [
        { wrong: '安いなければ、買いません。', right: '安くなければ、買いません。', why: 'ない attaches to an い-adjective at the く form, as in 安くない. So it is 安くなければ.' }
      ],
      patterns: ['なければ、']
    },
    {
      slug: 'nara-conditional',
      title: '〜なら (if that\'s the case)',
      pattern: 'Plain sentence + なら',
      category: 'conjunction',
      meaningShort: '"If that is so": picks up what was just said.',
      explanation: `A friend says she is going to Kyoto next week. You know the best way to get there, and you want to tell her. Your advice is only worth giving because of what she just said.

You know なら after a noun: 明日なら、大丈夫です. It looked like a plain "if". But なら does more. It also follows a whole plain sentence, and picks up what someone else has just said: 京都に行くなら、バスが便利です. "If you are going to Kyoto, the bus is handy." The first half is not a fresh condition. It is something already on the table, and the second half answers it with advice or a comment.

Because of this, the second half can be about something that comes before the first half in time. If you are going to buy a book, you might say 買うなら、先に聞いてください: ask first. A conditional like たら could not do that, because たら counts from a finished action.

Now you can answer a plan with advice. Join the friend's sentence to a recommendation and you have a polite, natural reply.`,
      nuance: 'なら usually answers what another person has just said, so it rarely begins a conversation. A verb, an い-adjective or a past form can come before it, with no だ: 行くなら, 高いなら, 行ったなら.',
      buildsOn: 'ba-adjective',
      bridge: 'You met なら on nouns. After a whole plain sentence it picks up what was just said and gives advice about it. B may even come before A in time.',
      before: { t: '明日なら、大丈夫です。', r: 'あした なら、 だいじょうぶ です。', e: 'If it is tomorrow, that is fine.' },
      after: { t: '京都に行くなら、バスが便利です。', r: 'きょうと に いく なら、 ばす が べんり です。', e: 'If you are going to Kyoto, the bus is handy.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + なら', example: '行くなら' },
        { attachesTo: 'i-adjective', rule: 'い-adjective + なら', example: '高いなら' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective + なら (no だ)', example: '学生なら' }
      ],
      examples: [
        { t: '京都に行くなら、バスが便利です。', r: 'きょうと に いく なら、 ばす が べんり です。', e: 'If you are going to Kyoto, the bus is handy.' },
        { t: 'ケーキを買うなら、この店がいいですよ。', r: 'けーき お かう なら、 この みせ が いい です よ。', e: 'If you are buying cake, this shop is good.' },
        { t: '日本に行くなら、ひらがなを勉強したほうがいいですよ。', r: 'にほん に いく なら、 ひらがな お べんきょう した ほう が いい です よ。', e: 'If you are going to Japan, you had better study hiragana.' },
        { t: '安いものがほしいなら、あの店に行きましょう。', r: 'やすい もの が ほしい なら、 あの みせ に いきましょう。', e: 'If you want something cheap, let\'s go to that shop.' }
      ],
      mistakes: [
        { wrong: '京都に行けば、バスが便利です。(a friend just told you she is going to Kyoto)', right: '京都に行くなら、バスが便利です。', why: 'ば sets a condition from nothing. When you pick up what someone has just said, use なら.' },
        { wrong: '学生だなら、安いです。', right: '学生なら、安いです。', why: 'なら follows a bare noun, with no だ.' }
      ],
      patterns: []
    },
    {
      slug: 'ba-yokatta',
      title: '〜ばよかった',
      pattern: 'Verb + ば + よかった',
      category: 'expression',
      meaningShort: '"I should have": a regret.',
      explanation: `You overslept, and missed your train. You are standing on the platform, and what you feel is not "I will be late". It is "if only I had got up earlier".

You know 早く起きれば、間に合います. "If you get up early, you will be in time." Now add the thing you want to say about a past that cannot be changed. Put **よかった** after the ば clause and you have 早く起きればよかった: "it would have been good, if I had got up early". The thing you did not do sits in the ば half. The よかった says how you feel about it now.

Because the ば is used here to name something you did not do, the sentence is a regret. If you wish you had not done something, use the ない form you know: たくさん食べなければよかった, "I should not have eaten so much".

Now you can say "I should have" and "I should not have". Add です for politeness, or stop at よかった with friends.`,
      nuance: 'About yourself it is regret. Said about what the listener did, the same sentence is a mild criticism: "you should have asked Ken". Keep it for yourself until you know the person well.',
      buildsOn: 'ba-conditional',
      bridge: 'A ば condition followed by よかった: "it would have been good if". This is how you say you regret something.',
      before: { t: '早く起きれば、間に合います。', r: 'はやく おきれば、 まにあいます。', e: 'If you get up early, you will be in time.' },
      after: { t: '早く起きればよかったです。', r: 'はやく おきれば よかった です。', e: 'I should have got up early.' },
      formations: [
        { attachesTo: 'verb-ba', rule: 'Verb ば-form + よかった', example: '起きればよかった' },
        { attachesTo: 'verb-nakereba', rule: 'Verb なければ + よかった (should not have)', example: '食べなければよかった' }
      ],
      examples: [
        { t: '早く起きればよかった。', r: 'はやく おきれば よかった。', e: 'I should have got up early.' },
        { t: 'もっと勉強すればよかったです。', r: 'もっと べんきょう すれば よかった です。', e: 'I should have studied more.' },
        { t: 'ケンさんに聞けばよかった。', r: 'けん さん に きけば よかった。', e: 'I should have asked Ken.' },
        { t: 'たくさん食べなければよかった。', r: 'たくさん たべなければ よかった。', e: 'I should not have eaten so much.' }
      ],
      mistakes: [
        { wrong: 'あした、早く起きればよかったです。(you are planning tomorrow)', right: 'あした、早く起きれば、間に合います。', why: 'よかった looks back. It regrets what has already happened, so it cannot talk about tomorrow.' },
        { wrong: '食べないばよかった。', right: '食べなければよかった。', why: 'The ば-form of ない is なければ.' }
      ],
      patterns: ['ばよかった', 'ば よかった']
    },
    {
      slug: 'to-ii',
      title: '〜といい (hoping)',
      pattern: 'Plain form + といい',
      category: 'expression',
      meaningShort: '"I hope that": a condition turned into a wish.',
      explanation: `You are planning a trip to the hills for tomorrow. You cannot control the weather, but you very much want it to be fine, and you want to say so.

You know 晴れると、山が見えます, "when it is clear, you can see the mountains". The first half is a condition, and the second half says what follows. Now keep the condition and put いい after it. Instead of what follows, the second half now says "that would be good": 晴れるといい. With です and a small ね, 明日、晴れるといいですね. "I hope it is fine tomorrow."

You are not describing what happens. You are naming a condition and calling it a good one. That is a hope. たら and ば work in the same slot: 友だちが来たらいいですね, "I hope my friend comes". With ば, and with someone listening, the sentence can turn to advice: どうすればいいですか, "what should I do?"

Now you can wish well, for a friend, for the weather, for tomorrow.`,
      nuance: 'The hope is usually about something you cannot decide for yourself. ばいい, with a question word, asks for advice: どうすればいいですか. Said to someone, 早く行けばいい is "you only need to go early".',
      buildsOn: 'to-conditional',
      bridge: '"If A, good." Put いい after と and the condition becomes a hope. たらいい and ばいい work the same way.',
      before: { t: '晴れると、山が見えます。', r: 'はれる と、 やま が みえます。', e: 'When it is clear, you can see the mountains.' },
      after: { t: '明日、晴れるといいですね。', r: 'あした、 はれる と いい です ね。', e: 'I hope it is fine tomorrow.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain form + といい', example: '晴れるといい' },
        { attachesTo: 'verb-ta', rule: 'た-form + ら + いい', example: '来たらいい' },
        { attachesTo: 'verb-ba', rule: 'ば-form + いい', example: '行けばいい' }
      ],
      examples: [
        { t: '明日、晴れるといいですね。', r: 'あした、 はれる と いい です ね。', e: 'I hope it is fine tomorrow.' },
        { t: '早く春になるといいですね。', r: 'はやく はる に なる と いい です ね。', e: 'I hope spring comes soon.' },
        { t: 'マリアさんが来たらいいですね。', r: 'まりあ さん が きたら いい です ね。', e: 'I hope Maria comes.' },
        { t: 'この問題はどうすればいいですか。', r: 'この もんだい わ どう すれば いい です か。', e: 'What should I do about this problem?' }
      ],
      mistakes: [
        { wrong: '明日、晴れると山が見えます。(you are only hoping it clears)', right: '明日、晴れるといいですね。', why: 'と plus a verb states what follows by itself. To hope, put いい after と.' }
      ],
      patterns: []
    },
    {
      slug: 'tara-dou',
      title: '〜たらどうですか',
      pattern: 'Verb-た + ら + どうですか',
      category: 'expression',
      meaningShort: '"Why not ...?": a suggestion.',
      explanation: `A friend has had a cough for a week. You know what she should do, and you want to say so without bossing her about.

You know 薬を飲んだら、治ります, "if you take the medicine, you will get better". たら looks at one occasion where something has already been done. Now take away the result and ask about it instead. どうですか asks "how is it?". Join them: 薬を飲んだらどうですか. "How would it be if you took the medicine?" The question is a polite way to hand over your idea. She can say yes, or no, and nobody is pushed.

Friends drop the polite end: 薬を飲んだらどう？ The form is the same, with the voice rising at the end.

You can now make a gentle suggestion. Said to a friend or a colleague, it is the Japanese way of "why don't you".`,
      nuance: 'たらどうですか is a suggestion, so it fits a friend or a colleague. To a teacher or a customer, any suggestion can sound pushy, and たほうがいい is firmer still. With people above you, offer help instead: 薬を持ってきましょうか.',
      buildsOn: 'n5:tara',
      bridge: 'Ask how it would be if someone did A, and you have made a suggestion.',
      before: { t: '薬を飲んだら、治ります。', r: 'くすり お のんだら、 なおります。', e: 'If you take the medicine, you will get well.' },
      after: { t: '薬を飲んだらどうですか。', r: 'くすり お のんだら どう です か。', e: 'Why don\'t you take some medicine?' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ら + どうですか', example: '休んだらどうですか' }
      ],
      examples: [
        { t: 'ちょっと休んだらどうですか。', r: 'ちょっと やすんだら どう です か。', e: 'Why don\'t you rest for a bit?' },
        { t: '医者に行ったらどうですか。', r: 'いしゃ に いったら どう です か。', e: 'Why don\'t you go to the doctor?' },
        { t: 'ケンさんに聞いたらどうですか。', r: 'けん さん に きいたら どう です か。', e: 'Why don\'t you ask Ken?' },
        { t: 'もっとゆっくり話したらどう？', r: 'もっと ゆっくり はなしたら どう？', e: 'Why don\'t you speak more slowly?' }
      ],
      mistakes: [
        { wrong: 'ちょっと休むとどうですか。(you are suggesting a rest)', right: 'ちょっと休んだらどうですか。', why: 'と reports what follows by itself and cannot carry a suggestion. A suggestion needs たら.' }
      ],
      patterns: ['たらどう']
    },
    {
      slug: 'tara-discovery',
      title: '〜たら (when I did, I found)',
      pattern: 'Verb-た + ら + a past result',
      category: 'conjunction',
      meaningShort: '"When I did A, I found B": a discovery.',
      explanation: `You come home and the lights are on, but nobody is there. You want to tell the story: you went home, and you found something.

You know 家に帰ったら、電話します. "When I get home, I will call." The second half is a plan, and it is in your hands. Now put the second half in the past, and make it something you did not decide: だれもいませんでした. 家に帰ったら、だれもいませんでした. "When I got home, nobody was there." The たら is no longer "if". It is "when I did A, I found B".

The two halves have a gap in them. A happens because of you, and B was waiting for you, without your choosing it. So B is usually a thing you noticed: someone was there, something was missing, the weather had changed. You are telling the story of a discovery.

Now you can tell what you found when you opened a door, looked out of a window, or got home.`,
      nuance: 'In a discovery sentence, B is never something you chose to do. With a past act you chose, use て instead: 家に帰って、ごはんを作りました. For a plan in the future, たら still carries its normal meaning.',
      buildsOn: 'n5:tara',
      bridge: 'When B is in the past, たら is no longer "if". It is "when I did A, I found B", and B is something you did not control.',
      before: { t: '家に帰ったら、電話します。', r: 'いえ に かえったら、 でんわ します。', e: 'When I get home, I will phone.' },
      after: { t: '家に帰ったら、だれもいませんでした。', r: 'いえ に かえったら、 だれ も いませんでした。', e: 'When I got home, nobody was there.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た-form + ら + something found (past)', example: '開けたら、ねこがいました' }
      ],
      examples: [
        { t: 'ドアを開けたら、ねこがいました。', r: 'どあ お あけたら、 ねこ が いました。', e: 'When I opened the door, there was a cat.' },
        { t: '朝、起きたら、雪が降っていました。', r: 'あさ、 おきたら、 ゆき が ふって いました。', e: 'When I got up in the morning, it was snowing.' },
        { t: 'かばんを開けたら、さいふがありませんでした。', r: 'かばん お あけたら、 さいふ が ありませんでした。', e: 'When I opened my bag, my wallet was not there.' },
        { t: '駅に行ったら、電車はもう出ていました。', r: 'えき に いったら、 でんしゃ わ もう でて いました。', e: 'When I went to the station, the train had already left.' }
      ],
      mistakes: [
        { wrong: '家に帰ったら、だれもいません。(telling what you found yesterday)', right: '家に帰ったら、だれもいませんでした。', why: 'A discovery that has already happened is in the past, so the second half is past too.' }
      ],
      patterns: []
    }
  ]
}

export default chapter
