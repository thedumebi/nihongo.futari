import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 3,
  title: 'Making it so',
  arc: 'Things become (なる). You can\'t yet say that you make them so, or that you decide.',
  lessons: [
    {
      slug: 'ku-suru',
      title: '〜くする / 〜にする (make it ...)',
      pattern: 'い-adjective: く + する, な-adjective: に + する',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Make something so: 明るくする, きれいにする.',
      explanation: `The room is dark, and you want to say that you turned the light up. You know how to say that the room became bright: 部屋が明るくなりました. But nobody turned anything on in that sentence. It only describes what happened.

You know なる with く and に, as in 明るくなる and きれいになる. The く and the に stay exactly as they are. Only the verb at the end changes. With なる the change happens by itself. With **する** someone makes it happen, and the thing they change takes を: 部屋が明るくなりました becomes 部屋を明るくしました. "I made the room bright." Notice that が becomes を, because now there is a thing being acted on.

You will recognise にする from コーヒーにします, where it chose a thing. Here the に is the one from きれいになる, and する makes the change. It sounds the same, but the word before it is an adjective, and what it says is "make it so".

Now you can say what you did to something: made it bigger, quieter, cleaner, as well as what became so.`,
      nuance: 'The speaker can be the one who acts, and so can anyone else: ケンさんは音を小さくしました. The structure only needs someone to do it. If nobody is behind the change, use なる.',
      buildsOn: 'n5:naru',
      bridge: 'With なる the change happens by itself. With する someone makes it happen. The く and に are the same ones.',
      before: { t: '部屋が明るくなりました。', r: 'へや が あかるく なりました。', e: 'The room became bright.' },
      after: { t: '部屋を明るくしました。', r: 'へや お あかるく しました。', e: 'I made the room bright.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: い → く + する', example: '明るい → 明るくする' },
        { attachesTo: 'na-adj', rule: 'な-adjective: に + する', example: 'きれい → きれいにする' }
      ],
      examples: [
        { t: 'テレビの音を小さくしました。', r: 'てれび の おと お ちいさく しました。', e: 'I turned the television down.' },
        { t: '部屋をきれいにしました。', r: 'へや お きれい に しました。', e: 'I tidied the room.' },
        { t: 'すみません、音を大きくしてください。', r: 'すみません、 おと お おおきく して ください。', e: 'Excuse me, please turn the sound up.' },
        { t: 'ケンさんは部屋を暗くしました。', r: 'けん さん わ へや お くらく しました。', e: 'Ken made the room dark.' }
      ],
      mistakes: [
        { wrong: '部屋を明るくなりました。(you turned the light on)', right: '部屋を明るくしました。', why: 'なる has no object. When you are the one who acts on the room, use する.' },
        { wrong: '部屋が明るくしました。', right: '部屋を明るくしました。', why: 'The thing you act on takes を. が belongs to なる.' }
      ],
      patterns: ['くしました', 'くします', 'くして']
    },
    {
      slug: 'koto-ni-suru',
      title: '〜ことにする',
      pattern: 'Plain verb + ことにする',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Decide to do something.',
      explanation: `You are planning a trip and a friend asks how you will get there. You have decided: by train. You know how to choose a thing, but you want to say that you decided on an action.

You know コーヒーにします. にします chooses a thing, "I will go with coffee". For an action, you cannot put a verb straight in front of に. Turn the action into a thing first, with こと: 電車で行くこと is "going by train". Now it can take にします, and the sentence says 電車で行くことにします. "I will go by train", "I have decided to go by train".

The past, ことにしました, is the most common form. It reports a decision you have made. The negative goes inside: おさけを飲まないことにしました, "I decided not to drink".

Now you can say what you have decided to do, and what you have decided to give up.`,
      nuance: 'ことにする is a decision that you took yourself. Use it for plans, resolutions and choices. When a decision is made by someone else, the next lesson gives you the other word.',
      buildsOn: 'n5:ni-suru',
      bridge: 'You know コーヒーにします, choosing a thing. To decide on an action instead, turn the action into a thing with こと first.',
      before: { t: 'コーヒーにします。', r: 'こーひー に します。', e: 'I will have coffee.' },
      after: { t: '電車で行くことにします。', r: 'でんしゃ で いく こと に します。', e: 'I will go by train.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことにする', example: '行くことにする' },
        { attachesTo: 'verb-nai', rule: 'Plain negative + ことにする (decide not to)', example: '飲まないことにする' }
      ],
      examples: [
        { t: '毎日、日本語を勉強することにしました。', r: 'まいにち、 にほんご お べんきょう する こと に しました。', e: 'I decided to study Japanese every day.' },
        { t: 'ケンさんはあしたから走ることにしました。', r: 'けん さん わ あした から はしる こと に しました。', e: 'Ken decided to start running from tomorrow.' },
        { t: 'おさけを飲まないことにしました。', r: 'おさけ お のま ない こと に しました。', e: 'I decided not to drink alcohol.' },
        { t: 'あしたは学校を休むことにします。', r: 'あした わ がっこう お やすむ こと に します。', e: 'I will take tomorrow off from school.' }
      ],
      mistakes: [
        { wrong: '電車で行くにします。', right: '電車で行くことにします。', why: 'にします chooses a thing. An action has to become a thing first, with こと.' }
      ],
      patterns: ['ことにします', 'ことにしました']
    },
    {
      slug: 'koto-ni-naru',
      title: '〜ことになる',
      pattern: 'Plain verb + ことになる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'It has been decided, or it turned out that.',
      explanation: `Your company has told you that you are going to work in Tokyo. You did not choose it. You want to say that it has been settled, without making it sound like your own idea.

You know 東京に行くことにしました, "I decided to go to Tokyo". The する in it is the decider, and the decider is you. Change する to なる and you get 東京に行くことになりました. "It has been decided that I will go to Tokyo." Nobody is named as the decider. It was settled by other people or by circumstances, and it has come to you.

This is the same pair you met with 明るくなる and 明るくする at the start of this chapter. なる is a change that happens, and する is something that someone does. With こと in front of it, the pair becomes "I decided" and "it has been decided".

Now you can tell a plan that came from outside, such as a transfer, a rule or an arrangement, and say it neutrally.`,
      nuance: 'ことになる is also a polite way to announce your own plans, since it sounds modest. People say 来月、結婚することになりました even when they chose it.',
      buildsOn: 'koto-ni-suru',
      bridge: 'する: I decided. なる: it has been decided, by other people or by circumstances.',
      before: { t: '東京に行くことにしました。', r: 'とうきょう に いく こと に しました。', e: 'I decided to go to Tokyo.' },
      after: { t: '東京に行くことになりました。', r: 'とうきょう に いく こと に なりました。', e: 'It has been decided that I will go to Tokyo.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ことになる', example: '行くことになる' }
      ],
      examples: [
        { t: '来月、東京に行くことになりました。', r: 'らいげつ、 とうきょう に いく こと に なりました。', e: 'It has been decided that I will go to Tokyo next month.' },
        { t: 'マリアさんは来年、日本に住むことになりました。', r: 'まりあ さん わ らいねん、 にほん に すむ こと に なりました。', e: 'It has been decided that Maria will live in Japan next year.' },
        { t: 'あした、すずきさんと会うことになりました。', r: 'あした、 すずき さん と あう こと に なりました。', e: 'It has been arranged that I will meet Mr Suzuki tomorrow.' },
        { t: 'ケンさんは会社を休むことになりました。', r: 'けん さん わ かいしゃ お やすむ こと に なりました。', e: 'It has been decided that Ken will take time off work.' }
      ],
      mistakes: [
        { wrong: '会社が決めたので、東京に行くことにしました。', right: '会社が決めたので、東京に行くことになりました。', why: 'ことにしました says you decided. The company decided, so the sentence needs ことになりました.' }
      ],
      patterns: ['ことになりました', 'ことになります']
    },
    {
      slug: 'you-ni-suru',
      title: '〜ようにする',
      pattern: 'Plain verb + ようにする',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Make an effort to do or keep doing something.',
      explanation: `Your doctor tells you to eat more vegetables. You do not want to say that you have already changed. You want to say that you will try, and that you will keep trying.

You know 毎日野菜を食べるようになりました, "I have come to eat vegetables every day". It is a change that has arrived. Now swap なる for する, as you did with く and に and with こと, and you have 毎日野菜を食べるようにします. "I will make a point of eating vegetables every day." The change is no longer a fact. It is something you do on purpose.

ようになる: the change arrives. ようにする: you make the effort to keep it so. The ている form turns it into a habit that you keep up: 毎日早く寝るようにしています, "I make sure I go to bed early every day". A negative verb works too: あまいものを食べないようにしています.

Now you can describe the small efforts of daily life: what you try to do, and what you try not to do.`,
      nuance: 'ようにする puts the weight on the effort. 野菜を食べるようにしています is "I make a point of eating vegetables": a habit you work at, not a flat report that you eat them.',
      buildsOn: 'you-ni-naru',
      bridge: 'The する and なる pair once more. ようになる: the change arrives. ようにする: you make the effort to keep it so.',
      before: { t: '毎日野菜を食べるようになりました。', r: 'まいにち やさい お たべる よう に なりました。', e: 'I have come to eat vegetables every day.' },
      after: { t: '毎日野菜を食べるようにします。', r: 'まいにち やさい お たべる よう に します。', e: 'I will make a point of eating vegetables every day.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ようにする', example: '食べるようにする' },
        { attachesTo: 'verb-nai', rule: 'Plain negative + ようにする (make a point of not)', example: '食べないようにする' }
      ],
      examples: [
        { t: '毎日、早く寝るようにしています。', r: 'まいにち、 はやく ねる よう に して います。', e: 'I make a point of going to bed early every day.' },
        { t: 'あしたは、早く来るようにします。', r: 'あした わ、 はやく くる よう に します。', e: 'I will make sure I come early tomorrow.' },
        { t: 'あまいものを食べないようにしています。', r: 'あまい もの お たべ ない よう に して います。', e: 'I try not to eat sweet things.' },
        { t: 'マリアさんは毎日、日本語で話すようにしています。', r: 'まりあ さん わ まいにち、 にほんご で はなす よう に して います。', e: 'Maria makes a point of speaking Japanese every day.' }
      ],
      mistakes: [
        { wrong: '毎日野菜を食べるようになります。(you mean you will make an effort)', right: '毎日野菜を食べるようにします。', why: 'なる says the change arrives by itself. For an effort you make, use する.' }
      ],
      patterns: ['ようにします', 'ようにして']
    }
  ]
}

export default chapter
