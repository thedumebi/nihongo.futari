# Verification: N1 chapters 1 to 10

Final read of `ch01.ts` to `ch10.ts` (64 lessons) after the Sonnet fixers.
Every lesson was read in full.

Check results at the final run:

- `check:grammar-lessons -- n1`: All checks pass (138 lessons, 3 ⚠).
- `check:grammar-lessons -- n2`: All checks pass (1 ⚠, in N2 itself).
- `check:grammar-lessons -- n3`: All checks pass.
- `check:grammar-lessons -- n4`: All checks pass.
- `check:grammar-lessons -- n5`: All checks pass (2 ⚠, in N5 itself).
- eslint on the ten files: clean.

The three N1 warnings are split compounds, not failures: 翌|朝 (4.4), and
two outside this read, 顔|見 (11.1) and 感|慨 (13.2). No lower-level ✗
names any N1 lesson.

## Must and should findings

Every "must" and "should" for these chapters in `n1-ch01-07.md` and
`n1-ch08-12.md` was checked against the files. All were applied, apart from
the ones the fixers declined because the dictionary could not tap the
reviewer's wording (listed below).

The two merges are clean: 2.3 koto-nashi-ni into 2.1 nashi-ni-wa, and 6.7
hyoushi-ni into 6.6 hazumi-ni. Each surviving lesson carries the merged
paragraph, example, formation row and pattern. The spine rows are gone, the
Summary says 138 lessons, which is what the checker counts, and no
`buildsOn` in any N1 chapter points at a removed slug.

Applied items that I finished or put right:

- **7.8 ori-ni, example 2.** The katakana pass in ch05 to ch07 turned the
  reading of 件 into `ケン`, so the learner would have tapped "the matter" and
  heard the name Ken. Now `けん`. The fixer's ending, その後お変わり
  ありませんか, asks after the reader's health in the middle of a sentence
  about "the matter we discussed", and its gloss said something else. The
  sentence now ends その後どうなりましたでしょうか, "how have things gone
  since?" (いかが still does not tap).
- **Callback sentences the reviews missed.** Seven more N1-internal `before`
  sentences were not in their callback lesson. Each is now there, word for
  word: 雨が降ろうが、行く。 (5.2, for 5.3), 挨拶がてら、寄ってみた。 (8.2, for
  8.3), そんなことは想像すらしなかった。 and 一円すら無駄にできない。 (9.1, for
  9.2 and 9.3), 誰であれ、ルールは同じだ。 (10.4, for 10.5) and 先生に聞いた
  ところで、わからない。 (10.6, for 10.7). The seventh is 9.5, below.
