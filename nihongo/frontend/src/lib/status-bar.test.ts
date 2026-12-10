import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { syncStatusBar } from './status-bar'

function strips() {
  return document.querySelectorAll('[data-status-bar-strip]')
}

beforeEach(() => {
  vi.useFakeTimers()
  document.head.innerHTML = '<meta name="theme-color" content="#2f4858">'
  document.body.innerHTML = ''
})

afterEach(() => {
  vi.useRealTimers()
})

describe('syncStatusBar', () => {
  it('sets theme-color to the page colour', () => {
    syncStatusBar('#16212a')
    expect(document.querySelector('meta[name="theme-color"]')!.getAttribute('content')).toBe('#16212a')
  })

  it('adds a theme-color tag when the page has none', () => {
    document.head.innerHTML = ''
    syncStatusBar('#fbfaf7')
    expect(document.querySelector('meta[name="theme-color"]')!.getAttribute('content')).toBe('#fbfaf7')
  })

  it('leaves the page alone on start, when no resample is asked for', () => {
    syncStatusBar('#16212a')
    expect(strips()).toHaveLength(0)
  })

  it('puts an opaque strip of the new colour against the top edge, then takes it away after the fade', () => {
    syncStatusBar('#16212a', { resample: true })
    const [strip] = strips() as NodeListOf<HTMLElement>
    expect(strip!.style.position).toBe('fixed')
    expect(strip!.style.top).toBe('0px')
    expect(strip!.style.height).toBe('16px')
    expect(strip!.style.backgroundColor).toBe('rgb(22, 33, 42)')

    vi.advanceTimersByTime(319)
    expect(strips()).toHaveLength(1)
    vi.advanceTimersByTime(1)
    expect(strips()).toHaveLength(0)
  })

  it('does nothing without a colour to set', () => {
    syncStatusBar('', { resample: true })
    expect(document.querySelector('meta[name="theme-color"]')!.getAttribute('content')).toBe('#2f4858')
    expect(strips()).toHaveLength(0)
  })
})
