# Segmenter: replacing the greedy tokeniser

Plan, 2026-12-14. Status: Phase 0 and the Tatoeba check done (results below); recommendation is to pause the rewrite and take the cheaper path. Owner decision pending.

## Why

Every line in the app is cut into tappable words by a greedy longest-match
tokeniser (`shared/src/lib/ja/tokenise`) over the glossary's word forms, and
about 450 lines of order-sensitive claim rules in `glossary.service.ts`
`build()` keep it from going wrong: RARE_TAGS, KANA_SPELLED,
KANA_CONJUGATING, STEM_TAILS, verbExtras, fronts, counters, set phrases, the
three そう senses, and `patterns()`, which mines grammar titles into the
index. Every word import has needed a new patch, and twice in one day.

Three more problems the research found in the code:

- **Most screens cut live, per request** (grammar examples, lesson prose,
  dialogues, readings, speak, games, SRS prompts). Publishing a grammar lesson
  or a word re-cuts sentences learners have already seen.
- **Live and stored cuts drift.** Word pages, cloze blanks, word-order chips
  and dictation answers read stored `sentence_tokens`; lessons cut live. 157
  sentences already disagree.
- **Two cutters.** Prose furigana uses a second, separate one (`annotate`).

## Decision

A hybrid, not a lattice and not a raw analyser:

1. **Morphemes from Sudachi** (SudachiPy, SudachiDict core, split mode B,
   pinned versions; Apache-2.0, dictionary updated quarterly). It gives word
   boundaries, dictionary form in the text's own spelling (代える, not
   変える), reading and part of speech, and handles words the app does not
   have. Tested on the hard cases: 長く, 歩きながら, 会わなくなった,
   代えさせて, 高かったのに, 雪が降る, 書かざるを得ない all come out right.
2. **Learner words from data rules**: glue inflection onto its verb or
   adjective (食べ+て+い+ます is one chip), て + subsidiary verbs, noun +
   する, and compounds the app's dictionary lists (市+長 → 市長). Each chip
   links to a word by (dictionary form, reading), keeping the parts for the
   word sheet.
3. **The author's spaced reading is a hard constraint** on authored lines: a
   chip never cuts inside an author word; disagreements are reported.

Runs **only in the laptop pipeline** (Python is a dev tool, never on the box).
**Every cut is stored**; the server only reads. A slim Node fallback stays for
text with no stored cut.

Rejected: a JMdict-style scored lattice (ichiran): its weights would be today's
patch treadmill as numbers, the app holds 8,870 words not all of JMdict, and it
gives nothing for text without a reading. Lindera/UniDic: lemma maps 代える to
変える, 2013 dictionary. kuromoji: unmaintained, 2007 dictionary.

Grammar patterns stay as chips during the migration, from an explicit pattern
data file instead of title mining. Grammar as an overlay (a highlight over
words, as Bunpro does) is a later phase.

## Things that must not break

- `GlossedToken` / `WordGloss` / `FuriganaSegment` shapes; joined tokens
  rebuild the line.
- `sentence_tokens` (sentence_id, index), char spans (cloze blanks), word links
  by form + reading or ent_seq.
- **Exercise prompt ids** (SRS history hangs off them): prompts are updated in
  place, never deleted. `version` is the sentence's sort index, so a "new
  version" would collide; the quiz derivation must switch from `DO NOTHING` to
  `DO UPDATE ... WHERE IS DISTINCT FROM`, for word-order and dictation both,
  and the chip rule changes in the same commit.
- **Approved levels (N5, N4, N3)**: lesson seeds are never re-run; re-cuts ship
  as tokens-only seeds, as 198, 202, 219 and 229 did.
- **520 corrected prose readings in prod** (`grammar_furigana.source =
  'corrected'`) are never overwritten.
- All five level checkers pass at every step.

## Phases

| Phase | Work | Exit | Size |
|---|---|---|---|
| 0 | Experiment: Sudachi + merge rules on all N5 lines and 200 N1 lines, measured against today | Gates below | 2-3 days |
| 1 | Merge and link layer, pattern data file, checkers run on the new cut | All checkers pass, every level; ~300 hard-line unit cases | 1-2 weeks |
| 2 | Additive columns on `sentence_tokens` (lemma, POS, cutter version), stored cuts for every text kind, server reads stored with fallback, quiz derivation rewrite, DB test of the stored cuts | test:db green; dry run shows no prompt id lost in prod | 1 week |
| 3 | Tokens-only seeds per level, N1 first to N5 last, one push per green pipeline; changed cuts reviewed in the admin queue by class | Queue approved; no prompt deleted | 1-2 days per level |
| 4 | Delete the greedy patches and `patterns()`; prose furigana from Sudachi through the reviewed seed | No live cutting of authored text | 3-4 days |
| 5 | Grammar as overlay spans; checker compares span ids instead of substrings | Span checker replaces the substring one | 1-2 weeks |

### Phase 0 gates

| Measure | Gate |
|---|---|
| Chip boundaries on author breaks (or whitelisted joins) | ≥ 99% |
| Merge rules needed | ≤ 40 |
| Word links that change and are wrong (100 hand-checked) | < 0.5% |
| Sudachi reading vs author reading, author reading withheld (proxy for prose) | ≥ 97% |
| Checker problems, prompts whose chips change, review-queue volume | reported |

If boundaries or links fail, stop and reconsider the engine before Phase 1.

## Phase 0 results (2026-12-14)

