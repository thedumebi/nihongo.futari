# Verification: N5 grammar, chapters 1 to 11

Scope: `nihongo/backend/src/pipeline/data/grammar/n5/ch01.ts` to `ch11.ts`.
Every lesson was read in full against `curriculum/style.md`, the drafter
brief, the spine (`curriculum/n5.md`) and the two editorial reviews
(`n5-ch01-06.md`, `n5-ch07-12.md`).

## Verdict

**Ready for the owner.** `check:grammar-lessons -- n5` reports "All checks
pass" (the only output is the two long-standing ⚠ notes on 百三番 in 4.1,
which are not failures). 37 lessons were changed, all surgically. No slug
changed, nothing was merged, and no `buildsOn` needed repointing.

Three things for the owner to know, none of them blocking:

- **11.5 writes 映画, not えいが.** The checker still rejects kana えいが
  ("particle swallowed": it cuts the が off). 映画を見に行きます passes and
  matches how ch13 already writes the word.
- **Reading spacing is not uniform**, and the checker accepts both forms:
  日本語 is `にほん ご` in ch02 to ch07 and `にほんご` in ch09 and ch10;
  くない is one word in ch05 and `く ない` in 6.7 and 11.6. These decide the
  tap and word-order chips. I left them, since which cut the app prefers is
  a product decision, not a content error.
- **Spine pairs kept as designed** even where they are loose rather than
  minimal (3.12, 4.7, 5.5, 6.4, 9.9, 10.x stretches). They are the owner's
  pairs and the bridges do compare with the callback.

## Must findings

All "must" findings for chapters 1 to 11 were checked one by one.

Applied correctly by the fixers, no action: 1.2, 2.2, 2.4, 3.3, 3.13, 3.14
(merged into 3.13), 4.6, 4.7, 4.9, 5.6, 5.7, 5.11, 5.12, 5.15, 6.8 (both),
7.3, 8.1, 9.3, 9.5, 9.6, 10.2 (merged into 10.1, え mistake in place), 10.5,
10.6, 10.9, 10.10, 10.12.

Not applied correctly, fixed here:

- **5.1 (この本 glossed "that book").** Three glosses survived in the どうですか lesson (`dou`)
  ("How is that book?"). Now "How is this book?".
- **8.6 onaji.** The fix left a garbled sentence: "You know と, which puts
  two nouns side by side, and you know と, which joins two nouns into one
  topic ... Put them together". Now: "You know と, which joins two nouns
  into one topic: この本とあの本は. Add 同じ".

The merges the fixers made (3.14 into 3.13, 5.10 into 5.9, 10.2 into 10.1,
11.5 masu-stem into ni-purpose) are sound, and no lesson in `n5/` points at
a removed slug.

## Restored items

- **4.2 counter-en:** 円 throughout (title, pattern, formation, explanation,
  bridge, every sentence and mistake), with readings still えん. The
  explanation now gives the reading once ("the yen, read えん"). 4.3's
  callback sentence and mistake follow.
- **11.9 sugiru-adjective:** この部屋は小さすぎます (`ちいさすぎます`) and
  この町はしずかすぎます (`しずか すぎます`) replace the road and bread
  examples, so the lesson now shows a な-adjective.
- **11.5 ni-purpose:** 映画を見に行きます is back (see the note on kana above).
- **12.4 / 中:** not touched.

## Changes by lesson

Numbers here are the current ones, after the merges (the checker prints the
same). The must list above keeps the reviews' numbering.

### Chapter 1
- **1.2 sumimasen:** "just as well as" → "as well as" (banned word).

### Chapter 2
- **2.5 ja-arimasen:** ではありません was called a "formal spelling" in the
  explanation and bridge. It is a different form, not a spelling. Now
  "form".
- **2.6 ka-question:** the need had a stranger who is "she", then asked
  about Mr Suzuki. Now "he".
- **2.8 sou-desu-ka:** example said Ken is a teacher. Ken is a student
  everywhere else. Now ケンさんは学生です。そうですか。

### Chapter 3
- **3.4 nan-no / 3.12 to-and:** 日本語の本 was "a Japanese book" in two
  places and "a Japanese-language book" in a third, right after 3.3 teaches
  that the two differ. Now "Japanese-language book" in all.
- **3.12 to-and:** five examples cut to four (dropped それはペンとノートです,
  whose gloss "That is a pen and a notebook" was also off).
- **3.13 ya-particle:** `patterns` listed など but not や, so the checker
  could not catch や used early. Added.

