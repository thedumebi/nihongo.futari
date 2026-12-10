import { describe, expect, it } from 'vitest'

import { buildPushMessage } from './push-message.js'

describe('buildPushMessage', () => {
  it('wraps the content as a mutable declarative message with an absolute link', () => {
    expect(buildPushMessage({ title: 'Time to study', body: '12 items are waiting.', url: '/study?mode=due' }, 'https://go.example/')).toEqual({
      web_push: 8030,
      mutable: true,
      notification: {
        title: 'Time to study',
        body: '12 items are waiting.',
        navigate: 'https://go.example/study?mode=due',
        tag: 'go-reminder',
        lang: 'en'
      },
      title: 'Time to study',
      body: '12 items are waiting.',
      url: '/study?mode=due'
    })
  })

  it('writes the badge as a whole-number string', () => {
    const message = buildPushMessage({ title: 't', body: 'b', url: '/study', badge: 12 }, 'https://go.example')
    expect(message.notification.app_badge).toBe('12')
  })

  it('writes a badge of zero so the icon clears', () => {
    const message = buildPushMessage({ title: 't', body: 'b', url: '/study', badge: 0 }, 'https://go.example')
    expect(message.notification.app_badge).toBe('0')
  })
})
