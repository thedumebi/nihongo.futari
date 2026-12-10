import type { PushContent } from '@nihongo/shared/types'

/**
 * Reading a push and setting the app icon's badge.
 *
 * Imported by the service worker, so nothing here may touch `window` or the
 * DOM: only what a worker has.
 */

const FALLBACK: PushContent = { title: 'Time to study', body: 'You have cards waiting.', url: '/study' }

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** An app path from what the server sent: a full URL (declarative) or a path (older servers). */
function appPath(value: string | undefined, origin: string): string | undefined {
  if (!value)
    return undefined
  try {
    const url = new URL(value, origin)
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return undefined
  }
}

/**
 * What to show for a push, from either shape the server has sent: a
 * declarative message (`notification` inside), or the flat `title`, `body`,
 * `url` that came before it.
 *
 * Never throws and always returns something showable. On iPhone a push the
 * worker does not show costs the subscription, so a malformed one still gets
 * the plain "time to study" notification.
 */
export function readPushMessage(raw: unknown, origin: string): PushContent {
  if (!isRecord(raw))
    return FALLBACK
  const declared = isRecord(raw.notification) ? raw.notification : undefined
  // Top level where Safari 26+ reads it; inside `notification` from servers before that.
  const rawBadge = raw.app_badge ?? declared?.app_badge
  const badge = Number(rawBadge)
  return {
    title: text(declared?.title) ?? text(raw.title) ?? FALLBACK.title,
    body: text(declared?.body) ?? text(raw.body) ?? FALLBACK.body,
    url: appPath(text(declared?.navigate) ?? text(raw.url), origin) ?? FALLBACK.url,
    ...(rawBadge !== undefined && Number.isFinite(badge) && badge >= 0 ? { badge: Math.floor(badge) } : {})
  }
}

/** The part of `Navigator` and `WorkerNavigator` that sets the badge (absent where unsupported). */
interface BadgeNavigator {
  setAppBadge?: (contents?: number) => Promise<void>
  clearAppBadge?: () => Promise<void>
}

/**
 * Show `count` on the app icon, or clear it at zero.
 *
 * Quiet where the Badging API is missing or refuses: on iPhone it needs the
 * notification permission, and a badge is never worth an error.
 */
export async function applyBadge(nav: BadgeNavigator, count: number): Promise<void> {
  try {
    if (count > 0)
      await nav.setAppBadge?.(count)
    else
      await nav.clearAppBadge?.()
  } catch {
    // No permission, or no badge on this platform.
  }
}
