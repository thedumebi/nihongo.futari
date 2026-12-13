# Verification: N1 chapters 11 to 20

Final read of `ch11.ts` to `ch20.ts` (74 lessons) after the Sonnet fixers.
Every lesson was read in full.

Check results at the final run:

- `check:grammar-lessons -- n1`: All checks pass. Two ⚠: 4.4 翌|朝 (outside
  this read) and 13.2 感|慨 (a dictionary gap, see "Left for the owner").
- `check:grammar-lessons -- n2`: All checks pass (one ⚠, 29.3 係|員).
- `check:grammar-lessons -- n3`: All checks pass.
- `check:grammar-lessons -- n4`: All checks pass.
- `check:grammar-lessons -- n5`: All checks pass (two ⚠, both 4.1 百三番).
- eslint on `data/grammar/n1`: clean.

No lower-level ✗ names any N1 lesson, inside or outside these chapters.

## Must and should findings

Every "must" and "should" for chapters 11 to 20 in `n1-ch08-12.md`,
`n1-ch13-17.md` and `n1-ch18-20.md` was checked against the files. All were
applied, apart from the ones below. There were no merges in these chapters,
so no slug was removed and no `buildsOn` in any N1 chapter is left dangling.

Applied items that I finished or put right:

- **16.6 te-mo-sashitsukaenai**, example 4: the reading the fixer wrote for
  ご住所をお教えください had one お too few (`お おしえ`, which is を plus
  しえ). Now `お おおしえ`.
- **16.3 nai-mono-demo-nai**: four readings split the verb from its ない
  (`てつだわ ない`). 手伝わない cuts as one word, so they are now
  `てつだわない`, `かわない`, `ゆるさない`, `いかない`. The same in the before
  of 16.4.
- **13.5 ni-tarinai**: the review made 取るに足らない the form "you will meet
  most", but the nuance, the bridge and the formation row still said
  取るに足りない. All three now say 足らない, and the row gives both.
- **12.2 no-kiwami**: the new "which one?" mistake (無責任極みだ) was second.
  It is now first.
- **18.5 to-aimatte**: the nuance still said "attaches to a noun, not to a
  clause", against the corrected mistake 2. The words "not to a clause" are
  gone.
- **18.6 wo-mono-tomo-sezu**, example 1: the Japanese was changed to
  ケンたち but the English still said "The climbers".
- **11.5 to-areba**: the review's formation example 必要とあれば sat in a row
  labelled "Plain verb". It now has its own な-adjective row, and the verb
  row has a verb (客が来るとあれば).

Declined by the fixers because the dictionary cannot cut the word, and left
that way after I tested each one again:

- **11.6 koto-tote**, example 3: おかけ does not tap with any spacing
  (`お おかけ`, `お お かけ`, おかけいたしました). ご迷惑をかけてしまいました
  stays.
- **13.6 ni-katakunai**, before: 理解しがたい does not tap (がたい is only
  found inside 信じがたい). See 13.6 below for what the pair is now.
- **15.3** (トーナメント), **16.5** (ほう in kana), **18.6** (けが), **11.5**
  (いつでも), **12.3** (いただき): the fixers' replacements read well and stay.
- **14.4 zu-ni-wa-okanai**: the readings write `なかせずにはおかない` with no
  spaces. This is correct: the tokeniser holds the whole form as one chip,
  and a spaced reading fails.

## Changes, by lesson

### Callback sentences

Six `before` sentences inside N1 were not in their callback lesson, so the
"Last time" card would show a sentence the learner had not met. Each is now
there word for word:

- **12.1** gained 贅沢極まりない生活だ。 (in place of the 不親切 example), for
  12.2.
- **12.3**'s before is now 贅沢の極みだ。, which is 12.2's after (it had です).
- **13.1** example 3 is now 読むに堪えない本だ。, for 13.3. **13.4**'s before
  is now 13.3's after, 大人が読むに堪える本だ。
