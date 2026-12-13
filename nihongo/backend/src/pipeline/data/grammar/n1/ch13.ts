import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 13,
  title: 'Worth it, or not',
  arc: 'You can say できる and がたい, but you can\'t yet judge whether something deserves to be read, trusted or feared.',
  lessons: [
    {
      slug: 'ni-taenai',
      title: '〜に堪えない (unbearable)',
      pattern: 'Verb (見る, 聞く, 読む) + に堪えない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Too awful to bear": not fit to be seen, heard or read.',
      explanation: `A friend plays you a recording of a speech. The things said in it are so cruel that you cannot listen to the end. You want to say that it is too awful to hear. 聞けない would only say that you are unable to. You want to say that the thing itself does not deserve a hearing.

You know **がたい** from N2: この話は信じがたい, "this story is hard to believe". It says that the act is hard to do. **に堪えない** says that it is too awful to go through with. 堪える is "to bear". この話は聞くに堪えない. "This story is not fit to be heard." The judgement is on the thing, not on you.

The verbs in front are nearly always 見る, 聞く and 読む: 見るに堪えない光景, 聞くに堪えない悪口, 読むに堪えない文章. The meaning is "so ugly, so cruel or so poor that you cannot bear it".

Now you can say that something is not fit to be seen, heard or read, and you can say it in the voice of a column or a review.`,
      nuance: 'に堪えない is not about you being too weak. It is a judgement on the thing: a sight, a speech, a text that is too ugly or too poor. The set of verbs is small: 見る, 聞く, 読む. It sits in writing and in careful speech. After a noun of feeling, the same words mean something different: you will meet that in the next lesson.',
      buildsOn: 'n2:gatai',
      bridge: 'がたい says something is hard to do. に堪えない says it is too awful to go through with. Mostly 見る, 聞く, 読む.',
      before: { t: 'この話は信じがたい。', r: 'この はなし わ しんじ がたい。', e: 'This story is hard for me to believe.' },
      after: { t: 'この話は聞くに堪えない。', r: 'この はなし わ きく に たえない。', e: 'This story is not fit to be heard.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form of 見る, 聞く, 読む + に堪えない', example: '聞くに堪えない' },
        { attachesTo: 'verb-plain', rule: 'に堪えない + noun', example: '見るに堪えない光景' }
      ],
      examples: [
        { t: '彼の悪口は、聞くに堪えない。', r: 'かれ の わるくち わ、 きく に たえない。', e: 'His abuse is not fit to be heard.' },
        { t: '事故の現場は、見るに堪えない光景だった。', r: 'じこ の げんば わ、 みる に たえない こうけい だった。', e: 'The scene of the accident was a sight not fit to be seen.' },
        { t: '読むに堪えない本だ。', r: 'よむ に たえない ほん だ。', e: 'It is a book not fit to be read.' },
        { t: '試合後のインタビューは、聞くに堪えない言い訳ばかりだった。', r: 'しあいご の いんたびゅー わ、 きく に たえない いいわけ ばかり だった。', e: 'The interview after the match was nothing but excuses not fit to be heard.' }
      ],
      mistakes: [
        { wrong: '彼の態度は、許すに堪えない。', right: '彼の態度は、許しがたい。', why: 'に堪えない is for things too awful to see, hear or read. For "hard to do", the pattern is がたい.' },
        { wrong: 'この文章は、読むを堪えない。', right: 'この文章は、読むに堪えない。', why: 'The pattern is に堪えない. It is not を.' }
      ],
      patterns: ['に堪えない']
    },
    {
      slug: 'ni-taenai-feeling',
      title: '〜に堪えない (deeply felt)',
      pattern: 'Noun of feeling + に堪えない (a small fixed set)',
      category: 'expression',
      register: 'formal',
      meaningShort: '"Cannot contain": a feeling too great to hold, thanks above all.',
      explanation: `You are giving a speech at a ceremony, and many people have helped you. You want to say how thankful you are, and you want the feeling to sound as large as it is. 感謝しています is correct, but it is quiet.

You know **に堪えない** from the last lesson: この話は聞くに堪えない, a story too awful to hear. After a noun of feeling, the same words mean something else. 感謝に堪えません. "My thanks are more than I can contain." 堪える is still "to bear", but now what you cannot bear is the size of the feeling, because it is too big. The feeling is good or deep, and it spills over.

It is a fixed set: 感謝に堪えません, 感激に堪えません, 感慨に堪えない, 悲しみに堪えない. The most common is 感謝に堪えません, which you hear at the end of a speech or in a formal letter. Do not make new combinations.

Now you can end a speech of thanks in the voice of a ceremony, and you can say a feeling is deeper than words.`,
      nuance: 'The same words mean two opposite things. After 見る, 聞く or 読む, に堪えない says it is too ugly. After a noun of feeling, it says that the feeling overflows. The set is small: 感謝, 感激, 感慨, 悲しみ. It is the voice of a speech or a letter, and it is rare in a chat.',
      buildsOn: 'ni-taenai',
      bridge: 'After a noun of feeling, the same words mean you cannot contain it. Used for thanks, deep emotion and grief in formal speech.',
      before: { t: 'この話は聞くに堪えない。', r: 'この はなし わ きく に たえない。', e: 'This story is not fit to be heard.' },
      after: { t: '感謝に堪えません。', r: 'かんしゃ に たえません。', e: 'My thanks are beyond what I can contain.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun of feeling + に堪えない', example: '感謝に堪えない' },
        { attachesTo: 'noun', rule: 'Noun of feeling + に堪えません (polite)', example: '感激に堪えません' }
      ],
      examples: [
        { t: '多くの方々に支えられ、感謝に堪えません。', r: 'おおく の かたがた に ささえられ、 かんしゃ に たえません。', e: 'So many people have supported me, and my thanks are beyond what I can contain.' },
        { t: '母校の校舎を見て、感慨に堪えなかった。', r: 'ぼこう の こうしゃ お みて、 かんがい に たえなかった。', e: 'On seeing my old school building, I was filled with feelings I could not contain.' },
        { t: '事故で亡くなった方々のことを思うと、悲しみに堪えない。', r: 'じこ で なくなった かたがた の こと お おもう と、 かなしみ に たえない。', e: 'When I think of those who died in the accident, my grief is more than I can bear.' },
        { t: '皆様の温かいお言葉に触れ、感激に堪えません。', r: 'みなさま の あたたかい おことば に ふれ、 かんげき に たえません。', e: 'Touched by everyone\'s warm words, I am moved beyond what I can contain.' }
      ],
      mistakes: [
        { wrong: 'この話は、感慨に堪えない。(the story is too ugly to hear)', right: 'この話は、聞くに堪えない。', why: 'After a verb of hearing, に堪えない means too ugly. After a noun of feeling, it means a feeling too big to hold.' },
        { wrong: '好きに堪えません。', right: '感謝に堪えません。', why: 'The set is small and fixed: 感謝, 感激, 感慨, 悲しみ. Do not make new combinations.' }
      ],
      patterns: ['感謝に堪え', '感激に堪え', '感慨に堪え']
    },
    {
      slug: 'ni-taeru',
      title: '〜に堪える',
      pattern: 'Verb / noun + に堪える',
      category: 'expression',
      register: 'written',
      meaningShort: '"Good enough to": holds up when read, seen or judged.',
      explanation: `A friend lends you a children's novel and says that adults can enjoy it too. You want to say that it is good enough to read as an adult. 面白いです is about whether you like it. You want to say that the book itself passes a test.

You know **に堪えない** from the start of this chapter: 読むに堪えない本だ, a book too poor to read. Take away the negative and the meaning turns over. **に堪える** says that the thing bears reading: it holds up under your attention. 大人が読むに堪える本だ. "It is a book that holds up when an adult reads it." The test is the reader's eye, and the book passes.

You can also use a noun that names the act: 鑑賞に堪える写真, 批評に堪える論文, "a photograph that holds up when viewed", "a paper that stands up to criticism". It is a judgement about quality, written in a review or a report.

Now you can say that a work is good enough to deserve a serious reader.`,
      nuance: 'に堪える is a quality test for works: books, films, photographs, papers. It does not say that you like it, only that it survives serious attention. It is not the same as the plain use of 堪える, as in 寒さに堪える, "to endure the cold". Here it is a judgement of worth.',
      buildsOn: 'ni-taenai',
      bridge: 'Take away the negative. Something that "bears" reading or viewing is good enough to deserve it.',
      before: { t: '読むに堪えない本だ。', r: 'よむ に たえない ほん だ。', e: 'It is a book not fit to be read.' },
      after: { t: '大人が読むに堪える本だ。', r: 'おとな が よむ に たえる ほん だ。', e: 'It is a book that holds up when an adult reads it.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に堪える', example: '読むに堪える' },
        { attachesTo: 'noun', rule: 'Noun of the act + に堪える', example: '鑑賞に堪える' }
      ],
      examples: [
        { t: 'この小説は、百年たった今も読むに堪える。', r: 'この しょうせつ わ、 ひゃくねん たった いま も よむ に たえる。', e: 'A hundred years on, this novel still holds up when read.' },
        { t: '子供向けの映画だが、大人が見るに堪える作品だ。', r: 'こども むけ の えいが だが、 おとな が みる に たえる さくひん だ。', e: 'It is a film for children, but it holds up when an adult watches it.' },
        { t: '鑑賞に堪える写真を撮るのは、簡単ではない。', r: 'かんしょう に たえる しゃしん お とる の わ、 かんたん で わ ない。', e: 'It is not easy to take a photograph good enough to be appreciated.' },
        { t: 'マリアは、批評に堪える論文を書きたいと思っている。', r: 'まりあ わ、 ひひょう に たえる ろんぶん お かきたい と おもって いる。', e: 'Maria wants to write a paper that stands up to criticism.' }
      ],
      mistakes: [
        { wrong: 'この小説は面白くて、読むに堪えない。(you mean it is worth reading)', right: 'この小説は面白くて、読むに堪える。', why: 'The negative says too poor to read. If you mean it is good enough, drop the negative.' }
      ],
      patterns: ['に堪える']
    },
    {
      slug: 'ni-taru',
      title: '〜に足る',
      pattern: 'Verb / noun + に足る',
      category: 'expression',
      register: 'written',
      meaningShort: '"Worthy of": has enough quality to earn the act.',
      explanation: `You are looking for a person to take over your shop. You do not want someone clever. You want someone you can trust. You want to say that he is worth trusting, and that his worth comes from who he is.

You know **に堪える** from the last lesson: 大人が読むに堪える本だ. It says that a thing survives your attention. **に足る** says that a thing has enough quality to earn the act. 足る is the old form of 足りる, "to be enough". 信頼するに足る人だ. "He is a person worthy of trust." A book bears reading. A person earns trust. The thing in question is good enough for the act in front of it.

The verbs in front name what a person or a thing has to earn: 信頼する, 尊敬する, 任せる, 見る, 聞く. The pattern is written. It is the voice of a news report, a reference letter, a column.

Now you can say that a person, a source or a place deserves your trust or your time, with more weight than 〜できる.`,
      nuance: 'に足る is "worthy of the act". It follows verbs of trust, respect and attention: 信頼する, 尊敬する, 任せる, 見る, 聞く. The older 足る is the form you will see in print, and 足りる appears too. The negative is に足りない, which is the next lesson.',
      buildsOn: 'ni-taeru',
      bridge: 'に堪える says it survives your attention. に足る says it has enough quality to earn the action.',
      before: { t: '大人が読むに堪える本だ。', r: 'おとな が よむ に たえる ほん だ。', e: 'It is a book that holds up when an adult reads it.' },
      after: { t: '信頼するに足る人だ。', r: 'しんらい する に たる ひと だ。', e: 'He is a person worthy of trust.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に足る', example: '信頼するに足る' },
        { attachesTo: 'noun', rule: 'Noun of the act + に足る', example: '尊敬に足る' }
      ],
      examples: [
        { t: '信頼するに足る情報は、まだ見つかっていない。', r: 'しんらい する に たる じょうほう わ、 まだ みつかって いない。', e: 'Information worthy of trust has not yet been found.' },
        { t: 'ケンは、この仕事を任せるに足る人だ。', r: 'けん わ、 この しごと お まかせる に たる ひと だ。', e: 'Ken is a person worthy of being given this job.' },
        { t: 'この博物館は、一日かけて見るに足る場所だ。', r: 'この はくぶつかん わ、 いちにち かけて みる に たる ばしょ だ。', e: 'This museum is a place worth a whole day of looking.' },
        { t: '尊敬するに足る先生に出会えた。', r: 'そんけい する に たる せんせい に であえた。', e: 'I was able to meet a teacher worthy of respect.' }
      ],
      mistakes: [
        { wrong: '彼は信頼するに堪える人だ。', right: '彼は信頼するに足る人だ。', why: 'に堪える says a work survives your attention. A person who earns trust is に足る.' }
      ],
      patterns: ['に足る']
    },
    {
      slug: 'ni-tarinai',
      title: '〜に足りない',
      pattern: 'Verb / noun + に足りない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not worth": too small to deserve the act.',
      explanation: `Your friend is upset about a small mistake in a report, and she is going to argue about it. You want to tell her that it is too small to bother with. You are not saying that it is hard to do. You are saying that it does not deserve the effort.

You know **に足る** from the last lesson: 信頼するに足る人だ. Make it negative, **に足りない**, and the meaning turns over: not worth the act. 恐れるに足りない相手だ. "He is an opponent not worth fearing." The negative is a judgement that the thing is too small, too poor or too weak to deserve the act.

The phrase you will meet most is 取るに足らない, "trivial", also said 取るに足りない: 取るに足らないことで争う. Both negatives are correct: 足らない from the old 足る, 足りない from 足りる. The same logic runs through 恐れるに足りない and 驚くに足りない, "nothing to be surprised at".

Now you can say that something is not worth your time, in the voice of a calm judgement.`,
      nuance: '取るに足らない is a set phrase and the most common use: 取るに足らない問題, 取るに足らない存在. The other forms follow the same logic. It is a calm, rather cold judgement. Do not confuse it with 足りない in the sense of "there is not enough", as in 時間が足りない.',
      buildsOn: 'ni-taru',
      bridge: 'The negative of に足る: not worth doing. 取るに足らない, "trivial", is the phrase you will meet most.',
      before: { t: '信頼するに足る人だ。', r: 'しんらい する に たる ひと だ。', e: 'He is a person worthy of trust.' },
      after: { t: '恐れるに足りない相手だ。', r: 'おそれる に たりない あいて だ。', e: 'He is an opponent not worth fearing.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Dictionary form + に足りない', example: '恐れるに足りない' },
        { attachesTo: 'verb-plain', rule: '取る + に足らない / に足りない (set phrase)', example: '取るに足らない' }
      ],
      examples: [
        { t: '取るに足りないことで、アンナと争うつもりはない。', r: 'とる に たりない こと で、 あんな と あらそう つもり わ ない。', e: 'I have no intention of arguing with Anna over something so trivial.' },
        { t: '初戦の相手は、恐れるに足りないチームだった。', r: 'しょせん の あいて わ、 おそれる に たりない ちーむ だった。', e: 'Our opponent in the first match was a team not worth fearing.' },
        { t: '彼が反対したのは、驚くに足りない。', r: 'かれ が はんたい した の わ、 おどろく に たりない。', e: 'That he objected is nothing to be surprised at.' },
        { t: 'その噂は、取るに足らない話だと思う。', r: 'その うわさ わ、 とる に たらない はなし だ と おもう。', e: 'I think that rumour is not worth bothering about.' }
      ],
      mistakes: [
        { wrong: '彼の話は、信頼するに足る。(you think he is untrustworthy)', right: '彼の話は、信頼するに足りない。', why: 'に足る says it earns trust. To say it does not, use the negative に足りない.' },
        { wrong: '取るに足るないことだ。', right: '取るに足らないことだ。', why: '足る is the old verb, and its negative is 足らない, as 取る becomes 取らない. 足りる gives 足りない. 足るない is neither.' }
      ],
      patterns: ['に足りない', 'に足りません', 'に足らない']
    },
    {
      slug: 'ni-katakunai',
      title: '〜に難くない',
      pattern: 'Noun / Verb + に難くない (a small fixed set)',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not hard to": easy to imagine or understand.',
      explanation: `A writer describes a family waiting for news after a flood. The writer does not describe their feelings. The writer says that anyone can see how they felt. You want the same effect: you do not explain, you only say that it is easy to see.

You know **がたい** from N2: 彼の言い分は信じがたい, "his side of the story is hard to believe". がたい can be written 難い, "hard", and on its own that word is read かたい. Make it negative, **難くない**, and it means "not hard to": 彼の言い分は理解に難くない. "His side of the story is not hard to understand." The writer invites the reader to join in the conclusion. The tone is calm and a little formal.

It is a fixed set, and only a few nouns and verbs go in front: 想像, 理解, 推測, 察する. 想像に難くない is the one you will see most. 理解に難くない and 察するに難くない follow.

Now you can write that something is easy to imagine, and let your reader fill in the rest.`,
      nuance: 'The set is small: 想像, 理解, 推測, 察する. Do not put other words in front of に難くない. It often follows a long clause with かは: 彼がどんなに苦労したかは、想像に難くない. The writer is sure that the reader sees the same thing.',
      buildsOn: 'n2:gatai',
      bridge: 'がたい can be written 難い, "hard". Make it negative, 難くない, and it means "not hard to". Used with 想像 and 理解.',
      before: { t: '彼の言い分は信じがたい。', r: 'かれ の いいぶん わ しんじ がたい。', e: 'His side of the story is hard to believe.' },
      after: { t: '彼の言い分は理解に難くない。', r: 'かれ の いいぶん わ りかい に かたくない。', e: 'His side of the story is not hard to understand.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (想像, 理解, 推測) + に難くない', example: '想像に難くない' },
        { attachesTo: 'verb-plain', rule: 'Dictionary form (察する) + に難くない', example: '察するに難くない' }
      ],
      examples: [
        { t: '長く待たされた客が怒ったことは、想像に難くない。', r: 'ながく またされた きゃく が おこった こと わ、 そうぞう に かたくない。', e: 'It is not hard to imagine that the customers who were kept waiting for so long got angry.' },
        { t: 'マリアがどんなに苦労したかは、想像に難くない。', r: 'まりあ が どんなに くろう した か わ、 そうぞう に かたくない。', e: 'It is not hard to imagine how much Maria struggled.' },
        { t: '彼が反対する理由は、理解に難くない。', r: 'かれ が はんたい する りゆう わ、 りかい に かたくない。', e: 'The reason he objects is not hard to understand.' },
        { t: '今の経済状況を見れば、将来が厳しいことは、察するに難くない。', r: 'いま の けいざい じょうきょう お みれば、 しょうらい が きびしい こと わ、 さっする に かたくない。', e: 'Looking at the present economy, it is not hard to see that the future will be hard.' }
      ],
      mistakes: [
        { wrong: '彼がどんなに苦労したかは、想像しがたい。(anyone can see how hard it was for him)', right: '彼がどんなに苦労したかは、想像に難くない。', why: 'がたい says you cannot bring yourself to imagine it. To say anyone can see it, make the same 難い negative: 想像に難くない.' },
        { wrong: '食べるに難くない。', right: '想像に難くない。', why: 'Do not make new combinations. The set is small: 想像, 理解, 推測, 察する.' }
      ],
      patterns: ['難くない']
    }
  ]
}

export default chapter
