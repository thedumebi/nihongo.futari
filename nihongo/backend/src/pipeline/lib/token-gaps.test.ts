import { describe, expect, it } from 'vitest'

import { tokenGaps } from './token-gaps.js'

describe('stretches no token covers', () => {
  it('finds a name the corpus left out', () => {
    // トムは生徒です。 stored as は 生徒 です
    expect(tokenGaps('トムは生徒です。', [{ charStart: 2, charEnd: 3 }, { charStart: 3, charEnd: 5 }, { charStart: 5, charEnd: 7 }]))
      .toEqual([{ at: 0, t: 'トム' }])
  })

  it('keeps ー inside the word', () => {
    expect(tokenGaps('ジェーンは', [{ charStart: 4, charEnd: 5 }])).toEqual([{ at: 0, t: 'ジェーン' }])
  })

  it('finds each number on its own and never punctuation', () => {
    expect(tokenGaps('４掛ける２は８だ。', [{ charStart: 1, charEnd: 4 }, { charStart: 5, charEnd: 6 }, { charStart: 7, charEnd: 8 }]))
      .toEqual([{ at: 0, t: '４' }, { at: 4, t: '２' }, { at: 6, t: '８' }])
  })

  it('finds nothing in a fully covered line', () => {
    expect(tokenGaps('ビル、出て。', [{ charStart: 0, charEnd: 2 }, { charStart: 3, charEnd: 5 }])).toEqual([])
  })
})
