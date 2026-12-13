# Verification: N2 chapters 16 to 29

Final read of `ch16.ts` to `ch29.ts` (71 lessons) after the Sonnet fixers.
Every lesson was read in full.

Lesson numbers below are the checker's, which counts by position. After the
18.2 merge the spine still calls 18.2 and 18.3 "18.3" and "18.4".

Check results at the final run:

- `check:grammar-lessons -- n3`: All checks pass.
- `check:grammar-lessons -- n4`: All checks pass.
- `check:grammar-lessons -- n5`: All checks pass.
- `check:grammar-lessons -- n2`: **51 problems, all one kind.** 36 are in
  chapters 16 to 29, and each is a word the dictionary cannot tap. There are
  eight of them, and every one is the lesson's own word: ともかく, せよ,
  いずれ, っこない, あり得ない, しょうがない, いられない and ざる. Nothing in
  the chapter files can fix them (see "Blocks approval" below). The other 15
  are in chapters 6, 10 and 12 (のみならず, ついでに, ともなって), which
  `n2-verify-ch01-15.md` covers. One ⚠ remains: 係員 in 29.3, read as two
  single kanji.
- eslint on the fourteen files: clean.

The run I started from had 76 problems in these chapters. 45 are gone,
because the word at fault was not the lesson's own (see "Sentences changed
to clear the checker"). Five are new and deliberate: ともかく in 17.4.

## Must and should findings

Every "must" and "should" for these chapters in `n2-ch16-21.md` and
`n2-ch22-29.md` was checked against the files. All were applied, apart from
the ones below. Both merges are clean: 18.1 carries にしろ and にせよ, 22.4
carries ないではいられない, both spine rows are gone, the Summary says 144
lessons, which is what the checker counts, and no `buildsOn` in any N2
chapter points at a removed slug.

Finished here:

- **"Before" sentences missing from their callback lesson.** The review asked
  for each one word for word. Five were still missing or shortened:
  - 19.10's 休めるものなら、休みたい。 is now an example in 19.9.
  - 22.2's 国の家族に会いたくてたまらない。 is now 22.1's fourth example.
  - 22.3's 試験の結果が心配でしかたがない。 is now an example in 22.2.
  - 23.2's 忙しくて、遊んではいられない。 is now an example in 23.1.
  - 25.2's あんな店には二度と行くものではない。 is now an example in 25.1.
- **19.8 shidai-de**: the before, 天気がよくなり次第、出発する。, was never in
  8.x. It is now 8.x's own after sentence, 駅に着き次第、電話します。
- **23.1 and 26.2**: each before was a cut-down copy of the callback's
  sentence. Both now carry the full sentence. For 23.1 that meant changing
  22.4's first example from 泣かずに to 泣かないで, which also gives 22.4 a
  second ないで example.
- **21.11 toka-hearsay**: `register: 'casual'` removed. The lesson's own text
  says "casual or polite".
- **21.5 kaneru**: the review's pair, 決めかねない and 決めかねる, cuts as
  決 | め | かねない. The pair is now 判断しかねない and 判断しかねる, which
  cuts cleanly and leads straight into 判断しかねます. 21.4 carries the new
  before as an example.

## Sentences changed to clear the checker

None of these is the lesson's own word, so each has another everyday word in
its place. Each was tested against the cutter.

- **16.1**: the before's reading is `しずか だが`. Spaced as `だ が` it
  shredded.
- **18.1**: にしても is read `に して も`. `しても` as one word is not in the
  dictionary.
- **18.3 to-shitara**: 宝くじ does not cut (宝 | くじ). The pair, the prose and
  mistake 1 now use 一億円もらったとしても / としたら.
- **19.6 nuki-ni**: わさび is not in the dictionary. The example is now
  砂糖抜きで、コーヒーをお願いします。 The prose still tells the sushi story.
- **19.7**: 抜きにしては is read `に して わ`.
- **19.10**: ひどく is not in the dictionary. Now 部長に厳しくしかられる and
  父が大声で怒る. The teacher became a manager, since the cast are adults.
- **20.5 kko-nai**: できっこない failed twice over (でき and っこ). Now
  あの強いチームに、勝てっこないよ。 Every reading writes `っこない` as one
  word, so one dictionary entry clears the lesson.
- **21.2 gatai**: 受け入れがたい and 理解しがたい do not cut. Now
  成功したとは言いがたい and 近寄りがたい人, which the dictionary holds whole.
  The explanation adds 言う and 近寄る to its list and quotes とは言いがたい,
  the commonest use of all.
- **21.3 osore-ga-aru**: おそれ is not in the dictionary and 恐れ is. Every
  sentence, the formations, the mistakes and the patterns now write 恐れ. The
  title keeps the kana, and the explanation says both spellings are in use.
  21.4's before changed with it.
