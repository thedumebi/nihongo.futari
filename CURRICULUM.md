# Curriculum overhaul tracker

The grammar curriculum is being rebuilt so that lessons are linked, in the
spirit of Charles Petzold's *Code*: one new idea per lesson, built only from
earlier lessons, and every lesson looks back at the one it builds on
("you know 学生です; だ is the same job said to a friend").

**This file is the source of truth for progress.** Tick a box only when the
work is merged and, where it ships, deployed. If a session is compacted,
start here.

## Decisions (from the owner, 2026-12-10)

- Total overhaul allowed: existing lessons are raw material. Delete, rename,
  merge, rewrite or split anything. Multi-use items (に, で, と, から…) may be
  split into one lesson per use.
- Placement of every lesson (だ included) is the curriculum designer's call.
- Order of work: whole curriculum designed for N5 to N1 first, then N5 is
  rebuilt now, then N4, N3, N2, N1.
- All learner progress is reset when the new N5 ships. **Confirm with the
  owner right before running it** (prod has 4 accounts: the owner, plus three
  tiny dormant ones with 10, 5 and 1 lessons).
- Content pipeline: Sonnet drafts, Opus reviews, Sonnet fixes, Fable
  verifies, then the owner approves in the admin review queue.

## Design (per lesson)

1. "Last time" card: a sentence from the callback lesson, then the same
   sentence changed by this lesson, plus a one-line bridge. Tap opens the
   callback lesson.
2. The lesson, whose examples use only grammar taught earlier.
3. A "which one?" quiz item contrasting this lesson with its callback.
4. Chapters (arcs) with an opening card: "you can't yet say X".

Curriculum files: `curriculum/brief.md` (the design brief),
`curriculum/n5.md` … `curriculum/n1.md` (one spine per level).

## Facts found while planning

- Lesson path order (`backend/src/services/lesson.service.ts` `lessonRows`):
  level, then `curriculum_units.sort_index`, then `grammar_points.sort_index`.
  No grammar point is in a unit today, so lessons group by `category`.
  Putting grammar into chapter units fixes the order with little code.
- Client path (`frontend/src/lib/course-path.ts`) splits groups into chapters
  of 8 with checkpoints and unlocks strictly in sequence.
- SRS stages: `backend/src/pipeline/build-curriculum.ts` derives
  `study_items.sort_index` from `grammar_points.sort_index`.
- `grammar_relations` (33 rows) only shows on the reference page under
  "Don't confuse this with". `study_item_prerequisites` is unused.
- Lesson deck: `frontend/src/components/study/grammar-lesson.vue`
  (meaning, formation, examples, nuance, first mistake).
- Content ships only as numbered idempotent seeds
  (`backend/src/db/seeds/README.md`). Prose changes need
  `pnpm -C nihongo/backend seed:grammar-furigana`.
- Admin review queue: `review-queue.service.ts`, kind `grammar`.

## Phase 0: Curriculum design (all levels)

- [x] N5 spine written (`curriculum/n5.md`): 23 chapters, 207 lessons
      (87 new, 9 retired). Particles split by use (に×6, で×5, から×4,
      と×4, を×4). Now teaches たり, たら, ことができる, 前に/後で,
      なくてもいい, けど, でしょう, 何か, たほうがいい (N4 must call back,
      not re-teach). New slugs others can use: da, ja-nai, datta,
      ja-nakatta, i-adj-plain, plain-question, masu-stem, ageru, kureru,
      morau, te-reason, teiru-state, to-iimasu, wa-contrast, dakara.
- [x] N4 spine written (`curriculum/n4.md`): 22 chapters, 146 lessons
      (66 new). For reconciliation: assumes N5 keeps たら, けど, でしょう,
      なくてもいい, ことができる, 前に/後で; guessed n5 slugs masu-stem,
      ni-indirect-object, amari-nai, koto-ga-dekiru; gimonshi-ka reused
      with a new meaning; left for N3: とおりに, うちに, わけ, ことにしている,
      ば〜ほど, らしい (typical of).
- [x] N3 spine written (`curriculum/n3.md`): 23 chapters, 179 lessons
      (127 new; trim candidates Ch 14 suffixes, Ch 22 connectives). For
      reconciliation: retired tokoro-da relies on n4:tokoro covering all
      three uses; assumes n5:janai and と一緒に in n5:to-together-n5;
      ざるを得ない, かねない, おそれがある, がたい, つつ, ながらも, ものの,
      かぎり usually N2; まい and っこない homeless; そして, それから, でも,
      だから need a lower-level lesson.
