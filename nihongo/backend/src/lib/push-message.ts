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
  return {
    web_push: DECLARATIVE_PUSH_MARKER,
    mutable: true,
    notification: {
      title: content.title,
      body: content.body,
      navigate,
      tag: PUSH_NOTIFICATION_TAG,
      lang: PUSH_NOTIFICATION_LANG,
      ...(content.badge === undefined ? {} : { app_badge: String(Math.max(0, Math.floor(content.badge))) })
    },
    title: content.title,
    body: content.body,
    url: content.url
  }
}
