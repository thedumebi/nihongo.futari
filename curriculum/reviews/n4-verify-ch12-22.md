# Verification: N4 chapters 12 to 22

Final read of `ch12.ts` to `ch22.ts` (67 lessons) after the Sonnet fixers.
Every lesson was read in full. `check:grammar-lessons -- n4` passes with no
✗ ("All checks pass" at the final run).

## Must findings

Every "must" in `n4-ch07-12.md` (Ch 12), `n4-ch13-17.md` and `n4-ch18-22.md`
was checked against the files. All 26 were applied (the 18.4 one fell away
with the merge). Two had been applied only in part, and are now finished:

- **20.1 passive.** The nuance no longer says a past tense points to the
  passive, but the first mistake's why still did ("The doer with に and the
  past show the passive"). It now rests on the に-doer alone.
- **20.2 passive-things.** The prose now says makers are not marked with に,
  but the `pattern` field still read "doer に (or none)". It now reads
  "Thing は / が + passive (no doer)".

The "should" items were applied too, with two exceptions that are now done:

- **15.6 noni-purpose.** Example 4 had been left as the plain
  駅まで歩くのに、時間がかかる。 It is now the review's
  駅まで歩くのに、二十分かかります。, which cuts cleanly.
- **16.7 zuni.** する → せずに was still taught and never drilled. Added
  練習せずに、試合に出ました。 as a fifth example.

The merges are clean. 18.3 nakucha carries なくちゃ and なきゃ with one
mistake and both formation rows, and 18.5 cha-dame still builds on it. The
merged kudasaru lesson sets out さしあげる (humble), くださる (respectful) and
いただく (humble) the right way round, cashes in ください and いただきます
("You have been saying both since N5"), and no `buildsOn` points at a removed
slug. No further merges were made. No fix introduced a new error of fact.

## Changes, by lesson

### Chapter 12
- **12.1 to-conditional**: the nuance's "the tense of the first half is
  usually the dictionary form" reworded.
- **12.2 ba-conditional**: the door is pushed in every sentence, so "if you
  press it" is now "if you push it". べんきょう written 勉強 in the mistake,
  as in 12.5 and 12.6.
- **12.4 nakereba**: removed the second mistake
  (早く行かなければ、間に合います). It is a slip of logic, not of Japanese, and
  nobody makes it.
- **12.7 to-ii**: the `before` gloss now matches 12.1's own gloss of the same
  sentence ("When it is clear").
- **12.9 tara-discovery**: 雪がふって written 降って, as in chapters 13 and 20.
- **12.3, 12.5**: "let us" → "let's" (see below).

### Chapter 13
- **13.3 noni-although**: the mistake wrote 雨がふる where its own `right`
  writes 降って.

### Chapter 14
- **14.3 sore-de**: the explanation said "You know
  電車がおくれて、おそくなりました" and then built a sentence about a meeting.
  Neither was the lesson's pair. It now quotes the `before` and `after`
  (電車が止まって、おくれました → 電車が止まりました。それで、おくれました。).
- **14.2, 14.3**: 降 for ふ. **14.1**: "let's".

### Chapter 15
- **15.1 tame-ni**: "learned" → "learnt".
- **15.3 tame-ni-cause**: 降 for ふ (formation and example).
- **15.4 you-ni-purpose**: the `before` gloss now matches 15.1's gloss of the
  same sentence ("get into university").
- **15.5 you-ni-iu**: "Mr Kimura" → "Ms Kimura". きむら is Ms in N5 and in
  N4 chapter 4.
