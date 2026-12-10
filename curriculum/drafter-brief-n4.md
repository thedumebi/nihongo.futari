# Drafter brief: N4 grammar chapters

You are drafting grammar lessons for "go", a Japanese-learning app.
Repo: /Users/danielchiwuzoh/Documents/projects/nihongo.futari.

N5 is finished, approved and live: 200 lessons in 23 chapters. N4 continues
from it in the same style.

## Read first

1. `curriculum/style.md`: how to write a lesson (Petzold style). Follow it
   exactly.
2. `nihongo/backend/src/pipeline/data/grammar/types.ts`: the data format.
3. Two finished, approved N5 chapters, for quality and voice:
   `nihongo/backend/src/pipeline/data/grammar/n5/ch02.ts` and
   `nihongo/backend/src/pipeline/data/grammar/n5/ch19.ts` (plain forms).
4. `curriculum/n4.md`: the N4 spine.
   - Your chapters' rows give each lesson's slug, title, origin, builds on,
     bridge and before → after.
   - Keep the slug and buildsOn. A callback to N5 is written `n5:<slug>`,
     exactly as in the spine. You may polish the bridge's wording.
   - Read the WHOLE spine, including "Assumes from lower levels" and
     "Exceptions" at the end. The exceptions are decisions already made
     about your lessons: follow them.
5. What N5 teaches: every slug and title is in
   `nihongo/backend/src/pipeline/data/grammar/n5/ch*.ts`. A learner arriving
   at N4 knows all of it: plain forms (だ, ない, た, なかった, て), casual
   speech, てください, たら, ても in てもいい, なければなりません and the rest.
   A sentence may use any N5 grammar, plus N4 grammar from its own lesson
   and earlier ones. Never anything later.

## Raw material for kept lessons

For a lesson whose origin is `keep <slug>`, `rewrite <slug>` or
`split <slug>`, the old content is raw material, not a template:

```
psql -d nihongo -c "select slug, pattern, meaning_long, nuance from content.grammar_points where slug in ('…')"
```

## What to write

One file per chapter: `nihongo/backend/src/pipeline/data/grammar/n4/chNN.ts`
(two-digit number), with a default export of `AuthoredChapter` and
`level: 'N4'`. Take the chapter's `title` and `arc` from the spine.

Code style: no semicolons, single quotes, 2-space indent, no trailing commas.
Edit no other file.

## Writing rules (learned on N5)

- **No dashes** of any kind (no em dash, no en dash) anywhere in learner
  text. Use a colon, a comma or a full stop.
- **The checker tests the exact tokens the app stores.** Those tokens are
  the words a learner taps and the word-order chips. A sentence is cut
  using the word breaks in YOUR reading (`r`), so **put a space between
  every word in the reading**, and write particles as spoken (は→わ, を→お,
  へ→え):
  - `きれい で`, not `きれいで`;
  - `たかく ない`, not `たかくない`;
  - `かける よう に なりました`.
- **No spaces** in `t` or in a mistake's `right`.
- **Natural Japanese first.** Write the sentence a Japanese speaker would
  say. Use kana where a learner at this level would see kana. Do not swap a
  natural word for a stranger one to please the tokeniser.
- **"Not in the dictionary"** means the word cannot be tapped. First check
  your reading's spacing. If it still fails, choose another everyday word.
- **People:** use only this cast: マリア, ケン, アンナ, すずき, やまだ, きむら
  (with さん, 先生 where natural). The spine's examples say 田中: replace
  田中 with one of the cast.
- **Set phrases** are written as the dictionary holds them, kanji included
  (お願いします). Their kanji do not count against the level.
- **Kanji:** a kanji on the JLPT N5 or N4 kanji list is allowed. Anything
  above N4 (outside set phrases) must be written in kana. The checker tells
  you which.
- **Explanation:** at least 200 characters; open from the need, build from
  the callback, end with what it unlocks. 3 to 5 examples. The first mistake
  is the "which one?" contrast with the callback.
- **Mistakes:** `wrong` and `right` are sentences. If the error only shows
  in a situation, put the situation in brackets at the END of `wrong`, e.g.
  `'雨が降るそうです。(you can see dark clouds)'`. The quiz moves it into
  the question. Never put a note on `right` alone.
- **patterns:** the surface forms this lesson is the first to teach. Keep
  them as specific as needed to avoid firing on an EARLIER lesson that
  already uses the same ending as a whole word (the checker will tell you).
  One-kana patterns are matched as whole tokens.
- **Chunks from N5** (なければなりません, てもいい, ください, ございます,
  いただきます) are known. When your lesson opens one up, say plainly "you
  have been saying this since N5".

## Checking

Run `pnpm -C nihongo/backend check:grammar-lessons -- n4` until your
chapters pass. (N5 must stay passing too; do not edit it.)

Other drafters are writing other chapters at the same time, so some earlier
N4 chapters may not exist yet. You may ignore exactly one kind of error:
"builds on X, which is not an earlier lesson of N4", where X is a lesson
that sits in an EARLIER chapter of the spine that is not written yet, and
the same for a pattern from a chapter that is not written yet. Fix every
other ✗ that names one of your lessons. Leave other drafters' errors alone.

## Your reply

Keep it brief:
- the check result;
- any lesson too thin to stand alone, and the neighbour it could merge
  with;
- any spine decision you disagreed with.