- **14.1**'s pair is now in the past (中止せざるを得なかった →
  中止を余儀なくされた), which is what the lesson's opening says and what
  14.2's before quotes.
- **14.3** gained 彼は謝らずには済まない。 as example 5, for 14.4.
- **15.1** example 4 is now ケンが来ないなら、自分で行くまでだ。, and that is
  15.4's before. 15.1 gained 聞かれたら、答えるまでだ。 as example 5, for
  15.2. **15.4** gained ここまで来るまでもない。 as example 5, for 15.5.
- **17.1** now has 子供ならではの考えだ。 and これは彼ならではの仕事だ。, for
  17.2 and 17.3 (the アンナ example went, to stay at five).

Left as they are, because the spine says the before is a stepping stone or a
shift of job, and the lesson says so: 11.6, 16.4, 17.5, 18.3, 18.4, 20.2.

### Chapter 11
- **11.1 yue-ni**: 顔見知り was cut 顔|見 and could not be tapped. Now
  知り合い.
- **11.2 ga-yue-ni**: "It is an old form of の" is now "an old が that does
  the job of の". Example 4's 複雑すぎる was glossed "so complex".
- **11.3 ba-koso**: the prose quoted the pair with のだ, the pair has のです.
- **11.6, 11.7**: "just" removed. 11.7's mistake now answers with から, its
  callback, where it had ので.

### Chapter 12
- **12.1 kiwamarinai**: the nuance said "two kanji" and listed 不愉快. Now
  "two or three".
- **12.2 no-kiwami**: "贅沢極まりない生活だ is an adjective ending" reworded.
- **12.5 to-ittara-nai**: mistake 2 marked 静かだといったらない wrong. Many
  grammars allow だ there. Replaced with とても恥ずかしいといったらない.
  "not just a bit" reworded.

### Chapter 13
- **13.2 ni-taenai-feeling**: the prose quoted 13.1 as 聞くに堪えない話だ. Now
  この話は聞くに堪えない, the sentence 13.1 has.
- **13.3 ni-taeru**: "from the last lesson" was wrong (に堪えない is 13.1).
- **13.4 ni-taru**: "the ones that follow a worth" reworded.
- **13.6 ni-katakunai**: the fixer's before, 彼の気持ちは信じがたい ("his
  feelings are hard to believe"), is not something anyone says. The pair is
  now 彼の言い分は信じがたい → 彼の言い分は理解に難くない: one subject, both
  natural, and 信じがたい taps. The prose follows it, and the line "It is
  written 難い, and it is made of the same kanji" now says that がたい can be
  written 難い and that the word alone is read かたい.

### Chapters 14 to 16
- **15.5 ni-wa-oyobanai**: paragraph 3 gave the same two phrases twice in a
  row. The first pair is now 謝るには及ばない and お見送りには及びません.
- **16.3 nai-mono-demo-nai**: the prose quoted やりたくないわけではない, the
  pair has やらないわけではない. With the pair's sentence, "it denies a
  refusal" said nothing new, so the next line now says what the pattern
  adds: an offer that waits for the terms.
- **16.6 te-mo-sashitsukaenai**: the prose wrote さしつかえ in kana and
  glossed it "no trouble", the pair has 差し支え and "no difficulty".

### Chapter 17
- **17.1 nara-de-wa**: "You do not need the derivation to use it, and one
  line of it is all you need" reworded.
- **17.3 wo-oite**: "from the last two lessons" was wrong (ならでは is 17.1).
  "te-form" is now "て-form", here and in 18.5.
- **17.8 ikan-ni-yorazu**: after the third partner was added, "Both close a
  clause" is now "All three".
- **17.9 you-ni-yotte-wa**: "whatever follows it is a noun" reworded.

### Chapter 18
- **18.5 to-aimatte**: example 1, 好天と相まって、祭りは大変な人出だった, had
  no first force. Now 連休と好天が相まって, which also shows the AとBが form
  the review added. `が相まって` joined the patterns. "simply" removed twice,
  and "The pair above" is now "The pair" (also in 18.11).
