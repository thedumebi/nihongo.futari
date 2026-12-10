import { describe, expect, it } from 'vitest'

import { buildPushMessage, testPushContent } from './push-message.js'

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

  it('writes the badge as a whole-number string, at the top level and inside the notification', () => {
    const message = buildPushMessage({ title: 't', body: 'b', url: '/study', badge: 12 }, 'https://go.example')
    expect(message.app_badge).toBe('12')
    expect(message.notification.app_badge).toBe('12')
  })

  it('writes a badge of zero so the icon clears', () => {
    const message = buildPushMessage({ title: 't', body: 'b', url: '/study', badge: 0 }, 'https://go.example')
    expect(message.app_badge).toBe('0')
    expect(message.notification.app_badge).toBe('0')
  })

  it('leaves the badge out entirely when there is none to set', () => {
    const message = buildPushMessage({ title: 't', body: 'b', url: '/study' }, 'https://go.example')
    expect('app_badge' in message).toBe(false)
    expect('app_badge' in message.notification).toBe(false)
  })
})

describe('testPushContent', () => {
  it('badges the count of waiting reviews', () => {
    expect(testPushContent(3, '/study?mode=due')).toEqual({
      title: 'Test notification',
      body: 'Reminders reach this device. 3 items are waiting for review.',
      url: '/study?mode=due',
      badge: 3
    })
  })

  it('says one item in the singular', () => {
    expect(testPushContent(1, '/study?mode=due').body).toBe('Reminders reach this device. 1 item is waiting for review.')
  })

  it('clears the badge when nothing is due', () => {
    expect(testPushContent(0, '/study')).toEqual({
      title: 'Test notification',
      body: 'Reminders reach this device. Nothing is waiting for review.',
      url: '/study',
      badge: 0
    })
  })

  it('leaves the badge alone when there is no language to count in', () => {
    expect(testPushContent(null, '/study')).toEqual({
      title: 'Test notification',
      body: 'Reminders reach this device. Nothing is waiting for review.',
      url: '/study'
    })
  })
})
