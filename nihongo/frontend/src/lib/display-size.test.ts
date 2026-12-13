import { describe, expect, it } from 'vitest'

import { displaySize } from './display-size'

describe('displaySize', () => {
  it('draws a single kanji at the largest size', () => {
    expect(displaySize('語')).toBe('text-7xl sm:text-8xl')
  })

  it('shrinks a six-character pattern so it fits a phone', () => {
    expect(displaySize('まるで〜よう')).toBe('text-5xl sm:text-6xl')
  })

  it('counts characters, not UTF-16 units', () => {
    expect(displaySize('𠮷野家')).toBe('text-6xl sm:text-7xl')
  })

  it('draws a long title small', () => {
    expect(displaySize('〜てくる / 〜ていく (change through time)')).toBe('text-2xl sm:text-3xl')
  })
})
