# Verification: N4 grammar, chapters 1 to 11

Scope: `nihongo/backend/src/pipeline/data/grammar/n4/ch01.ts` to `ch11.ts`
(61 lessons). Every lesson was read in full against `curriculum/style.md`,
the drafter brief, the spine (`curriculum/n4.md`) and the two editorial
reviews (`n4-ch01-06.md`, `n4-ch07-12.md`).

## Verdict

**Ready for the owner.** `check:grammar-lessons -- n4` reports "All checks
pass". 29 lessons were changed, all surgically. No slug changed, no
`buildsOn` needed repointing, and nothing points at the retired
`te-iku-change`.

Four things for the owner to know, none of them blocking:

- **10.6 and 10.7 write 来 in てくる** (パンを買って来ます, 寒くなって来ました),
  while the prose and the spine write てきます. I tried the kana: the checker
  rejects it ("きます is not in the dictionary, so it cannot be tapped").
  The kanji is a workaround for a dictionary gap, and for the change sense
  (10.7) kana is the normal spelling. Fix the dictionary, then switch the
  sentences and the `patterns` back to kana.
- **Before → after pairs are "from the callback's world", not verbatim.**
  The N5-rooted pairs follow the spine, and N5 does not hold those exact
  sentences (as `types.ts` allows). Inside N4, these befores are not a
  sentence of the callback lesson: 1.6 (ここで映画が見られます), 2.2, 3.3
  (東京に行くことにしました), 3.4, 5.2, 5.3, 7.3, 7.7, 7.8 (すずきさん, where
  7.7 has マリアさん), 7.9, 7.10, 8.2, 8.3, 8.5, 8.6, 8.7, 10.2
  (切符を買ってみます), 10.4. The reviewer treated the same thing in chapter
  12 as worth fixing by adding the sentence to the callback as a fifth
  example. I did not do that across eighteen lessons without being asked,
  since each one adds a quiz item. Only 1.8 was cheap enough to align (see
  below).
- **8.8 sa, example 3.** The review asked for the spine's
  この山の高さは三千メートルです. The fixer wrote
  今日は風の強さが気になります instead. It is natural and correct, so I left
  it, but the lesson now has no example with a measured figure.
- **Reading spacing is not uniform**, and the checker accepts both: negative
  verbs are `たべ ない` in 2.4, 3.2 and 3.4 but `こない`, `のまなく` in 1.8 and
  6.1; `わすれ ちゃった` against `よんじゃった` in 10.5; `よやくして` in 10.2
  against `よやく して` in 11.2. These decide the tap and word-order chips, so
  they are a product decision.

## Must findings

All 18 "must" findings for chapters 1 to 11 were checked one by one, and all
were applied correctly: 1.4, 1.5, 3.3, 4.2, 6.2, 6.5, 7.4 (both), 7.9, 7.10,
8.3, 8.4, 8.6, 8.10, 9.5, 10.3, 10.5, 11.1.

- **7.10 rashii** now has a fifth example with past + らしい
  (日本に来たらしいです), which the review said to keep out "until the cutter
  handles たらしい". The cutter now does (`glossary.service.ts` builds
  たらしい, with a test in `glossary.db.test.ts`), so the example is sound.
- **7.4 sou-mo-nai:** applied as written, but the review's own third
  paragraph ("The two mean the same") became ambiguous once the paragraph
  before it introduced two negatives (なさそう and そうもない). Fixed below.

The merge (10.8 into 10.7, slug `te-kuru-change`) is sound: both halves are
explained, two examples each, the なりました mistake leads, and the spine's
Retired table records `te-iku-change`.

## Should findings

All applied, except 8.8 example 3 (above). Five were applied imperfectly and
are fixed here: 5.1 (the new why said its first sentence twice), 8.5 ("but
... but"), 8.8 (gloss said "spacious", prose still said "wide"), 9.4 (two
glosses fixed, the fourth example still read as くれる), 11.1 ("simply" left
in the bridge).

## Changes by lesson

### Chapter 1
- **1.2 potential-ichidan:** "the stem 食べ already ends in an え sound" was
  followed by 見る and 起きる, whose stems do not. Now "the stem 食べ stays as
  it is".
