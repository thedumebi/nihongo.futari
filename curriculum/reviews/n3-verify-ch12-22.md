# Verification: N3 chapters 12 to 22

Final read of `ch12.ts` to `ch22.ts` (71 lessons) after the Sonnet fixers.
Every lesson was read in full.

Check results at the final run:

- `check:grammar-lessons -- n4`: All checks pass.
- `check:grammar-lessons -- n5`: All checks pass.
- `check:grammar-lessons -- n3`: **33 problems, all one kind.** Six words are
  not in the dictionary, and each is the lesson's own word: まるで, ふり,
  わりに, もちろん, にとって, つまり. Nothing in the chapter files can fix
  them (see "Blocks approval" below). Every other ✗ is gone, including the
  ones these chapters caused in chapter 3 and in N4 and N5.
- eslint on the eleven files: clean.

## Must and should findings

Every "must" and "should" for these chapters in `n3-ch07-12.md` (Ch 12),
`n3-ch13-17.md` and `n3-ch18-22.md` was checked against the files. All were
applied. The one merge (17.7 bakari-de-naku into 17.6 dake-de-naku) is clean:
17.6 carries the ばかりでなく note and pattern, the spine row is gone, the
Summary says 137 lessons, which is what the checker counts, and no `buildsOn`
in any N3 chapter points at a removed slug.

One applied item did not survive the cutter and is changed:

- **19.3 ni-yotte-agent**, example 2. 発見された does not cut, so the fixer
  wrote the reading `はっけん さ れた`, which gives the learner two chips, さ
  and れた. The example is now the temple the lesson opens with and never
  showed: この寺は、八百年前に有名な人によって建てられた。

## Patterns that fired on other lessons

These were the ✗ the fixers left for someone else. All were in my chapters'
`patterns`, and all are fixed there.

- **15.7 wari-ni**: `わりに` fired inside かわりに in 3.2 and 3.3 (15 ✗). Now
  `わりに、`, `わりに元気`, `わりに家賃`.
- **18.4 toshite**: `として` fired on N4's 開けようとして and 落として. Now the
  five role nouns with として.
- **21.2 ikura-temo**: `いくら` fired on N5's いくらですか and on N4 13.2,
  which already teaches いくら〜ても. Now `どんなに` only.
- **13.1 ki-ga-suru**: `気がします` fired on N4 19.6, which has いやな気がします
  as an example. Now the five sentence-plus-気が strings.
- **18.7 compound-particle-no**: `についての` fired on N4 19.7, which teaches
  についての. Dropped from the patterns.
- **22.1 sono-ue**: the pattern was `そのうえ` but every sentence writes その上,
  so it guarded nothing. Now `その上`.

## Changes, by lesson

### Chapter 12
- **12.4 darou-ka**: "the 'probably' you know from だろう" now says "from N4".
  Mistake 2's why said "ask it with か" beside a `right` with no か (彼、来る？).
  Now "ask it directly".
- **12.5, 12.6**: "simply" removed (the reviews removed it everywhere else).

### Chapter 13
- **13.1 ki-ga-suru**: the lesson introduced 気 as new, but N4 19.6 already
  showed いやな気がします. The explanation now says so, and the new step is the
  whole sentence in front. Bridge reworded to match.
- **13.3 marude-you**: paragraph 1's "perhaps her Japanese is the Japanese of
  a Japanese person, perhaps not" was unreadable. Now "It is praise, but it
  comes out flat, and it could even be heard as a guess." はしゃぐ in the nuance
  (not a word the learner has) is now 笑う.

### Chapter 14
- **14.2 teki**: "的 is the work of writing" now "belongs to writing".
- **14.3 rashii-typical**: the nuance explained to the learner why the lesson
  has no shared before and after pair. That is a note for us, not for them.
  Removed.
- **14.5 gachi**: mistake 2's `right`, この薬を飲むと元気になりやすい, is not
  natural Japanese. Now この薬を飲むと元気になる, with the why to match.
