import { describe, expect, it } from 'vitest'

import { nextSeedNumber } from './seed-number.js'

describe('nextSeedNumber', () => {
  it('counts a .seed.ts file as well as .sql', () => {
    expect(nextSeedNumber(['207-grammar-n2.sql', '208-grammar-n2-quiz.seed.ts', 'README.md'])).toBe('209')
  })

  it('ignores files that are not numbered seeds', () => {
    expect(nextSeedNumber(['_listening-cards.sql.in', 'lib', '009-x.sql'])).toBe('010')
  })

  it('starts at 001 in an empty folder', () => {
    expect(nextSeedNumber([])).toBe('001')
  })
})