- **1.7 you-ni-naru:** 魚を食べるようになりました → 肉 (prose and example 3), so
  that 1.8's "You know 肉を食べるようになりました" is true.
- **1.8 naku-naru:** reading `たべ なく` → `たべなく`, as the lesson's own
  examples cut it.

### Chapter 2
- **2.2 no-wo-miru:** "the verb you learned in chapter 1" → "in the last
  chapter".

### Chapter 3
- **3.1 ku-suru, 3.2 koto-ni-suru:** stray spaces in prose (`に する`,
  `に します`) closed up.

### Chapter 4
- **4.3 to-iu:** "a man called Suzuki" → "Mr Suzuki".
- **4.4 gimonshi-ka:** the need and the worked sentence were about Ken, but
  the callback question and the pair are about やまださん. The explanation now
  builds やまださんがいつ来るか from やまださんはいつ来ますか.
- **4.5 ka-dou-ka:** "whether he comes" → "whether he is coming".

### Chapter 5
- **5.1 volitional:** mistake 2's why repeated itself. One sentence removed.

### Chapter 6
- **6.2 kana:** "You simply want to say" → "You want to say" (banned word).
- **6.4 hazu:** mistake 1 had a polite `wrong` and a plain `right`. Now
  来るかもしれません, which is also 6.3's sentence.

### Chapter 7
- **Chapter-wide:** すずきさん was "Suzuki" 13 times (7.5, 7.7, 7.8, 7.10).
  Now "Mr Suzuki", as in chapter 6 and N5.
- **7.2 nasa-sou:** "just as" → "as".
- **7.3 sou-appearance-verb:** the need had "the first drops are on the
  glass" and then "nothing has happened yet". Now "the wind is getting up".
- **7.4 sou-mo-nai:** "The two mean the same" → "そうもない and そうにない mean
  the same".
- **7.7 you-da:** "You already know そう from 7.1" → "そう on an adjective"
  (learners do not see lesson numbers).

### Chapter 8
- **8.3 kata:** "just as" → "as". 道の行き方 (unnatural) → 駅への行き方, the
  lesson's own example. このりょうり → この料理, as the prose and chapter 2
  write it.
- **8.4 hajimeru:** "すぎる is a verb that has no meaning of its own" is
  false (過ぎる is a full verb). Now "a verb that rides on the stem of
  another verb".
- **8.5 dasu:** "You can say she began to cry, but 泣き始めました is correct,
  but it is flat" repaired.
- **8.8 sa:** "wide" and "width" → "spacious" and "size".
- **8.10 tagaru:** "just like ほしい" → "as ほしい does".

### Chapter 9
- **9.4 te-morau:** example 4 "Anna took a photo for me" → "I got Anna to
  take a photo for me".

### Chapter 10
- **10.1 te-miru:** the pair is この服を着ます, but paragraph 3 still bent
  はいてみます from the shoe draft. Now 着てみます, 着てみました. "just as real"
  → "as real". Mistake 2's "(you are simply eating cake…)" reworded.
- **10.2 te-oku:** "you are just buying" → "only buying".
- **10.5 chau:** しゅくだい → 宿題, as the same lesson's mistake writes it.

### Chapter 11
- **11.1 jidoushi-tadoushi:** "simply happens" (bridge) and "just happens"
  (meaningShort) → "happens by itself", matching the explanation.

## Checked and left alone

- Forward use: no sentence in chapters 1 to 11 uses a pattern from a later
  N4 lesson. ので, てから, とき, ないで, 前に and が "but" are all N5. 1.2 and
  1.5 mention "the other uses of られる" without teaching them.
- People: only the cast appears. すずき is Mr, やまだ and きむら are Ms.
- Readings: は, を and へ are わ, お and え throughout, and no reading has
  katakana or kanji.
- Mistake entries: every `wrong` is either ungrammatical or carries a
  situation. 1.8's first `wrong` (食べないようになりました) is grammatical, as
  the review decided, and its why says so honestly.
- No dashes and no exclamation marks. "just" survives only in its time sense
  ("you have just made up your mind", "just as I was about to") and in
  "just right".
