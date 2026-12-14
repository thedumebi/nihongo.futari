import { describe, expect, it } from 'vitest'

import { fillable } from './tatoeba-links.js'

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
