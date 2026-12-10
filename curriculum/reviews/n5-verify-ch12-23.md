# Verification: N5 chapters 12 to 23

Final read of `ch12.ts` to `ch23.ts` (89 lessons) after the Sonnet fixers.
Every lesson was read in full. `check:grammar-lessons -- n5` passes with no ✗
(200 lessons; the only ⚠ are the two in 4.1, outside this scope).

## Must findings

Every "must" in `n5-ch07-12.md` (Ch 12), `n5-ch13-18.md` and `n5-ch19-23.md`
was checked against the files. All were applied. Two had been applied only in
part, and are now finished:

- **12.2 one rule for あります / います.** 12.5's mistake still said "A cat is
  alive ... follows life", 12.6 said "follows life as always", and 12.7 said
  "an event is not alive". All three now use the people-and-animals wording.
- **16.6 まだ.** The body was fixed, but the closing line still claimed "Now
  you can say that something has not happened yet", which 18.4 exists to teach.

The merges (17.2 into 17.3 kudasai, 17.5 into 17.4, 22.6 into 22.5) are clean.
No `buildsOn` in `n5/` points at a removed slug. No further merges were made.

## Changes, by lesson

### Chapter 12
- **12.2 imasu**: closing line no longer says "a living being" (a tree is one).
- **12.4 position-nouns**: 中 restored in the pattern guard (`の中`). Added the
  で use with one line of explanation and the example 学校の前で、本を読みます,
  which is 20.2's `before` (it replaced the second 中 example). Nuance no longer
  says 後ろ works for time: only 前 does. The 上のつくえ mistake now states its
  intended meaning, because the phrase is grammatical with another meaning.
- **12.5 wa-ni-arimasu**, **12.6 aru-iru-possession**, **12.7 arimasu-event**:
  the "alive / follows life" leftovers above. 12.7 also loses "just" and the
  above-level 会議.
- **12.9 dekiru**: "just like" removed.
- **12.10 nani-ka**: added 何か食べました, which 12.11 uses as its `before`.
  Tidied the garbled nuance line about the invitation.

### Chapter 13
- **13.3 counter-mai**: stamps are bought at the post office, and the mistake's
  why said "paper" where the sentence has a stamp.
