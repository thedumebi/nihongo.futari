# Brief: design one JLPT level of a linked grammar curriculum

You are designing the grammar curriculum for ONE JLPT level of "go", a
language-learning app (Japanese course). The owner wants a total overhaul in
the spirit of Charles Petzold's book *Code*:

- Every lesson introduces ONE new idea, built only from what earlier lessons
  built. Never use grammar in an example before the lesson that teaches it.
- Every lesson starts from a concrete need ("you can't yet say X").
- Every lesson explicitly looks back at the ONE earlier lesson it builds on
  (its callback) and says how it relates to or differs from it. Example: a
  だ lesson that says "you know 学生です; だ is the same job said to a friend",
  with the minimal pair 学生です。→ 学生だ。
- Lessons are grouped into short chapters (arcs), each with a one-line story.

## Freedom

The existing lessons are raw material, not constraints. You may delete,
rename, merge, rewrite or split any of them, and add as many NEW lessons as
the level needs. Split multi-use items into one lesson per use where that
teaches better (e.g. に for destination, に for time, に for indirect object,
に for existence as separate lessons). Fill gaps (missing plain copula だ,
じゃない, だった, ます-stem, etc). Aim for full JLPT coverage of the level.

## Principles that worked in a first N5 draft (reuse unless you have better)

1. Polite before plain; each plain form is taught as "the polite form you
   know, with the coat off" (ます→る, です→だ, ません→ない, ました→た,
   でした→だった), so every plain form has a callback.
2. Predicate order: noun, then adjective, then verb.
3. Each form arrives immediately before the patterns that need it.
4. Contrast pairs sit adjacent, the second defined against the first.
5. Callbacks prefer the same morpheme stretching (から "from" → から
   "because"; 前 in space → 前に in time).
6. Lesson 1 can be topicless (学生です。) so は can be lesson 2.
7. Set phrases (greetings) are taught as unanalysed chunks first and cashed
   in later.

## Inputs

Existing lessons per level, one per line `slug | title | category | register
| meaning_short`, in /private/tmp/claude-501/s/635767701797/scratchpad/:
existing-N5.txt, existing-N4.txt, existing-N3.txt, existing-N2.txt,
existing-N1.txt. Read your own level fully and skim the levels BELOW yours
(your learners already know those). Do not plan content for other levels.

For levels above N5: lessons in lower levels will also be rebuilt, so when
your callback is a lower-level lesson write it as `n5:<concept-slug>` using
the most natural slug (e.g. `n5:da`, `n5:te-form`, `n4:passive`), and list
every such cross-level dependency in the "Assumes from lower levels" section
so a reconciliation pass can check they exist.

## Output

Write ONE markdown file (create it; do not touch any other file):
/Users/danielchiwuzoh/Documents/projects/nihongo.futari/curriculum/<level-lowercase>.md
(e.g. curriculum/n4.md). Exact structure:

```
# <LEVEL> grammar curriculum

Summary: N chapters, M lessons (K new, R rewritten, D retired).

## Ch 1. <Chapter title>
Arc: <one line: what the learner can't yet say>

| # | slug | title | origin | builds on | bridge | before → after |
|---|------|-------|--------|-----------|--------|----------------|
| 1.1 | desu | です | keep desu | (root) | ... | 学生。→ 学生です。 |
```

Column rules:
- `#` chapter.position, unique, the global order of the level.
- `slug` kebab-case, unique within the level. Reuse the old slug when the
  lesson is substantially the same idea.
- `origin` one of: `new`, `keep <old-slug>`, `rewrite <old-slug>`,
  `split <old-slug>`, `merge <old-a>+<old-b>`.
- `builds on` the ONE callback lesson's slug (same level, earlier position),
  or `n5:<slug>` etc for lower levels, or `(root)` only for the very first
  lesson of N5.
- `bridge` one plain-English line on how this lesson relates to or differs
  from its callback. Learner-facing voice.
- `before → after` a minimal pair: a sentence from the callback's world and
  the same sentence changed by this lesson. Leave `-` only if impossible.
  Example sentences must use only grammar from earlier lessons (or lower
  levels) and simple vocabulary.

After the chapters add these sections:
- `## Retired` table: every existing slug of your level that is not
  `keep`/`rewrite` under its own slug, with where it went (merged into X,
  split into X/Y, dropped because Z). Every existing slug must be accounted
  for somewhere in the file.
- `## Assumes from lower levels` list of `nX:slug` dependencies (omit for N5).
- `## Exceptions` places where "never use what isn't taught" bends, and how
  the lesson handles it.

## House style (strict)

- No em dashes (—) anywhere. Use commas, colons or full stops.
- British spelling. Plain, warm, short sentences.
- Be accurate about Japanese. When unsure of a usage, say so in Exceptions
  rather than guess.

Reply with only: the file path, the summary line, and any concern you have.
