import type { PushMessage } from '@nihongo/shared/types'

import { describe, expect, it, vi } from 'vitest'

import { applyBadge, readPushMessage } from './push-message'

const ORIGIN = 'https://go.example'

describe('readPushMessage', () => {
  it('reads a declarative message, turning its link into an app path', () => {
    // Typed as the server's message, so a change to that shape breaks this test.
    const raw: PushMessage = {
      web_push: 8030,
      mutable: true,
      app_badge: '12',
      notification: { title: 'Reviews ready', body: '12 items are waiting.', navigate: 'https://go.example/study?mode=due', tag: 'go-reminder', lang: 'en', app_badge: '12' },
      title: 'Reviews ready',
      body: '12 items are waiting.',
      url: '/study?mode=due'
    }
    expect(readPushMessage(raw, ORIGIN)).toEqual({ title: 'Reviews ready', body: '12 items are waiting.', url: '/study?mode=due', badge: 12 })
  })

  it('reads the flat shape older servers send', () => {
    expect(readPushMessage({ title: 'New friend', body: 'Aiko accepted.', url: '/friends' }, ORIGIN))
      .toEqual({ title: 'New friend', body: 'Aiko accepted.', url: '/friends' })
  })

  it('reads the badge from the top level alone', () => {
    const raw = { app_badge: '7', notification: { title: 't', body: 'b', navigate: '/study' } }
    expect(readPushMessage(raw, ORIGIN).badge).toBe(7)
  })

  it('still reads the badge inside the notification, as earlier servers sent it', () => {
    const raw = { notification: { title: 't', body: 'b', navigate: '/study', app_badge: '3' } }
    expect(readPushMessage(raw, ORIGIN).badge).toBe(3)
  })

  it('keeps a badge of zero, which clears the icon', () => {
    const raw = { notification: { title: 't', body: 'b', navigate: '/study', app_badge: '0' } }
    expect(readPushMessage(raw, ORIGIN).badge).toBe(0)
  })

  it('ignores a badge that is not a number', () => {
    const raw = { notification: { title: 't', body: 'b', navigate: '/study', app_badge: 'many' } }
    expect(readPushMessage(raw, ORIGIN)).toEqual({ title: 't', body: 'b', url: '/study' })
  })

  it('falls back to the plain study reminder for anything unreadable', () => {
    expect(readPushMessage(null, ORIGIN)).toEqual({ title: 'Time to study', body: 'You have cards waiting.', url: '/study' })
    expect(readPushMessage({ notification: { title: '' } }, ORIGIN)).toEqual({ title: 'Time to study', body: 'You have cards waiting.', url: '/study' })
  })
})

describe('applyBadge', () => {
  it('sets the count when reviews are waiting', async () => {
    const nav = { setAppBadge: vi.fn().mockResolvedValue(undefined), clearAppBadge: vi.fn().mockResolvedValue(undefined) }
    await applyBadge(nav, 7)
    expect(nav.setAppBadge).toHaveBeenCalledWith(7)
    expect(nav.clearAppBadge).not.toHaveBeenCalled()
  })

  it('clears the badge at zero', async () => {
    const nav = { setAppBadge: vi.fn().mockResolvedValue(undefined), clearAppBadge: vi.fn().mockResolvedValue(undefined) }
    await applyBadge(nav, 0)
    expect(nav.clearAppBadge).toHaveBeenCalledTimes(1)
    expect(nav.setAppBadge).not.toHaveBeenCalled()
  })

  it('swallows a refusal from the platform', async () => {
    const nav = { setAppBadge: vi.fn().mockRejectedValue(new Error('denied')) }
    await expect(applyBadge(nav, 3)).resolves.toBeUndefined()
  })
})
