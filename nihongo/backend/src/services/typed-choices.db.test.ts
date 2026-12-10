import { describe, expect, it } from 'vitest'

import { choicePools } from './typed-choices.service.js'

describe('choicePools', () => {
  it('holds the answers of typed questions only, by template', async () => {
    const pools = await choicePools()
    // Typed templates are in; a choice template answers by picking already.
    expect(pools.has('reading-input')).toBe(true)
    expect(pools.has('mcq')).toBe(false)
    expect(pools.get('kana-romaji')).toContain('ka')
  })

  it('is built once and shared', async () => {
    expect(await choicePools()).toBe(await choicePools())
  })
})
