# Drafter brief: N1 grammar chapters

You are drafting grammar lessons for "go", a Japanese-learning app.
Repo: /Users/danielchiwuzoh/Documents/projects/nihongo.futari.

N5 (200 lessons, 23 chapters), N4 (132 lessons, 22 chapters), N3 (137
lessons, 22 chapters) and N2 (144 lessons, 29 chapters) are finished and
live. N1 is the last level and continues from them in the same style.

## Read first

1. `curriculum/style.md`: how to write a lesson (Petzold style). Follow it
   exactly.
2. `nihongo/backend/src/pipeline/data/grammar/types.ts`: the data format.
3. Finished chapters, for quality and voice:
   `nihongo/backend/src/pipeline/data/grammar/n3/ch08.ts`,
   `nihongo/backend/src/pipeline/data/grammar/n3/ch20.ts` (both approved)
   and `nihongo/backend/src/pipeline/data/grammar/n2/ch16.ts` (the written
   register N1 builds on).
4. `curriculum/n1.md`: the N1 spine.
   - Your chapters' rows give each lesson's slug, title, origin, builds on,
     bridge and before → after.
   - Keep the slug and buildsOn. A callback to a lower level is written
     `n5:<slug>`, `n4:<slug>`, `n3:<slug>` or `n2:<slug>`, exactly as in the
     spine. You may polish the bridge's wording.
   - Read the WHOLE spine, including "Retired", "Assumes from lower levels"
     and "Exceptions" at the end. The exceptions are decisions already made
     about your lessons: follow them.
5. What N5 to N2 teach: every slug and title is in
   `nihongo/backend/src/pipeline/data/grammar/n5/ch*.ts`, `n4/`, `n3/` and
   `n2/`. A learner arriving at N1 knows all of it: keigo, the passive and
   causative, every conditional, わけ, はず, べき, ものだ, ず, ぬ, まい, である,
   ざるを得ない, に基づいて, ものの and the rest. A sentence may use any N5 to
   N2 grammar, plus N1 grammar from its own lesson and earlier ones. Never
   anything later in N1. Note that the N2 data merged five lessons:
   からすると is in `n2:kara-miru-to`, の上では in `n2:jou`, だけのことはある
   in `n2:dake-atte`, にしろ in `n2:ni-shitemo`, ないではいられない in
   `n2:zu-ni-wa-irarenai`.

## Raw material for kept lessons

For a lesson whose origin is `keep <slug>`, `keep n2:<slug>`,
`rewrite <slug>` or `split <slug>`, the old content is raw material, not a
template:

```
psql -d nihongo -c "select slug, pattern, meaning_long, nuance from content.grammar_points where slug in ('…')"
```

## What to write

One file per chapter: `nihongo/backend/src/pipeline/data/grammar/n1/chNN.ts`
(two-digit number), with a default export of `AuthoredChapter` and
`level: 'N1'`. Take the chapter's `title` and `arc` from the spine.

Code style: no semicolons, single quotes, 2-space indent, no trailing commas.
Edit no other file.

## Writing rules (learned on N5 to N2)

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
- **Natural Japanese first.** Write the sentence a Japanese writer or
  speaker would produce. Do not swap a natural word for a stranger one to
  please the tokeniser.
- **"Not in the dictionary"** means the word cannot be tapped. First check
  your reading's spacing. If an ordinary word still fails, choose another.
  If the PATTERN itself fails (an old form such as ざる, あらず, べからず,
  ごとき, んがため cannot be cut), do not bend the sentence: leave it, and
  list the form and one example sentence in your reply. Those are fixed in
  the tokeniser after drafting.
- **People:** use only this cast: マリア, ケン, アンナ, すずき, やまだ, きむら
  (with さん, 先生, 部長 where natural). The spine's examples say 田中 or
  彼: replace a named stranger with one of the cast. At N1 the subject is
  often not a person at all: a company, a government, a writer, an
  athlete, a proverb. That is fine; use the cast where a person is needed.
- **Set phrases and proverbs** are written as the dictionary holds them,
  kanji included (言わずもがな, 推して知るべし). Many N1 patterns survive
  only in a handful of phrases: the spine's Exceptions list them
  ("Fixed phrases, not free patterns"). Those lessons name their set in the
  explanation and warn the learner not to invent new combinations. Their
  examples come from the set.
