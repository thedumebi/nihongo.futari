import { describe, expect, it } from 'vitest'

import { entryForReading, fillable } from './tatoeba-links.js'

describe('filling an empty Tatoeba link', () => {
  it('fills an ordinary token the corpus indexed', () => {
    expect(fillable({ surface: 'この', lemma: '此の', start: 0 }, 'この時計は高い。')).toBe(true)
  })

  it('leaves a token the corpus did not index, such as a name', () => {
    expect(fillable({ surface: '日光', lemma: null, start: 4 }, '私は先週日光へ旅行した。')).toBe(false)
  })

  it('never links さ, whose only entry is the suffix', () => {
    expect(fillable({ surface: 'さ', lemma: 'さ', start: 4 }, 'これ本当さ！')).toBe(false)
  })

  it('links な only where it forbids: after a dictionary-form verb, at the end', () => {
    expect(fillable({ surface: 'な', lemma: 'な', start: 7 }, '犬を中に入れるな。')).toBe(true)
    expect(fillable({ surface: 'な', lemma: 'な', start: 8 }, '大きな声でどなるなよ。')).toBe(true)
    expect(fillable({ surface: 'な', lemma: 'な', start: 3 }, '入れるな')).toBe(true)
    expect(fillable({ surface: 'な', lemma: 'な', start: 11 }, '仕事と家庭どっちが大切なの？')).toBe(false)
  })

  it('leaves the exclamation な, which has no entry of its own', () => {
    expect(fillable({ surface: 'な', lemma: 'な', start: 2 }, '広いな！')).toBe(false)
    expect(fillable({ surface: 'な', lemma: 'な', start: 6 }, '一緒に行きたいな。')).toBe(false)
    expect(fillable({ surface: 'な', lemma: 'な', start: 11 }, 'それは答えにくい質問だな。')).toBe(false)
    expect(fillable({ surface: 'な', lemma: 'な', start: 2 }, '座りなよ。')).toBe(false)
  })
})

describe('moving a link to the entry the corpus reads', () => {
  const toki = { id: 'toki', published: true, entSeq: 1, primaryForm: '時', primaryReading: 'とき', forms: new Set(['時', 'とき']) }
  const ji = { id: 'ji', published: true, entSeq: 2, primaryForm: '時', primaryReading: 'じ', forms: new Set(['時', 'じ']) }

  it('moves 時 read じ off とき', () => {
    expect(entryForReading('じ', toki, [toki, ji])).toBe(ji)
  })

  it('leaves a link whose entry already reads so', () => {
    expect(entryForReading('とき', toki, [toki, ji])).toBeUndefined()
  })

  it('leaves the link when no reading was given', () => {
    expect(entryForReading(null, toki, [toki, ji])).toBeUndefined()
  })

  it('leaves the link when two entries read so, or the only one is unpublished', () => {
    const ji2 = { ...ji, id: 'ji2', entSeq: 3 }
    expect(entryForReading('じ', toki, [toki, ji, ji2])).toBeUndefined()
    expect(entryForReading('じ', toki, [toki, { ...ji, published: false }])).toBeUndefined()
  })

  it('prefers the entry headed by the spelling when another lists it too', () => {
    const ie = { id: 'ie', published: true, entSeq: 6, primaryForm: '家', primaryReading: 'いえ', forms: new Set(['家', 'いえ']) }
    const uchi = { id: 'uchi', published: true, entSeq: 7, primaryForm: '家', primaryReading: 'うち', forms: new Set(['家', 'うち']) }
    const naka = { id: 'naka', published: true, entSeq: 8, primaryForm: '内', primaryReading: 'うち', forms: new Set(['内', '家', 'うち']) }
    expect(entryForReading('うち', ie, [ie, uchi, naka])).toBe(uchi)
  })

  it('matches katakana and hiragana readings alike', () => {
    const mesu = { id: 'mesu', published: true, entSeq: 4, primaryForm: '雌', primaryReading: 'めす', forms: new Set(['雌', 'メス']) }
    const me = { id: 'me', published: true, entSeq: 5, primaryForm: '雌', primaryReading: 'め', forms: new Set(['雌', 'め']) }
    expect(entryForReading('メス', me, [me, mesu])).toBe(mesu)
  })
})