- [x] N2 spine written (`curriculum/n2.md`): 30 chapters, 176 lessons
      (119 new). For reconciliation: teaches において, を通じて, に伴って,
      にしろ, かねる, まい, ことなく, よりほかない (drop the N1 copies);
      teaches ずに, たとたん, わけがない, わけにはいかない, ことになっている
      (clash with N3's ずに); N1-leaning items をものともせず, を皮切りに,
      ずくめ, まみれ, ようにも〜ない, ようものなら, とはいえ may move up;
      assumes n3:mono-da covers the nostalgic たものだ.
- [x] N1 spine written (`curriculum/n1.md`): 20 chapters, 148 lessons
      (86 new). For reconciliation: である, ず/ずに, かのように, としても
      are in no lower level; において, を通じて, に伴って, ことなく, かねる,
      まい, にしろ, よりほかない are usually N2/N3 and may move down.
- [x] Reconciliation pass: cross-level callbacks exist, no duplicates
      across levels, every old slug accounted for. After dedupe: N5 207,
      N4 136, N3 141, N2 149, N1 140 (773 total). Move log at the end of
      `curriculum/n5.md`. Lower level wins on split conventions (keigo and
      って/まま/について/ことにする at N4, において at N3). Thin chapters
      to consider merging: N3 Ch 4 and 7, N4 Ch 11, N2 Ch 28.
- [x] Owner has read and approved the spines (every level was built and
  shipped from them)

## Phase 1: N5 rebuild

Owner approved the spines 2026-12-10, with the caveat: merge lessons whose
content turns out too short. Lessons are drafted by a cheaper subagent
(Sonnet) in Petzold style, then reviewed per the content pipeline.

### Implementation design (no migration needed)

- Chapters: `curriculum_units` rows `n5-ch01`…, `description` = arc.
  `curriculum_unit_items` hold the grammar study items. The server groups
  the path by unit, so each chapter becomes one section of the course
  (still cut into checkpoints of 8 by `course-path.ts`).
- Builds on: `grammar_relations` kind `builds-on`, `note` = bridge.
- Before/after pair: `grammar_point_sentences` roles `before`, `after`
  (the quiz deriver and the deck only read role `example`).
- "Which one?" quiz: an authored `grammar_mistakes` row (callback form
  used where this lesson's belongs). `deriveQuizPrompts` already turns
  mistakes into "Which one is correct?" questions.
- Authoring: typed data files `backend/src/pipeline/data/grammar/n5/chNN.ts`
  (pipeline-local types like `data/speak/types.ts`). Each lesson declares
  the `patterns` it introduces.
- `check:grammar-lessons`: format, no em dashes, callbacks resolve and are
  earlier, every sentence passes `tokenProblems`, and no sentence uses a
  pattern before the lesson that introduces it (like
  `patternsBeforeTaught` in `speak-checks.ts`).
- `seed:grammar-lessons`: writes a numbered `.seed.ts` that upserts
  points (status draft), replaces formations/mistakes/sentence links,
  inserts sentences, translations and tokens (`lib/authored-tokens.ts`),
  relations, units, study items, review-queue rows, unpublishes old
  slugs not in the spine, then calls `deriveQuizPrompts()`.
- Furigana: run `seed:grammar-furigana` after.
- Local DB is native Postgres (`psql -d nihongo`); test login via
  `pnpm -C nihongo/backend dev:test-user`.

Infrastructure (done once, reused by every level):

- [x] Data model: no migration needed (units, builds-on relation, before/after roles)
- [x] Authoring format `pipeline/data/grammar/types.ts`, loader `index.ts`
- [x] `check:grammar-lessons` + `lib/grammar-lesson-checks.ts` (14 tests)
- [x] `seed:grammar-lessons` generator written (not yet run)
- [x] Backend: StudyLesson gains `buildsOn` and `chapter`; lesson list
      groups gain `description` (typecheck passes)
- [x] Style guide for drafters: `curriculum/style.md`
- [x] Lesson deck: "Last time" card, chapter opening card (`grammar-lesson.vue`); chapter story under the section banner on Today
- [x] Quiz: "which one?" contrast item (first authored mistake; existing `deriveQuizPrompts`)
- [x] Reference page: "Builds on" shown apart from "Don't confuse this with"
- [x] Admin review queue shows chapter, callback, bridge and pair (`curriculumProposalSchema`)
- [x] Guard: `check:grammar-lessons` refuses forward use of patterns; `grammar-links.db.test.ts` covers the lesson links
- [x] Learner reset (2026-12-11, owner chose "all study progress"): run as
  direct queries on prod, not a seed, so it can never re-run on another DB.
  Wiped cards, review logs, lesson views and misses, checkpoints, known kanji
  and stage marks for all 4 accounts. Kept XP, achievements, streak and the
  day history it is folded from. Backup on nagaya:
  ~/backups/nihongo-study-progress-2026-12-11.sql.gz

N5 content:

- [x] Retire old N5 lessons not in the spine (seed 191 unpublishes them: prod has 200 published, 13 retired)
- [x] Chapters and order seeded (seed 191: 23 chapter units in order on prod; the 12 empty scenario units are conversation groups and stay)
- [x] New and rewritten lessons drafted (Sonnet)
  - [x] Pilot: Ch 1-2 (15 lessons) drafted, checker passes, style approved
  - [x] Wave 1: Ch 3-14
    - Ch 6-8 drafted (20 lessons). Merge candidates: sou-desu-ne with
      ne-particle or sou-desu-ka; de-linking with te-adjective; motto with
      yori or totemo.
    - Known checker weakness: one-kana patterns (ね, よ, が) fire on kana
      words the dictionary shreds (おねがい, ちがいます, よろしく), so drafters
      used ですね/ですよ/ですが. Revisit before review: make the match
      ignore shredded runs, or fix the dictionary gap (it also breaks
      word-order chips for those sentences).
  - Checker hardened (2026-12-10): it now judges the exact stored tokens
    (no regrouping), exempts kanji inside set phrases, and the glossary
    gained a fixed cast of names (マリア, ケン, アンナ, すずき, やまだ, きむら)
    and ちがいます (`lib/set-phrases.ts`). コーヒー is not in the dictionary.
    Chapters drafted before this need a fix-up pass.
  - [x] Wave 1 drafted: Ch 3-14 (all 14 chapters, 146 lessons, exist)
  - Glossary fix (2026-12-10), because drafters were degrading the Japanese
    to dodge the tokeniser (ねこ→犬, いい→よい, no ここ/この):
    authored sentences are now cut with the author's word breaks
    (`regroupKana`) everywhere: stored tokens (`authored-tokens.ts`),
    lesson examples (`loadExamples`) and the checker. Unique N5 readings
    are findable in kana (`kanaAtN5`), plus 良い/魚 in KANA_SPELLED and a
    CORE list in `set-phrases.ts` for words missing from the import
    (ここ, どこ, どれ, こちら…, いくら, いくつ, どうして, とても, ちょっと,
    いい, あなた, それから, どうやって, すし, コーヒー, できる forms).
    The checker now flags untappable words and ignores grammar inside set
    phrases. Problems went from 121 to 18.
  - [x] Fix-up pass on Ch 1-14: natural vocabulary restored, 0 ✗ in Ch 1-14
  - Second glossary pass: reading-only `kanaWords()` (じゃ, なか, えん, さつ,
    ひき/ぴき/びき, ぱい/ばい), claimed before the dictionary (えん was 塩
    "salt"); みかん, アメリカ, どのくらい, ううん in CORE.
  - [x] Follow-up: じゃ (11.4), なか (12.4), さつ/びき (13.5), みかん (13.8),
    どのくらい (13.11), アメリカ (10.4) restored
  - [x] 19.7 un-uun: put ううん back into examples (glossary now has it)
  - [x] Wave 2: Ch 15-23 drafted (だ is 19.1). 207 lessons, `check:grammar-lessons -- n5`: All checks pass (2026-12-10)
  - Third glossary pass: 頭, 遅い, 遅れる, 嬉しい, 町, 熱, 暑い, 使う in KANA_SPELLED (data labels them above N5). かぜ deliberately out (wind/cold). Checker: names exempt like set phrases; longer patterns match only when they end on a word boundary (なので not in な|の|です).
  - [x] Seed dry run (2026-12-10): generated 191/192, applied in a rolled-back
    transaction on local: 207 published drafts, 206 builds-on, 23 chapters,
    207 unit items, 9 old N5 points unpublished. Fixed: new ids are now
    level-prefixed (gp-n5-slug, gf-n5-…, gm-n5-…) after gp-to-together
    collided with an old row; formation/mistake upserts now DO UPDATE.
    Generated files deleted again until review is done.
  - [x] Review round 1: four Opus reviewers, findings in curriculum/reviews/
    - [x] Ch 13-18 reviewed: 17 must, 50 should, 2 merge (17.2→17.3, 17.5→17.4)
    - [x] Ch 13-18 fixes applied: all must/should, merged te-form→kudasai, te-form-irregular→te-form-godan; 0 ✗ in 13-18
    - [x] n5.md marked superseded by the data, merges listed; n4.md refs repointed
    - [x] Ch 1-6 reviewed: 18 must, 42 should, 2 merge (3.13+3.14 や…など, 5.9+5.10 な-adj); gap: teach ありがとうございます (1.3), よろしくお願いします (2.2)
    - [x] Ch 1-6 fixes applied: all must/should, merged nado→ya-particle, na-adj-past→na-adj-negative; ありがとうございます (1.3), よろしくお願いします (2.2) taught
    - Kanji rank fix: `kanji-word-ranks.ts` now takes the easier of word level and the kanji's own JLPT level, so 円 and 中 are allowed at N5
    - [x] Restore 円 (4.2 uses えん) and 中 (12.4 uses なか) in verification round
    - [x] Ch 7-12 reviewed: 16 must, 65 should, 2 merge (he-direction→ni-destination, masu-stem→ni-purpose)
    - [x] Ch 7-12 fixes applied: merged he-direction→ni-destination, masu-stem→ni-purpose; 7.6 wa-contrast now builds on suki
    - [x] Ch 19-23 reviewed: 13 must, 71 should, 1 merge (nai-hou-ga-ii→ta-hou-ga-ii 22.5)
    - [x] Ch 19-23 fixes applied: merged nai-hou-ga-ii→ta-hou-ga-ii; 19.1 だ polished; ううん, あたま restored. N5 = 200 lessons, 0 ✗ (2026-12-11)
    - Checker now rejects spaces in displayed Japanese (`t`, mistake `right`): 144 hits, mostly Ch 15-18
  - Tokeniser fix (shared): inflection fallback ties go to the form with the least unmatched tail (見に was 見せびらかす "show off", 食べすぎました was 食べれませんでした). i-adj + すぎ forms indexed (小さすぎます); kana すぎます etc. in CORE.
  - [x] DB tests after the glossary/tokeniser changes: only learner goldens moved, and every change is expected: the new group `description` field, and dialogue coverage in two dialogues (とても used to shred into と|て|も and count the particle と as a known word). Goldens updated with -u (2026-12-11).
  - [x] Round 2: Fable verification (two agents: Ch 1-11, Ch 12-23)
    - [x] Ch 1-11 verified by Fable: ready; 37 lessons touched (note: curriculum/reviews/n5-verify-ch01-11.md). Readings: 日本語 made one word (にほんご) in Ch 1-11
    - [x] Ch 12-23 verified by Fable: ready; 44 lessons touched (curriculum/reviews/n5-verify-ch12-23.md)
  - [x] Seeds generated and applied locally (2026-12-11): 191-grammar-n5.sql, 192-grammar-n5-quiz.seed.ts, 193-grammar-furigana.sql, 194-clip-audio.sql. Re-apply proven idempotent. 200 published drafts, 199 builds-on, 2023 quiz prompts, 200 review-queue rows.
  - [x] Sentence audio: 1007 new clips uploaded, 0 failed; all 4468 sentences recorded
  - [x] Code review (7 agents + verification): no security/requirements/integrity findings; fixed readdir ENOENT, redundant casts, stale comments, duplicate check, magic numbers, shared sentences(). Perf note (before/after load on hint path) left: LOW.
  - [x] Glossary pattern fix: a leading は/が comes off a grammar pattern when the rest is a word (は同じです swallowed the topic は); tsumori pattern written つもり + です
  - [x] Learner goldens updated for the new curriculum order (chapters replace category groups)
  - [x] Browser QA at phone width with preview@go.test
  - [x] Owner: approve in admin review queue; commit when asked (3be3d88, approved 2026-12-11)
  - [x] Widen the narrow workaround patterns drafters used (ch 9, 11, 12, 16.6 まだ, 21-23) now that matching is boundary-aware
    - Widened: ませんか, すぎ, では, くなる/くなって; まだ given a pattern.
    - Kept narrow on purpose, each guards an earlier lesson that already
      uses the same ending as a whole: ません (すみません), ませんでした
      (じゃありませんでした), います (言います), んです (さんです), ない and
      なかった (大きくない, じゃなかった).
  - [x] そう glossed as "appearing that": the N5 そう ("so, like that") now
    claims its spelling ahead of the dictionary's N3 ending (`kanaWords`,
    `claimsForm`). N4 must give 〜そう (おいしそう) its own entry.
  - [x] Put back avoided words: ううん (19.7), あたま (23.5/23.6)
  - Merge candidates (thin, per drafters): sumimasen+douzo-doumo;
    hajimemashite into desu or san; sou-desu-ka into hai-iie;
    subject-drop into wa-particle. Decided in review: 7 other merges made, these kept apart.
  - Drafter notes: 願, 田中, 山田 are above N5 for the checker (write
    names in kana or katakana; たなか tokenises badly, use すずき).
- [x] Reviewed (Opus), fixed (Sonnet), verified (Fable)
- [x] Examples authored, tokenised, quiz prompts derived
- [x] Furigana seed regenerated
- [x] Owner approved in the review queue
- [x] Deployed and checked on a phone (owner, 2026-12-11)

## Phase 2: N4

Brief: `curriculum/drafter-brief-n4.md`. Reviews and verification:
`curriculum/reviews/n4-*.md`.

- [x] Drafted (Sonnet, six drafters): 22 chapters, 136 lessons
- [x] Reviewed (Opus, four reviewers): 41 must, about 150 should
- [x] Merged at review: 10.8 te-iku-change into 10.7 (〜てくる / 〜ていく),
  18.4 nakya into 18.3 (〜なくちゃ / 〜なきゃ), 22.7 sashiageru and 22.9
  itadaku into kudasaru (さしあげる / くださる / いただく). 132 lessons.
  Spines updated (`n4.md`, and the n3 ippou-da callback now
  `n4:te-kuru-change`).
- [x] Fixed (Sonnet), verified (Fable): both halves "ready for owner
  approval"
- [x] Glossary taught to read N4 (so lessons use natural words, not
  workarounds):
  - です was glossed "Intend to" everywhere: the つもり topic's pattern
    column claimed it. Titles are now read before pattern columns, and a
    pattern run that is only the copula (ですか) is never claimed.
    Likely live on prod until the next deploy.
  - そう by context: "so" after はい or at the start, "I hear" after a
    plain form, "looks" after a な-adjective; そうですね split after a word.
  - Indexed: stem+そう, adjective+さ, past+らしい, ないで, なくて,
    なければ, なきゃ, なくちゃ, お+stem (keigo frame).
  - Hand-listed words the import lacks: やる, もらえる, ほしがる, かかる (the
    import's only かかる was 罹る "fall ill"), くる in kana, おっしゃる,
    いらっしゃる, なさる, くださる, いただく, いただける, させる, みたい,
    かもしれない, けれども, それに, いけない, せずに.
  - Kana spellings of N4 words found, earlier levels and common words
    first (an archaic 朝 read あした was taking あした from 明日).
  - Checker: a pattern no longer matches across two words (のに in
    かいもの|に).
- [x] Prose furigana fixed for every level: the lexicon took whichever row
  came first for a spelling, so the live N5 prose read 先生 せんじょう,
  二 りゃん, 私 わちき, 人 と, 店 てん, 好き ずき. Common words now win and
  suffix-only entries go last. 566 N5 prose texts corrected.
- [x] Seeds: 195-grammar-n4.sql, 196-grammar-n4-quiz.seed.ts,
  197-grammar-furigana.sql, 198-grammar-n5-tokens.sql. Applied locally;
  132 published, the 14 old N4 points retired, 22 chapter units.
- [x] N5 sentences re-cut (198, tokens only, so N5 stays approved: re-running
  191 would return all 200 lessons to draft). Fixes two bugs live on prod:
  every ですか in an N5 example was one token glossed "Where?", and あした
  was linked to an archaic 朝 "morning". 138 of 1206 sentences change.
- [x] N4 patterns made specific where they sat inside N5 words: みたい
  (飲みたい), れば/ければ (行かなければ), しろ (おもしろい), おります (降ります).
  `check:grammar-lessons -- n4` does NOT re-check N5 lessons against N4
  patterns: run `-- n5` too after touching N4.
- [x] Owner approves in the review queue (132, approved 2026-12-12; commit 92eee4b)
- [x] Deployed (92eee4b, audio 6ac8a17: 801 sentences recorded)
- Left for the owner (from the Fable reports): 18 in-N4 before sentences
  are from the callback's world, not verbatim from it; 8.8 has no
  measured-figure example (風の強さ instead of 山の高さ, now tappable);
  22.12 glosses 二階 "second floor"; readings are spaced slightly
  differently between chapters (たべ ない vs こない).

## Phase 3: N3

Brief: `curriculum/drafter-brief-n3.md`. Reviews and verification:
`curriculum/reviews/n3-*.md`.

- [x] Spine checked against N4 and N5 as built (2026-12-13): 1.7 nanka now
  builds on `n5:ya-particle` (など was merged into や); 5.3 renamed
  `ta-tokoro-result` (slugs are unique per language and N4 owns
  `ta-tokoro`); 20.1 tame-cause dropped, N4 teaches it as `tame-ni-cause`,
  so okage-de builds on that (and the N2 ni-tsuki, N1 yue-ni callbacks moved
  with it); 14.9 muke builds on `n4:no-tame-ni`. 140 lessons (137 after the
  review merges).
- [x] Glossary reads N3 words in kana (`KANA_READ_UP_TO = 2`). Only two
  sentences at lower levels change, both for the better: きょう in N4 14.1
  and 14.2 was glossed 橋 "bridge" and is now 今日. Needs an N4 tokens-only
  seed (like 198) so N4 stays approved.
- [x] Drafted (Sonnet, six drafters)
- [x] Reviewed (Opus, four reviewers)
- [x] Merged at review: beki-dewa-nai into beki (8.1), kanarazushimo into
  wake-dewa-nai (11.2), bakari-de-naku into dake-de-naku (17.6). 137
  lessons. `curriculum/n3.md` marked superseded by the data.
- [x] Fixed (Sonnet), verified (Fable): both halves ready once six words
  tapped
- [x] Glossary: まるで, もちろん, つまり, ふり, わりに, にとって, 駅弁, それでも,
  すべき hand-listed (the import lacks them, or holds them only under kanji
  above N3). `check:grammar-lessons` passes for n5, n4 and n3, and every N5
  and N4 sentence cuts as stored except the two きょう ones.
- [x] Prose furigana fixed for every level: godan verbs are read by stem plus
  inflected kana, and 来る by the kana after it. Live before this: 来ます
  らいます (100 texts), 歩きます あゆきます, 降った おった, 話せる はなしせる,
  来ない らいない, 着いた きいた. Left: 降ります / 降りそう still read お (降る
  and 降りる fit equally).
- [x] Seeds: 200-grammar-n3.sql, 201-grammar-n3-quiz.seed.ts,
  202-grammar-n4-tokens.sql, 203/204/205-grammar-furigana.sql. Applied
  locally: 137 published drafts, old N3 points retired, において moved here
  from N1. DB tests pass (learner goldens updated for the N3 chapters).
- [x] Owner approves in the review queue (137, approved 2026-12-13)
- [x] Deployed (0ec45cf), audio recorded (813 sentence clips, seed 206), checked at 390px
- Note for N2: the old N3 rows gatai, kanenai, osore-ga-aru, zaru-o-enai,
  mono-no, nagara-mo, tsutsu, kagiri are unpublished by the N3 seed but keep
  their slugs; the N2 seed upserts on (language, slug), so it will take those
  rows over, which is what we want.

## Phase 4: N2

Brief: `curriculum/drafter-brief-n2.md`. Reviews and verification:
`curriculum/reviews/n2-*.md`.

- [x] Spine checked against N5, N4 and N3 as built (2026-12-13): every
  callback names a built lesson, no lesson builds on a later one, and the old
  N3 rows (gatai, tsutsu and the rest) have their homes here. Two slugs
  collided with lower levels and were renamed: 14.1 `no-amari` (N5 owns
  `amari`), 28.2 `buri-manner` (N3 owns `buri`). 149 lessons (144 after the
  review merges).
- [x] Glossary reads N2 words in kana (`KANA_READ_UP_TO = 3`). No N5, N4 or
  N3 sentence changes.
- [x] Tokeniser: a form ending in だ no longer stops before った or ろう. With
  N3 in the database the title 〜一方だ cut 悪くなる一方だった as 一方だ | った
  and failed the N3 check; it is 一方 | だった again, as stored. No other
  sentence changes.
- Noticed, left alone: 157 stored N4 and N3 sentences cut differently from
  today's glossary, because N3 titles now claim their whole pattern
  (んじゃない, についての, ことだ). Stored tokens are what learners see.
- [x] Drafted (Sonnet, six drafters)
- [x] Reviewed (Opus, four reviewers)
- [x] Merged at review: kara-suru-to into kara-miru-to (4.1), no-ue-de-wa
  into jou (4.4), dake-no-koto-wa-aru into dake-atte (14.4), ni-shiro into
  ni-shitemo (18.1), nai-dewa-irarenai into zu-ni-wa-irarenai (22.4). 144
  lessons.
- [x] Fixed (Sonnet), verified (Fable): both halves ready once the missing
  words tapped
- [x] Glossary: のみならず, ついでに, ともかく, いずれ, せよ, ざる, っこない,
  しょうがない, あり得る, あり得ない, ともない, ものの, にしても hand-listed,
  and いられる, ともなう as kana verbs. にしろ left out: it would cut
  静かにしろ wrongly.
- [x] Checker: a lesson title claimed whole may end in a particle spoken
  differently (抜きにしては read ぬきにしてわ); `lineFurigana` spells it back.
- [x] Seeds: 207-grammar-n2.sql, 208-grammar-n2-quiz.seed.ts,
  209-grammar-furigana.sql. Cut after the N2 titles were in the database, so
  each lesson's own pattern is one tappable word (にかけては, からすると).
  Applied locally: 144 published drafts. `check:grammar-lessons` passes for
  n2, n3, n4 and n5. Learner goldens updated for the N2 chapters.
- [x] Seed numbering: the furigana, listening and image seed writers counted
  only `.sql` files and wrote 208 next to 208-grammar-n2-quiz.seed.ts. All
  ten seed writers now share `pipeline/lib/seed-number.ts`, which counts
  every numbered seed.
- [x] Owner approves in the review queue (checked 2026-12-15: all 2,495 queue
  rows approved, none pending)
- [x] Deployed (61fc914), audio recorded (857 sentence clips, seed 210), checked at 390px

## Phase 5: N1

Brief: `curriculum/drafter-brief-n1.md`. Reviews and verification:
`curriculum/reviews/n1-*.md`.

- [x] Spine checked against N5 to N2 as built (2026-12-13): 140 lessons
  (138 after the review merges),
  no slug collides with a lower level, every callback names a built lesson
  and no lesson builds on a later one. The five slugs moved up from N2
  (towa-ie, wo-kawakiri-ni, wo-mono-tomo-sezu, mamire, zukume) are not in
  the N2 data, so N1 owns them.
- [x] Drafted (Sonnet, six drafters): 140 lessons in 20 chapters
- [x] Glossary: N1's old forms (であれ, ごとく, いかん, とて, すら, べからざる,
  はおろか, とはいえ, がてら and 25 more) listed as kana words, found only
  where the author's reading spaces them off, so ものを in 食べるものを and
  であれ in であれば stay as they were. No N5 to N2 sentence cuts
  differently (all 3,725 compared).
- [x] Checker: a later pattern inside a longer one already taught is not a
  use of it (the にして in いながらにして, the とは in とはいえ).
- Noticed, left for the owner: the word import has no 足 "foot", so the
  tokeniser reads it as 足す and swallows what follows (live: N4
  足がいたいです is one chip glossed "to add", N3 足の | 痛み). 頭 あたま is
  filed under N1. The conjugator has no adverbial negative (足りなく,
  わからなく), so 足りなくなった only cuts by the same fallback. Fixing these
  re-cuts approved levels.
- [x] Reviewed (Opus, four reviewers)
- [x] Merged at review: koto-nashi-ni into nashi-ni-wa (2.1), hyoushi-ni
  into hazumi-ni (6.6). 138 lessons.
- [x] Fixed (Sonnet), verified (Fable): both halves "ready for owner
  approval"; every level's checker passes. Ten N1 patterns narrowed so they
  no longer fire on lower-level sentences (までです, をもって, とは, といい,
  なり, にして, つ, ものを, なくして, だの). Readings in hiragana throughout.
- [x] Seeds: 211-grammar-n1.sql, 212-grammar-n1-quiz.seed.ts,
  213-grammar-furigana.sql (1,136 texts, all N1 prose). Cut after the N1
  titles were in the database. Applied locally: 138 published drafts, three
  old N1 slugs retired. `check:grammar-lessons` passes for every level.
  Learner goldens updated for the N1 chapters.
- [x] Checker: particles inside a title claimed whole are spelled back
  anywhere in it, not only at the end (に越したことはない read
  に こした こと わ ない), counted against the written particles so the polite
  お stays.
- [x] Owner approves in the review queue (checked 2026-12-15: all 2,495 queue
  rows approved, none pending)
- [x] Deployed (65545f1), audio recorded (816 new sentence clips, seed 214), checked at 390px

## Word levels and links (after N1)

- [x] 足 "foot" (7b79388, seeds 215, 216).
- [x] The vocabulary import matched a JLPT list line by spelling alone and
  kept the last list's level. Now lib/jlpt-match: spelling AND reading, the
  easiest list wins, kana-only list lines reach a usually-kana entry. Seed
  217 (`seed:word-levels`) re-levels 8,340 words: 1,268 move, unlisted
  homographs (西 シャー, 下 げ) lose their level and their study item leaves
  the queue; the dictionary entries stay. No prod card was on any of them.
- [x] Glossary picks a homograph by the line's reading (人 ひと, not じん;
  開かれます ひらく), particles and suffixes off every list keep their
  gloss, kana passives (たすけられました) are found, 京都 and 内側 hand-listed.
