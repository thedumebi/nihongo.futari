import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 17,
  title: 'Shrinking a claim, turning it over',
  arc: 'You can\'t yet say "well, I say that, but", "that doesn\'t follow", "far from it" or "never mind that part".',
  lessons: [
    {
      slug: 'to-ittemo',
      title: '〜といっても',
      pattern: 'Plain form + と言っても',
      category: 'conjunction',
      meaningShort: '"Even if I say so": shrinks a claim down to its real size.',
      explanation: `Someone asks whether you can cook. You can, and you say so. But you do not want them to picture a feast. What you can really make is a few simple dishes. You need a way to say "yes, but do not expect too much", and to say it right after the claim.

You know **ても** from N4: 言っても, "even if I say". It joins a condition to something that does not follow from it. **と言っても** is that て-form pointing at a statement just made: 料理ができると言っても、簡単なものだけだ. "Even if I say I can cook, it is only simple things." The first half is the claim, and the second half cuts it down to its real size.

The pair above starts from a が sentence, because that is how you would have said it before: the claim and its limit, joined by "but". と言っても puts the claim in front, as something you grant, and then takes most of it back.

It follows the plain form. It is common in speech and in writing, and it is often written in kana as といっても. Now you can make a claim and trim it in the same breath.`,
      nuance: 'The second half always plays the claim down: だけ, ほんの, 少し, 程度. It is not "even if" in the sense of a condition: ても alone does that. と言っても is "granted that I say so, it is not as big as it sounds". It is the polite way to be modest.',
      buildsOn: 'n4:temo',
      bridge: 'ても is "even if". と言っても is "even if I say so": it shrinks what was just said down to its real size.',
      before: { t: '料理はできるが、簡単なものだけだ。', r: 'りょうり わ できる が、 かんたんな もの だけ だ。', e: 'I can cook, but only simple things.' },
      after: { t: '料理ができると言っても、簡単なものだけだ。', r: 'りょうり が できる と いって も、 かんたんな もの だけ だ。', e: 'I say I can cook, but it is only simple things.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + と言っても', example: 'できると言っても' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + と言っても', example: '広いと言っても' },
        { attachesTo: 'noun', rule: 'Noun + だ / である + と言っても', example: '休みだと言っても' }
      ],
      examples: [
        { t: '日本に住んでいると言っても、まだ一年だ。', r: 'にほん に すんで いる と いって も、 まだ いちねん だ。', e: 'I say I live in Japan, but it has only been a year.' },
        { t: '英語が話せると言っても、旅行で使う程度です。', r: 'えいご が はなせる と いって も、 りょこう で つかう ていど です。', e: 'I say I can speak English, but only at the level for travelling.' },
        { t: '休みが取れると言っても、二日だけだ。', r: 'やすみ が とれる と いって も、 ふつか だけ だ。', e: 'I can take time off, but it is only two days.' },
        { t: '広い部屋と言っても、六畳ほどです。', r: 'ひろい へや と いって も、 ろくじょう ほど です。', e: 'It is a big room, I say, but only about six mats.' }
      ],
      mistakes: [
        { wrong: '料理ができても、簡単なものだけだ。', right: '料理ができると言っても、簡単なものだけだ。', why: 'できても is "even if I can cook". To grant what you just said and cut it down, put と言って before the も.' },
        { wrong: '料理ができると言っても、毎日自分で作っている。', right: '料理ができると言っても、簡単なものだけだ。', why: 'と言っても must lead to a limit or a downgrade. A second claim that adds to the first does not fit.' }
      ],
      patterns: ['と言っても']
    },
    {
      slug: 'kara-to-itte',
      title: '〜からといって',
      pattern: 'Plain form + からといって〜ない',
      category: 'conjunction',
      meaningShort: '"Just because": it does not follow.',
      explanation: `Ken has lived in Japan for a year, and a friend assumes his Japanese must be excellent. It is not, and you want to say that living in a country does not make a person fluent. The reason is real, but the conclusion people draw from it is wrong.

You know **と言っても** from the last lesson: it takes a claim and shrinks it. Put **から** in front of it and you have a claim about a cause: "even if you say it is because of that". 日本に住んでいるからといって、日本語が上手になるわけではない. "Just because you live in Japan does not mean you get good at Japanese."

The pair above is not the same sentence twice. と言っても trims a claim; からといって blocks a conclusion, so the second half has to change.

The ending is always a negative: わけではない, とは限らない, ない. The pattern exists to block a conclusion that people jump to, so the second half says it does not follow. It follows the plain form, and in speech it is often shortened to からって.

Now you can stop a hasty conclusion in one sentence, and say politely that a reason is not enough.`,
      nuance: 'からといって always needs a negative or a denial in the second half. It is the reverse of ので or から, which pass from a reason to a result. Here the reason is true, but the result is denied: 高いからといって、いい物だとは限らない.',
      buildsOn: 'to-ittemo',
      bridge: 'Put から in front: "even if you say it is because of that". The ending is always a negative: it does not follow.',
      before: { t: '日本に住んでいると言っても、まだ一年だ。', r: 'にほん に すんで いる と いって も、 まだ いちねん だ。', e: 'I say I live in Japan, but it has only been a year.' },
      after: { t: '日本に住んでいるからといって、日本語が上手になるわけではない。', r: 'にほん に すんで いる から と いって、 にほんご が じょうず に なる わけ で わ ない。', e: 'Just because you live in Japan, it does not mean you get good at Japanese.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + からといって', example: '住んでいるからといって' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + からといって', example: '安いからといって' },
        { attachesTo: 'noun', rule: 'Noun + だ + からといって', example: '友だちだからといって' }
      ],
      examples: [
        { t: '安いからといって、すぐ買うべきではない。', r: 'やすい から と いって、 すぐ かう べき で わ ない。', e: 'Just because it is cheap, you should not buy it straight away.' },
        { t: '友だちだからといって、何をしてもいいわけではない。', r: 'ともだち だ から と いって、 なに お して も いい わけ で わ ない。', e: 'Just because we are friends does not mean you can do anything.' },
        { t: '日本人だからといって、漢字がすべて読めるわけではない。', r: 'にほんじん だ から と いって、 かんじ が すべて よめる わけ で わ ない。', e: 'Just because someone is Japanese does not mean they can read every kanji.' },
        { t: '一度失敗したからといって、あきらめる必要はない。', r: 'いちど しっぱい した から と いって、 あきらめる ひつよう わ ない。', e: 'Just because you failed once, there is no need to give up.' }
      ],
      mistakes: [
        { wrong: 'ケンは一年住んでいると言っても、日本語が上手になるわけではない。', right: 'ケンは一年住んでいるからといって、日本語が上手になるわけではない。', why: 'と言っても shrinks a claim. To block a conclusion drawn from a reason, put から in front.' },
        { wrong: '日本に住んでいるからといって、日本語が上手になりました。', right: '日本に住んでいるからといって、日本語が上手になるわけではない。', why: 'からといって must be followed by a negative. To state a plain cause and result, use から or ので.' }
      ],
      patterns: ['からといって']
    },
    {
      slug: 'dokoro-ka',
      title: '〜どころか',
      pattern: 'Plain form / Noun + どころか',
      category: 'conjunction',
      meaningShort: '"Far from": the first idea is thrown out, the truth is further along or opposite.',
      explanation: `A friend asks whether you have been travelling a lot this year. You have not been travelling at all. You have not even had time for a film. If you say 旅行はしていない, you have only answered the first half of the real story, and the truth is much further than that.

You know **ばかりか** from Chapter 6: 彼は漢字ばかりか、ひらがなも書けない. It accepts the first idea and then adds something stronger. **どころか** does something rougher. It throws the first idea out. 彼は漢字どころか、ひらがなも書けない. "Far from kanji, he cannot even write hiragana." The first part is not the point. The second part, which is further along or the opposite, is the truth.

どころか has two uses. One goes further in the same direction: 旅行どころか、映画を見る時間もない. The other goes the other way: 暑いどころか、寒いくらいだ. It follows a plain form or a noun. It is at home in speech and writing alike, and it is always emphatic.

Now you can correct a question by saying the reality is far beyond it, or the exact opposite.`,
      nuance: 'The second half often carries も or さえ: 映画どころか、友だちに会う時間もない. どころか is emphatic and a little blunt. It sets the first idea aside, so do not use it when the first idea is true and you mean to keep it.',
      buildsOn: 'bakari-ka',
      bridge: 'ばかりか accepts A and adds B. どころか throws A out: far from that, the truth is further along, or the opposite.',
      before: { t: '彼は漢字ばかりか、ひらがなも書けない。', r: 'かれ わ かんじ ばかりか、 ひらがな も かけない。', e: 'Not only kanji, he cannot even write hiragana.' },
      after: { t: '彼は漢字どころか、ひらがなも書けない。', r: 'かれ わ かんじ どころか、 ひらがな も かけない。', e: 'Far from kanji, he cannot even write hiragana.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + どころか', example: '旅行どころか' },
        { attachesTo: 'verb-plain', rule: 'Plain verb + どころか', example: '謝るどころか' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + どころか', example: '暑いどころか' }
      ],
      examples: [
        { t: '今年は旅行どころか、映画を見る時間もなかった。', r: 'ことし わ りょこう どころか、 えいが お みる じかん も なかった。', e: 'Far from travelling this year, I did not even have time to see a film.' },
        { t: 'ケンは謝るどころか、笑っていた。', r: 'けん わ あやまる どころか、 わらって いた。', e: 'Far from apologising, Ken was laughing.' },
        { t: '今日は暑いどころか、寒いくらいだ。', r: 'きょう わ あつい どころか、 さむい くらい だ。', e: 'Far from being hot today, it is almost cold.' },
        { t: '彼は日本語どころか、英語も話せない。', r: 'かれ わ にほんご どころか、 えいご も はなせない。', e: 'Far from Japanese, he cannot even speak English.' }
      ],
      mistakes: [
        { wrong: 'この店は安いどころか、味もいい。(it is cheap, and the food is good too)', right: 'この店は安いばかりか、味もいい。', why: 'どころか throws the first idea out. To keep it and add a second point, use ばかりか.' },
        { wrong: '漢字どころか、ひらがなが書けない。', right: '漢字どころか、ひらがなも書けない。', why: 'In the "not even" use, the second half carries も or さえ.' }
      ],
      patterns: ['どころか']
    },
    {
      slug: 'wa-tomokaku',
      title: '〜はともかく',
      pattern: 'Noun + はともかく',
      category: 'expression',
      meaningShort: '"Never mind X": set one thing aside and look at the other.',
      explanation: `You are choosing a restaurant for a group. One place is not famous for its food, but it is cheap. You want to say that the food can wait: the price is what matters here. You need a way to put one point on the shelf without calling it unimportant.

You know **はもちろん** from N3: この店は味はもちろん、値段もいい. It treats the first point as a given and adds a second one. **はともかく** does the opposite with the first point. この店は味はともかく、値段は安い. "Never mind the taste, the price is cheap." The first point is set aside for now. It may be good or bad, but it is not the matter at hand. The second half is what you want to talk about.

The noun before はともかく is the thing left aside. After the comma comes the thing that is judged: 見た目はともかく、味はいい. A noun with は is the most common, and a whole clause with かどうか also works: うまいかどうかはともかく. It is used in speech and writing alike.

Now you can set one point aside politely, and move straight to the one that decides the matter.`,
      nuance: 'はともかく does not say the first point is unimportant, only that it is not being discussed now. It is neutral in tone. For two points that both hold, use はもちろん. For a second point that matters more than the first, use はともかく, and put the main point second.',
      buildsOn: 'n3:wa-mochiron',
      bridge: 'はもちろん: A is a given, and B too. はともかく: leave A aside for now, B is what matters.',
      before: { t: 'この店は味はもちろん、値段もいい。', r: 'この みせ わ あじ わ もちろん、 ねだん も いい。', e: 'The taste goes without saying, and the prices are good too.' },
      after: { t: 'この店は味はともかく、値段は安い。', r: 'この みせ わ あじ わ ともかく、 ねだん わ やすい。', e: 'Never mind the taste, this shop is cheap.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + はともかく', example: '味はともかく' },
        { attachesTo: 'verb-plain', rule: 'Plain form + かどうかはともかく', example: '行くかどうかはともかく' }
      ],
      examples: [
        { t: '見た目はともかく、味はいい。', r: 'みため わ ともかく、 あじ わ いい。', e: 'Never mind how it looks, it tastes good.' },
        { t: '他の人はともかく、私は反対です。', r: 'ほか の ひと わ ともかく、 わたし わ はんたい です。', e: 'Never mind the others, I am against it.' },
        { t: '結果はともかく、最後まで頑張ったことは認めたい。', r: 'けっか わ ともかく、 さいご まで がんばった こと わ みとめたい。', e: 'Whatever the result, I want to give credit for trying to the end.' },
        { t: '休日はともかく、平日の朝は電車が混んでいる。', r: 'きゅうじつ わ ともかく、 へいじつ の あさ わ でんしゃ が こんで いる。', e: 'Never mind the holidays, the trains are crowded on weekday mornings.' }
      ],
      mistakes: [
        { wrong: 'この店は味はともかく、値段もいい。(both are good)', right: 'この店は味はもちろん、値段もいい。', why: 'はともかく leaves the first point aside. When both points hold, use はもちろん.' },
        { wrong: 'この店は味はともかく、値段も安い。', right: 'この店は味はともかく、値段は安い。', why: 'はともかく puts the first point apart, so the second takes は, not も. も would add it to the first.' }
      ],
      patterns: ['ともかく']
    }
  ]
}

export default chapter