- **9.5 wa-sateoki, before.** 値段はおろか、味すらわからない ("let alone the
  price, I cannot even tell the taste") puts the two items on no scale at
  all, which 9.4 has just taught is the point of はおろか. Now 値段はおろか、
  料理の名前すらわからない。, and the same sentence is example 5 of 9.4.
- **Glosses of the same sentence that differed** between a lesson and the
  next lesson's "Last time" card: 6.2, 6.3 and 10.2 befores now carry the
  gloss the learner first saw.
- **"As of".** The review asked for it out of 7.4 and 7.6. It was still in
  the ch07 `arc` ("as of today") and in 7.6's title. The arc now says
  "today is the last day", and the title is 〜をもって (the last day), the
  form the review called clearer.

Declined by the fixers because the dictionary cannot tap the word, and left
that way after I read each replacement:

- **5.3**: 見ていようが見ていまいが for 見ていようがいまいが. Natural, and
  it shows the verb twice, which suits the lesson.
- **6.6**: ちょっとしたはずみに for 何かのはずみに. The idiom stays in the
  nuance and the formation row.
- **8.3**: 近況をお知らせいたします for ご報告いたします.
- **8.6**: 追いつ追われつしながら for 追いつ追われつのレース.
- **10.2**: どんなに for いかに.
- **10.9**: 完璧とは言わないまでも、十分に使える。
- **5.6**: ここぞとばかりに is kept, with the reading `ここ ぞ と ばかり に`.

## Changes, by lesson

### Chapter 1
- **1.3 zu-jimai**: "じ is しまい made voiced after ず" did not parse. Now
  "its first sound turns to じ after ず".

### Chapter 3
- **3.4 beku**: the scene had a doctor moving to Tokyo "to open a clinic",
  and the sentence under it says 医者になるべく. Now a young man who moves
  to become a doctor.
- **3.5 beku-mo-nai**: mistake 2 gave 買うべくもない as the `right`
  sentence. 買う is not in the set the lesson has just listed, and nobody
  writes it. Now 望めるべくもない against 望むべくもない, with the nuance
  changed to match.
- **3.7 te-shikarubeki**: the prose glossed the example "rated higher", the
  example "given more credit". Now one gloss.

### Chapter 4
- **4.2 gotoki**: "the speed, itself" lost its comma. "Yamada sensei" is
  now "Professor Yamada", as N2 and N3 translate 先生 (so too Kimura in 7.4
  and 7.6).

### Chapter 5
- **5.2 you-ga, 5.3 you-ga-you-ga**: "五段 verb" and "一段 verb" are now
  "う-verb" and "る-verb", the names the learner has had since N5. "Let us"
  is now "let's". 親に止められようが was glossed "Even if her parents stopped
  her". Now "tried to stop her".
- **5.3**: "They are the same" (of するまい and しまい) is now "Both forms of
  each are in use".
- **5.4 n-ga-tame**: a half-width comma inside the Japanese (勝つために,
  練習する) removed.
- **5.6 to-bakari-ni**: a comma splice in the nuance is now two sentences.

### Chapter 6
- **6.3 nari-immediately**: example 1's gloss had no "the moment" in it.
- **6.4 soba-kara**: example 4, 言ったそばから、ケンはもう同じ間違いをした,
  was a single past event, which the lesson's own first mistake gives to
  なり. Now ケンはまた同じ間違いをする, a habit.
- **6.5 tara-saigo**: 秘密が見つかったが最後 was odd (a secret is 知られる or
  ばれる, and 知られたが swallows the particle in the cutter). Now
  一度信用を失ったが最後、客は戻ってこない。
- **6.6 hazumi-ni**: paragraph 1 opened with standing up and paragraph 2
  with falling. Now a fall in both, the pair's own sentence.
  ちょっとしたはずみに was glossed "at some chance moment", the gloss of
  ふとした拍子に two lines below. Now "In a careless moment". 何かのはずみに
  is "by some chance".

### Chapter 7
- **7.5 wo-motte-means**: "the old て form of 持つ" is the ordinary て form.
  Example 4, 合格の発表は、郵送をもって代えさせていただきます, did not say what
  was posted. Now 合格者の発表は、通知の郵送をもって代えさせていただきます。,
  the formula as notices print it. The last line promised "in person",
  which no example shows. Now "by interview".
- **7.7 tokoro-wo**: "a set of politeness" is now "a set courtesy".
- **7.8 ori-ni**: the scene was a letter to your teacher that told her "I
  thanked you when I met you". Now a letter to the head of your old school
  that mentions thanking the teacher, with the glosses to match.

### Chapter 8
- **8.4 nagara-ni**: the set lists 昔ながらに, but both examples show
  昔ながらの. The explanation now says the learner will mostly see it before
  a noun.
- **8.6 tsu-tsu**: "つ is an old form of the verb ending that joins two
  actions" said little. Now "an old verb ending that once listed actions,
  much as たり does now".

### Chapter 9
- **9.3 taritomo**: "from the last lessons" is now "from this chapter".
- **9.4 wa-oroka**: example 3, 貯金はおろか、借金まである, has no shared
  predicate for the two items. Now 貯金はおろか、今月の家賃を払う金もない。
- **9.5 wa-sateoki**: "let us" is now "let's", five times.
- **9.6 mo-sarukoto-nagara**: the after was glossed "The taste is good", the
  prose "The food is good". Now "food".
- **9.7 ni-mo-mashite**: the scene was a hot summer, the pair a cold year.
  Now winter.
- **9.9 nara-madashimo**: the "plain form" row and the nuance gave nouns
  (一回, 遊び) as their clauses. Now 知らなかったならまだしも.

### Chapter 10
- **10.3 tote**: the formation still said "Set noun", and the last line
  "use the set", after the review found とて productive after a person.
- **10.7 ni-shita-tokoro-de**: the mistake wrapped both sentences in
  と言った, which hid the contrast. Now the pair's own two sentences.

## Checked and left alone

- **Forward use.** No sentence uses grammar taught later in N1. 6.3's
  nuance names AなりBなり (19.8) only to warn the learner off it.
- **Old forms.** Each lesson gives one honest line and stops: ざる as ぬ
  before a noun, あらず as ある with ず, べからず as べし with ず, ごとく as
  the adverb form of ごとし, ん as the old volitional む against the
  negative ん of 知らん (5.4, as the spine requires), いえども, であれ.
- **Fixed-phrase lessons.** 3.2, 3.3, 3.5, 8.4, 8.6 and 9.2 each list the
  set, warn against new combinations, and take every example from the set.
- **First mistakes.** Each is the contrast with the callback. Where the
  callback is a twin with no error to show (2.2, 6.2), the first mistake
  contrasts with the plain form the lesson starts from.
- **Dashes, exclamation marks, names.** None. Only the cast appears.
- **Dictionary gaps.** No 足 as a noun and no メール. お足元 (7.7) is its
  own word and passes the checker with no swallowed particle.
- **Befores that are plain sentences.** 3.4, 3.5, 3.6, 4.3, 5.5 and 8.5 open
  from an everyday sentence without the callback's pattern in it, so there
  is nothing to find in the callback lesson. Each lesson's prose quotes the
  callback's own sentence.

## Left for the owner

- **Spine rows that no longer match their lessons** (`curriculum/n1.md`; I
  may edit it only for merges), all from review fixes and none from merges:
  Ch 7 arc ("as of today"), 5.6 pair (部長は added), 6.3 pair (彼 → ケン),
  6.4 before, 7.2 pair (毎日 added), 7.4 bridge, 7.6 title, bridge and
  before, 7.8 after (申し上げました), 8.2 bridge, and 9.5 bridge and pair.
- **`CURRICULUM.md`** still says 140 lessons for N1 (lines 311, 395, 400).
  The spine and the checker say 138.
- **Readings of katakana words.** ch01 to ch07 write them in katakana
  (`ケン わ`), ch08 to ch10 in hiragana (`けん わ`), as N2 to N5 mostly do.
  Both pass the checker. One convention across N1 would be
  tidier, and the 件 slip above shows what a bulk change can do.
- **Words the dictionary lacks**, each worked around: いかが (7.8), いかに
  (10.2), いまい (5.3), かなり (10.9), 何かのはずみ as a phrase (6.6). With
  いかに added, 10.2 example 4 could take the reviewer's sentence.
- **Empty `patterns`**: 4.3 (ごとき belongs to 4.2), 7.2 (というもの belongs
  to 7.1), 7.5 (をもって looks like 持って at N5), 7.7 (ところを is N2's) and
  10.5 (であれ belongs to 10.4). All deliberate.
- **`nihongo/backend/src/pipeline/probe-verify.tmp.mts`** appeared in the
  working tree during this read. It is not mine and I left it.

## Verdict

**Verdict: ready for owner approval.** All five levels end "All checks
pass". 34 of the 64 lessons were touched, most by one line. Every must and
should is applied or declined for a dictionary reason given above, the two
merges are clean, and no lower-level sentence trips an N1 pattern.