- **21.4 kanenai**: 誤解されかねません does not cut (され). Now
  誤解を招きかねませんよ. The pair read `なり かねない`, and the cutter glossed
  that なり as 形, "style". The pair, in 21.3 and 21.4, is now
  事故が起こる恐れがある and 事故が起こりかねない.
- **21.6 to 21.8**: まい is spaced off after やむ, ある and する
  (`ある まい か`). 開くまい was read ひらくまい: a shop あく, so now あくまい.
- **21.10**: `で ある` spaced.
- **22.4**: two readings are written as the single chunk the cutter makes
  (`みずにはいられなかった`, `よまずにはいられない`). See "Left for the owner".
- **23.2**: どころではありません and どころではなかった do not cut, though
  どころではない does. Examples 1 and 2 are now plain present:
  旅行どころではない, and 熱があるので、今は食事どころではない。
- **25.6**: example 1, 安ければいい, was a second one-chip sentence (see
  "Left for the owner"). Now 練習すれば勝てるというものではない。
- **25.3**: いつか was glossed as 五日, "the 5th of the month". Example 1 now
  opens 年を取る前に.
- **27.2, 27.3**: へ in a reading is now `え`. テニス and スポーツ are in
  katakana in the reading, as ボーナス and レジ are elsewhere.

## Changes, by lesson

### Chapter 16
- **16.3 ni-hanshite**: "not just of form" is now "not only of form".
- **16.6 nagara-mo**: "simply" removed from mistake 1.
- **16.7 tsutsu**: the nuance called つつある "N2 later". It is 12.1, eleven
  chapters earlier. Now "from Chapter 12".

### Chapter 17
- **17.3 dokoro-ka**: mistake 1 marked 彼は漢字どころか、ひらがなも書ける
  wrong and gave ばかりか as right. Both are odd: nobody boasts of hiragana
  after kanji. Now この店は安いどころか、味もいい (wrong when it is cheap and
  good) against 安いばかりか. Example 4 said Maria cannot speak English. It
  is now 彼. "Simply" removed from the nuance.
- **17.4 wa-tomokaku**: every reading split the word as `とも かく`, which
  passed the checker because it tapped as とも, "certainly", and 掻く, "to
  scratch". The readings now write ともかく as one word, which is what the
  learner should tap. That is five new ✗, and they are honest ones. "It is
  usually spoken and written alike" is now "used in speech and writing
  alike".

### Chapter 18
- **18.1 ni-shitemo**: paragraph 3 said a noun attaches "directly" twice in
  two sentences. One is gone.

### Chapter 19
- **19.6 nuki-ni**: "just" removed from the mistake's bracket.

### Chapter 20
- **20.4 ni-hokanaranai**: "You have just learned" is now "You met ... in
  the last lesson".

### Chapter 21
- **21.1 uru**: example 4, こんな失敗は、二度と起こり得ない, claims a failure
  cannot happen twice, which nobody can know. Now
  起こり得る問題を、すべて考えておく必要がある。 Mistake 1's bracket said
  "swim well". The potential says "can swim".
- **21.5 kaneru**: paragraph 2 read "It looks like a negative. かねない
  said". Now one sentence in the past. Mistake 2's wrong, 友だちの誘いは、
  行きかねる, was not a sentence anyone would start. Now ごめん、明日は
  行きかねる against 行けない.
- **21.9 ka-ina-ka**: the nuance said "か否か reads いなか". Now "否か is read
  いなか".
- **21.11 toka-hearsay**: 山田さん is now やまださん, as the cast is written
  everywhere else. Mistake 2 changed two things at once (結婚だとか to
  結婚する). The wrong is now 結婚するとか, so only とか goes.

### Chapter 23
- **23.2 dokoro-dewa-nai**: "which you met earlier" is now "in Chapter 17".

### Chapter 24
- **24.4 you-ni-mo**: mistake 2's why named ようもない as "the different
  pattern". No lesson teaches it. Now "も alone is not enough."

### Chapter 25
- **25.2 mono-ka**: "The question marks nothing" is now "asks nothing".

## Checked and left alone

- **Forward use.** No sentence uses grammar placed later in N2 or at N1
  (checked against every title in `n1.md`: なしには, ことなしに,
  ではあるまいし, かのごとく, であれ, といったらない, 限りだ and the rest).
  からといって in 20.2 is 17.2, and つつ in 12.1 now sits in 12.1's own
  patterns, so 16.7 passes.
- **First mistakes.** Each is the contrast with the callback, or the
  replacement the review asked for.
- **Mistakes with a context.** Every `wrong` that is good Japanese in another
  sense carries its situation in brackets.
