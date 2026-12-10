# Writing a grammar lesson in the Petzold style

Every grammar lesson in go is written the way Charles Petzold wrote *Code*.
*Code* starts with two children signalling with torches at night, and ends
with a working computer. Nothing in it ever appears before the chapter that
builds it, and each chapter tells you which earlier piece it is standing on.
That is the whole idea, applied to Japanese.

## The shape of a lesson

The `explanation` field is the lesson. Write it in four short movements,
each one or two paragraphs. Separate paragraphs with a blank line. `**bold**`
is the only markup.

1. **The need.** Open with something the learner wants to say and can't yet.
   Make it concrete: a person, a place, a moment. "You're at a friend's
   house. Everything you've said so far ends in です, and to a friend it
   starts to sound stiff."
2. **What you already have.** Name the earlier lesson (the `buildsOn`) and
   show its sentence. "You already know 学生です。"
3. **The one new piece.** Change one thing and show what it does. Explain
   why it works, not only that it works. When the new piece is the old
   piece stretched to a new job, say so; that is the most Petzold move there
   is. "に marked where movement ends. A time is also a place where things
   end up: 七時に."
4. **What it unlocks.** One or two sentences on what the learner can now
   say, and, where natural, a hint of what this makes possible later. Never
   teach the later thing.

`nuance` is the finer point: register, a trap, a common exception. One
short paragraph. Leave it out rather than pad.

## The other fields

- `bridge`: one line, learner-facing, saying how this lesson relates to or
  differs from its callback. It is shown on the "Last time" card above the
  before → after pair. Example: "You know 学生です. だ is the same job said to
  a friend."
- `before` and `after`: the minimal pair. `before` is a sentence the
  learner met in the callback lesson; `after` is the SAME sentence changed
  by this lesson, and nothing else changed. Use `null` for `before` only
  for the very first lesson.
- `examples`: three or four sentences that show the point in different,
  ordinary situations. They become the lesson's quiz (word order, cloze,
  dictation), so each must be a complete, natural sentence.
- `mistakes`: the FIRST one is the "which one?" question that contrasts
  this lesson with its callback: the callback's form used where this
  lesson's belongs (or the reverse), with a one-line `why`. Add one more
  only for a genuine common learner error.
- `formations`: how it attaches, one row per kind of word it follows.
- `patterns`: the surface forms this lesson is the FIRST to teach, as they
  appear in sentences (`だ。`, `じゃない`, `ません`, `に`). The checker
  refuses any earlier sentence that uses them, so list exactly what is new.
  Do not list forms an earlier lesson already introduced.

## Hard rules

- **Never use grammar before the lesson that teaches it.** Check the spine
  (`curriculum/n5.md`): every sentence in a lesson may use only grammar
  from that lesson and earlier ones. Set phrases from chapter 1 are fine
  anywhere.
- **Kanji at the lesson's level or below.** Anything harder is written in
  kana. Simple, common vocabulary only.
- **Readings (`r`)** are kana only, with particles as spoken (は→わ, を→お,
  へ→え) and a space at every word break: `わたし わ がくせい です。`
- **No em dashes or en dashes** anywhere. Use commas, colons or full stops.
- British spelling. Second person ("you"). Warm, plain, short sentences. No
  "simply", no "just", no exclamation marks.
- Accurate Japanese. If you are unsure whether something is natural, choose
  a safer sentence.
- **Too thin to stand alone?** If a lesson cannot fill four honest
  movements without padding, do not pad. Write it short and say so in your
  report, naming the neighbour it could merge with. The owner merges
  lessons whose content is too short.

## Checking your work

Run `pnpm -C nihongo/backend check:grammar-lessons -- n5` and fix every ✗
before you finish. It checks:

- the format and dashes;
- that callbacks point at earlier lessons;
- kanji level;
- that readings fit their sentences;
- that the dictionary can cut every word;
- forward use of patterns.

When the tokeniser cannot cut a word, reword the sentence rather than
fight it.