- **13.9 de-total**: 三人と行きます is correct Japanese ("I go with three
  people"). The mistake now states the intended meaning and the why says what
  the wrong one really means.
- **13.11 counter-jikan**, **13.12 gurai**: 寝ます written ねます, as in every
  later chapter.

### Chapter 14
- **14.1 ni-indirect-object**: でんわ written 電話, as in chapters 18 to 21.
- **14.3 kureru** and **14.4 morau** gave the same wrong sentence
  (わたしは友だちに本をくれました) two different right answers. Each now
  states the meaning intended. On whose side くれます takes, 14.3 and 14.4 now
  agree (giver's side; the receiver's side is もらいます).
- **14.4 morau**: its `before` is now 14.3's own sentence, with は.

### Chapter 15
- **15.1 kara-reason**: removed the mistake that marked 買いません、高いですから
  as wrong. It differed from natural speech only by a comma.
- **15.3 de-reason**: removed the invented mistake バスで休みました.

### Chapter 16
- **16.1 adverb-ku**: gloss of 朝は早くないです ("I am not early in the
  morning") corrected to "My mornings are not early."
- **16.2 adverb-ni**: the `before` (早く歩きます) was not in 16.1. The pair is
  now 大きく書きます → きれいに書きます, a true minimal pair on 16.1's own
  sentence. Fixed the "に,." typo.
- **16.4 ni-naru**: へや written 部屋, as in chapter 12.
- **16.6 mada**: the closing line, as above.

### Chapter 17
- **17.1 verb-classes**, **17.2 kudasai**: 寝 and すこし brought into line with
  the rest of the course (ね, 少し).
- **17.5 te-kara**: the explanation wrote 洗って where the sentences write
  あらって.
- **17.8 te-wa-ikemasen**: the readings gave the particle は as は. It is
  spoken わ, as the style rule requires.

### Chapter 18
- **18.1 teiru**, **18.3 teiru-habit**: 部屋, 店, 新聞 and 教えて written as
  the neighbouring chapters write them.
- **18.2 teiru-state**: the prose used 結婚, 知って and 知りません while the
  sentences use kana. Now kana throughout. The nuance cited a chapter 12
  sentence (車があります) that chapter 12 never had.

### Chapter 19
- **19.1 da** (held to the highest bar): the bridge and minimal pair are right
  as they stand (ケンさんは学生です → ケンさんは学生だ). One sentence pointed
  at "the next lines" for how friends soften だ, which means nothing on a card.
  It now says it outright: "friends often soften it with よ or ね: 学生だよ."
  げんき written 元気.
- **19.3 ja-nai**: the scene said "a friend says you are a teacher" but the
  sentence denies being a student. Exclamation mark removed.
- **19.5 ja-nakatta**: "two lessons back" was three.
- **19.6 plain-question**: 学生か is correct, only gruff, so the mistake now
  carries its context. 元気.
- **19.9 dakara**: きょう written 今日 as in the example. The nuance advised
  softening だから with ね, which is not how it is softened.

### Chapter 20
- **20.2 mae-ni**: the pair now works. 学校の前で、本を読みます is a 12.4
  example, and only the 前 phrase changes. Nuance reworded ("the first action"
  was ambiguous).
- **20.5 deshou**: 元気.

### Chapter 21
- **21.2 naide-kudasai**: nuance said the same thing twice.

### Chapter 22
- **22.3 ta-koto-ga-aru**: the `before` (わたしは車があります) was not in 12.6.
  It is now 12.6's わたしは時間があります. 行くことがあります is correct
  Japanese with another meaning, so the mistake now states the meaning intended.
- **22.5 ta-hou-ga-ii**: the nuance offered なかったほうがよかった as the
  form for regret. That is not standard Japanese. Removed.
- **22.7 tara**: 降 written ふ, as in chapters 17 and 20. "let us" → "let's".

### Chapter 23
- **23.1 modifying-clause**: "This is the first place where a describing word
  goes" was garbled.
- **23.2 ga-in-clause**: "Suzuki" → "Mr Suzuki".
- **23.3 toki**: the `before` was not in 23.1. The lesson now uses 23.1's
  sentence, これは日本で買ったかばんです, throughout.
- **23.4 to-quotation**: 来ますと言いました is what a direct quote looks like,
  and the lesson's own text says so. The mistake now carries its context.
- **23.5 no-explanatory**: "Why do you not go?" brought into line with 15.2
  ("Why aren't you going?").
- **23.6 node**: the nuance's last sentence was a fragment.

## Checked and left alone

- **Mr / Ms.** すずき is Mr and やまだ is Ms everywhere in N5. きむら is Ms.
- **Forward use in prose.** None found. Grammar inside explanations stays at or
  below its lesson.
- **N5 has no potential form**, so a few sentences say 食べませんでした or
  買いませんでした after a cause (15.3, 21.4) where a native would often say
  食べられませんでした. They are correct and usual in N5 textbooks.
- **どうして買いませんか** (15.2) is textbook Japanese. 23.5 gives the natural
  どうして行かないんですか once んです exists.
- **`before` sentences from chapters 1 to 11.** Many pairs take their `before`
  from the callback's world, not word for word from the callback's examples
  (for example 13.11 八時にねます, on 4.4). Those callbacks belong to the other
  verifier. Inside chapters 12 to 23 the cheap ones are now exact.
- **Reading spacing** differs a little between chapters (たべませんでした and
  きません でした). The checker accepts both.

## Verdict

**Ready for the owner.** 44 of 89 lessons were touched, most of them by one
line. Nothing structural changed, no slug changed, and the checker is clean.
