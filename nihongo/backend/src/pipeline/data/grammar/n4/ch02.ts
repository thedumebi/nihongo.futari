import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 2,
  title: 'Sentences as things',
  arc: 'You can like a thing (すしが好きです), but you can\'t yet like doing something.',
  lessons: [
    {
      slug: 'nominalise-no',
      title: '〜の (an action as a thing)',
      pattern: 'Plain verb + の',
      category: 'construction',
      register: 'polite',
      meaningShort: 'の turns an action into a thing: "doing it".',
      explanation: `A friend asks what you like. You like running, and you want to say so. 好きです is ready, and it takes a thing: すしが好きです. But running is not a thing. It is an action, and a verb cannot go straight in front of が.

You know the の of 赤いの. In 赤いの, の stands in for a thing: "the red one". The word is already there, so の only has to point back to it. Now put a plain verb in front of の and see what it stands in for: 走るの. It stands in for the whole action, "the running", "running". Now the action is a thing, and it can take が, は or を like any other: 走るのが好きです.

The new piece is not a new particle. It is the same の, stretched from "this kind of thing" to "this action seen as a thing". Whatever comes before の is a plain form, the same one you would use to a friend: 走る, 読む, 見る.

Now you can like, dislike, be good at and be bad at actions, and not only things.`,
      nuance: 'の can be followed by が, は or を, and the verb before it can be in any plain form: 走るの, 走ったの, 走らないの. In casual speech this の also ends questions, which is a different job.',
      buildsOn: 'n5:no-pronoun',
      bridge: 'In 赤いの, の stands in for a thing. Put a plain verb before it and の stands for the whole action.',
      before: { t: '赤いのが好きです。', r: 'あかい の が すき です。', e: 'I like the red one.' },
      after: { t: '走るのが好きです。', r: 'はしる の が すき です。', e: 'I like running.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + の + が / は / を', example: '走るのが好きです' }
      ],
      examples: [
        { t: '本を読むのが好きです。', r: 'ほん お よむ の が すき です。', e: 'I like reading books.' },
        { t: 'ケンさんは料理するのが上手です。', r: 'けん さん わ りょうり する の が じょうず です。', e: 'Ken is good at cooking.' },
        { t: '朝早く起きるのはむずかしいです。', r: 'あさ はやく おきる の わ むずかしい です。', e: 'Getting up early in the morning is difficult.' },
        { t: '友だちと話すのが楽しいです。', r: 'ともだち と はなす の が たのしい です。', e: 'Talking with friends is fun.' }
      ],
      mistakes: [
        { wrong: '走るが好きです。', right: '走るのが好きです。', why: 'A verb cannot sit in front of が by itself. Put の after it and the action becomes a thing.' },
        { wrong: '本を読みますのが好きです。', right: '本を読むのが好きです。', why: 'The verb before の stays plain. ます goes only at the very end of the sentence.' }
      ],
      patterns: ['るのが', 'むのが', 'すのが', 'るのは']
    },
    {
      slug: 'no-wo-miru',
      title: '〜のを見る / 〜のが聞こえる',
      pattern: 'Plain verb + の + を見る / が聞こえる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'See or hear an action as it happens.',
      explanation: `You are walking home and a bird flies past. You want to say that you saw it fly. 鳥を見ました says you saw a bird. It does not say what the bird was doing.

You know 鳥を見ました, and you know that の turns an action into a thing. A thing is what 見る takes, so the action can go there: 鳥が飛ぶのを見ました. "I saw the bird fly." The bird still has its own が, because it is the one doing the flying, and the whole 鳥が飛ぶの is what you saw.

The same works for hearing, with the verb you learned in the last chapter: となりの部屋で人が歌うのが聞こえます. "I can hear someone singing in the next room." Here the particle is が, as with all 聞こえる sentences.

Now you can say what you saw or heard someone do. Here only の will do. The more abstract word you will meet in a moment does not work for what your own senses catch as it happens.`,
      nuance: 'The verb before の usually stays in the dictionary form, even in a past sentence: 鳥が飛ぶのを見ました. 見ました already sets the time.',
      buildsOn: 'nominalise-no',
      bridge: 'The action wrapped in の can be the thing you see or hear. For what your own senses catch as it happens, only の will do.',
      before: { t: '鳥を見ました。', r: 'とり お みました。', e: 'I saw a bird.' },
      after: { t: '鳥が飛ぶのを見ました。', r: 'とり が とぶ の お みました。', e: 'I saw the bird fly.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Subject + が + plain verb + の + を + 見る', example: '鳥が飛ぶのを見ました。' },
        { attachesTo: 'verb-plain', rule: 'Subject + が + plain verb + の + が + 聞こえる', example: '人が歌うのが聞こえます。' }
      ],
      examples: [
        { t: 'ケンさんが走るのを見ました。', r: 'けん さん が はしる の お みました。', e: 'I saw Ken run.' },
        { t: 'マリアさんがバスに乗るのを見ました。', r: 'まりあ さん が ばす に のる の お みました。', e: 'I saw Maria get on the bus.' },
        { t: 'すずきさんが会社に入るのを見ました。', r: 'すずき さん が かいしゃ に はいる の お みました。', e: 'I saw Mr Suzuki go into the office.' },
        { t: 'となりの部屋で人が歌うのが聞こえます。', r: 'となり の へや で ひと が うたう の が きこえます。', e: 'I can hear someone singing in the next room.' }
      ],
      mistakes: [
        { wrong: '鳥が飛ぶ見ました。', right: '鳥が飛ぶのを見ました。', why: '鳥を見ました means you saw the bird. To say you saw it fly, wrap the action in の and then add を.' }
      ],
      patterns: ['のを見ました', 'のが聞こえます']
    },
    {
      slug: 'nominalise-koto',
      title: '〜こと',
      pattern: 'Plain verb + こと',
      category: 'construction',
      register: 'polite',
      meaningShort: 'こと turns an action into a thing, in a more abstract tone.',
      explanation: `Someone asks what your hobby is. You want to answer with an action, and you try 趣味は走るのです. It does not sound like the answer you wanted. It sounds as if you are explaining something.

You know 走るのが好きです, where の makes the action a thing. There is a second word that does the same job: **こと**. 走ること is "the act of running". You have been saying こと since N5, in 〜ことができます and 〜たことがあります, and you could treat it as part of a fixed chunk. Here it stands on its own, and it means "a matter", "a thing that is done".

こと is the more abstract and a little more formal of the two. It is the one to use before です, to say what something is: 趣味は走ることです. "My hobby is running." の does not work there, because 走るのです is the explanatory のです that you know from N5. And inside set patterns such as ことができる, only こと is allowed.

Now you can state hobbies, jobs, and goals as actions, in the form every textbook uses for them.`,
      nuance: 'In an ordinary sentence the two are often interchangeable: 走るのが好きです and 走ることが好きです both work. Reach for こと when you are defining something, and for の when you are talking about what you see, hear or feel.',
      buildsOn: 'nominalise-no',
      bridge: 'こと does the same job as の in a more abstract tone. Before です, and in set patterns such as ことができる, only こと is allowed.',
      before: { t: '走るのが好きです。', r: 'はしる の が すき です。', e: 'I like running.' },
      after: { t: '趣味は走ることです。', r: 'しゅみ わ はしる こと です。', e: 'My hobby is running.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + こと + です', example: '走ることです' }
      ],
      examples: [
        { t: 'わたしの趣味は映画を見ることです。', r: 'わたし の しゅみ わ えいが お みる こと です。', e: 'My hobby is watching films.' },
        { t: 'ケンさんの趣味は本を読むことです。', r: 'けん さん の しゅみ わ ほん お よむ こと です。', e: 'Ken\'s hobby is reading books.' },
        { t: 'わたしの仕事は日本語を教えることです。', r: 'わたし の しごと わ にほんご お おしえる こと です。', e: 'My job is teaching Japanese.' },
        { t: '大切なのは、毎日勉強することです。', r: 'たいせつ な の わ、 まいにち べんきょう する こと です。', e: 'What matters is studying every day.' }
      ],
      mistakes: [
        { wrong: '趣味は走るのです。(you mean "my hobby is running")', right: '趣味は走ることです。', why: '走るのです is the explaining の. To say what something is, with an action, use こと.' }
      ],
      patterns: ['ことです']
    },
    {
      slug: 'ru-koto-ga-aru',
      title: '〜ことがある (now and then)',
      pattern: 'Plain present verb + ことがある',
      category: 'construction',
      register: 'polite',
      meaningShort: 'It happens from time to time.',
      explanation: `A friend asks whether you take the train home. Mostly you do, but now and then you take a taxi. You need a way to say "it happens sometimes".

You know タクシーで帰ったことがあります. After a past verb, ことがあります says that something has happened at least once: an experience. The part to change is the verb in front of こと. Put the dictionary form there instead, and the sentence looks at the habit, not the record: タクシーで帰ることがあります. "There are times when I take a taxi home."

The pattern is "there is a case of doing it". With たこと it is a case in your past. With ること it is a case that comes round from time to time. Negative verbs work too: 朝ごはんを食べないことがあります, "there are days I skip breakfast".

Now you can talk about what happens only now and then, and not only about what you have tried once.`,
      nuance: 'ときどき often sits in the same sentence: ときどきタクシーで帰ることがあります. ことがある is a milder claim than よく or いつも.',
      buildsOn: 'n5:ta-koto-ga-aru',
      bridge: 'After a past verb, ことがある says it has happened at least once. After a dictionary form, it says it happens from time to time.',
      before: { t: 'タクシーで帰ったことがあります。', r: 'たくしー で かえった こと が あります。', e: 'I have gone home by taxi.' },
      after: { t: 'タクシーで帰ることがあります。', r: 'たくしー で かえる こと が あります。', e: 'I sometimes go home by taxi.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + ことがある (it happens at times)', example: '帰ることがある' },
        { attachesTo: 'verb-nai', rule: 'Negative plain + ことがある (there are times I do not)', example: '食べないことがある' }
      ],
      examples: [
        { t: '朝ごはんを食べないことがあります。', r: 'あさごはん お たべ ない こと が あります。', e: 'There are days when I do not eat breakfast.' },
        { t: 'ここでは雪がふることがあります。', r: 'ここ で わ ゆき が ふる こと が あります。', e: 'It snows here from time to time.' },
        { t: 'ケンさんは夜おそく電話することがあります。', r: 'けん さん わ よる おそく でんわ する こと が あります。', e: 'Ken sometimes phones late at night.' },
        { t: 'マリアさんはバスで学校に行くことがあります。', r: 'まりあ さん わ ばす で がっこう に いく こと が あります。', e: 'Maria sometimes goes to school by bus.' }
      ],
      mistakes: [
        { wrong: '雪がふったことがあります。(it snows now and then in this town)', right: '雪がふることがあります。', why: 'たことがある is an experience you have had. For something that happens from time to time, use the dictionary form.' }
      ],
      patterns: ['ることがあります', 'ないことがあります', 'くことがあります']
    }
  ]
}

export default chapter
