# Drafter brief: N5 grammar chapters

You are drafting grammar lessons for "go", a Japanese-learning app.
Repo: /Users/danielchiwuzoh/Documents/projects/nihongo.futari.

## Read first

1. `curriculum/style.md`: how to write a lesson (Petzold style). Follow it
   exactly.
2. `nihongo/backend/src/pipeline/data/grammar/types.ts`: the data format.
3. `nihongo/backend/src/pipeline/data/grammar/n5/ch02.ts`: a finished,
   approved chapter. Match its quality and voice.
4. `curriculum/n5.md`: the N5 spine.
   - Your chapters' rows give each lesson's slug, title, origin, builds on,
     bridge and before → after.
   - Keep the slug and buildsOn. You may polish the bridge's wording.
   - Read the WHOLE spine, so you know what is taught before and after
     your chapters. A sentence may use only grammar from its own lesson and
     earlier ones.

## Raw material for kept lessons

For a lesson whose origin is `keep <slug>`, `rewrite <slug>`, `split <slug>`
or `merge …`, the old content is raw material, not a template:

```
psql -d nihongo -c "select slug, pattern, meaning_long, nuance from content.grammar_points where slug in ('…')"
```

## What to write

One file per chapter: `nihongo/backend/src/pipeline/data/grammar/n5/chNN.ts`
(two-digit number), with a default export of `AuthoredChapter`. Take the
chapter's `title` and `arc` from the spine.

Code style: no semicolons, single quotes, 2-space indent, no trailing commas.
Edit no other file.

## Lessons from the first chapters (updated)

- **The checker tests the exact tokens the app stores.** Those tokens are
  the words a learner taps and the word-order chips. A sentence is cut
  using the word breaks in YOUR reading (`r`), so **put a space between
  every word in the reading**:
  - `きれい で`, not `きれいで`;
  - `たかく ない`, not `たかくない`;
  - `どこ か`, not `どこか`.
- **Kana N5 words work.** Write natural N5 Japanese, with N5 vocabulary in
  kana where a beginner would see it in kana: ねこ, きれい, たまご, きのう,
  ここ, この, いい, よくない, できます, あなた, それから, すし, コーヒー. Do not
  swap a natural word for a stranger one to please the tokeniser.
- **Also available now:** じゃ (じゃない, じゃありません, じゃ、また), なか
  (かばん の なか), えん (百 えん), さつ / ひき / ぴき / ぱい counters, みかん,
  アメリカ, どのくらい, ううん. All of these need the word spaced in the reading.
- **"Not in the dictionary"** means the word cannot be tapped. First check
  your reading's spacing. If it still fails, choose another everyday word.
- **People:** use only this cast: マリア, ケン, アンナ, すずき, やまだ, きむら
  (with さん where natural).
- **Set phrases** are written as the dictionary holds them, kanji
  included: お願いします, よろしくお願いします. Their kanji do not count
  against the level, and grammar inside a set phrase (ごちそうさまでした)
  does not count as used early.
- **Kanji above N5** (outside set phrases) must be written in kana. A kanji on the JLPT N5 kanji list is always allowed (円, 中, 会, 社…).
- **One-kana particle patterns** (ね, よ, が, か) are matched as whole
  tokens, so list them plainly.

## Checking

Run `pnpm -C nihongo/backend check:grammar-lessons -- n5` until your
chapters pass.

Other drafters are writing other chapters at the same time, so some earlier
chapters may not exist yet. You may ignore exactly one kind of error: "builds
on X, which is not an earlier lesson of N5", where X is a lesson that sits in
an EARLIER chapter of the spine that is not written yet. Fix every other ✗
that names one of your lessons. Leave other drafters' errors alone.

## Your reply

Keep it brief:
- the check result;
- any lesson too thin to stand alone, and the neighbour it could merge
  with;
- any spine decision you disagreed with.
