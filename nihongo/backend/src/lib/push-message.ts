import type { PushContent, PushMessage } from '@nihongo/shared/types'

import { DECLARATIVE_PUSH_MARKER, PUSH_NOTIFICATION_LANG, PUSH_NOTIFICATION_TAG } from '@nihongo/shared/constants'

/**
 * Put one push into the Declarative Web Push shape (see `PushMessage`).
 *
 * `site` is the app's public origin: Safari opens `navigate` by itself when it
 * shows the declarative copy, so it must be a full URL, not an app path.
 */
export function buildPushMessage(content: PushContent, site: string): PushMessage {
  const navigate = new URL(content.url, site).toString()
  // Top level for Safari 26 and later, inside `notification` for 18.x (see `PushMessage`).
  const badge = content.badge === undefined ? {} : { app_badge: String(Math.max(0, Math.floor(content.badge))) }
  return {
    web_push: DECLARATIVE_PUSH_MARKER,
    mutable: true,
    ...badge,
    notification: {
      title: content.title,
      body: content.body,
      navigate,
      tag: PUSH_NOTIFICATION_TAG,
      lang: PUSH_NOTIFICATION_LANG,
      ...badge
    },
    title: content.title,
    body: content.body,
    url: content.url
  }
}

/**
 * The test notification an admin sends themselves from Settings.
 *
 * Opens and badges exactly as a daily reminder would, so one tap checks the
 * whole path: delivery, the words, where a tap lands and the icon's count.
 * `url` is where the reminder would open (`reminderPath`).
 * `dueItems` is null when there is no language to count in yet; the badge
 * is then left alone rather than cleared on a guess.
 */
export function testPushContent(dueItems: number | null, url: string): PushContent {
  return {
    title: 'Test notification',
    body: dueItems === null || dueItems === 0
      ? 'Reminders reach this device. Nothing is waiting for review.'
      : `Reminders reach this device. ${dueItems} ${dueItems === 1 ? 'item is' : 'items are'} waiting for review.`,
    url,
    ...(dueItems === null ? {} : { badge: dueItems })
  }
}
