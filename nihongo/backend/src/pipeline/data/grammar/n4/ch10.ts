import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N4',
  number: 10,
  title: 'Helpers after て',
  arc: 'You can chain actions with て. Some verbs after て give up their own meaning and colour the first verb instead.',
  lessons: [
    {
      slug: 'te-miru',
      title: '〜てみる',
      pattern: 'Verb て-form + みる',
      category: 'construction',
      meaningShort: '"Try doing it and see": a verb after て that has gone pale.',
      explanation: `You are in a clothes shop and you want to say that you will try a jacket on. You do not want to buy it yet. You only want to see what it is like.

You know how て chains actions: 買って、帰ります, "I buy it, and I go home". Each verb is a real action of its own, and the second one is as real as the first. Put 見ます after a て-form and something odd happens. この服を着てみます is not "put the jacket on and look". It is "put the jacket on and see how it goes". The 見 has faded into a helper meaning "try". That is why it is written in kana: みる, not 見る.

So the rule is that the first verb is the action you are trying, and みる says it is an experiment. It bends as any verb does: 着てみます, 着てみました, and the very useful 着てみてください, "please try it on".

Now you can try things, and say so: 食べてみます, 行ってみたいです, 聞いてみましょう. It is the polite way to be adventurous.`,
      nuance: 'The result of the trying is open: it may go well or not. That is why てみる is also used to soften what you say you will do: 聞いてみます, "I will ask and see", sounds gentler than 聞きます.',
      buildsOn: 'n5:te-form-sequence',
      bridge: 'In a chain, each verb after て is its own action. In てみる the 見る fades to "and see how it goes", and it is written in kana.',
      before: { t: 'この服を着ます。', r: 'この ふく お きます。', e: 'I put this jacket on.' },
      after: { t: 'この服を着てみます。', r: 'この ふく お きて みます。', e: 'I will try this jacket on.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + みる', example: '着てみる' }
      ],
      examples: [
        { t: 'このケーキを食べてみてください。', r: 'この けーき お たべて みて ください。', e: 'Please try this cake.' },
        { t: '日本の本を読んでみました。', r: 'にほん の ほん お よんで みました。', e: 'I tried reading a Japanese book.' },
        { t: 'ケンさんに聞いてみます。', r: 'けん さん に きいて みます。', e: 'I will ask Ken and see.' },
        { t: 'いつか京都に行ってみたいです。', r: 'いつか きょうと に いって みたい です。', e: 'I would like to try going to Kyoto some day.' }
      ],
      mistakes: [
        { wrong: 'この本を読んで見ます。(you want to try reading it)', right: 'この本を読んでみます。', why: 'The 見 in 見る is a real "look". As a helper after て it has faded, and it is written in kana.' },
        { wrong: 'ケーキを食べてみます。(you are eating cake, and it is no experiment)', right: 'ケーキを食べます。', why: 'てみる says it is a trial. For an ordinary action, the plain verb is enough.' }
      ],
      patterns: ['てみ', 'でみ']
    },
    {
      slug: 'te-oku',
      title: '〜ておく',
      pattern: 'Verb て-form + おく',
      category: 'construction',
      meaningShort: '"Do it ahead and leave it ready."',
      explanation: `You are going on a trip next week, and you want to say that you will book the hotel now, so that it is done. You know how to say that you will try something. You cannot yet say that you are getting it ready.

You know 買ってみます: a て-form, and a helper that has gone pale. Another helper does the same. 置く is the verb "to put, to leave", and after a て-form it fades in the same way, but it keeps a trace of its old meaning: the action is done and then left in place. ホテルを予約しておきます. "I will book the hotel, and leave it booked." You act now so that things are ready when you need them.

The picture is of the future. You do the first verb because something is coming: a trip, a guest, a test. The おく is the leaving-ready part, and it is written in kana.

Now you can say that you are preparing for something, which is a very natural thing to say. 切符を買っておきます, 宿題をしておきます, ごはんを作っておきます.`,
      nuance: 'In speech, ておく is often squeezed to とく: 買っておく becomes 買っとく, and the plain past is 買っといた. It is a casual form. ておく also means "leave it as it is": 窓を開けておいてください, "please leave the window open".',
      buildsOn: 'te-miru',
      bridge: 'Another faded verb. 置く, "to put", becomes "do it ahead of time and leave it ready". In speech ておく is often squeezed to とく.',
      before: { t: '切符を買ってみます。', r: 'きっぷ お かって みます。', e: 'I will try buying a ticket.' },
      after: { t: '切符を買っておきます。', r: 'きっぷ お かって おきます。', e: 'I will buy the ticket in advance.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + おく', example: '買っておく' }
      ],
      examples: [
        { t: '旅行の前に、ホテルを予約しておきます。', r: 'りょこう の まえ に、 ほてる お よやくして おきます。', e: 'Before the trip, I will book the hotel.' },
        { t: 'パーティーの前に、ケーキを買っておきました。', r: 'ぱーてぃー の まえ に、 けーき お かって おきました。', e: 'I bought a cake before the party.' },
        { t: 'テストの前に、勉強しておきます。', r: 'てすと の まえ に、 べんきょうして おきます。', e: 'I will study ahead of the test.' },
        { t: 'ごはんを作っておいたから、食べてね。', r: 'ごはん お つくって おいた から、 たべて ね。', e: 'I have made dinner, so please eat it.' }
      ],
      mistakes: [
        { wrong: 'ホテルを予約してみます。(you want it ready before the trip)', right: 'ホテルを予約しておきます。', why: 'てみる is a trial. To prepare in advance, ておく.' },
        { wrong: '切符を買っておきます。(you are not preparing, you are only buying)', right: '切符を買います。', why: 'ておく needs something that you are getting ready for.' }
      ],
      patterns: ['ておき', 'ておい', 'でおき', 'でおい']
    },
    {
      slug: 'te-shimau-finish',
      title: '〜てしまう (finish completely)',
      pattern: 'Verb て-form + しまう',
      category: 'construction',
      meaningShort: '"Do it all the way through": finishing an action completely.',
      explanation: `You are telling a friend that you finished a book in one evening, all of it, to the last page. You know 読み終わりました, but you want the feeling of having gone right through to the end.

You know 宿題をしておきます, which looks ahead: you do it now so that it is ready later. Another helper looks the other way, at the end of the action. しまう is the verb "to put away, to finish up". After a て-form it says that the action was carried right through to the end: 宿題をしてしまいます, "I will get my homework done and out of the way". 本を読んでしまいました. "I read the whole book."

The first verb is an action with an end, and しまう says that you reached it. Like みる and おく, it is written in kana after a て-form.

Now you can say that something is completely done: すませてしまう, 食べてしまう, 書いてしまう. And it works in the future too. 先にしてしまいましょう: "let us get it over with first".`,
      nuance: 'てしまう with the "finish" meaning is often about getting something out of the way. ておく looks ahead, and てしまう looks at the whole action being completed.',
      buildsOn: 'te-oku',
      bridge: 'ておく looks ahead to what is coming. てしまう looks at the action carried right through to the end.',
      before: { t: '宿題をしておきます。', r: 'しゅくだい お して おきます。', e: 'I will do my homework in advance.' },
      after: { t: '宿題をしてしまいます。', r: 'しゅくだい お して しまいます。', e: 'I will get my homework finished.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + しまう', example: '読んでしまう' }
      ],
      examples: [
        { t: 'この本は、一日で読んでしまいました。', r: 'この ほん わ、 いちにち で よんで しまいました。', e: 'I read this whole book in a day.' },
        { t: 'もう、買い物をしてしまいました。', r: 'もう、 かいもの お して しまいました。', e: 'I have already done the shopping.' },
        { t: 'ケンさんは、もう宿題をしてしまいました。', r: 'けん さん わ、 もう しゅくだい お して しまいました。', e: 'Ken has already got his homework done.' },
        { t: 'マリアさんは手紙を書いてしまった。', r: 'まりあ さん わ てがみ お かいて しまった。', e: 'Maria finished writing the letter.' }
      ],
      mistakes: [
        { wrong: '宿題をしておきました。(you have finished all of it, and nothing is left)', right: '宿題をしてしまいました。', why: 'ておく is about preparing for what comes next. てしまう says the action has been taken right to the end.' },
        { wrong: '宿題をしてしまいます。(you are only getting ready, and not yet done)', right: '宿題をしておきます。', why: 'てしまう says it will be done completely. For doing it in advance, ておく.' }
      ],
      patterns: ['てしまい', 'てしまう', 'てしまっ', 'でしまい', 'でしまっ']
    },
    {
      slug: 'te-shimau-regret',
      title: '〜てしまう (regret)',
      pattern: 'Verb て-form + しまう',
      category: 'construction',
      meaningShort: '"I did it, and it cannot be undone": regret.',
      explanation: `You are late for work because you left your wallet at home, and you want to say so with the right feeling: you did not mean to. You know 食べてしまいました, which says an action was carried right through to the end.

Now the same form takes on a different colour. 全部食べてしまいました can be a happy sentence: "I have finished it all". But take an action that nobody wants, and the same しまう reads as regret: 財布を忘れてしまいました. "I have forgotten my wallet, and that is that." Nothing in the form has changed. The action is complete and cannot be undone, and since you did not want it, the feeling that comes with it is regret.

Context tells you which one you are hearing. Forgetting, losing, breaking, saying the wrong thing: these have no wish behind them, so てしまう on them is almost always regret. Eating cake you meant to eat is finishing.

Now you can say what went wrong and sound sorry about it. In English you would add "oh no", and in Japanese the verb carries it.`,
      nuance: 'With an action done on purpose, only the tone shows which: ケーキを全部食べてしまった can be pride or guilt.',
      buildsOn: 'te-shimau-finish',
      bridge: 'Same form. When the action was not wanted, "done and can\'t be undone" reads as regret. Context tells you which.',
      before: { t: 'ケーキを全部食べてしまいました。', r: 'けーき お ぜんぶ たべて しまいました。', e: 'I ate all of the cake.' },
      after: { t: '財布を忘れてしまいました。', r: 'さいふ お わすれて しまいました。', e: 'I have forgotten my wallet.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + しまう (an action not wanted)', example: '忘れてしまう' }
      ],
      examples: [
        { t: '電車にかさを忘れてしまいました。', r: 'でんしゃ に かさ お わすれて しまいました。', e: 'I have left my umbrella on the train.' },
        { t: 'ケンさんの名前を間違えてしまいました。', r: 'けん さん の なまえ お まちがえて しまいました。', e: 'I got Ken\'s name wrong.' },
        { t: 'お金を落としてしまいました。', r: 'おかね お おとして しまいました。', e: 'I dropped my money.' },
        { t: 'かぎをなくしてしまった。', r: 'かぎ お なくして しまった。', e: 'I have lost my key.' }
      ],
      mistakes: [
        { wrong: '財布を忘れておきました。', right: '財布を忘れてしまいました。', why: 'おく is a thing you do on purpose, ahead of time. Nobody forgets on purpose, so the unwanted action takes しまう.' },
        { wrong: '財布を忘れました。(you want to sound sorry)', right: '財布を忘れてしまいました。', why: 'The bare verb only reports it. てしまう adds the regret.' }
      ],
      patterns: []
    },
    {
      slug: 'chau',
      title: '〜ちゃう / 〜じゃう',
      pattern: 'Verb て-form + しまう → ちゃう / じゃう',
      category: 'construction',
      register: 'casual',
      meaningShort: 'てしまう squeezed for speech.',
      explanation: `You are texting a friend, and you want to tell her that you have forgotten your wallet. 財布を忘れてしまった is correct, but it is a mouthful for a quick message, and a bit stiff.

You know 財布を忘れてしまった. In speech, てしまう is squeezed to **ちゃう**. So 忘れてしまった becomes 忘れちゃった. The meaning is the same, finish or regret, and it is heard everywhere in casual talk.

The squeeze has a second form. When the て-form ends in で, as in 飲んで and 読んで, the squeeze is voiced too: でしまう becomes じゃう. 読んでしまった becomes 読んじゃった. So ちゃう goes with て, and じゃう goes with で. The rest of the verb bends as normal: ちゃう, ちゃった, ちゃって, ちゃいました.

Now you can say it the way people do among friends, and you can understand it when it is said to you.`,
      nuance: 'ちゃう and じゃう are for speech and messages. In an essay, a report or a formal letter, keep てしまう. In polite speech, ちゃいました is heard a great deal, but it is still casual.',
      buildsOn: 'te-shimau-regret',
      bridge: 'In speech てしまう is squeezed to ちゃう and でしまう to じゃう.',
      before: { t: '財布を忘れてしまった。', r: 'さいふ お わすれて しまった。', e: 'I have forgotten my wallet.' },
      after: { t: '財布を忘れちゃった。', r: 'さいふ お わすれ ちゃった。', e: 'I have forgotten my wallet.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Vて + しまう → Vちゃう', example: '忘れちゃう' },
        { attachesTo: 'verb-te', rule: 'Vで + しまう → Vじゃう', example: '読んじゃう' }
      ],
      examples: [
        { t: '宿題を忘れちゃった。', r: 'しゅくだい お わすれ ちゃった。', e: 'I have forgotten my homework.' },
        { t: 'ケーキを全部食べちゃった。', r: 'けーき お ぜんぶ たべ ちゃった。', e: 'I ate all the cake.' },
        { t: 'この本、もう読んじゃった。', r: 'この ほん、 もう よんじゃった。', e: 'I have already read this book.' },
        { t: 'お金を落としちゃった。', r: 'おかね お おとし ちゃった。', e: 'I dropped my money.' }
      ],
      mistakes: [
        { wrong: '宿題を忘れちゃいました。(in a formal letter to the school)', right: '宿題を忘れてしまいました。', why: 'ちゃう belongs to speech. In writing, keep てしまう.' },
        { wrong: '本を読んちゃった。', right: '本を読んじゃった。', why: 'After a て-form that ends in で, the squeeze is じゃう, not ちゃう.' }
      ],
      patterns: ['ちゃった', 'ちゃう', 'じゃった', 'じゃう']
    },
    {
      slug: 'te-iku-kuru-motion',
      title: '〜ていく / 〜てくる (going and coming)',
      pattern: 'Verb て-form + いく / くる',
      category: 'construction',
      meaningShort: 'Do something, then go or come: one trip.',
      explanation: `You are about to go out, and you tell the person at home that you are popping to the shop for bread. You know how to chain: パンを買って、来ます. You can say it as a list of steps, but it sounds odd, as if you would buy bread and then arrive somewhere.

You know 買って、帰ります, "buy it and go home". A て-form with another verb makes two actions in a row. Now let the second verb be 来る or 行く, and the two fuse into one trip. Joined like this they are usually written in kana, くる and いく. パンを買ってきます means "I will go and buy bread, and come back". The first verb is what you do on the way, and くる brings you back to where you are speaking from.

くる says you return to the place you are talking from, and いく says you leave it and carry on. 買っていく is "buy it on the way and take it there". 持っていく is "take it with you". 持ってくる is "bring it". In these, the second verb has lost its own meaning of travelling and only says which way the action goes. It is often written in kana (買ってくる), though 来 is common too.

Now you can describe an errand as a single movement, which is how Japanese people say it every day.`,
      nuance: 'ちょっと買い物に行ってきます is a very common set phrase for going out and coming back. In 行ってきます, said when leaving home, both verbs are in play at once: you go, and you will come back.',
      buildsOn: 'n5:te-form-sequence',
      bridge: 'Do something, then go or come. The two verbs fuse into one trip: 買ってくる is "go and buy it and come back".',
      before: { t: 'パンを買って、来ます。', r: 'ぱん お かって、 きます。', e: 'I buy bread, and I come.' },
      after: { t: 'パンを買ってきます。', r: 'ぱん お かって きます。', e: 'I will go and get bread.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + くる (do it and come back)', example: '買ってくる' },
        { attachesTo: 'verb-te', rule: 'て-form + いく (do it and go on)', example: '持っていく' }
      ],
      examples: [
        { t: 'ちょっと飲み物を買ってきます。', r: 'ちょっと のみもの お かって きます。', e: 'I will go and buy a drink.' },
        { t: 'かさを持っていきます。', r: 'かさ お もって いきます。', e: 'I will take an umbrella.' },
        { t: 'ケンさんが本を持ってきました。', r: 'けん さん が ほん お もって きました。', e: 'Ken brought a book.' },
        { t: 'ごはんを食べていきませんか。', r: 'ごはん お たべて いきません か。', e: 'Won\'t you stay and eat before you go?' }
      ],
      mistakes: [
        { wrong: 'パンを買って、行きます。(you are going out and will be back)', right: 'パンを買ってきます。', why: 'A て-chain gives two separate actions. To describe one errand that ends where you started, fuse it with くる.' },
        { wrong: 'パンを買って行きます。(you are going out to the shop and coming back)', right: 'パンを買ってきます。', why: 'いく takes you away and keeps you there. For an errand that brings you back to where you started, くる.' }
      ],
      patterns: ['てきま', 'ていきま', 'てくる', 'ていく']
    },
    {
      slug: 'te-kuru-change',
      title: '〜てくる / 〜ていく (change through time)',
      pattern: 'Verb て-form + くる / いく',
      category: 'construction',
      meaningShort: 'A change that has been coming on up to now, or that carries on from now.',
      explanation: `It is the end of October, and you step out of the door and feel it. The days have been getting colder for weeks, one a little more than the last. You want to say that it has been getting cold, not that it is cold all at once.

You know 寒くなりました, a change that has happened. And you know 買ってきます, where くる brings you back. Now take that "coming towards where I am" and use it in time instead of space. 寒くなってきました, "it has been getting colder". The change has been travelling towards the present, and now it has arrived. くる is again a helper, with no trip in it. The word before it is usually a change: なる, ふえる, わかる.

Now turn round and look at the other side. いく is the verb of going away from where you are speaking, and as a helper in time it carries a change from now into the future. これから寒くなっていきます. "From now on, it will keep getting colder." くる arrives at the present, and いく sets off from it. Pair it with これから, "from now on", and the sentence reads exactly as it sounds.

Now you can describe a slow change that you notice, and where it is heading: だんだん暑くなってきました, 日本語が分かってきました, 日本語は少しずつ上手になっていきます. Together, てきた and ていく let you describe a change from past to future.`,
      nuance: 'てきました is also used for a thing that comes into view or begins: 雨が降ってきました, "it has started to rain". It is close to 降り出しました, and is gentler in tone. ていく also carries an action on into the future: 生きていく, "go on living".',
      buildsOn: 'te-iku-kuru-motion',
      bridge: 'The movement is now through time. てくる brings a change towards the present, and ていく carries it on from now into the future.',
      before: { t: '寒くなりました。', r: 'さむく なりました。', e: 'It has become cold.' },
      after: { t: '寒くなってきました。', r: 'さむく なって きました。', e: 'It has been getting cold.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'て-form + くる (change up to now)', example: '寒くなってくる' },
        { attachesTo: 'verb-te', rule: 'て-form + いく (change from now on)', example: '寒くなっていく' }
      ],
      examples: [
        { t: 'だんだん暑くなってきました。', r: 'だんだん あつく なって きました。', e: 'It has gradually been getting hot.' },
        { t: '日本語が少し分かってきました。', r: 'にほんご が すこし わかって きました。', e: 'I have begun to understand Japanese a little.' },
        { t: 'これからもっと暑くなっていきます。', r: 'これから もっと あつく なって いきます。', e: 'From now on it will get hotter and hotter.' },
        { t: '日本語は、少しずつ上手になっていきます。', r: 'にほんご わ、 すこし ずつ じょうず に なって いきます。', e: 'Your Japanese will get better little by little.' }
      ],
      mistakes: [
        { wrong: '寒くなりました。(it has been getting colder for weeks)', right: '寒くなってきました。', why: 'なりました reports a result. てきました shows the change as it has been coming on.' },
        { wrong: 'これから寒くなってきます。(you mean the days ahead)', right: 'これから寒くなっていきます。', why: 'てくる brings a change to the present. For a change heading into the future, ていく.' }
      ],
      patterns: ['なってきま', 'ってきました', 'なっていき', 'っていきま']
    }
  ]
}

export default chapter