- **18.1, 18.2, 18.6, 18.10**: "just" and "simply" removed.
- **18.11 wo-yoso-ni**: the opening had a daughter, the pair says "he". Now
  a son. 遊んでいる of an adult was "plays with her friends".

### Chapter 19
- **19.2 tomo-naru-to**: "What follows is the natural result: みんな, 違う,
  重い" listed みんな as a result. The nuance offered となると, which this
  level does not teach in that sense.
- **19.4 taru-mono**: "it is a speech and a proverb pattern" reworded.
- **19.6 to-ii-to-ii**: "does not lose to the professionals" is now "is a
  match for".
- **19.5, 19.6, 19.7**: "just" removed ("Not only A, not only B").
- **19.8 nari-nari**: the opening offered "send a message", the pair has a
  letter.

### Chapter 20
- **20.1 meku**: "Days with a hint of spring go on" and "are going on" are
  now "continue". "The set above" is now "The set".
- **20.3, 20.4, 20.5**: "simply" removed. "the famous set" in 20.4 reworded.

## Checked and left alone

- **Forward use.** No sentence uses N1 grammar taught later. にして in 17.5
  is 17.4, とは in 19.3 is 10.12, まで in 20.7 is N5.
- **First mistakes.** Each is the contrast with the callback. The
  exceptions are the ones the review set: 12.1 (とても added to the new
  form), 15.1 (turned round, because the callback swap is good Japanese).
- **Fixed-phrase lessons.** 12.3, 13.2, 13.6 and 20.1 each list one set, the
  same in the explanation, the nuance and the mistakes, and their examples
  stay inside it.
- **Old forms.** Each has its one plain line and stops there: が in がゆえに,
  ば in ばこそ, とて, 足る, たる, あろう, いかん, ならでは.
- **Register.** The ceremonial lessons (11.6, 12.3, 13.2, 15.5, 16.6) use
  humble or polite sentences. The spoken ones (12.5, 16.1, 19.1, 19.5) do
  not appear in notices.
- **Dashes, exclamation marks, names.** None. Only the cast appears.
- **Known gaps.** No 足 as a noun, no メール, in any sentence.
- **19.6 example 4**, 顔といい服といい、泥だらけだ: the review put it there
  as 19.7's callback. 泥だらけだ is closer to a state than a judgement, but
  the sentence is said, and 19.7 needs the pair.

## Left for the owner

- **Spine rows that no longer match their lessons.** None come from a
  merge, so I did not edit `curriculum/n1.md`. From this read: 12.3 before
  (です → だ), 13.6 pair (彼の気持ち → 彼の言い分, 想像 → 理解), 14.1 pair
  (now past), 15.4 before. From the review fixes: 11.3 (のだ → のです), 11.4
  (込んで → 混んで), 11.5 before (彼 → ケン), 13.1 pair, 16.5 before (方),
  17.8 before, 18.6 pair (ひざの痛み).
- **`CURRICULUM.md`** still says 140 lessons for N1 (lines 311, 395, 400).
  The spine and the checker say 138.
- **Dictionary gaps to add.** 感慨 (13.2, cut 感|慨, a member of the
  lesson's set), がたい after a する verb (理解しがたい, 想像しがたい), おかけ
  (ご迷惑をおかけしました), 顔見知り, いつでも, けが, トーナメント. With
  がたい added, 13.6 could take the spine's own pair back.
- **17.5 ni-shite-even** has empty `patterns`: にして cannot be told from
  17.4's by its surface.
- **11.4 example 4**, 子供のためとあって、ケンはよく働く: it is there as 11.5's
  callback. It is correct, but it is one man's reason and not the public
  scene the lesson teaches. If it reads oddly to you, 11.5's pair is the
  thing to change.

## Verdict

**Verdict: ready for owner approval.** All five levels end "All checks
pass". 45 of 74 lessons were touched, most by one line. Every must and
should is applied or declined for a tested dictionary reason, there were no
merges, and no `buildsOn` is dangling.