- **Dashes and names.** None. Only the cast appears.
- **Exclamation marks.** 25.2 and 26.1 gloss ものか and ことか with "!" ("As
  if I would!", "How happy I was!"). The spine's own bridges do the same,
  and the patterns are exclamations, so I left them. No other lesson has
  one.
- **Register.** The written lessons use plain report sentences, 20.5 and
  25.2 are casual and say so, and Chapter 29 is real shop and office keigo.
- **29.2 example 3** stays ご来店いただいて. いただき is still not in the
  dictionary, and いただいて is also what shops say.

## Blocks approval: eight words the dictionary lacks

The checker cannot pass until these tap. I did not add them, because my
brief limits me to the chapter files. Each is the word the lesson teaches,
so no other word can stand in.

| Word | Lessons | ✗ |
|------|---------|---|
| いられない, いられなかった, いられません | 22.4, 23.1, 23.2, 23.3 | 16 |
| ともかく | 17.4 | 5 |
| ざる (ざるを得ない) | 24.2 | 5 |
| せよ (にせよ) | 18.1, 18.2 | 4 |
| っこない | 20.5 | 3 |
| いずれ (いずれにせよ) | 18.1 | 1 |
| あり (あり得ない) | 21.1 | 1 |
| しょうがない | 22.2 | 1 |

What I found while looking for a way round:

- **いられない** is one fix: いられる as a kana verb in `kanaVerbs()` in
  `nihongo/backend/src/lib/set-phrases.ts`, class ichidan, beside もらえる.
  The dictionary already holds ずにはいられない and どころではない as chunks,
  but not their past or polite forms, which is why the same lesson passes on
  one line and fails on the next.
- **ともかく, いずれ, しょうがない, っこない, せよ and ざる** have no everyday
  kanji. They look like rows for `kanaWords()` in the same file. せよ and ざる
  are spaced off in the readings (`に せよ`, `やめ ざる お えない`), so the
  bare forms are what the checker asks for.
- **あり得ない** cuts as あり | 得ない with either reading. あり得る does the
  same. The dictionary needs the two forms whole.
- I have not tested any of these additions.

## Left for the owner

- **One-chip sentences.** The cutter holds 〜ばいいというものではない as one
  form and takes the verb with it, so 25.6's after,
  高ければいいというものではない。, is a single chip with an unspaced reading.
  Every ばいい sentence I tried did the same. In 22.4,
  見ずにはいられなかった and 読まずにはいられない are single chips too. They
  pass, but a word-order question on them has nothing to order.
- **Readings split into real parts.** `もの の` in all of 16.5, `に して も`
  and `に しろ` in 18.1 and 18.2. Each part taps as the right word, but the
  lesson's own word does not tap as one. ものの, にしても and にしろ as
  dictionary entries would fix that.
- **Wrong glosses on natural sentences.** うそをついた in 16.6 and 16.7 taps
  ついた as 着く, "to arrive". やめ in 24.2 taps as 止む. These are the
  cutter's choices, not the readings', and I left the sentences.
- **19.6** would be better with わさび抜きで back as its example, once わさび
  is in the dictionary. The same goes for 宝くじ in 18.3, which is the
  spine's pair.
- **Spine rows that no longer match their lessons**, all from review fixes
  and none from merges: 16.1 before (にぎやかだ → よく話す), 18.1 bridge (still
  "ても joins to one word", which the review found false), 18.3 pair (宝くじ →
  一億円), 19.3 and 19.4 (限り → かぎり), 19.8 before, 21.4 pair (事故になる →
  事故が起こる, おそれ → 恐れ), 21.5 pair, 21.8 title, 22.4 before, 23.1
  before, 24.3 pair (たばこ → 写真), 25.2 after, 25.6 before, 26.2 before,
  27.2 pair (コンビニ → 図書館), 27.3 pair and 28.1 pair (さびし → 悲し).
- **Exceptions list.** 17.2 and 23.1 now say in the lesson that their pair is
  not a minimal swap. Neither is in the spine's list.
- **`CURRICULUM.md`** still says 149 lessons for N2. The spine and the
  checker say 144.
- **21.3's title** is 〜おそれがある and its sentences write 恐れがある. If
  おそれ is added to the dictionary, the kana could come back throughout.
- **18.2 ni-shiro-ni-shiro and 21.11 toka-hearsay have empty `patterns`.**
  18.1 owns にしろ, and とか is N5's.

## Verdict

**Blocked by eight dictionary entries: いられない (with いられなかった and
いられません), ともかく, ざる, せよ, っこない, いずれ, あり得ない and
しょうがない.** `check:grammar-lessons -- n2` ends "51 problem(s)". 36 of
them are in chapters 16 to 29, all of them those eight words, and the other
15 are the three words blocking chapters 1 to 15. The lessons themselves are
ready: 39 of 71 were touched, most by one line, every must and should is
applied, both merges are clean, no slug changed, and N3, N4 and N5 pass.
Once the eight words tap, chapters 16 to 29 are ready for owner approval.