- [x] Seed 218: N4 passive example in kana (助 is N3), quiz rebuilt. Needs
  one new clip: the old recording is of the kanji text.
- [x] Seed 219 (`seed:token-links`): 2,529 stored token links moved off
  junk entries (先生 シーサン, 私 わちき, 店 てん). Tokens now carry the
  glossary's entry, so new seeds link by reading.
- [x] Seed 220: the kana passive example recorded again.
- [x] Seed 221: the 946 unlisted words' study items deleted (no learner data;
  33 were junk cards in the scenario units, 西 シャー in Station).
- [x] `audio:prune`: deletes clips nothing plays (11,987, 102 MB: legacy
  id-named clips and clips of reworded text). Run after the deploy.
- [x] Seed 222: the 39 superseded grammar lessons deleted. Their particle
  sets moved to the new lessons (へ merged into ni-destination, で-tool into
  de-means), the te-form drills now unlock with te-form-godan, and 128
  sentences only they used were deleted.
- [x] Owner: approve the 35 etymology entries seed 222 moved to the new
  lessons (review queue, "Moved from the retired lesson ..."). Four that
  repeated the new lesson's own entry went with the old lessons. All 35
  approved by 2026-12-13.
- [x] Seeds 223-227: the list words that were never imported (あそこ, いつ,
  コーヒー) added at their level: 422 words (N5 51, N4 55, N3 73, N2 114,
  N1 129) with meaning, reading and listening cards, and conjugation drills
  for N5 verbs. Left out on purpose: しまった, ところで, ことに and ぽい,
  which would swallow 〜てしまった, 〜たところで, ことにほかならない and
  っぽい. Sentence links, clips and grammar furigana regenerated to match.