- **15.6 noni-purpose**: the `before` (名前を書くのが好きです, "I like writing
  names") was not in 2.1 and is an odd thing to like. The pair is now 2.1's
  own example: 本を読むのが好きです → このめがねは本を読むのに使います. The
  need, the formation example and the mistake follow it. Example 4 as above.

### Chapter 16
- **16.7 zuni**: せずに example added. All six readings now split the same
  way (`たべず に`, `せず に`), so the word chips match.
- **16.2, 16.5**: "let's".

### Chapter 17
- **17.2 ru-tokoro**: 17.3 says "You know 家を出るところです", and 17.2 never
  showed it. Added 今、家を出るところです as a fifth example (and 出るところ to
  the patterns).
- **17.6 te-bakari**: gloss "does nothing but games" → "plays nothing but
  games".

### Chapter 18
- **18.3 nakucha**: "You opened it up in 12.4" → "in chapter 12". No other
  lesson cites a lesson number, and the numbers shift when lessons merge.
- **18.7 meirei**: 頑張れ written がんばれ in the nuance (above N4 kanji).

### Chapter 19
- **19.7 ni-tsuite**: the explanation wrote しごと where the same sentence in
  the examples writes 仕事. The second mistake's why said について "already
  works as the object", which it does not. Now: "について joins straight on
  to the verb. Do not add を."
- **19.4, 19.7**: "let's".

### Chapter 20
- **20.1 passive**: the mistake's why, as above. 来られる now gives its
  reading (こられる), as 21.1 does for 来させる.
- **20.2 passive-things**: the `pattern` field, as above.

### Chapter 21
- **21.2 causative-let**: "Mr Kimura let his child" → "Ms Kimura let her
  child".

### Chapter 22 (keigo, read twice)
- **22.1 passive-respect**: "Mr Kimura, the teacher" → "Ms Kimura".
- **22.3 special-sonkeigo**: "お食べになる is not what people say" softened
  to "not what people usually say" (it is heard, only less preferred). The
  explanation said 先生は五時にお帰りになります "becomes"
  先生は五時にいらっしゃいます, as if the two meant the same. It now says
  帰る follows the rule and 来る does not.
- **22.6 special-kenjougo**: the explanation wrote きむらともうします where
  the `after` writes きむらと申します. Now 申します with its reading.
- **22.8 kudasaru**: the one example wrote 差し上げました where the title,
  prose, formation and mistake all write さしあげる. Now kana, and the pattern
  with it.

### "Let us"
Chapters 1 to 11 gloss ましょう as "let's". Chapters 12, 14, 16 and 19 had
seven "let us". All are now "let's", as the N5 verifier did.

## Checked and left alone

- **Honorific and humble.** No lesson raises the speaker or lowers the person
  spoken about. お〜になる, られる, いらっしゃる, めしあがる, おっしゃる,
  ごらんになる, なさる and くださる are only used of the teacher or customer.
  お〜する, 申す, まいる, いたす, おる, 拝見する, 伺う, いただく and
  さしあげる are only used of the speaker. Every mistake in chapter 22 that
  turns on this has a correct `right`.
- **Forward use.** None found. しか (19.2), ながら (19.4) and sentence-opening
  でも (14.2, 19.4) are all N5. てくれる in 20.4 and てあげる in 21.2 are
  chapter 9.
- **Dashes, "simply", filler "just", exclamation marks, names.** None. The
  remaining "just" are all "just said", "just after" and "only just". Only
  the cast appears.
- **Mistakes with a context.** Every `wrong` that is good Japanese in another
  sense carries its situation in brackets (12.1, 12.5, 13.1, 16.2, 17.3, 18.1,
  19.1, 19.7, 21.2, 22.1, 22.4 and others).
- **Readings.** は, を and へ are written わ, お and え throughout. Spacing
  differs a little between chapters (れんしゅうして も in 13.2,
  れんしゅう した in 13.3). The checker accepts both.

## Left for the owner

- **Lesson numbers.** The spine keeps gaps after the merges (no 18.4, 22.7
  or 22.9), but the checker numbers by position, so it calls hitsuyou 18.5
  where the spine says 18.6. The spine's Exceptions also still say "ください
  (22.8)". Decide whether the spine should be renumbered.
- **`before` sentences from the callback's world.** As in N5, some pairs take
  their `before` from the callback's world and not word for word from its
  examples: 12.6 (the sentence is a mistake's `right` in 12.2), 12.8, 14.3,
  17.4, 17.6, 18.2 and 18.5. The ones that were cheap to make exact are now
  exact (15.6, 17.3).
- **Three readings still split to dodge the dictionary**:
  `し なければ なりません` (16.3 and 18.6) and `でんわ し なきゃ` (18.3). The
  joined forms do not tap. These give a lone し chip until しなければ and
  しなきゃ are in the dictionary.
- **22.3 and 22.6 mix kana and kanji** for the special verbs: めしあがる in
  the pattern and formation, 召し上がりました in the example; 申す and 参る in
  the formation, まいります in the mistakes. Each sentence is right. A single
  spelling per verb would be tidier, and the patterns `めしあがり` and
  `まいります` only guard the kana spelling.
- **二階 is glossed "second floor"** (22.12). That is the literal count and
  the usual textbook gloss. In British English it is the first floor.
- **19.2 mo-amount**, first mistake (わたしも三時間待ちました for "as long as
  three hours"): it is the callback contrast the style asks for, but it is not
  an error a learner would make. I left it because nothing in it is wrong.
- **15.6's new pair** uses glasses in place of the pen. If the pen scene is
  preferred, 2.1 needs 名前を書くのが好きです or a better pen sentence first.

## Verdict

**Ready for owner approval.** 32 of 67 lessons were touched, most of them by
one line. Nothing structural changed, no slug changed, every must is applied,
the keigo chapter has honorific and humble the right way round, and the
checker is clean.
