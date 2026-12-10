import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 1,
  title: 'What you can do',
  arc: 'You can say what you do, but "can" still needs the long 〜ことができます.',
  lessons: [
    {
      slug: 'potential-godan',
      title: '書ける (potential, う-verbs)',
      pattern: 'う-verb: last sound moves to the え row + る',
      category: 'construction',
      register: 'polite',
      meaningShort: 'One short verb for "can do": 書く becomes 書ける.',
      explanation: `A friend hands you a pen and a card and asks you to write your name in kanji. You know how to say that you can: 漢字を書くことができます. It is correct, and it is a mouthful. Japanese has a shorter way, and people use it nearly every time.

You have been saying 〜ことができます since N5, with the dictionary form in front. Now change the verb itself instead. For an う-verb, take the last sound and slide it from the う row to the え row, then add る: 書く becomes 書ける, 読む becomes 読める, 飲む becomes 飲める, 話す becomes 話せる, 買う becomes 買える. The new word means "can do it", and it is a verb in its own right, so it takes ます like any other: 書けます, 読めます.

Nothing else in the sentence has to move. 漢字を書くことができます turns into 漢字を書けます, with the を still where it was. The sentence gets shorter, and the meaning stays whole.

Now you can say what you are able to do in one short verb. The next two lessons do the same for the other kinds of verb.`,
      nuance: 'Some verbs that end in る are still う-verbs, such as 帰る, 入る, 走る and 切る, so they slide as well: 帰れる, 入れる, 走れる, 切れる. You met this split in the verb classes at N5.',
      buildsOn: 'n5:dekiru-n5',
      bridge: 'You know 書くことができます. Slide the last sound from the う row to the え row, add る, and one short verb does the whole job.',
      before: { t: '漢字を書くことができます。', r: 'かんじ お かく こと が できます。', e: 'I can write kanji.' },
      after: { t: '漢字を書けます。', r: 'かんじ お かけます。', e: 'I can write kanji.' },
      formations: [
        { attachesTo: 'verb-godan', rule: 'う-verb: last sound to the え row + る', example: '書く → 書ける' },
        { attachesTo: 'verb-godan', rule: 'Polite: え row + ます', example: '飲む → 飲めます' }
      ],
      examples: [
        { t: '日本語の本を読めます。', r: 'にほんご の ほん お よめます。', e: 'I can read Japanese books.' },
        { t: 'ケンさんは日本語を話せます。', r: 'けん さん わ にほんご お はなせます。', e: 'Ken can speak Japanese.' },
        { t: 'ここできっぷを買えます。', r: 'ここ で きっぷ お かえます。', e: 'You can buy a ticket here.' },
        { t: 'マリアさんはおさけを飲めます。', r: 'まりあ さん わ おさけ お のめます。', e: 'Maria can drink alcohol.' }
      ],
      mistakes: [
        { wrong: '漢字を書きます。(you mean you are able to write it)', right: '漢字を書けます。', why: '書きます says you write. To say you can, slide to the え row: 書ける.' },
        { wrong: '日本語を話せることができます。', right: '日本語を話せます。', why: '話せる already means "can". Do not add ことができます on top of it.' }
      ],
      patterns: ['書ける', '書けます', '読める', '読めます', '話せる', '話せます', '買える', '買えます', '飲める', '飲めます']
    },
    {
      slug: 'potential-ichidan',
      title: '食べられる (potential, る-verbs)',
      pattern: 'る-verb: る → られる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The "can" of る-verbs: 食べる becomes 食べられる.',
      explanation: `You are at a Japanese restaurant, and a friend asks whether you can eat sushi. You want to say that you can. 食べる is not an う-verb, so the slide you just learned has nothing to work on.

You know 書ける, made by sliding 書く to the え row. A る-verb has no vowel to slide: the stem 食べ stays as it is, and the る on the end is the part that changes. So swap る for **られる**: 食べる becomes 食べられる, 見る becomes 見られる, 起きる becomes 起きられる. The polite form is 食べられます, and it works like any other ます verb.

Compare 漢字を書けます with すしを食べられます. The idea is the same. Only the verb class decides which way the "can" is made.

Now both big groups of verbs have a short "can". Only the two irregular verbs are left.`,
      nuance: 'In fast speech many people shorten 食べられる to 食べれる. That is a separate lesson, and it is not for exams. Here, keep the full られる.',
      buildsOn: 'potential-godan',
      bridge: 'う-verbs slid a vowel. る-verbs have no vowel to slide, so they swap る for られる.',
      before: { t: '漢字を書けます。', r: 'かんじ お かけます。', e: 'I can write kanji.' },
      after: { t: 'すしを食べられます。', r: 'すし お たべられます。', e: 'I can eat sushi.' },
      formations: [
        { attachesTo: 'verb-ichidan', rule: 'る-verb: drop る + られる', example: '食べる → 食べられる' },
        { attachesTo: 'verb-ichidan', rule: 'Polite: drop る + られます', example: '見る → 見られます' }
      ],
      examples: [
        { t: 'ケンさんはすしを食べられます。', r: 'けん さん わ すし お たべられます。', e: 'Ken can eat sushi.' },
        { t: 'あしたは朝六時に起きられます。', r: 'あした わ あさ ろくじ に おきられます。', e: 'I can get up at six tomorrow.' },
        { t: 'この部屋で寝られます。', r: 'この へや で ねられます。', e: 'You can sleep in this room.' },
        { t: 'マリアさんは魚を食べられません。', r: 'まりあ さん わ さかな お たべられません。', e: 'Maria cannot eat fish.' }
      ],
      mistakes: [
        { wrong: 'もう帰られます。(you mean you are able to go home now)', right: 'もう帰れます。', why: '帰る ends in る but it is an う-verb, so it slides: 帰れる. 帰られる is a different form, which you will meet later.' },
        { wrong: 'すしを食べられることができます。', right: 'すしを食べられます。', why: '食べられる already means "can". ことができます is not added on top.' }
      ],
      patterns: ['食べられる', '食べられます', '食べられません', '起きられます', '寝られます']
    },
    {
      slug: 'potential-irregular',
      title: 'できる / 来られる',
      pattern: 'する → できる, 来る → 来られる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'The "can" of the two irregular verbs.',
      explanation: `Your friend asks whether you can drive. 運転する is a する-verb, and it fits neither of the two patterns you have so far. A する-verb has no え row to slide to, and no る to swap for られる.

You know できる from N5, in 運転することができます. That できる was the answer all along. **できる** is the "can" of する, so 運転する becomes 運転できます: the する drops out and できる takes its place. It works for every する-verb: 勉強できます, 電話できます, 予約できます.

The other irregular verb, 来る, is simpler. It swaps る for られる like a る-verb, and the reading changes with it: 来られる is read こられる. So あした来られます, "I can come tomorrow", is こられます.

With these two, every verb you know has a short "can" form. This is the end of the family, and the next lesson looks at the particle that sits beside it.`,
      buildsOn: 'potential-ichidan',
      bridge: 'The two irregular verbs go their own way. する becomes できる, the same できる you met in ことができる. 来る becomes 来られる (こられる).',
      before: { t: '運転することができます。', r: 'うんてん する こと が できます。', e: 'I can drive.' },
      after: { t: '運転できます。', r: 'うんてん できます。', e: 'I can drive.' },
      formations: [
        { attachesTo: 'verb-suru', rule: 'Noun + する → Noun + できる', example: '運転する → 運転できる' },
        { attachesTo: 'verb-kuru', rule: '来る (くる) → 来られる (こられる)', example: '来る → 来られる' }
      ],
      examples: [
        { t: 'ケンさんは運転できます。', r: 'けん さん わ うんてん できます。', e: 'Ken can drive.' },
        { t: 'ここで電話できます。', r: 'ここ で でんわ できます。', e: 'You can make a phone call here.' },
        { t: 'アンナさんは日本語を勉強できます。', r: 'あんな さん わ にほんご お べんきょう できます。', e: 'Anna can study Japanese.' },
        { t: 'あしたは来られません。', r: 'あした わ こられません。', e: 'I cannot come tomorrow.' }
      ],
      mistakes: [
        { wrong: '運転しられます。', right: '運転できます。', why: 'する does not take られる. Its "can" is できる.' },
        { wrong: '運転するできます。', right: '運転できます。', why: 'できる replaces する. The two do not sit side by side.' }
      ],
      patterns: ['来られます', '来られません', '来られる']
    },
    {
      slug: 'potential-ga',
      title: 'が with potential verbs',
      pattern: 'Noun + が + potential verb',
      category: 'particle',
      register: 'polite',
      meaningShort: 'The thing you can do usually takes が, not を.',
      explanation: `You can say 漢字を書けます. A teacher listens and says that Japanese people would more often say 漢字が書けます. The meaning is the same, but the particle has changed.

You already know that 日本語が分かります takes が. 分かる is not something you do to a thing. It is a state you are in. A potential verb works the same way. 書ける describes what you are able to do, not an action you are carrying out, so the thing you can do is what that state is about, and が marks it, as in 日本語が分かります. 漢字を書けます becomes 漢字が書けます.

You do not have to give up を. People say 漢字を書けます too, and you will hear both. But が is the more natural choice, especially for a skill or an ability, so use it when you are not sure.

Now your "can" sentences sound like the ones you hear in Japan, and you can build them on any verb you have learned in the last three lessons.`,
      nuance: 'Both are correct. が is the classic choice with a short object right before the verb: 漢字が書けます. を becomes more common when the sentence is longer or the object is far from the verb: ここできっぷを買えます.',
      buildsOn: 'potential-godan',
      bridge: 'A potential verb describes a state, not an action, so the thing you can do usually takes が, as in 日本語が分かります. を is also heard.',
      before: { t: '漢字を書けます。', r: 'かんじ お かけます。', e: 'I can write kanji.' },
      after: { t: '漢字が書けます。', r: 'かんじ が かけます。', e: 'I can write kanji.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + potential verb', example: '日本語が話せます。' }
      ],
      examples: [
        { t: 'わたしは日本語が話せます。', r: 'わたし わ にほんご が はなせます。', e: 'I can speak Japanese.' },
        { t: 'ケンさんは漢字が読めます。', r: 'けん さん わ かんじ が よめます。', e: 'Ken can read kanji.' },
        { t: 'ここできっぷが買えます。', r: 'ここ で きっぷ が かえます。', e: 'You can buy a ticket here.' },
        { t: 'マリアさんはすしが食べられます。', r: 'まりあ さん わ すし が たべられます。', e: 'Maria can eat sushi.' }
      ],
      mistakes: [
        { wrong: 'ケンさんは日本語が話します。(you mean he is able to speak it)', right: 'ケンさんは日本語が話せます。', why: 'が goes with a state. With plain 話します the verb says he speaks, and が does not mark an object. Use the potential, 話せます.' }
      ],
      patterns: []
    },
    {
      slug: 'ra-nuki',
      title: 'ら抜き言葉',
      pattern: 'る-verb potential: られる → れる (spoken)',
      category: 'construction',
      register: 'casual',
      meaningShort: 'Everyday speech drops the ら: 食べられる becomes 食べれる.',
      explanation: `You are talking to a friend over lunch, and you notice that she says すしが食べれる. You were taught 食べられる, and you wonder whether she made a mistake.

She did not. You know 食べられる, the potential of 食べる. In everyday speech many people drop the ら and say 食べれる. This is called ら抜き, "ら left out", and it is very common. 見られる becomes 見れる, 起きられる becomes 起きれる, 来られる becomes 来れる. The new form is shorter, and for the speaker it has one clear meaning: "can".

This only happens to る-verbs, and only for "can". An う-verb like 書ける has no ら to lose. And the other uses of られる, which you will meet later, keep the ら.

Now you can follow what you hear. When you write, or in a test, or to someone you should be careful with, say 食べられる. The ら-less form is for talking.`,
      nuance: 'ら抜き is spreading, and many people use it all day without noticing. It is still treated as a mistake in formal writing and on tests, so keep it in speech.',
      buildsOn: 'potential-ichidan',
      bridge: 'In everyday speech many people drop the ら. You will hear it constantly, but write 食べられる in tests and formal writing.',
      before: { t: 'すしが食べられます。', r: 'すし が たべられます。', e: 'I can eat sushi.' },
      after: { t: 'すしが食べれます。', r: 'すし が たべれます。', e: 'I can eat sushi.' },
      formations: [
        { attachesTo: 'verb-ichidan', rule: 'る-verb: drop る + れる (speech only)', example: '食べる → 食べれる' }
      ],
      examples: [
        { t: 'この部屋で寝れる？', r: 'この へや で ねれる？', e: 'Can you sleep in this room?' },
        { t: 'あした、来れる？', r: 'あした、 これる？', e: 'Can you come tomorrow?' },
        { t: 'アンナは魚が食べれない。', r: 'あんな わ さかな が たべれない。', e: 'Anna cannot eat fish.' },
        { t: 'その映画、もう見れる？', r: 'その えいが、 もう みれる？', e: 'Can you watch that film yet?' }
      ],
      mistakes: [
        { wrong: 'すしが食べれます。(a sentence in your test essay)', right: 'すしが食べられます。', why: 'ら抜き is spoken. In writing and tests, keep the full 食べられる.' },
        { wrong: '日本語が話せれる。', right: '日本語が話せる。', why: 'ら抜き is for る-verbs only. 話せる is already the potential of an う-verb.' }
      ],
      patterns: ['食べれます', '食べれる', '食べれない', '寝れる', '来れる', '見れる']
    },
    {
      slug: 'mieru-kikoeru',
      title: '見える / 聞こえる',
      pattern: '見える / 聞こえる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'What reaches your eyes or ears by itself.',
      explanation: `You are standing at the window of a friend's flat. You can see a mountain far away, and you want to say so. 見られます is the form you know, but it does not feel quite right.

You know 見られる, the potential of 見る. It says you can manage to see something: there is a chance, a ticket or permission. ここで映画が見られます says you can watch a film here. But when the mountain shows up in front of your eyes, with no effort, Japanese uses a different verb: **見える**. ここから山が見えます. "From here the mountain is visible."

Hearing splits the same way. 聞ける is "can listen", when you have the radio and the time. **聞こえる** is "reaches the ears by itself": となりの部屋の音が聞こえます. "I can hear the sound from the next room."

You can now tell the difference between being able to do something and something reaching your senses. Both are common, and which one you need depends on whether you are acting or the thing is coming to you.`,
      nuance: 'Both 見える and 聞こえる take が for the thing seen or heard, and they have no を version. They are not formed by the potential rules: 見える is its own verb, not a changed 見る.',
      buildsOn: 'potential-ichidan',
      bridge: '見られる means you can manage to see something: there is a chance or permission. 見える means it reaches your eyes by itself. 聞ける and 聞こえる split the same way.',
      before: { t: 'ここで映画が見られます。', r: 'ここ で えいが が みられます。', e: 'You can watch a film here.' },
      after: { t: 'ここから山が見えます。', r: 'ここ から やま が みえます。', e: 'You can see the mountain from here.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + が + 見える', example: '山が見える' },
        { attachesTo: 'noun', rule: 'Noun + が + 聞こえる', example: '音が聞こえる' }
      ],
      examples: [
        { t: 'ここから海が見えます。', r: 'ここ から うみ が みえます。', e: 'You can see the sea from here.' },
        { t: 'となりの部屋の音が聞こえます。', r: 'となり の へや の おと が きこえます。', e: 'I can hear the sound from the next room.' },
        { t: 'ここからは山が見えません。', r: 'ここ から わ やま が みえません。', e: 'You cannot see the mountain from here.' },
        { t: 'ここで日本語のラジオが聞けます。', r: 'ここ で にほんご の らじお が きけます。', e: 'You can listen to Japanese radio here.' }
      ],
      mistakes: [
        { wrong: '窓から山が見られます。(the mountain is there in front of you)', right: '窓から山が見えます。', why: '見られる is "can manage to see". A mountain that is in view is 見える.' },
        { wrong: '映画が見えます。(you can watch one at the cinema)', right: '映画が見られます。', why: '見える is for what reaches your eyes. Being able to go and watch a film is 見られる.' }
      ],
      patterns: ['見えます', '見えません', '聞こえます', '見える', '聞こえる']
    },
    {
      slug: 'you-ni-naru',
      title: '〜ようになる',
      pattern: 'Verb (plain) + ようになる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'Come to do something: a change in what you can do or do.',
      explanation: `A friend has not seen you for a year. She asks whether you can swim yet, and you can. You want to tell her that you used to be unable to, and that it has changed.

You know なる from N5. After a noun it takes に (上手になりました), and after an い-adjective it takes く (大きくなりました). Neither fits a verb. After a verb, なる takes **ように**: 泳げるようになりました. "I have become able to swim."

Take ように as one chunk for now. You will see it looked at properly further on. All you need today is the shape: a plain verb, then ように, then なる. Put a potential verb in front and you get the most useful sentence of this kind: 日本語が話せるようになりました. "I have got to where I can speak Japanese." It works with ordinary verbs too, when your habits change: 肉を食べるようになりました.

Now you can describe change in what you can do, and in what you do, which is something every learner wants to say.`,
      nuance: 'ようになる is mostly about a change that has already happened, so it usually appears in the past (ようになりました). It does not describe a plan. It is a result.',
      buildsOn: 'n5:naru',
      bridge: 'なる takes に after a noun and く after an い-adjective. After a verb it takes ように. With a potential verb it says you have become able to do something.',
      before: { t: '上手になりました。', r: 'じょうず に なりました。', e: 'I have become good at it.' },
      after: { t: '泳げるようになりました。', r: 'およげる よう に なりました。', e: 'I have become able to swim.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + ように + なる', example: '話せるようになる' },
        { attachesTo: 'verb-potential', rule: 'Potential verb + ように + なる (now able to)', example: '泳げるようになりました' }
      ],
      examples: [
        { t: '日本語が話せるようになりました。', r: 'にほんご が はなせる よう に なりました。', e: 'I have become able to speak Japanese.' },
        { t: 'ケンさんは朝早く起きられるようになりました。', r: 'けん さん わ あさ はやく おきられる よう に なりました。', e: 'Ken has become able to get up early.' },
        { t: 'マリアさんは肉を食べるようになりました。', r: 'まりあ さん わ にく お たべる よう に なりました。', e: 'Maria has started eating meat.' },
        { t: 'ひらがなが読めるようになりました。', r: 'ひらがな が よめる よう に なりました。', e: 'I have become able to read hiragana.' }
      ],
      mistakes: [
        { wrong: '泳げるになりました。', right: '泳げるようになりました。', why: 'に attaches straight to a noun. After a verb, なる needs ように.' },
        { wrong: '日本語が話せるくなりました。', right: '日本語が話せるようになりました。', why: 'く is for い-adjectives. A verb takes ように.' }
      ],
      patterns: ['ようになりました', 'ようになります', 'ようになる']
    },
    {
      slug: 'naku-naru',
      title: '〜なくなる',
      pattern: 'Verb (plain negative: ない → なく) + なる',
      category: 'construction',
      register: 'polite',
      meaningShort: 'No longer: a change from doing to not doing.',
      explanation: `A friend used to eat meat every day. Now, she says, she has stopped. You want to say that something she used to do, she no longer does.

You know 肉を食べるようになりました: a change into doing something. The opposite change uses the negative. You learned in N5 that ない has the shape of an い-adjective, with く and かった forms. And an い-adjective takes く before なる: 大きくなる. So ない turns into **なく**, and the whole thing is 食べなくなる. "I no longer eat it." In the past: 肉を食べなくなりました.

The structure is the one you already have, with the negative on the verb: plain negative, く in place of い, then なる. It works with any verb, and with a potential verb it says you have lost an ability: 泳げなくなりました, "I can no longer swim".

Now you can describe change in both directions, towards doing and away from it.`,
      nuance: 'お金がなくなりました, "the money has run out", is the same shape built on ない, "there isn\'t". After a verb, なくなる means "no longer".',
      buildsOn: 'you-ni-naru',
      bridge: 'The negative side of the same change. ない is shaped like an い-adjective, so it turns into なく before なる: "no longer".',
      before: { t: '肉を食べるようになりました。', r: 'にく お たべる よう に なりました。', e: 'I have started eating meat.' },
      after: { t: '肉を食べなくなりました。', r: 'にく お たべなく なりました。', e: 'I no longer eat meat.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない → なく + なる', example: '食べない → 食べなくなる' }
      ],
      examples: [
        { t: '最近、ケンさんは来なくなりました。', r: 'さいきん、 けん さん わ こなく なりました。', e: 'Recently Ken has stopped coming.' },
        { t: 'おさけを飲まなくなりました。', r: 'おさけ お のまなく なりました。', e: 'I no longer drink alcohol.' },
        { t: '日本語が話せなくなりました。', r: 'にほんご が はなせなく なりました。', e: 'I can no longer speak Japanese.' },
        { t: 'マリアさんは肉を食べなくなりました。', r: 'まりあ さん わ にく お たべなく なりました。', e: 'Maria no longer eats meat.' }
      ],
      mistakes: [
        { wrong: '肉を食べないようになりました。', right: '肉を食べなくなりました。', why: '食べないようになる exists, but for "no longer" the everyday form is なくなる: the ない turns into なく and joins なる directly.' },
        { wrong: '肉を食べないくなりました。', right: '肉を食べなくなりました。', why: 'ない loses its い and takes く: なく. It does not keep both.' }
      ],
      patterns: ['なくなりました', 'なくなります']
    }
  ]
}

export default chapter