- [x] Seeds 228-232: the 108 one-kanji list words (回, 化, 再, 長, 歩)
  added too. A lone kanji that is a word now gives way where it starts a
  conjugated word (長く is 長い, 歩きながら is 歩く), so it is tappable on its
  own without taking the front of verbs and adjectives; prose furigana reads
  adjective and ichidan stems the same way (高く たか, 着て き).
- [x] 想像に難くない reads かたくない (seed 238, with the sweep below).
- [x] Shelved (2026-12-15): replacing the greedy tokeniser with a real
  morphological analyser. Phase 0 and a check on the Tatoeba lines showed the
  human Tanaka cuts are already as good as Sudachi's, so the cheaper fixes
  were taken instead. Plan and evidence in SEGMENTER.md.
- [x] Seeds 233-237: Tatoeba lines got their empty word links filled (985),
  their unindexed names and numbers as tokens (102), links moved to the entry
  that reads as the corpus says (171), and the three copula で unlinked. The
  word-order exercises cut from them were rebuilt (143) and 29 lines that
  now have enough tiles got one.
- [x] Seed 238: furigana corrected across the grammar pages (957 texts),
  example sentences (47 tokens) and reading passages (14 lines). Every
  reading Sudachi disagreed with was judged in its sentence; numbers and
  counters were read as pairs (四時 よじ, 六本 ろっぽん, 三日 みっか, 二十日
  はつか). seed:grammar-furigana now applies the reviewed word rules
  (data/grammar-readings/words.jsonl) and lib/counter-readings.ts after the
  annotator, so new grammar prose does not repeat these mistakes.
  check-line-readings: 0 broken on every surface.

