# Verification: N2 chapters 1 to 15

Final read of `ch01.ts` to `ch15.ts` (73 lessons) after the Sonnet fixers.
Every lesson was read in full.

Check results at the final run:

- `check:grammar-lessons -- n5`: All checks pass.
- `check:grammar-lessons -- n4`: All checks pass.
- `check:grammar-lessons -- n3`: All checks pass.
- `check:grammar-lessons -- n2`: **91 problems. 15 are in chapters 1 to 15,
  and all 15 are one kind.** Three words are not in the dictionary, and each
  is its lesson's own word: のみならず (6.7), ついでに (10.3) and ともなって /
  ともない (12.3). Nothing in the chapter files can fix them (see "Blocks
  approval" below). The other 76 are in chapters 16 to 24, outside this
  read. There is no other ✗ in chapters 1 to 15.
- eslint and `tsc` on the fifteen files: clean.

## Must and should findings

Every "must" and "should" for these chapters in `n2-ch01-07.md` and
`n2-ch08-15.md` was checked against the files. All were applied, apart from
the ones below.

The three merges are clean: 4.2 into 4.1 (kara-miru-to), 4.6 into 4.5 (now
4.4 jou) and 14.5 into 14.4 (dake-atte). Each surviving lesson carries the
merged paragraph, examples, mistake and patterns. The spine rows are gone,
the Summary says 144 lessons, which is what the checker counts, and no
`buildsOn` in any N2 chapter points at a removed slug.

Applied items that I finished or put right:

- **`register: 'neutral'`** (review 1 to 7, "Throughout"). The fixer wrote the
  value the review named, but the type has no `'neutral'`: the second review
  says to leave the field out. Eight lessons had it (2.4, 3.9, 4.1, 4.5, 5.5,
  6.2, 6.5, 7.1). The field is now left out in all eight.
- **Callback sentences that sat in another fixer's file.** 3.2 now has
  この映画は実際の事件をもとに作られた。 (the before of 10.2), in place of its
  near twin 実話をもとに、映画が作られた。 7.1 now has 資料を読んだ上に、話も
  聞いた。 (the before of 9.2). 6.8 now has 彼は漢字ばかりか、ひらがなも
  書けない。 (the before of 17.3).
- **14.4 dake-atte**: its before was 十年も住んでいただけに, but the sentence
  in 14.3 is 十年も日本に住んでいただけに. The pair, the prose and the mistakes
  now say 日本に, so the "Last time" card shows the sentence the learner met.
- **6.2 ni-kagitte**: the before still read "Half price on today only."

Declined by the fixers because the dictionary cannot cut the kana, and left
that way after I tested each one again:

- **3.7 no-moto-de**: もと does not tap, so the sentences write 下 with the
  reading もと. This is the standard spelling, and the lesson says so.
- **5.5 mo-kamawazu**: かまわず does not tap, so the sentences write 構わず.
  The lesson said "You can write it in kanji as 構わず" beside sentences
  already in kanji. It now says "You will see it in kana as well".
- **6.6 wa-motoyori**: もとより does not tap, so the sentences write 元より.
  The explanation now tells the learner both spellings exist, and the
  formation and both mistakes use 元より, as the examples do. Before, mistake
  2's `wrong` and `right` differed in spelling as well as in the error.
- **6.4 wo-hajime** (`しちょう をはじめ`) and **9.3** (`きを つける`): the
  dictionary holds 市長をはじめ and 気をつける as one token, and the spaced
  readings with お fail. Left as they are.

## Changes, by lesson

### Chapter 1
- **1.2 stem-chuushi**: "simply" removed. "A verb in the う-group" is now
  "a う-verb", the name N5 uses.
- **1.3 ku-chuushi**: the nuance repeated the last sentence of paragraph 2
  word for word. Removed there. "This room is wide" is now "spacious".
- **1.4 nu**: a half-width ? in the mistake is now ？, as in N3.

### Chapter 2
- **2.1 ni-kanshite**: paragraph 1 wrote to a client "about the delay" and
  then said "regarding the accident". Now an accident throughout.
- **2.3 wo-megutte**: "It just names" is now "It only names" (prose and
  bridge). The prose glossed the after as "They fought", the pair as "We".

### Chapter 3
- **3.2 wo-moto-ni**: the prose quoted the before without この. "for just
  that reason" is now "exactly".
- **3.5 ni-oujite**: "simply" removed from the mistake, twice, and "not
  just that it differs" reworded.
- **3.7 no-moto-de**: 山田先生 is now やまだ先生, as N3 and N4 write the cast.
- **3.9 wo-komete**: the reading wrote へ for the particle (now え). The
  mistake's why said "for feelings", against the nuance (now "a feeling or
  an effort").

### Chapter 4
- **4.1 kara-miru-to**: three readings ran だ onto the adjective
  (`じゆうだ`). Now spaced, as everywhere else.
- **4.2 kara-suru-to-clue**: `register: 'formal'` removed: 4.1 says
  からすると is common in speech. 顔色 "judging from her face, the exam went
  well" is odd, since 顔色 is colour and health. Now 表情.
- **4.3 kara-iu-to**: "say a view" is now "give a view".
- **4.4 jou**: mistake 2's `right` had a comma the example does not have.
- **4.5 ni-shitara**: meaningShort was "If it were me in their place", the
  very gloss the review called wrong in the pair. Now "From where they
  stand".

### Chapter 5
- **5.1 ni-wataru**: the before reads 月曜から水曜 but its reading said
  げつようび から すいようび.
- **5.2 wo-tsuujite-span**: `patterns` listed を通じて and を通して, which
  3.8 already teaches. Now empty, with a comment. "The pair above" is now
  "the pair" (the card shows it elsewhere).
- **5.4 ni-kakawarazu**: the nuance said "Both" twice, about two different
  pairs. Rewritten to name them.
- **5.5 mo-kamawazu**: the `pattern` promised "Noun / clause", but only the
  noun is taught. The nuance said "writing and reported speech", against
  the review's finding that it is everyday.

### Chapter 6
- **6.2 ni-kagitte**: the after's gloss now matches the prose ("always").
  The nuance said に限って "belongs to speech" and, a sentence later, that
  it also sits in notices. Now "mostly".
- **6.4 wo-hajime**: "など just trails off" is now "only".
- **6.7 nominarazu**: the explanation called ならず "the ず form of the old
  なる". It is the ず form of なり, the old だ. Fixed.

### Chapter 7
- **7.1 ue-ni**: the `pattern` line still said "Noun の", which the review
  had removed everywhere else. Now "Noun である". The pattern `の上に、`
  went with it, and `だ上に` (読んだ上に) came in.

### Chapters 8 to 11
- **8.3 ni-atatte**: the after was glossed "In facing the opening of a new
  shop". Now "In opening a new shop", as the prose has it.
- **8.7, 15.2, 15.3**: "Let us" is now "Let's", as in the lower levels.
- **9.2 ue-de**: "the two sentences above" and "To simply add" reworded.
- **10.3 tsuide-ni**: 散歩のついでに was glossed "on my way back from a
  walk". Now "while I was out for a walk". ？ in the nuance.
- **11.5 nuku**: "group 1 verb" is now "う-verb".

### Chapters 12 to 15
- **12.2 bakari-da**: "the N4 'just reduced'" is now "has just fallen".
- **13.1 mono-dakara**: 込んでいた is now 混んでいた, as 6.3 writes it.
- **13.3 koto-dashi**: ？ in the example and its reading.
- **14.3 dake-ni**: the lesson said the learner knows だけ "to the extent
  of" from N5. That use is N3 (`n3:dake-max`, 好きなだけ). Fixed.
- **14.4 dake-atte**: the nuance said "For a bad result, use だけに with a
  clear contrast, or use のに", which blurs two cases. Now one sentence for
  each.
- **15.3 ue-wa**: 全力を尽くす removed from the prose (尽 is above N2 and no
  sentence uses it). "The 上 is the one you know from 上 meaning on top of"
  reworded. "old fashioned" hyphenated.

## Checked and left alone

- **Forward use.** No sentence uses grammar taught later in N2 or placed at
  N1 in `curriculum/n1.md`. 末に in 11.5 is 11.1, and である in 6.7, 7.1 and
  14.2 is 1.1.
- **First mistakes.** Each is the contrast with the callback, or the
  replacement the review asked for where the callback swap was not an error
  (15.1, 15.2, 8.3).
- **Mistakes with a context.** Every `wrong` that is good Japanese in
  another sense carries its situation in brackets at the end.
- **Dashes, exclamation marks, names.** None. Only the cast appears.
- **Register.** The written lessons (Ch 1 to 3, 5, 12.1, 13.2, 13.5) use
  plain report sentences or notice language. The spoken ones (7.3, 13.1,
  13.3) are casual or polite speech and say so.
- **12.1 tsutsu-aru** lists `つつ` in its patterns so that 16.7 does not
  fire on つつある. 12.1 is the first lesson to show つつ, so this is true
  as well as convenient.

## Blocks approval: three words the dictionary lacks

The checker cannot pass until these tap. I did not add them, because my
brief limits me to the chapter files.

| Word | Lesson | Sentences |
|------|--------|-----------|
| のみならず | 6.7 | 5 |
| ついでに | 10.3 | 5 |
| ともなって, ともない | 12.3 | 5 |

What I found while looking for a way round:

- No spelling or spacing helps. `のみ ならず` gives two unknown words, and
  `ついで に` leaves ついで unknown. 伴って cuts and taps, but 伴 is above
  N2, and the review asked for kana.
- No rewording helps either: each word is the lesson.
- The likely fix is rows in `kanaWords()` in
  `nihongo/backend/src/lib/set-phrases.ts` for のみならず and ついでに. For
  ともなって, either a `kanaVerbs()` row for ともなう or `KANA_READ_UP_TO`
  raised to 4 in `glossary.service.ts`. The readings in the lessons already
  space each word off (12.3 writes `に ともなって`). I have not tested
  this.

## Left for the owner

- **Spine rows that no longer match their lessons**, all from review fixes
  and none from merges: 2.2 builds-on (the spine says `n3:ni-oite`, the
  lesson `n3:compound-particle-no`) and bridge, 3.7 after (のもとで → の下で),
  3.8 pair (インターネット → ラジオ), 5.4 bridge, 5.5 pair (時間を問わず →
  昼夜を問わず, かまわず → 構わず), 6.6 after (もとより → 元より), 6.7 after
  (である → だ), 8.2 bridge, 8.3 before, 8.7 after (お電話します → 電話します),
  11.1 before (あとで → 後で), 11.2 before, 11.5 pair (四十二キロ → 山道),
  12.1 pair (変わり → 変化し), 12.3 bridge and after (に伴って), 13.4 pair
  (きっと → 必ず) and 15.3 pair (こうなった → こんなことになった).
- **`CURRICULUM.md`** still says 149 lessons for N2 (lines 92 and 353). The
  spine and the checker say 144.
- **Three kanji spellings forced by the dictionary**: の下で (3.7), も構わず
  (5.5) and は元より (6.6). All three are correct Japanese, and each lesson
  names the kana form. If もと, かまわず and もとより are added to the
  dictionary with the three above, kana would match the titles.
- **3.7 and 5.2 have empty `patterns`.** 3.7 because の下で cannot be told
  from 木の下で by its surface. 5.2 because 3.8 owns を通じて.
- **1.2's patterns** are `き、`, `卒業し、` and `勉強し、`, narrowed so they
  do not fire on N4. They guard very little. The lesson is first in the
  level but one, so nothing earlier in N2 can misuse the stem link.
- **10.1 tokoro-wo-scene** opens with copying a classmate's homework. The
  cast are adults. The scene is clear and I left it.

## Verdict

**Blocked by three dictionary entries: のみならず, ついでに and ともなって /
ともない.** `check:grammar-lessons -- n2` ends "91 problem(s)". 15 of them
are in chapters 1 to 15, all of them those three words. The lessons
themselves are ready: 38 of 73 were touched, most by one line, every must
and should is applied, the three merges are clean, and N3, N4 and N5 pass.
Once the three words tap, chapters 1 to 15 are ready for owner approval.