Sudachi 0.7.0, SudachiDict core 20261015, mode B, on all 1,711 N5 authored
lines and 200 N1 lines (a fixed sample) from the local database, measured
against the authors' spaced readings and today's stored cuts and links. The
scripts are a throwaway experiment, kept outside the repo.

| Measure | Gate | N5 | N1 | Result |
|---|---|---|---|---|
| Chip boundaries on author breaks, lesson-pattern cases aside | ≥ 99% | 99.1% | 96.4% | N5 passes |
| The same, with grammar patterns as chips (estimated) | | 99.5% | 99.0% | passes |
| Glue rules needed | ≤ 40 | 13 rules, plus a set-phrase merge | | passes |
| Stored word links changed and now wrong | < 0.5% | 25 of 6,410 links (0.39%) | | passes |
| Stored links that were wrong and are now right | | about 64 | | gain |
| Readings of ordinary words, author reading withheld | ≥ 97% | 99.6% | 98.6% | passes |
| Readings of numbers with counters | ≥ 97% | 69% | 84% | fails until the counters table is used |

What the experiment showed that the plan did not expect:

- **Authors' spaces are not one standard.** Some lessons split on purpose to
  teach (the ない-form lesson writes たべ ない; others write たべない), and N1
  authors glue the lesson's pattern into one word (うごかさずにはおかなかった).
  So the author's reading cannot be a hard constraint everywhere: it is a
  check, and the lesson-pattern splits and joins become explicit data.
- **The glue rules are short and readable:** inflection onto its verb or
  adjective, past and conjunctive endings (読ん+だ, 食べ+て), adjective +
  ない, prefix, suffixes and counters (honorifics stay apart), な-adjective +
  な, compound verbs, すぎる/なさい, compounds the dictionary lists, でも/とか,
  and set phrases (お願いします, どうして). Authors keep particles, です/だ,
  て + いる and noun + する separate, and so do the rules.
- **Kana-only beginner words are Sudachi's weak spot:** ねます (寝ます) is read
  as the particle ね + ます, and しゅくだい and うって (売って) go wrong. That is
  13 of the 25 bad links. The fix is a repair step: the author's word ねます
  matches a conjugated dictionary verb, so take that.
- **Readings:** Sudachi reads 日本 as にっぽん, 私 as わたくし and 何 as なん.
  Preferring the dictionary's main reading, whenever Sudachi's reading is
  another reading of the same word, takes ordinary words to 99.6%.
  Numbers with counters (いっかい, さんぼん, よじ) need the readings table in
  `backend/src/lib/counters.ts`, which already exists.
- **Linking rules that matter:** match by part of speech (otherwise the
  particle は links to 歯); never link an inflected verb by its surface to a
  noun (いた is not 板); link the copula's に/で as the particle the learner
  sees.
- **Not yet measured**, because they need the Phase 1 code in the TypeScript
  checkers: checker problem counts, quiz prompts whose chips change, and
  review-queue volume. The 966 links Sudachi adds where nothing was linked
  before are not hand-checked.

The other 12 bad links: てはいけません (5, fixed by grammar patterns as
chips), どうも (3, a set-phrase rule tweak), ばんごはん, 〜といい〜といい, いない
read as 以内, and 街 linked as 町.

## Tatoeba check (2026-12-14)

The case for going ahead rested on Tatoeba lines having no author spaces. That
turned out to be wrong. Tatoeba lines come from the Tanaka Corpus, whose B
line is a human-checked word index, and `import-sentences.ts` stores those
cuts. So no published line today lacks a human cut.

100 Tatoeba lines (first 100 by md5 of id), Sudachi plus the Phase 0 rules
against the stored Tanaka tokens:

| Measure | Result |
|---|---|
| Sudachi boundaries that are Tanaka boundaries | 92.4% |
| Tanaka boundaries Sudachi finds | 97.5% |
| Linked chips | stored 316 of 501, Sudachi 421 of 527 |
| Wrong Sudachi links, checked by hand | about 7 (よく→翌, くれます→暮れる, かかって→罹る, 空いて→開く, いない→以内, だった→た, てます→てる) |

- Every boundary disagreement is a style choice, not an error. Tanaka glues
  持っている, には, の and だろうか, and splits なさい and counters; our rules
  and our authors do the opposite.
- The stored tokens leave out names (ジェーン, ケン, フレッド) and 9 in 9時,
  and 恵子 is stored at the end of the line. Sudachi covers everything.
- Most of the extra links are words that exist in the word list now but were
  not linked at import: これ, この, その, とても, ね, よ, か. This looks like stale
  links from an import that ran before those words were added. Re-linking the
  stored tokens with the current importer lookup would probably recover most
  of them without Sudachi (not yet verified).

Conclusion: Sudachi is about as good as today's cuts on every source we
have, not better. Its real gains (links, coverage) can mostly be had more
cheaply. The rewrite pays off only when text without a word index arrives.

## Risks

- Hand-tuned merge rules could grow into a new patch list; the ≤ 40 gate
  is the check.
- A fresh-database build replays every historical quiz seed through the new
  derivation, so learner goldens and coverage numbers move.
- Rollback: an image rollback does not undo seeds. Columns stay additive so
  old code still reads the table, and each level's tokens seed ships with a
  reverse seed.
- Sudachi 0.7.x patch releases can change behaviour: versions pinned, cutter
  version stored per token.
- A future course in another language needs its own segmenter behind the same
  stored-token contract.