- **Kanji:** the checker allows every kanji at N1, so the rule is yours to
  keep. Write a word the way a quality newspaper writes it. A kanji outside
  the jōyō list goes in kana unless the word is almost always seen in kanji
  (then keep it; the furigana carries it). Do not fall back on kana to make
  sentences easier. An N1 noun a learner may not know is fine; the
  translation carries it.
- **Register:** N1 is old Japanese that survived in writing, speeches,
  notices, proverbs and ceremonies. Most patterns live in plain written
  sentences (essays, news, reports, speeches, signs); a few are spoken
  (としたって, ったらない, ものか). Say in the explanation where the pattern
  lives today and how it sounds (solemn, literary, sarcastic, stiff), and
  put it in a sentence of that kind. Do not put a solemn written form in
  casual chat, and do not give a casual sentence to a notice.
- **Old forms:** when a lesson uses an old form (ず, ぬ, べし, む as ん, ごとし),
  say in one plain line what it is in modern Japanese. Do not teach
  classical grammar beyond that line; the spine's Exceptions say where to
  stop (ならでは, ばこそ).
- **Explanation:** at least 200 characters; open from the need, build from
  the callback, end with what it unlocks. 3 to 5 examples. The first
  mistake is the "which one?" contrast with the callback.
- **Mistakes:** `wrong` and `right` are sentences. If the error only shows
  in a situation, put the situation in brackets at the END of `wrong`, e.g.
  `'雨が降るそうです。(you can see dark clouds)'`. The quiz moves it into
  the question. Never put a note on `right` alone.
- **patterns:** the surface forms this lesson is the first to teach. Keep
  them as specific as needed to avoid firing on an EARLIER lesson that
  already uses the same ending as a whole word (the checker will tell you).
  One-kana patterns are matched as whole tokens.
- **Chunks from earlier levels** are known. When your lesson opens one up,
  say plainly "you have been saying this since N2" (or N3, N4, N5). For
  example ざる is inside ざるを得ない, taught at N2.
- **Pairs that are not minimal, and stiff before-sentences:** the spine's
  Exceptions name them. Those lessons say plainly that the pair shifts the
  job, or that the before-sentence is a stepping stone and not a model.

## Known dictionary gaps (found while drafting)

The app's dictionary is its own word list, not all of JMdict, so some
ordinary words cannot be tapped. The drafters worked around them; a
reviewer should not ask for them back:

- Not held at all: メール, ネット, キロ, やはり, さすが (as a word on its
  own), らしく, いただき. Use 手紙 or 電話, メートル, やっぱり where natural,
  or reword.
- 足 "foot" is missing, and the tokeniser reads it as 足す "to add" and
  swallows the kana after it (足のけが becomes one chip). Do not use 足 as a
  noun. 足りる, 足る and 不足 are fine.
- The adverbial negative of a verb (わからなく, できなく, 考えられなく) is not
  found. 読めなく, 食べられなく and 認められなく are.
- N1's old forms (ごとく, いかん, とて, すら, であれ, べからざる and the rest)
  are found only where the reading spaces them off as one word:
  `かぜ の ごとく`, `けっか いかん で`.

## Patterns must not fire on lower levels

A lesson's `patterns` are checked against every EARLIER sentence of every
level. A short pattern that is also ordinary grammar fails N5 to N2:
までです (N5 三時までです), をもって (N5 車をもっています), とは (N2 卒業式で
会ったきりだ, とは言った), といい, なり, にして, つ, ものを, なくして, だの.
Make such a pattern specific enough to match only this lesson's use (a
longer form, or the form with what always follows it), or leave the
pattern list empty when no surface is safe. Never edit a lower level.

## Checking

Run `pnpm -C nihongo/backend check:grammar-lessons -- n1` until your
chapters pass. (N5 to N2 must stay passing too; do not edit them.)

Other drafters are writing other chapters at the same time, so some earlier
N1 chapters may not exist yet. You may ignore exactly two kinds of error:

- "builds on X, which is not an earlier lesson of N1", where X is a lesson
  that sits in an EARLIER chapter of the spine that is not written yet, and
  the same for a pattern from a chapter that is not written yet;
- "not in the dictionary" for the lesson's own old form, which you list in
  your reply (see above).

Fix every other ✗ that names one of your lessons. Leave other drafters'
errors alone.

## Your reply

Keep it brief:
- the check result;
- old forms the tokeniser could not cut, each with one example sentence;
- any lesson too thin to stand alone, and the neighbour it could merge
  with;
- any spine decision you disagreed with.