- **14.8 you-ga-nai**: mistake 2's why said "with no る", but the verb is 直す.
  Now "the verb stem, 直し, not the dictionary form".

### Chapter 15
- **15.3 hodo**: the い-adjective formation showed 信じられないほど, which is a
  verb. Now 悲しいほど. 不思議 written ふしぎ, as in 15.1. Mistake 2 removed:
  it marked 死ぬほどに痛い wrong, and ほどに is good, if bookish, Japanese.
- **15.7 wari-ni**: patterns only, as above.

### Chapter 16
- **16.4 to-tomo-ni**: "simply" removed, and the opening question reworded.
- **16.5 ippou-da**: the review asked for が in the pair. Paragraph 2 and
  mistake 1's `right` still had は, so the pair changed two things. Both now
  が. The nuance gave 仕事は忙しくなる一方だ as its example of a good change.
  It now sits with the worrying changes, where it belongs.

### Chapter 17
- **17.1 sae**: "Ken cannot even write his own name" is an odd thing to say
  of an adult in the cast. Now 弟は、まだ自分の名前さえ書けない。
- **17.3 made-even**: a stray 、 in the nuance.
- **17.5 kara-koso**: the formation was labelled verb but showed 心配だ. Now
  one plain row (忙しいからこそ) and one な-adjective row. Mistake 2
  (好きだから、こそ注意する) removed: nobody makes it.
- **17.6 dake-de-naku**: "not only cheap but delicious" said of a shop. Now
  "but good too".
- **mo-ba-mo**: the explanation still listed 降れば after its example was
  replaced. Now 歌えば, which the examples show.

### Chapter 18
- **18.3**: 姉 glossed "my older sister".
- **18.4 toshite**: patterns only.
- **18.6 ni-oite**: the explanation said おく, "put", is hidden in おいて.
  That is not the origin (it is 於いて, not 置いて). Now "an old verb form
  frozen behind it", which is true and enough.
- **18.7 compound-particle-no**: the lesson asked "how do you say a book
  about Japanese culture?" as if it were new. N4 19.7 teaches 日本についての本.
  The explanation now says "You also took this step once there" and gives the
  weight to に対する and としての. "Let us" is now "Let's", as in N4 and N5.
  による is in the next chapter, not "a later chapter".

### Chapter 19
- **19.3 ni-yotte-agent**: example 2, as above.
- **19.4 ni-yotte-depending**: 異なる removed from the explanation. The kanji
  is above N3 and no sentence uses the word.

### Chapter 20
- **20.1, 20.2**: 早く終わった was glossed "it finished early" four times.
  Now "we finished early".

### Chapter 21
- **21.1 kuseni**: filler "just" removed.
- **21.2 ikura-temo**: the lesson presented いくら〜ても as new. N4 13.2
  already has it among the question words with ても. The explanation now
  calls back to 何を飲んでも and names いくら as the question word for an
  amount.
- **21.4 to-shitemo**: a space inside 降るとする in the prose.

### Chapter 22
- **22.1 sono-ue**: "The words are それ and 上" is wrong: it is その. Fixed,
  with a note that そのうえ is also written. The `pattern` line now writes
  その上, as the sentences do.
- **22.3 tokoro-ga**: filler "just" removed.
- **22.4 tokoro-de**: the explanation and the formation example each joined a
  plain sentence to a polite one. Both are polite throughout now.
- **22.6 tsumari**: the formation example began 話した。つまり, which says
  nothing. Now the lesson's own 「行けたら行く」と言った。つまり、…
- **22.11 mettani**: 姉 glossed "my older sister".

## Checked and left alone

