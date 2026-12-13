import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 11,
  title: 'How it turned out',
  arc: 'You can say what happened afterwards. You can\'t yet say it came after a long struggle, ended badly, never continued, or was seen through to the end.',
  lessons: [
    {
      slug: 'sue-ni',
      title: '〜末に',
      pattern: 'Verb た / Noun の + 末に',
      category: 'expression',
      register: 'formal',
      meaningShort: '"After a long stretch of": a result reached through effort or wavering.',
      explanation: `A colleague has just handed in her notice. She did not do it on a whim. She went back and forth for months, lost sleep, and talked to everyone. You want to say that, and 後で is too small for it. It only says one thing came after another.

You know **後で** from N5: neutral, a plain "after". よく考えた後で、会社をやめた. "After thinking carefully, I left the company." It would also fit "after lunch".

**末に** keeps the same shape and changes the weight. よく考えた末に、会社をやめた. 末 is the far end of something, the tip of a branch or the close of a year. Here it is the end of a long road: weighing, arguing, struggling. What stands in front is the long effort, in the た-form, or a noun with の: 長い議論の末に. What comes after is the result you finally reached, a decision or an outcome.

It belongs to writing and formal speech, and it sounds as if the speaker respects the trouble taken.

Now you can say that something came at the end of a hard stretch, and the stretch counts.`,
      nuance: '末 needs a stretch of effort or doubt. You cannot use it for something quick or ordinary: 「顔を洗った末に、朝ごはんを食べた」 sounds absurd. 末に can lead to a good or a bad result, and it can also lose the に: 悩んだ末、決めた.',
      buildsOn: 'n5:ato-de',
      bridge: '後で is a neutral "after". 末 is the far end: after a long stretch of effort or wavering, finally this.',
      before: { t: 'よく考えた後で、会社をやめた。', r: 'よく かんがえた あと で、 かいしゃ お やめた。', e: 'After thinking carefully, I left the company.' },
      after: { t: 'よく考えた末に、会社をやめた。', r: 'よく かんがえた すえ に、 かいしゃ お やめた。', e: 'After a long stretch of careful thought, I left the company.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + 末に', example: '悩んだ末に' },
        { attachesTo: 'noun', rule: 'Noun + の + 末に', example: '議論の末に' }
      ],
      examples: [
        { t: '三年間悩んだ末に、留学を決めた。', r: 'さんねんかん なやんだ すえ に、 りゅうがく お きめた。', e: 'After three years of worrying, I decided to study abroad.' },
        { t: '長い話し合いの末に、二つの会社は一つになった。', r: 'ながい はなしあい の すえ に、 ふたつ の かいしゃ わ ひとつ に なった。', e: 'After a long discussion, the two companies became one.' },
        { t: '何度も失敗した末に、やっと成功した。', r: 'なんど も しっぱい した すえ に、 やっと せいこう した。', e: 'After failing many times, they finally succeeded.' },
        { t: '長く迷った末に、買った。', r: 'ながく まよった すえ に、 かった。', e: 'After a long time of dithering, I bought it.' }
      ],
      mistakes: [
        { wrong: '顔を洗った末に、朝ごはんを食べた。(an ordinary morning)', right: '顔を洗った後で、朝ごはんを食べた。', why: '末に needs a long stretch of effort or doubt. For a plain "after", 後で.' },
        { wrong: '悩む末に、決めた。', right: '悩んだ末に、決めた。', why: '末に follows the た-form of the verb, because the struggle is already over.' }
      ],
      patterns: ['末に']
    },
    {
      slug: 'ageku',
      title: '〜あげく',
      pattern: 'Verb た / Noun の + あげく',
      category: 'expression',
      meaningShort: '"In the end, after all that": the long road ends badly.',
      explanation: `A friend spent the whole afternoon trying to choose a bag. She walked into six shops and compared every one. In the end she bought nothing, and went home tired. You want to say it with the right tone: all that trouble, and for what?

You know **末に** from the last lesson: after a long stretch of effort or doubt, a result. 長く迷った末に、買った. The result can be good.

**あげく** has the same shape and the same long road. 長く迷ったあげく、何も買わなかった. "After dithering for ages, she ended up buying nothing." What changes is the ending. After あげく the result is nearly always disappointing, tiring or regretted. It is the same walk, but the speaker is sighing at the end of it.

The part in front is the た-form of the verb, or a noun with の: 苦労のあげく. The pair is a shift of feeling: do not swap 末に for あげく when the outcome is something to be proud of.

Now you can complain about the whole saga in one phrase.`,
      nuance: 'あげく does not lead to a success you are proud of. The second half often has 結局 or 〜てしまった. It is also written as 挙句 but is nearly always kana. A noun can come before it too: 言い争いのあげく.',
      buildsOn: 'sue-ni',
      bridge: 'The same long road, but あげく ends somewhere disappointing.',
      before: { t: '長く迷った末に、買った。', r: 'ながく まよった すえ に、 かった。', e: 'After a long time of dithering, I bought it.' },
      after: { t: '長く迷ったあげく、何も買わなかった。', r: 'ながく まよった あげく、 なにも かわなかった。', e: 'After a long time of dithering, I ended up buying nothing.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + あげく', example: '迷ったあげく' },
        { attachesTo: 'noun', rule: 'Noun + の + あげく', example: '言い争いのあげく' }
      ],
      examples: [
        { t: '三時間も待ったあげく、店は閉まっていた。', r: 'さんじかん も まった あげく、 みせ わ しまって いた。', e: 'After waiting three whole hours, we found the shop was shut.' },
        { t: '友だちと言い合ったあげく、会わなくなった。', r: 'ともだち と いいあった あげく、 あわなく なった。', e: 'After arguing with my friend, we stopped seeing each other.' },
        { t: '部長は長く悩んだあげく、計画をやめてしまった。', r: 'ぶちょう わ ながく なやんだ あげく、 けいかく お やめて しまった。', e: 'After agonising for a long time, the manager dropped the plan.' },
        { t: '道に迷ったあげく、約束の時間に遅れた。', r: 'みち に まよった あげく、 やくそく の じかん に おくれた。', e: 'After getting lost, I was late for the appointment.' }
      ],
      mistakes: [
        { wrong: '何度も練習したあげく、優勝できた。(you are proud of the win)', right: '何度も練習した末に、優勝できた。', why: 'あげく sighs at where the long road ended. A success you are proud of needs 末に.' },
        { wrong: '悩むあげく、何も買わなかった。', right: '悩んだあげく、何も買わなかった。', why: 'あげく follows the た-form, because the trouble is already over.' }
      ],
      patterns: ['あげく']
    },
    {
      slug: 'kiri',
      title: '〜きり (just, only)',
      pattern: 'Number word / Noun + きり',
      category: 'expression',
      meaningShort: '"Just, and no more": だけ with a sense of "that is all there is".',
      explanation: `You want to speak to your friend about something private, and you want the others to leave. You can say 二人だけで話したい. That is clear and correct. It marks out the two of you. But it does not feel the room being emptied.

You know **だけ** from N5: only that, and nothing outside it. **きり** does the same job and adds a closing feeling: that is all there is, the door is shut. 二人きりで話したい. "I want to talk with just the two of us." きり comes from 切る, "to cut": a cut line, with nothing past it.

It sticks mostly to number words and words for people: 一人きり, 二人きり, 一度きり, 今回きり. You hear 二人きり for a couple alone, 一人きり for loneliness, and 一度きり for something that happens once.

Now you can say "just the two of us" or "once only", with the weight of finality.`,
      nuance: 'きり does not combine freely with ordinary nouns. 「パンきり食べた」 is wrong: use だけ there. In たきり, which comes next, the same cut line follows a verb.',
      buildsOn: 'n5:dake',
      bridge: 'きり is だけ with a sense of "and that is all there is". Common with numbers: 一人きり, 一度きり.',
      before: { t: '二人だけで話したい。', r: 'ふたり だけ で はなしたい。', e: 'I want to talk with just the two of us.' },
      after: { t: '二人きりで話したい。', r: 'ふたり きり で はなしたい。', e: 'I want to talk with only the two of us, no one else.' },
      formations: [
        { attachesTo: 'number-word', rule: 'Number word + きり', example: '二人きり、一度きり' },
        { attachesTo: 'noun', rule: 'Person と + number word + きり', example: '子どもと二人きり' }
      ],
      examples: [
        { t: '今夜は、家にマリア一人きりだ。', r: 'こんや わ、 いえ に まりあ ひとり きり だ。', e: 'Tonight Maria is alone in the house.' },
        { t: '彼に会ったのは一度きりだ。', r: 'かれ に あった の わ いちど きり だ。', e: 'I have met him only once.' },
        { t: 'こんなチャンスは一度きりだ。', r: 'こんな ちゃんす わ いちど きり だ。', e: 'A chance like this comes only once.' },
        { t: '部屋で子どもと二人きりで過ごした。', r: 'へや で こども と ふたり きり で すごした。', e: 'I spent the time alone with the child in the room.' }
      ],
      mistakes: [
        { wrong: 'パンきり食べた。', right: 'パンだけ食べた。', why: 'きり clings to number words and people. For an ordinary noun, だけ is the word.' }
      ],
      patterns: ['きり']
    },
    {
      slug: 'ta-kiri',
      title: '〜たきり',
      pattern: 'Verb た + きり',
      category: 'expression',
      meaningShort: '"Did it once and nothing since": the next step never came.',
      explanation: `An old friend moved to another city, and you saw him once, at the station. That was years ago. Nothing has followed since: no letter, no visit. You want to say it, and let the gap sound a little sad.

You know **きり** from the last lesson: だけ with a closing feeling, "that and no more", as in 一度きり. Put it after a verb in the た-form and the same idea moves in time. 彼に会ったのは一度きりだ becomes 彼には一度会ったきりだ. "I met him once, and that was it." The cut line falls just after the action. Nothing that you would expect to follow it has happened.

The sentence usually ends with a negative or a state that has gone on: 連絡がない, 帰ってこない, 会っていない. You may remember **て以来** from N3. 会って以来 also says "since then", but it is a neutral stretch of time. たきり carries the let-down: the next step was due, and it never came.

Now you can say "and I have not heard from him since".`,
      nuance: 'たきり is nearly always followed by a negative or a lasting state. 「大学を出たきり、五年間ずっと働いている」 sounds odd. If nothing disappointing is meant, use て以来: 大学を出て以来、ずっと働いている.',
      buildsOn: 'kiri',
      bridge: 'After a verb in た, "only that" becomes "that once, and nothing since". The next step you expected never came. Compare て以来, which has no such disappointment.',
      before: { t: '彼に会ったのは一度きりだ。', r: 'かれ に あった の わ いちど きり だ。', e: 'I have met him only once.' },
      after: { t: '彼には一度会ったきりだ。', r: 'かれ に わ いちど あった きり だ。', e: 'I met him once, and that was the last time.' },
      formations: [
        { attachesTo: 'verb-ta', rule: 'Verb た + きり + negative or lasting state', example: '出たきり、帰ってこない' }
      ],
      examples: [
        { t: '兄は家を出たきり、連絡がない。', r: 'あに わ いえ お でた きり、 れんらく が ない。', e: 'My brother left home, and we have heard nothing since.' },
        { t: '彼女とは卒業式で会ったきりだ。', r: 'かのじょ と わ そつぎょうしき で あった きり だ。', e: 'I met her at the graduation ceremony, and have not seen her since.' },
        { t: '旅行に行ったきり、母から何の知らせもない。', r: 'りょこう に いった きり、 はは から なんの しらせ も ない。', e: 'My mother went on a trip, and there has been no word from her since.' },
        { t: '貸した本は、友だちが持って行ったきり返ってこない。', r: 'かした ほん わ、 ともだち が もって いった きり かえって こない。', e: 'The book I lent was taken away by my friend and never came back.' }
      ],
      mistakes: [
        { wrong: '大学を出たきり、五年間ずっと働いている。(a plain "since")', right: '大学を出て以来、五年間ずっと働いている。', why: 'たきり carries the disappointment of a next step that never came. For a neutral "since", use て以来.' },
        { wrong: '兄は家を出るきり、連絡がない。', right: '兄は家を出たきり、連絡がない。', why: 'きり after a verb takes the た-form: the action is done, and nothing has followed.' }
      ],
      patterns: ['たきり']
    },
    {
      slug: 'nuku',
      title: '〜ぬく',
      pattern: 'Verb ます-stem + ぬく',
      category: 'expression',
      meaningShort: '"Carry through to the end": by effort, against difficulty.',
      explanation: `A friend ran the whole of a long mountain road, with a bad knee, in the rain. You want to say more than that she finished. She did not give up, and the finish was won.

You know **きる** from N3: it reaches the end of the action. 山道を走りきった. "I ran the whole mountain road." The sentence says it was completed, and does not say whether it was hard.

**ぬく** goes through to the end by getting past trouble. 山道を走りぬいた. "I ran the whole mountain road, and I did not give up." Attach it the way you attach きる: take the ます-stem, and add ぬく. 走り, then ぬいた. The result is a verb, and it conjugates like any う-verb: ぬいた, ぬいて, ぬけば.

You will see it with verbs of effort and endurance: 戦う, 耐える, 考える, やる, 生きる. 考えぬく, "think a thing through". The word already tells you that things were hard, so you do not need another word to say so.

Now you can praise someone for seeing a thing through.`,
      nuance: 'ぬく suggests difficulty. For something easy, きる is the right word: 「五分でパンを食べぬいた」 is wrong. ぬく attaches to a verb that can reach a point of completion, which is why it is common with words of endurance and thought.',
      buildsOn: 'n3:kiru',
      bridge: 'きる reaches the end. ぬく reaches it through hardship, by refusing to give up.',
      before: { t: '山道を走りきった。', r: 'やまみち お はしりきった。', e: 'I ran the whole mountain road.' },
      after: { t: '山道を走りぬいた。', r: 'やまみち お はしりぬいた。', e: 'I ran the whole mountain road, right through, without giving up.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'Verb ます-stem + ぬく', example: '走りぬく' }
      ],
      examples: [
        { t: '最後まで戦いぬいたチームに、拍手が送られた。', r: 'さいご まで たたかいぬいた ちーむ に、 はくしゅ が おくられた。', e: 'Applause was given to the team that fought to the very end.' },
        { t: '父は苦しい時期も店を守りぬいた。', r: 'ちち わ くるしい じき も みせ お まもりぬいた。', e: 'My father held on through the hard times and kept the shop going.' },
        { t: '長い病気と戦いぬいた祖父は、九十歳まで生きた。', r: 'ながい びょうき と たたかいぬいた そふ わ、 きゅうじゅっさい まで いきた。', e: 'My grandfather fought a long illness and lived to ninety.' },
        { t: '考えぬいた末に、アンナは答えを出した。', r: 'かんがえぬいた すえ に、 あんな わ こたえ お だした。', e: 'After thinking it right through, Anna gave her answer.' }
      ],
      mistakes: [
        { wrong: '五分でパンを食べぬいた。(an easy thing)', right: '五分でパンを食べきった。', why: 'ぬく is for finishing against difficulty. A plain "all of it" is きる.' },
        { wrong: '走るぬいた。', right: '走りぬいた。', why: 'ぬく takes the ます-stem: 走り, not 走る.' }
      ],
      patterns: ['ぬいた', 'ぬいて', 'ぬく']
    }
  ]
}

export default chapter
