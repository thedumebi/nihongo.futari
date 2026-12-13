import { describe, expect, it } from 'vitest'

import { annotate, buildLexicon } from './index.js'

const LEXICON = buildLexicon([
  ['食べる', 'たべる'],
  ['書く', 'かく'],
  ['行く', 'いく'],
  ['連用形', 'れんようけい'],
  ['安い', 'やすい'],
  ['山', 'やま']
])

/** The rendered shape, for readable assertions. */
function render(text: string): string {
  return annotate(text, LEXICON)
    .map(s => (s.r ? `${s.t}[${s.r}]` : s.t))
    .join('')
}

describe('annotate', () => {
  it('leaves text with no Japanese alone', () => {
    expect(render('The te-form joins actions.')).toBe('The te-form joins actions.')
  })

  it('reads a word the dictionary lists', () => {
    expect(render('食べる')).toBe('食[た]べる')
  })

  it('keeps okurigana outside the ruby', () => {
    // 食べる is 食[た] + べる, not 食[たべる].
    expect(render('安い')).toBe('安[やす]い')
  })

  it('reads a lone kanji word by the longer word the text carries on in', () => {
    // 分 alone is ふん, but 分け and 分からない are 分ける and 分かる.
    const lexicon = buildLexicon([['分', 'ふん'], ['分ける', 'わける'], ['分かる', 'わかる']])
    const read = (text: string) => annotate(text, lexicon).map(s => (s.r ? `${s.t}[${s.r}]` : s.t)).join('')
    expect(read('分け')).toBe('分[わ]け')
    expect(read('分からない')).toBe('分[わ]からない')
    expect(read('五分')).toBe('五分[ふん]')
    expect(read('分')).toBe('分[ふん]')
  })

  it('reads an inflected form the dictionary does not list', () => {
    // 食べて is not an entry; 食 is known from 食べる.
    expect(render('食べて')).toBe('食[た]べて')
    expect(render('行った')).toBe('行[い]った')
  })

  it('handles a mixed English and Japanese sentence', () => {
    expect(render('Formation: 書く → 書いて.')).toBe('Formation: 書[か]く → 書[か]いて.')
  })

  it('prefers the longer word, and rubies an all-kanji compound whole', () => {
    // 連用形 must win over any shorter match. The reading spans the whole run
    // rather than splitting per character: nothing in the data says which of
    // れん / よう / けい belongs to which kanji, and a whole-run ruby is right
    // for a compound anyway.
    expect(render('連用形')).toBe('連用形[れんようけい]')
  })

  it('leaves an unattested kanji bare rather than guessing', () => {
    // 鬱 appears in no entry, so there is no evidence for any reading.
    expect(render('鬱')).toBe('鬱')
  })

  it('merges adjacent plain text into one segment', () => {
    const segments = annotate('abc def', LEXICON)
    expect(segments).toHaveLength(1)
  })

  it('derives per-kanji readings from the entries it was given', () => {
    expect(LEXICON.kanji.get('食')).toBe('た')
    expect(LEXICON.kanji.get('行')).toBe('い')
  })
})

describe('annotate script boundaries', () => {
  const lex = buildLexicon([['食べる', 'たべる']])

  it('does not merge Japanese into a run of English', () => {
    // One segment spanning both would romanise as a single string, putting
    // ruby over the English as well as the kana.
    const segments = annotate('the base for ている, and more', lex)
    expect(segments.map(s => s.t)).toEqual(['the base for ', 'ている', ', and more'])
  })

  it('keeps kana in a segment of their own even with no reading', () => {
    const segments = annotate('abc てください', lex)
    expect(segments).toHaveLength(2)
    expect(segments[1]!.t).toBe('てください')
    expect(segments[1]!.r).toBeUndefined()
  })
})

describe('annotate inflection fallback', () => {
  // 食 reads く in 食う and た in 食べる. 食う is the shorter, commoner entry,
  // so a bare frequency count picks く — and 食べて then reads くべて.
  const lex = buildLexicon([
    ['食う', 'くう'],
    ['食い物', 'くいもの'],
    ['食べる', 'たべる']
  ])

  it('prefers the reading from the word sharing the most text', () => {
    const segments = annotate('食べて', lex)
    expect(segments[0]).toEqual({ t: '食', r: 'た' })
  })

  it('still falls back to the commonest reading with nothing better', () => {
    // 食 alone shares no okurigana with anything, so the tally decides.
    expect(annotate('食', lex)[0]!.r).toBe('く')
  })
})

describe('annotate godan inflections', () => {
  // 降 reads お in 降りる, 降ろす and 降り口, ふ only in 降る: the tally picks
  // お, and 降った read おった.
  const lex = buildLexicon([
    ['降りる', 'おりる'],
    ['降ろす', 'おろす'],
    ['降り口', 'おりぐち'],
    ['降る', 'ふる'],
    ['食う', 'くう'],
    ['食べる', 'たべる']
  ])

  it('reads a godan verb by its stem and the kana its ending becomes', () => {
    expect(annotate('降った', lex)[0]).toEqual({ t: '降', r: 'ふ' })
    expect(annotate('降らない', lex)[0]).toEqual({ t: '降', r: 'ふ' })
  })

  it('keeps the other verb where its own stem is written', () => {
    expect(annotate('降りて', lex)[0]).toEqual({ t: '降', r: 'お' })
  })

  it('does not take a kana the ending cannot become', () => {
    // う never becomes べ, so 食べて still goes to 食べる.
    expect(annotate('食べて', lex)[0]).toEqual({ t: '食', r: 'た' })
  })
})

describe('annotate 来る', () => {
  const lex = buildLexicon([['来る', 'くる'], ['来年', 'らいねん'], ['来', 'らい']])

  it('reads each stem of the irregular verb by the kana after it', () => {
    const first = (text: string) => annotate(text, lex)[0]!.r
    expect(['来ない', '来られる', '来れる', '来させる', '来ます', '来て', '来さえ', '来る', '来れば'].map(first))
      .toEqual(['こ', 'こ', 'こ', 'こ', 'き', 'き', 'き', 'く', 'く'])
  })

  it('does not read the tail of a compound as the verb', () => {
    // 本来 is not in this lexicon: 来 stays with the tally, never こ.
    expect(annotate('本来なら', lex)[1]).toEqual({ t: '来', r: 'らい' })
    // A word before the verb is fine where the stem is き.
    expect(annotate('明日来て', lex).find(s => s.t === '来')).toEqual({ t: '来', r: 'き' })
  })

  it('leaves a compound to the dictionary', () => {
    expect(annotate('来年', lex)).toEqual([{ t: '来年', r: 'らいねん' }])
  })
})