- **Forward use.** No sentence uses grammar placed at N2 or N1 (searched for
  every item in the spine's Exceptions, plus である and しかし). Inside N3,
  のに at the end of a sentence (17.2) is 10.1, and たがる, 出す and 続ける are
  N4.
- **First mistakes.** Each is the contrast with the callback, or the
  replacement the review asked for where the callback swap was not an error
  (17.5, 17.7 wa-mochiron, 21.2).
- **Mistakes with a context.** Every `wrong` that is good Japanese in
  another sense carries its situation in brackets.
- **Dashes, exclamation marks, names.** None. Only the cast appears.
- **Readings.** は, を and へ are written わ, お and え throughout.
- **Register.** The written lessons (12.4 to 12.6, 16.x, 18.6, 19.1 to 19.3,
  22.1, 22.7) use plain report sentences, and the spoken ones (12.3, 21.1,
  22.8) say they are spoken.

## Blocks approval: six words the dictionary lacks

The checker cannot pass until these are in the dictionary. I did not add
them, because my brief limits me to the chapter files.

| Word | Lessons | Sentences |
|------|---------|-----------|
| まるで | 13.3 | 5 |
| ふり | 13.4 | 5 |
| わりに | 15.7, 15.8 | 6 |
| もちろん | wa-mochiron | 5 |
| にとって | 18.1, 18.2, 18.4 | 7 |
| つまり | 22.6 | 5 |

What I found while looking for a way round:

- None has a spelling that helps. 割に cuts, but taps as 割る "to divide",
  which is worse than not tapping. 振り cuts, but 振 is N1 and the word is
  normally kana. The rest have no everyday kanji.
- まるで, もちろん, つまり and わりに are not in `content.words` at all. ふり
  is there twice (振り and 不利, both N3), so the kana reading is refused as
  shared.
- にとって has a published grammar point, but `gluesTwoWords` in
  `glossary.service.ts` reads it as に + と + って and skips it.
- The likely fix is six rows in `kanaWords()` in
  `nihongo/backend/src/lib/set-phrases.ts`, where じゃ and なか already are.
  The readings in the lessons already space each word off. I have not tested
  this.

## Left for the owner

- **21.2 ikura-temo overlaps N4 13.2**, which teaches いくら〜ても with two
  examples and names どんなに in its nuance. The N3 lesson still earns its
  place (どんなに, nouns with でも, the contrast with たとえ), but it is the
  thinnest new idea in these chapters.
- **18.7's spine pair** (について → についての) is N4's own after sentence.
  The lesson now admits this. A pair on に対して → に対する would be honest
  and new. That is a spine change, so I left it.
- **Two readings still split to dodge the dictionary**: `それ でも` in all of
  22.5, and the された problem above. それでも as one word does not tap.
- **Spine rows that no longer match their lessons**, all from review fixes
  and none from merges: 14.5 and 14.6 (the spine says かぜをひき, the lessons
  病気になり and 疲れ), 14.6 and 15.3 bridges, 14.8 after, 15.1 after (足 → 頭),
  15.4 before (大阪 → 京都), 16.5 after (は → が), 18.3 after (にぎやか →
  元気), 19.3 bridge and before, 21.3 pair, 22.4 after, and そのうえ in 22.1.
- **Lesson numbers.** The spine keeps 17.8 and 17.9 after the merge. The
  checker numbers by position and calls them 17.7 and 17.8.
- **`019-grammar-n3.sql`** still mentions bakari-de-naku. It is an old seed
  outside these files, and I did not open it.
- **19.4's one mistake** marks 店によって、値段が高い wrong. With は
  (店によっては) it is good Japanese, "at some shops prices are high". The
  mistake holds as written, but it is close to the line.
- **風邪 and かぜ.** 風邪 passes the checker (the word is N5) and is written in
  kanji in 19.2, while 14.6 writes かぜ気味. Both are fine. One spelling
  would be tidier.

## Verdict

**Blocked by six dictionary entries: まるで, ふり, わりに, もちろん, にとって,
つまり.** `check:grammar-lessons -- n3` ends "33 problem(s)", all of them
those six words. The lessons themselves are ready: 34 of 71 were touched,
most by one line, every must and should is applied, no slug or structure
changed, and N4 and N5 pass. Once the six words tap, this is ready
for owner approval.