## Log

- 2026-12-20: The other words a voice can misread, checked the same way (5,314
  recordings): 一日 said ついたち, 来る said きたる, 行って said おこなって, 方, 入れる,
  開く and others. 177 more lines respelled, 8 changed, 185 clips recorded again.
  悪口 was our own slip: the voice and the word card say わるぐち (seed 248).
  A word counted as settled for a voice after five lines came out exactly
  right; a word with any doubt had every line checked.

- 2026-12-20: Every line with 何 or 人 (796) checked against its recording: the
  voices said 何ですか as なにですか and 日本人 as にほんひと. 78 clips recorded again
  from `misread-lines.json`. Conversation review cards, silent since clips were
  named for their text, have sound.

- 2026-12-20: Every kanji a lesson prints can be read. Romaji and hiragana
  mode reached only the tokenised sentences; titles, patterns, hints,
  options, answers, explanations and "Last time" notes showed 何 and 人 bare.
  All of it now carries checked readings and is drawn by `ja-text.vue`.
  Seeds 239-246: 971 new texts, corrections, and the approved readings that
  had lived only in production. `readable.db.test.ts` fails CI on any
  published lesson, page, list, line or question with an unread kanji.

- 2026-12-15: Every open item closed: Tatoeba gaps (seeds 233-237),
  furigana sweep (seed 238), queue empty, analyser rewrite shelved.