### Chapter 4
- **4.2 counter-en:** 円 restored (above). The nuance repeated the
  explanation's 何円 sentence; replaced with the よえん / よじ link.
- **4.3 counter-sai:** 円 in the callback sentence, explanation and mistake.
- **4.11 itsu:** stray comma in 誕生日は、いつですか (formation and mistake)
  made it differ from the `after`. Removed.
- **4.14 kara-from:** explanation still said "The holiday starts from
  Monday"; the example already had "on Monday".
- **4.15 made-time:** the mistake used a one-hour school day (九時から十時).
  Now 九時から三時, the lesson's own sentence.

### Chapter 5
- **5.13 dou:** この本 "that book" → "this book" (must, above).
- **5.14 donna:** example 2 (おもしろい本です) had no どんな, so its quiz item
  did not test the lesson. Now どんな先生ですか, the explanation's sentence.

### Chapter 6
- **6.2 sou-desu-ne:** reading `さん じ ごろ` → `さんじ ごろ`, as ch04 cuts it.
- **6.8 ga-but:** the mistake's why said "が never starts a sentence", which
  is false of written Japanese (が、…). Now "This が does not start a
  sentence."

### Chapter 7
- **7.6 wa-contrast:** 日本語は上手ですが… was glossed "I am good at
  Japanese", two lessons after 7.4 teaches never to say 上手 of yourself.
  Now "She is good at Japanese, but not at English."

### Chapter 8
- **8.2 hou-ga:** `before` and `after` had the identical English, so the
  card showed no change. The `after` now reads "This book is the one that is
  more expensive than that book."
- **8.3 dochira:** "the same が that every question word takes" contradicted
  7.1, which narrowed that rule (これは何ですか takes none). Now "the one a
  question word takes when it is the thing being picked out."
- **8.6 onaji:** garbled sentence repaired (must, above).

### Chapter 9
- **9.3 wo-kudasai:** five examples cut to four.
- **9.5 masen:** the last paragraph said the same thing twice after the
  must fix. Now one sentence.
- **9.5, 9.7:** "just as" → "as".
- **9.9 frequency-adverbs:** the `before` was これはあまり高くないです, which
  is not the callback's sentence. Now 5.12's own
  この本はあまり高くないです, with its reading.

### Chapter 10
- **10.1 ni-destination:** two "just" removed.
- **10.3 kara-place:** readings had katakana (`アメリカ`); readings are kana
  only. Now `あめりか`. The callback gloss "School is from nine" now matches
  4.14's "School starts at nine". ケンさんは日本から来ました clashed with 2.5
  (Ken is not Japanese); now きむらさん, who is.
- **10.4 kara-made:** explanation still cited 九時から十時まで; now 三時, as
  the `before` has it. Five examples cut to four.
- **10.6 wo-path:** explanation wrote 道 where the example writes このみち.
  Now このみち.
- **10.7 ni-onto:** へや → 部屋, as every other chapter writes it. Five
  examples cut to four.
- **10.13 to-iimasu:** paragraph 3 repeated paragraph 2's quotation-marks
  line word for word. Trimmed.

### Chapter 11
- **11.2 mashou-ka:** the bridge said ましょう "decides for everyone",
  against 11.1's "a proposal, not a command". Now "proposes and expects a
  yes."
- **11.3 masen-ka:** clumsy sentence ("asks whether…, which only asks for
  information") reworded.
- **11.4 ja-dewa:** five examples cut to four.
- **11.5 ni-purpose:** 映画を見に行きます restored in the examples and the
  explanation, replacing the second 買いに行きます.
- **11.8 sugiru:** the need is last night's dinner, but the explanation
  said 今日、食べすぎました. Now きのう, matching the `after`. おさけ gloss
  "I drank too much" → "I had too much to drink."
- **11.9 sugiru-adjective:** restored examples (above).
- **11.10 nasai:** added the explanation's exam sentence as a fourth
  example: 名前を書きなさい。

## Checked and left alone

- Forward use the checker cannot see: no verb forms before chapter 9 beyond
  the set phrases the spine allows, no を / に / へ / で particles in earlier
  explanations. かばんのなか (3.12, 3.13) and 〜の中で (8.4) are the reviewed,
  deliberate early uses.
- People: すずき is Mr in every chapter, やまだ and きむら are Ms, Maria comes
  from America throughout.
- Mistake entries: every `wrong` is either ungrammatical or carries a note
  saying what was meant.
- "just" survives only in its time sense ("you have just seen"), which is
  not the filler the style guide bans.
