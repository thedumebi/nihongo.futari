import { describe, expect, it } from 'vitest'

import type { AuthoredChapter, AuthoredLesson } from '@/pipeline/data/grammar/types.js'

import { grammarPatternsBeforeTaught, grammarWellFormed, lessonsInOrder } from './grammar-lesson-checks.js'

const LONG = 'You can greet someone, but you cannot yet say what anything is. Put です after a noun and the sentence is complete: it states that something is that noun, politely. Nothing else is needed, not even a word for "it", because Japanese leaves out what both of you already know.'

function lesson(over: Partial<AuthoredLesson> = {}): AuthoredLesson {
  return {
    slug: 'desu',
    title: 'です',
    pattern: 'Noun + です',
    category: 'auxiliary',
    meaningShort: 'Is, politely.',
    explanation: LONG,
    buildsOn: null,
    bridge: 'The first sentence you build yourself.',
    before: null,
    after: { t: '学生です。', r: 'がくせい です。', e: 'I am a student.' },
    formations: [{ attachesTo: 'noun', rule: 'N + です' }],
    examples: [
      { t: '学生です。', r: 'がくせい です。', e: 'I am a student.' },
      { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
      { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
    ],
    mistakes: [{ wrong: '学生。', right: '学生です。', why: 'Without です it is a word, not a polite sentence.' }],
    patterns: ['です'],
    ...over
  }
}

function chapter(lessons: AuthoredLesson[], over: Partial<AuthoredChapter> = {}): AuthoredChapter {
  return { level: 'N5', number: 1, title: 'Saying what something is', arc: 'You cannot yet say what anything is.', lessons, ...over }
}

const da = lesson({
  slug: 'da',
  title: 'だ',
  pattern: 'Noun + だ',
  buildsOn: 'desu',
  bridge: 'You know 学生です. だ is the same job said to a friend.',
  before: { t: '学生です。', r: 'がくせい です。', e: 'I am a student.' },
  after: { t: '学生だ。', r: 'がくせい だ。', e: 'I am a student.' },
  examples: [
    { t: '学生だ。', r: 'がくせい だ。', e: 'I am a student.' },
    { t: '先生だ。', r: 'せんせい だ。', e: 'She is a teacher.' },
    { t: '本だ。', r: 'ほん だ。', e: 'It is a book.' }
  ],
  mistakes: [{ wrong: '先生に「学生だ。」', right: '先生に「学生です。」', why: 'To a teacher, stay polite.' }],
  patterns: ['だ。']
})

/** Splits on a space, so a test says exactly where its token breaks are. */
const bySpace = (s: string) => s.split(' ').map(t => ({ t, phrase: t.startsWith('*') }))

describe('lessonsInOrder', () => {
  it('orders by level rank, then chapter, then position, whatever order the files load in', () => {
    const n4 = chapter([lesson({ slug: 'plain-past' })], { level: 'N4', number: 1 })
    const n5two = chapter([lesson({ slug: 'masu' })], { number: 2 })
    const n5one = chapter([lesson(), da])
    expect(lessonsInOrder([n4, n5two, n5one]).map(l => l.at)).toEqual([
      'n5 1.1 desu',
      'n5 1.2 da',
      'n5 2.1 masu',
      'n4 1.1 plain-past'
    ])
  })
})

describe('grammarWellFormed', () => {
  it('rejects a displayed sentence with spaces between its words', () => {
    const spaced = lesson({ examples: [{ t: '学生 です。', r: 'がくせい です。', e: 'I am a student.' }, ...lesson().examples.slice(1)] })
    expect(grammarWellFormed([chapter([spaced])]).filter(p => p.includes('has a space'))).toHaveLength(1)
  })

  it('passes a lesson and one that builds on it', () => {
    expect(grammarWellFormed([chapter([lesson(), da])])).toEqual([])
  })

  it('refuses a callback to a lesson that comes later', () => {
    const early = lesson({ slug: 'early', buildsOn: 'da', patterns: [] })
    expect(grammarWellFormed([chapter([lesson(), early, da])])).toContain(
      'n5 1.2 early: builds on da, which is not an earlier lesson of N5'
    )
  })

  it('refuses a callback to a level that is not lower', () => {
    const n5 = chapter([lesson()])
    const n4 = chapter([lesson({ slug: 'x', buildsOn: 'n3:something' })], { level: 'N4', number: 1 })
    expect(grammarWellFormed([n5, n4])).toContain('n4 1.1 x: builds on n3:something, which is not a lower level')
  })

  it('refuses a lower-level callback that names no lesson of that level', () => {
    const n5 = chapter([lesson()])
    const n4 = chapter([lesson({ slug: 'x', buildsOn: 'n5:nope' })], { level: 'N4', number: 1 })
    expect(grammarWellFormed([n5, n4])).toContain('n4 1.1 x: builds on n5:nope, which does not exist')
  })

  it('lets only the very first lesson build on nothing', () => {
    const orphan = lesson({ slug: 'orphan', buildsOn: null })
    expect(grammarWellFormed([chapter([lesson(), orphan])])).toContain(
      'n5 1.2 orphan: only the very first lesson may build on nothing'
    )
  })

  it('refuses a dash anywhere a learner reads', () => {
    const dashed = lesson({ bridge: 'The same job — said to a friend.' })
    expect(grammarWellFormed([chapter([dashed])])).toEqual([
      'n5 1.1 desu: has a dash (— or –) in 「The same job — said to a friend.」; use a comma, colon or full stop'
    ])
  })

  it('refuses a reading with kanji in it, and を written rather than spoken', () => {
    const bad = lesson({
      examples: [
        { t: '本を読みます。', r: 'ほん を よみます。', e: 'I read a book.' },
        { t: '学生です。', r: '学生 です。', e: 'I am a student.' },
        { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
      ]
    })
    expect(grammarWellFormed([chapter([bad])])).toEqual([
      'n5 1.1 desu: reading of 「本を読みます。」 writes を; the reading says お',
      'n5 1.1 desu: reading of 「学生です。」 has kanji in it'
    ])
  })

  it('refuses a lesson too thin to teach, and one with too few examples or no mistake', () => {
    const thin = lesson({ explanation: 'です means is.', examples: [], mistakes: [] })
    expect(grammarWellFormed([chapter([thin])])).toEqual([
      'n5 1.1 desu: needs 3 to 5 examples, has 0',
      'n5 1.1 desu: needs at least one mistake (the first is the "which one?" contrast)',
      'n5 1.1 desu: explanation is too short to teach anything (12 characters)'
    ])
  })

  it('refuses gaps in chapter numbering', () => {
    expect(grammarWellFormed([chapter([lesson()]), chapter([da], { number: 3 })])).toContain(
      'N5: chapters must be numbered 1..2 with no gaps or repeats (found 1, 3)'
    )
  })
})

describe('grammarPatternsBeforeTaught', () => {
  it('passes when every pattern is used at or after its lesson', () => {
    expect(grammarPatternsBeforeTaught([chapter([lesson(), da])], bySpace)).toEqual([])
  })

  it('catches a sentence that uses a later lesson\'s pattern', () => {
    const early = lesson({
      examples: [
        { t: '学生だ。', r: 'がくせい だ。', e: 'I am a student.' },
        { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
        { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
      ]
    })
    expect(grammarPatternsBeforeTaught([chapter([early, da])], bySpace)).toEqual([
      'n5 1.1 desu: 「学生だ。」 uses 「だ。」, which is not taught until n5 1.2 da'
    ])
  })

  it('matches a one-kana particle only as a whole token, never inside a word', () => {
    const ni = lesson({ slug: 'ni', buildsOn: 'desu', patterns: ['に'] })
    const first = lesson({
      examples: [
        { t: 'にく です。', r: 'にく です。', e: 'It is meat.' },
        { t: '二 です。', r: 'に です。', e: 'It is two.' },
        { t: '学校 に 行きます。', r: 'がっこう に いきます。', e: 'I go to school.' }
      ]
    })
    expect(grammarPatternsBeforeTaught([chapter([first, ni])], bySpace)).toEqual([
      'n5 1.1 desu: 「学校 に 行きます。」 uses 「に」, which is not taught until n5 1.2 ni'
    ])
  })

  it('matches a longer pattern only where it ends on a word boundary', () => {
    // なのです holds the letters of なので, but cut な の です it is not なので.
    const early = lesson({
      examples: [
        { t: 'な の です', r: 'な の です', e: 'It is the one.' },
        { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
        { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
      ]
    })
    const node = lesson({ slug: 'node', patterns: ['なので'] })
    expect(grammarPatternsBeforeTaught([chapter([early, node])], bySpace)).toEqual([])
    const late = lesson({ examples: [{ t: 'な ので', r: 'な ので', e: 'Because.' }, ...early.examples.slice(1)] })
    expect(grammarPatternsBeforeTaught([chapter([late, node])], bySpace)).toHaveLength(1)
  })

  it('does not count a later pattern inside a longer one the learner already knows', () => {
    // いながらにして is taught before にして; the にして inside it is not a use.
    const whole = lesson({
      slug: 'inagara-ni-shite',
      patterns: ['いながらにして'],
      examples: [
        { t: '家 に いながらにして わかる。', r: 'いえ に いながらにして わかる。', e: 'You can tell without leaving home.' },
        { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
        { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
      ]
    })
    const niShite = lesson({ slug: 'ni-shite', patterns: ['にして'] })
    expect(grammarPatternsBeforeTaught([chapter([whole, niShite])], bySpace)).toEqual([])
    // On its own, at the same place, it is still caught.
    const bare = lesson({ ...whole, examples: [{ t: '王 にして 詩人', r: 'おう にして しじん', e: 'A king and a poet.' }, ...whole.examples.slice(1)] })
    expect(grammarPatternsBeforeTaught([chapter([bare, niShite])], bySpace)).toEqual([
      'n5 1.1 inagara-ni-shite: 「王 にして 詩人」 uses 「にして」, which is not taught until n5 1.2 ni-shite'
    ])
  })

  it('ignores grammar frozen inside a set phrase, which is taught whole', () => {
    // ごちそうさまでした ends in だ's polite past, but it is said in chapter 1.
    const early = lesson({
      examples: [
        { t: '*ごちそうさまだ。', r: 'ごちそうさま だ。', e: 'Thank you for the meal.' },
        { t: '先生です。', r: 'せんせい です。', e: 'I am a teacher.' },
        { t: '本です。', r: 'ほん です。', e: 'It is a book.' }
      ]
    })
    expect(grammarPatternsBeforeTaught([chapter([early, da])], bySpace)).toEqual([])
  })

  it('does not check the wrong half of a mistake, which is wrong on purpose', () => {
    // だ's mistake shows です used to a teacher; です's shows a bare noun. Neither
    // "wrong" counts as using a pattern, so the order is still clean.
    const early = lesson({ mistakes: [{ wrong: '学生だ。', right: '学生です。', why: 'Stay polite here.' }] })
    expect(grammarPatternsBeforeTaught([chapter([early, da])], bySpace)).toEqual([])
  })
})