- 2026-12-10: Audit done. Five Fable agents drafting the level spines in
  parallel.
- 2026-12-10: All five spines written (N5 207, N4 146, N3 179, N2 176,
  N1 148 lessons; 856 before dedupe). Fable reconciliation pass running;
  it appends its move log to the end of `curriculum/n5.md`.
- 2026-12-10: Reconciliation done, verification PASS (re-run by the main
  session). Awaiting owner review of the spines.
- [x] Built (2026-12-11): "Pick instead of typing" (session gear + Settings, on this device).
  Server attaches `typedChoices` to every typed question (lesson, kana lesson,
  review queue): `pick` = 4 options (conjugations: same verb other forms;
  others: lookalike answers from the same template, same script, nearest
  length, never one the grader accepts), `tiles` = dictation sentences cut
  into their words. Seeded per question. The pick is graded as the typed
  answer, so it counts fully. 32 of 22,591 typed prompts get no options and
  stay typed. lib/typed-choices.ts (+7 tests), typed-choices.service.ts
  (+db test), composables/use-answer-mode.ts (+4 tests).
- [x] Browser QA round 1 (2026-12-11, owner + Claude): fixed
  - one-word dictations (おはようございます。) got neither tiles nor options: now four options;
  - wrong options come from the same lesson / review session first, then lookalikes;
  - the cue says "Pick one" / "Put it in order" while picking, no "Romaji works too";
  - "Which one is correct?" mistake questions: the bracketed situation
    ("(to a shopkeeper)") is split off the wrong option into the question's
    subtitle, and the lesson title is no longer drawn as the question
    (derive-quiz-prompts.ts, now DO UPDATE so served prompts are rewritten);
  - progress bar is plain go blue, no streak gradient.
- [x] Owner re-check, then review agents + commit (3be3d88, deployed 2026-12-11)
