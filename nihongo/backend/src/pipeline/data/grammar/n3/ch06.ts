import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 6,
  title: 'Windows and spans',
  arc: 'You can say "while" and "after", but not yet "before the chance goes", "ever since" or "every other day".',
  lessons: [
    {
      slug: 'uchi-ni',
      title: '〜うちに',
      pattern: 'Plain verb / い-adjective / Noun の / な-adjective な + うちに',
      category: 'construction',
      meaningShort: '"While you still can": a window of time that will close.',
      explanation: `You are in Japan for one year, and you want to climb Mt Fuji. You can say 日本にいる間に、富士山に登りたい, "while I am in Japan". That names the period, but it does not say that the period is running out.

You know 間に from N4: a window of time, with the action inside it. **うちに** is the same window with a clock on it. 日本にいるうちに、富士山に登りたい. The window will close, so you should act now, before it does. The speaker's feeling is a little urgent.

The word before うちに names the state that will not last. A verb stays plain: いる. An い-adjective goes on as it is: 若い. A な-adjective keeps its な: 元気な. A noun takes の: 学生の. The second half is something you want to do or are advised to do, and it is often a request or a wish.

Now you can say "while I can", "while it is warm", "while you are young", and mean that the chance will not wait.`,
      nuance: 'The state before うちに is expected to change. 若いうちに is advice because youth ends. 若い間に is only a period. When you want to give someone a push, choose うちに.',
      buildsOn: 'n4:aida-ni',
      bridge: '間に is a window of time. うちに is a window that will close, so act now.',
      before: { t: '日本にいる間に、富士山に登りたい。', r: 'にほん に いる あいだ に、 ふじさん に のぼりたい。', e: 'While I am in Japan, I want to climb Mt Fuji.' },
      after: { t: '日本にいるうちに、富士山に登りたい。', r: 'にほん に いる うち に、 ふじさん に のぼりたい。', e: 'While I am still in Japan, I want to climb Mt Fuji.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + うちに', example: 'いるうちに' },
        { attachesTo: 'i-adj', rule: 'い-adjective + うちに', example: '若いうちに' },
        { attachesTo: 'na-adj', rule: 'な-adjective + な + うちに', example: '元気なうちに' },
        { attachesTo: 'noun', rule: 'Noun + の + うちに', example: '学生のうちに' }
      ],
      examples: [
        { t: '若いうちに、多くの国を見ておきたい。', r: 'わかい うち に、 おおく の くに お みて おきたい。', e: 'I want to see many countries while I am young.' },
        { t: '元気なうちに、両親と旅行したいです。', r: 'げんき な うち に、 りょうしん と りょこう したい です。', e: 'I want to travel with my parents while they are well.' },
        { t: '学生のうちに、留学しておくといいよ。', r: 'がくせい の うち に、 りゅうがく して おく と いい よ。', e: 'It is a good idea to study abroad while you are a student.' },
        { t: '温かいうちに食べてください。', r: 'あたたかい うち に たべて ください。', e: 'Please eat it while it is warm.' }
      ],
      mistakes: [
        { wrong: '学生の間に、留学しておくといいよ。(you are urging a friend, because the chance will not last)', right: '学生のうちに、留学しておくといいよ。', why: '間に only names the period. うちに adds that the period will end, so it is the push you want.' },
        { wrong: '若いのうちに、旅行したい。', right: '若いうちに、旅行したい。', why: 'An い-adjective goes straight onto うちに. の is only for nouns.' }
      ],
      patterns: ['いうちに', 'るうちに', 'なうちに', 'のうちに、']
    },
    {
      slug: 'nai-uchi-ni',
      title: '〜ないうちに',
      pattern: 'Verb ない + うちに',
      category: 'construction',
      meaningShort: '"Before it changes": do it before something happens.',
      explanation: `The soup is on the table. In two minutes it will be cold. You want to tell your friend to eat it now. 温かいうちに食べてください says to use the warm window. This time you would rather name the thing you are racing against.

You know うちに from the last lesson: a window that is closing, such as 温かい. You can also name the other side, the change that ends it. Put ない on the verb: 冷めない. 冷めないうちに食べてください. "Eat it before it goes cold." The window is the time in which the cold has not yet come.

The meaning is "before", but the form is a negative: while something has not happened yet. That is why English "before" is a little misleading. The second half is an action, and often a request or a plan: 忘れないうちにメモします, 雨が降らないうちに帰りましょう.

Now you can say "before it rains", "before I forget", "before it gets dark", in the one phrase that fits all of them.`,
      nuance: 'The thing before ないうちに is something you want to avoid. For two events in a plain order that you do not need to hurry, 前に is the usual word, which you have had since N5. With 知らない or 気がつかない the hurry goes: 知らないうちに、寝てしまった, "I fell asleep before I knew it". That is the creeping change of the next lesson.',
      buildsOn: 'uchi-ni',
      bridge: 'The same closing window, named by the change you want to beat.',
      before: { t: '温かいうちに食べてください。', r: 'あたたかい うち に たべて ください。', e: 'Please eat it while it is warm.' },
      after: { t: '冷めないうちに食べてください。', r: 'さめない うち に たべて ください。', e: 'Please eat it before it goes cold.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'Verb ない + うちに', example: '冷めないうちに' }
      ],
      examples: [
        { t: '忘れないうちに、メモしておきます。', r: 'わすれない うち に、 メモして おきます。', e: 'I will write it down before I forget.' },
        { t: '雨が降らないうちに、帰りましょう。', r: 'あめ が ふらない うち に、 かえりましょう。', e: 'Let\'s go home before it rains.' },
        { t: '暗くならないうちに、駅に着きたい。', r: 'くらく ならない うち に、 えき に つきたい。', e: 'I want to reach the station before it gets dark.' },
        { t: '子どもが起きないうちに、朝ご飯を作っておこう。', r: 'こども が おきない うち に、 あさごはん お つくって おこう。', e: 'Let\'s get breakfast made before the children wake up.' }
      ],
      mistakes: [
        { wrong: '冷めるうちに食べてください。(you want it eaten before it goes cold)', right: '冷めないうちに食べてください。', why: 'The window is the time in which the change has not come, so the verb is negative: 冷めない.' }
      ],
      patterns: ['ないうちに']
    },
    {
      slug: 'uchi-ni-change',
      title: '〜ているうちに',
      pattern: 'Verb ている + うちに',
      category: 'construction',
      meaningShort: '"As time goes on": a change creeps up while something continues.',
      explanation: `You pick up a book at night, and by page ten your eyes are closing. You did not decide to fall asleep. It crept up while you read. You can say 本を読んでいる間に眠くなった, but that sounds like two things that happened side by side.

You know うちに as a window that will close: 若いうちに. The window can also be an action that is under way, with ている. 本を読んでいるうちに、眠くなった. "As I read, I got sleepy." There is no rush this time. The action goes on, and during it a change comes by itself.

The first half is something you keep doing for a while. The second half is a change you did not plan: 眠くなった, 暗くなった, 分かってきた, 好きになった. A plan cannot follow it, because nobody can plan something that creeps up on them.

Now you can describe how things change gradually while you are busy with something else.`,
      nuance: 'This うちに is not advice and is not urgent. 間に fits a plain "while" with a plan inside: 本を読んでいる間に、コーヒーを飲む. うちに here wants a change you did not choose.',
      buildsOn: 'uchi-ni',
      bridge: 'No hurry this time. While something goes on, a change creeps up on you.',
      before: { t: '若いうちに、たくさん本を読んだ。', r: 'わかい うち に、 たくさん ほん お よんだ。', e: 'I read a lot of books while I was young.' },
      after: { t: '本を読んでいるうちに、眠くなった。', r: 'ほん お よんで いる うち に、 ねむく なった。', e: 'As I read, I got sleepy.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb ている + うちに', example: '読んでいるうちに' }
      ],
      examples: [
        { t: 'テレビを見ているうちに、寝てしまった。', r: 'テレビ お みて いる うち に、 ねて しまった。', e: 'I fell asleep as I watched television.' },
        { t: '歩いているうちに、道に迷った。', r: 'あるいて いる うち に、 みち に まよった。', e: 'As I walked, I lost my way.' },
        { t: 'マリアさんと話しているうちに、日本語が好きになってきた。', r: 'マリア さん と はなして いる うち に、 にほんご が すき に なって きた。', e: 'As I talked with Maria, I came to like Japanese.' },
        { t: '毎日走っているうちに、体が強くなりました。', r: 'まいにち はしって いる うち に、 からだ が つよく なりました。', e: 'As I ran every day, my body became stronger.' }
      ],
      mistakes: [
        { wrong: '本を読んでいるうちに、コーヒーを飲みます。(you plan to have a coffee while you read)', right: '本を読んでいる間に、コーヒーを飲みます。', why: 'This うちに wants a change that creeps up on you. A plain action done during something else is 間に.' },
        { wrong: '本を読んでいるうちに、眠いです。', right: '本を読んでいるうちに、眠くなった。', why: 'うちに needs the change itself, so なる: 眠くなった.' }
      ],
      patterns: ['ているうちに']
    },
    {
      slug: 'te-hajimete',
      title: '〜てはじめて',
      pattern: 'Verb て + はじめて',
      category: 'construction',
      meaningShort: '"Only after, and not before": you understood only once it happened.',
      explanation: `You become a parent, and suddenly you understand things your own mother used to say. You want to tell a friend that you only understood after it happened, never before. 親になってから、親の気持ちが分かった says what came after, but not that nothing came earlier.

You know てから from N5: "after doing". **はじめて** means "for the first time", and after a て-form it says that the thing happened for the first time only once the first step had been done. 親になってはじめて、親の気持ちが分かった. "Only when I became a parent did I understand how a parent feels." Nothing before that moment would have done it.

The second half is usually a realisation or a discovery: 分かる, 気づく, 知る, 気がつく. A first experience fits too. A routine does not, because はじめて is about a thing that was out of reach until then.

Now you can say what only life itself could teach you.`,
      nuance: 'The sentence often carries a little wonder or regret. The second half is often 分かる or 気がつく, but a first experience works too: 日本に来てはじめて、なっとうを食べた. What does not fit is a routine. はじめて is often written 初めて.',
      buildsOn: 'n5:te-kara',
      bridge: 'てから: after. てはじめて: only after, and not a moment before.',
      before: { t: '親になってから、親の気持ちが分かった。', r: 'おや に なって から、 おや の きもち が わかった。', e: 'After I became a parent, I understood how a parent feels.' },
      after: { t: '親になってはじめて、親の気持ちが分かった。', r: 'おや に なって はじめて、 おや の きもち が わかった。', e: 'Only when I became a parent did I understand how a parent feels.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + はじめて', example: 'なってはじめて' }
      ],
      examples: [
        { t: '外国に住んではじめて、家族の大切さが分かった。', r: 'がいこく に すんで はじめて、 かぞく の たいせつさ が わかった。', e: 'Only when I lived abroad did I see how much family matters.' },
        { t: '病気になってはじめて、健康が大切だと分かりました。', r: 'びょうき に なって はじめて、 けんこう が たいせつ だ と わかりました。', e: 'Only when I fell ill did I see that health matters.' },
        { t: '自分で作ってはじめて、料理の大変さが分かった。', r: 'じぶん で つくって はじめて、 りょうり の たいへんさ が わかった。', e: 'Only when I cooked it myself did I know how hard cooking is.' },
        { t: '先生に言われてはじめて、間違いに気がついた。', r: 'せんせい に いわれて はじめて、 まちがい に き が ついた。', e: 'Only when the teacher pointed it out did I notice the mistake.' }
      ],
      mistakes: [
        { wrong: '親になってから、親の気持ちが分かった。(you understood only then, and never before)', right: '親になってはじめて、親の気持ちが分かった。', why: 'てから only says "after". てはじめて says that this was the first time it could happen.' },
        { wrong: '親になるはじめて、気持ちが分かった。', right: '親になってはじめて、気持ちが分かった。', why: 'はじめて joins onto the て-form.' }
      ],
      patterns: ['てはじめて', 'ではじめて']
    },
    {
      slug: 'te-irai',
      title: '〜て以来',
      pattern: 'Verb て + 以来',
      category: 'construction',
      register: 'written',
      meaningShort: '"Ever since": from one event right up to now, without a break.',
      explanation: `You graduated five years ago, and you have not seen one friend since. You can say 卒業してから、彼に会っていない. It says "after graduating", but it does not make the gap feel long.

You know てから: "after doing". **以来** (いらい) is "ever since", and it runs on without a break to the present. 卒業して以来、彼に会っていない. "I have not seen him since I graduated." The first event is the start, and the second part describes a state that has continued ever since, usually with ている or ない.

以来 is a little formal. It is at home in writing, in speeches and in letters, and in careful conversation. The second half is not a single event that happened once. A thing that happened once is てから: 卒業してから、就職した.

Now you can describe what has carried on from a turning point, or what has not happened since.`,
      nuance: 'The second half is a state that continues to now, such as 会っていない, 住んでいる or 続けている. For a single event after the start, てから is right. 以来 also follows a time word: 去年以来. And それ以来 is "ever since then".',
      buildsOn: 'n5:te-kara',
      bridge: 'てから: after. て以来: ever since, without a break, right up to now.',
      before: { t: '卒業してから、彼に会っていない。', r: 'そつぎょう して から、 かれ に あって いない。', e: 'I have not seen him since I graduated.' },
      after: { t: '卒業して以来、彼に会っていない。', r: 'そつぎょう して いらい、 かれ に あって いない。', e: 'I have not seen him ever since I graduated.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + 以来', example: '卒業して以来' }
      ],
      examples: [
        { t: '日本へ来て以来、毎朝走っています。', r: 'にほん え きて いらい、 まいあさ はしって います。', e: 'Ever since I came to Japan, I have run every morning.' },
        { t: '去年病気をして以来、ケンさんは運動していない。', r: 'きょねん びょうき お して いらい、 ケン さん わ うんどう して いない。', e: 'Ken has not exercised since he fell ill last year.' },
        { t: 'アンナさんは結婚して以来、ずっと東京に住んでいる。', r: 'アンナ さん わ けっこん して いらい、 ずっと とうきょう に すんで いる。', e: 'Anna has lived in Tokyo ever since she married.' },
        { t: '入社して以来、一度も休んでいません。', r: 'にゅうしゃ して いらい、 いちど も やすんで いません。', e: 'I have not taken a single day off since I joined the company.' }
      ],
      mistakes: [
        { wrong: '大学を卒業して以来、就職した。(you got a job once, after graduating)', right: '大学を卒業してから、就職した。', why: '以来 runs on to the present. A single event after the start is てから.' },
        { wrong: '卒業した以来、彼に会っていない。', right: '卒業して以来、彼に会っていない。', why: '以来 joins onto the て-form, not the た-form.' }
      ],
      patterns: ['以来']
    },
    {
      slug: 'buri',
      title: '〜ぶり (after a gap of)',
      pattern: 'Time length + ぶりに',
      category: 'construction',
      meaningShort: '"For the first time in": the length of a gap that has just ended.',
      explanation: `You see an old friend on the street, and it is the first time in five years. You can say 卒業して以来、彼に会っていなかった, but the gap is described from the start. You want to say it as a whole, at the moment it ends.

You know 以来 from the last lesson: it measures from the start of a gap and runs on. **ぶり** measures the whole gap once it is over. Put a length of time before it: 五年ぶり, "after five years". 五年ぶりに彼に会った. "I met him for the first time in five years." The gap ends in that very sentence.

に follows, and the second half is a single event that finishes the gap: 会った, 帰った, 降った. Nothing continues, so ぶり does not go with ている. It is also the sentence you say out loud when you meet someone: 三年ぶりですね. You may already say 久しぶり: it is this ぶり on 久しい, "long", so "after a long gap".

Now you can say how long it has been since something last happened, at the very moment it happens again.`,
      nuance: 'ぶり counts a gap that is now over. A gap that goes on has no ぶり: for that, use 以来 or 間. Short units work too: 一週間ぶり, 二日ぶり.',
      buildsOn: 'te-irai',
      bridge: '以来 measures from the start of a gap. ぶり measures the whole gap, at the moment it ends.',
      before: { t: '卒業して以来、彼に会っていなかった。', r: 'そつぎょう して いらい、 かれ に あって いなかった。', e: 'I had not seen him since I graduated.' },
      after: { t: '五年ぶりに彼に会った。', r: 'ごねん ぶり に かれ に あった。', e: 'I met him for the first time in five years.' },
      formations: [
        { attachesTo: 'noun', rule: 'Length of time + ぶり(に)', example: '五年ぶりに' }
      ],
      examples: [
        { t: '三年ぶりに、国へ帰りました。', r: 'さんねん ぶり に、 くに え かえりました。', e: 'I went home for the first time in three years.' },
        { t: '一週間ぶりに晴れた。', r: 'いっしゅうかん ぶり に はれた。', e: 'It was sunny for the first time in a week.' },
        { t: 'マリアさんに会うのは、二年ぶりです。', r: 'マリア さん に あう の わ、 にねん ぶり です。', e: 'It is two years since I last saw Maria.' },
        { t: '十年ぶりに、家族みんなで旅行した。', r: 'じゅうねん ぶり に、 かぞく みんな で りょこう した。', e: 'The whole family travelled together for the first time in ten years.' }
      ],
      mistakes: [
        { wrong: '五年ぶりに彼に会っていない。(you still have not seen him)', right: '五年間、彼に会っていない。', why: 'ぶり is for a gap that has just ended. A gap still going on takes 間 or 以来.' },
        { wrong: '五年間ぶりに彼に会った。', right: '五年ぶりに彼に会った。', why: 'ぶり joins the bare length of time, without 間.' }
      ],
      patterns: ['ぶり']
    },
    {
      slug: 'te-kara-de-nai-to',
      title: '〜てからでないと',
      pattern: 'Verb て + からでないと + negative',
      category: 'construction',
      meaningShort: '"Not until that is done": a step that must come first.',
      explanation: `At a clinic, the nurse tells you not to take the medicine on an empty stomach. You want to repeat the rule: you have to eat first, or you cannot take it. 食べてから、薬を飲む is an order of events. It does not say that skipping the first step is not allowed.

You know てから from N5: "after doing". Add **でないと** and turn it into a condition. 手を洗ってからでないと、食べられない. "Unless I wash my hands first, I cannot eat." The step before てから must be done, and if it is not, the second part cannot happen.

でないと means "if it is not", and it always ends with a negative, or with a word that closes the door: 食べられない, できません, いけない. It is the polite, reasonable way to say that there is an order of things you cannot swap. In speech you will hear からじゃないと: 手を洗ってからじゃないと、だめだよ.

Now you can explain rules, steps and procedures with the one thing that matters: what has to come first.`,
      nuance: 'The ending is a negative or a ban. You cannot finish with a plain positive such as 食べる. It is common on forms, notices and in telephone replies: 上司に聞いてからでないと、答えられません.',
      buildsOn: 'n5:te-kara',
      bridge: 'Turn てから into a condition: not until that is done.',
      before: { t: '手を洗ってから、食べる。', r: 'て お あらって から、 たべる。', e: 'I wash my hands, then eat.' },
      after: { t: '手を洗ってからでないと、食べられない。', r: 'て お あらって から で ない と、 たべられない。', e: 'I cannot eat unless I wash my hands first.' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + からでないと + negative', example: '洗ってからでないと食べられない' }
      ],
      examples: [
        { t: 'ご飯を食べてからでないと、この薬は飲めません。', r: 'ごはん お たべて から で ない と、 この くすり わ のめません。', e: 'You cannot take this medicine unless you have eaten first.' },
        { t: '先生に聞いてからでないと、答えられません。', r: 'せんせい に きいて から で ない と、 こたえられません。', e: 'I cannot answer until I have asked the teacher.' },
        { t: '病院で見てもらってからでないと、会社に行けない。', r: 'びょういん で みて もらって から で ない と、 かいしゃ に いけない。', e: 'I cannot go to work until I have seen a doctor.' },
        { t: '切符を買ってからでないと、中に入れません。', r: 'きっぷ お かって から で ない と、 なか に はいれません。', e: 'You cannot go in until you have bought a ticket.' }
      ],
      mistakes: [
        { wrong: '手を洗ってから、食べられない。(it is a rule: you may not eat before washing)', right: '手を洗ってからでないと、食べられない。', why: 'てから gives an order of events. To say the second step is not allowed without the first, you need でないと.' },
        { wrong: '手を洗ってからでないと、食べます。', right: '手を洗ってからでないと、食べられません。', why: 'でないと closes the door, so it needs a negative at the end.' }
      ],
      patterns: ['からでないと']
    },
    {
      slug: 'kara-nikakete',
      title: '〜から〜にかけて',
      pattern: 'Noun + から + Noun + にかけて',
      category: 'construction',
      meaningShort: '"Somewhere from ... to ...": a stretch with blurred edges.',
      explanation: `The weather forecast tells you that the rain will come at night and last into the morning. Nobody knows the exact minute it starts or stops. You can say 月曜日から金曜日まで働く, and that is a sharp, clear span. A forecast cannot say it that way.

You know から〜まで from N5. It marks two points with hard edges: 九時から五時まで. Swap まで for **にかけて** and the edges go soft. 今夜から明日の朝にかけて、雨が降る. "From tonight through tomorrow morning, it will rain." The rain is somewhere in that stretch, and no one promises where exactly it begins or ends.

Both parts are nouns for times or places, such as 夕方 and 夜, or 関東 and 東北. Weather reports, news and notices like this phrase because they speak about stretches that are real but not neat.

Now you can say "through the night" or "all along the coast" without drawing a line.`,
      nuance: 'Deliberately vague at both ends, which から〜まで is not. For a fixed meeting, such as 十時から十二時まで, keep まで. The second half describes something that goes on or happens across the stretch.',
      buildsOn: 'n5:kara-made',
      bridge: 'から〜まで has sharp ends. から〜にかけて has soft ones: somewhere across that stretch.',
      before: { t: '月曜日から金曜日まで働く。', r: 'げつようび から きんようび まで はたらく。', e: 'I work from Monday to Friday.' },
      after: { t: '今夜から明日の朝にかけて、雨が降る。', r: 'こんや から あした の あさ に かけて、 あめ が ふる。', e: 'It will rain from tonight into tomorrow morning.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + から + Noun + にかけて', example: '夕方から夜にかけて' }
      ],
      examples: [
        { t: '夕方から夜にかけて、雪が降るでしょう。', r: 'ゆうがた から よる に かけて、 ゆき が ふる でしょう。', e: 'It will probably snow from the evening into the night.' },
        { t: '三月から五月にかけて、桜が咲きます。', r: 'さんがつ から ごがつ に かけて、 さくら が さきます。', e: 'The cherry blossoms come out somewhere between March and May.' },
        { t: '先週から今週にかけて、ずっと忙しかった。', r: 'せんしゅう から こんしゅう に かけて、 ずっと いそがしかった。', e: 'I was busy all through last week and this week.' },
        { t: '九州から四国にかけて、強い風が吹いた。', r: 'きゅうしゅう から しこく に かけて、 つよい かぜ が ふいた。', e: 'A strong wind blew across Kyushu and Shikoku.' }
      ],
      mistakes: [
        { wrong: '十時から十二時にかけて、会議があります。(the meeting is fixed, from ten to twelve)', right: '十時から十二時まで、会議があります。', why: 'A fixed span with sharp ends is から〜まで. にかけて is for stretches without exact ends.' }
      ],
      patterns: ['にかけて']
    },
    {
      slug: 'goto-ni',
      title: '〜ごとに',
      pattern: 'Noun / Counter + ごとに',
      category: 'construction',
      meaningShort: '"At each one": it comes round regularly, like clockwork.',
      explanation: `At your language school, there is a test every week, and the teacher wants to tell new students about it. You know how to say how often: 一週間に一回、テストがある. That counts the tests inside a week. What you want to say is that a test comes round at each week, one after another.

You know に from N5: it says how often within a period, as in 一週間に一回. **ごとに** says that the thing comes round at each one in turn. 一週間ごとにテストがある. "There is a test every week." A cycle, with a beat.

ごとに follows a time or a counter: 一時間ごと, 三十分ごと, 二年ごと. It can also follow other nouns: 駅ごとに, 国ごとに, "at each station", "in each country". The second part is what repeats.

Now you can describe schedules, buses and habits as they run: every half hour, every two years, at each stop.`,
      nuance: '一週間に一回 counts how many in a period. 一週間ごと names the period that repeats. The two often describe the same thing, but ごと is the one for timetables.',
      buildsOn: 'n5:ni-frequency',
      bridge: 'に tells us how often within a period. ごとに says it comes round at each one, like clockwork.',
      before: { t: '一週間に一回、テストがある。', r: 'いっしゅうかん に いっかい、 テスト が ある。', e: 'There is a test once a week.' },
      after: { t: '一週間ごとにテストがある。', r: 'いっしゅうかん ごと に テスト が ある。', e: 'There is a test every week.' },
      formations: [
        { attachesTo: 'noun', rule: 'Time or counter + ごとに', example: '三十分ごとに' }
      ],
      examples: [
        { t: '三十分ごとにバスが来ます。', r: 'さんじっぷん ごと に バス が きます。', e: 'A bus comes every thirty minutes.' },
        { t: '一時間ごとに休みましょう。', r: 'いちじかん ごと に やすみましょう。', e: 'Let\'s take a rest every hour.' },
        { t: 'ケンさんは二年ごとに引っ越している。', r: 'ケン さん わ にねん ごと に ひっこして いる。', e: 'Ken moves every two years.' },
        { t: '国ごとに、文化が違う。', r: 'くに ごと に、 ぶんか が ちがう。', e: 'Each country has its own culture.' }
      ],
      mistakes: [
        { wrong: '一時間に休みましょう。(you want to say that you rest at the end of every hour)', right: '一時間ごとに休みましょう。', why: 'に alone has no sense of a cycle. ごとに says each hour comes round in turn.' },
        { wrong: '一週間のごとにテストがある。', right: '一週間ごとにテストがある。', why: 'ごと joins directly onto the time word.' }
      ],
      patterns: ['ごとに']
    },
    {
      slug: 'oki-ni',
      title: '〜おきに',
      pattern: 'Number + 日 + おきに',
      category: 'construction',
      meaningShort: '"Every other": counts the ones you skip in between.',
      explanation: `You do the washing on Monday, skip Tuesday, and do it again on Wednesday. You want to say how often. 二日ごとに洗濯をする sounds right, and it is: it means every two days. But you want to say it from the other side, by counting the day you skip.

You know ごとに from the last lesson: it counts each one. **おき** counts the ones you leave out in between. 一日おきに洗濯をする. "I do the washing every other day." One day is skipped between the two. 一日おき means the same as 二日ごと.

With days, おき is always one less than ごと: 二日おき is every three days, and 三日おき is every four. That trips up many learners, so say the sentence out loud to hear which days you do it.

Now you can say "every other day" naturally, and you can say the gap in the middle.`,
      nuance: 'Use days with おき. With larger units, such as 一週間おき and 一年おき, native speakers do not agree on whether the gap or the cycle is meant, so a sentence with them can be read two ways. Choose days, or choose ごとに. With minutes and metres there is no day to skip, and おき means the same as ごと: 十分おきにバスが来る.',
      buildsOn: 'goto-ni',
      bridge: 'ごと counts each one. おき counts the ones you skip in between.',
      before: { t: '二日ごとに洗濯をする。', r: 'ふつか ごと に せんたく お する。', e: 'I do the washing every two days.' },
      after: { t: '一日おきに洗濯をする。', r: 'いちにち おき に せんたく お する。', e: 'I do the washing every other day.' },
      formations: [
        { attachesTo: 'noun', rule: 'Number of days + おきに', example: '一日おきに' }
      ],
      examples: [
        { t: '二日おきに、掃除をします。', r: 'ふつか おき に、 そうじ お します。', e: 'I clean every third day, with two days between.' },
        { t: 'ケンさんは一日おきに走っている。', r: 'ケン さん わ いちにち おき に はしって いる。', e: 'Ken runs every other day.' },
        { t: 'この薬は、一日おきに飲んでください。', r: 'この くすり わ、 いちにち おき に のんで ください。', e: 'Please take this medicine every other day.' }
      ],
      mistakes: [
        { wrong: '一日ごとに洗濯をする。(you wash on Monday and Wednesday, skipping the days between)', right: '一日おきに洗濯をする。', why: 'ごと counts each one, so 一日ごと is every day. Skipping one day is 一日おき.' },
        { wrong: '二日おきに洗濯をする。(you wash every two days)', right: '一日おきに洗濯をする。', why: 'おき counts the days you skip. Every two days leaves one day between, so it is 一日おき.' }
      ],
      patterns: ['おき']
    }
  ]
}

export default chapter
