import { API_ENDPOINTS, PUSH_NOTIFICATION_TAG, ROUTE_BASE_PATHS } from '@nihongo/shared/constants'
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { ExpirationPlugin } from 'workbox-expiration'
/// <reference lib="webworker" />
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching'
import { RangeRequestsPlugin } from 'workbox-range-requests'
import { registerRoute } from 'workbox-routing'
import { CacheFirst, NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies'

import { applyBadge, readPushMessage } from './offline/push-message'

declare const self: ServiceWorkerGlobalScope

/**
 * Service worker.
 *
 * `injectManifest` rather than `generateSW` because this file needs custom
 * logic: audio caching and push handling.
 *
 * Deliberately NOT here: the outbound answer queue. That lives in the page
 * (see offline/sync.ts) because Background Sync does not exist in Safari, so a
 * worker-based queue would silently never fire on iPhone.
 */

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

// Drop the audio cache built by the worker that had no range support. Those
// entries are opaque and unsliceable, so they would break playback exactly as
// before; the cache refills with readable ones.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.delete('go-audio'))
})

// Audio, cached for offline — but only with a plugin that can answer a Range
// request.
//
// Safari asks for media with a `Range` header and expects a 206 with
// `Content-Range`. A plain CacheFirst answers from the Cache API with the whole
// file and a 200, which Safari rejects — silently, with the network panel
// showing success. That is what broke playback in Safari on macOS and iOS while
// Chrome was fine. `RangeRequestsPlugin` slices the cached body and builds the
// 206 the browser asked for.
//
// Slicing needs a body the worker can READ, so these responses must not be
// opaque: the element sets `crossOrigin="anonymous"` (see composables/use-audio)
// and the bucket's CORS policy allows the `Range` request header and exposes
// `Content-Range`. All three have to hold together — drop any one and playback
// fails quietly again.
//
// See https://developer.chrome.com/docs/workbox/serving-cached-audio-and-video
registerRoute(
  ({ url }) => url.pathname.startsWith('/audio/'),
  new CacheFirst({
    cacheName: 'go-audio',
    plugins: [
      new RangeRequestsPlugin(),
      // 200 only. Status 0 would let an OPAQUE response into the cache, and an
      // opaque body cannot be sliced — which is the previous bug wearing a
      // different hat. With CORS in place these are readable, so an opaque
      // response now means something is wrong and should not be stored.
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({
        // Above the full corpus: 10,208 kana, word and sentence clips plus 927
        // conversation lines and replies.
        maxEntries: 12000,
        maxAgeSeconds: 90 * 24 * 60 * 60,
        purgeOnQuotaError: true
      })
    ]
  })
)

// Illustrations, on the same terms as the audio and for the same reason.
//
// They used to be precached: they lived in `public/` and the injectManifest
// glob swept up every SVG. They are served from the bucket now and excluded
// from the image, so precaching cannot reach them and a runtime cache is what
// keeps the scene art on a deck showing offline.
//
// Cheaper than the audio in every way — around 1 KB per drawing — so the cap is
// generous and the age long.
//
// The cap was 500 when there were 63 scene and conversation drawings. Per-word
// vocabulary art then took it past that on its own, and an entries cap below
// the size of the set does not bound anything useful: it evicts the drawing you
// are about to see to make room for the one you just saw. Sized here for the
// whole illustrated vocabulary with room to grow, which even at several
// thousand files is a few megabytes.
registerRoute(
  ({ url }) => url.pathname.startsWith('/images/'),
  new CacheFirst({
    cacheName: 'go-images',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 12000,
        maxAgeSeconds: 180 * 24 * 60 * 60,
        purgeOnQuotaError: true
      })
    ]
  })
)

// The review queue: serve fresh when possible, fall back to the last response
// when offline. Mutating calls are never cached — the app queues those itself.
registerRoute(
  ({ url, request }) => request.method === 'GET' && url.pathname.includes('/study/'),
  new NetworkFirst({
    cacheName: 'go-study',
    networkTimeoutSeconds: 4,
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
  })
)

// Grammar lessons, on the same terms.
//
// Only `/study/` was cached, so the explanations were the one thing that
// vanished on a train — the half of the app that is pure reading, and the half
// most worth having offline. The example audio is already covered by the
// `/audio/` route above.
registerRoute(
  ({ url, request }) => request.method === 'GET' && url.pathname.includes('/grammar'),
  new NetworkFirst({
    cacheName: 'go-grammar',
    networkTimeoutSeconds: 4,
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
  })
)

/**
 * Everything else a learner reads: lessons, Speak sessions, conversations,
 * speeches, the crossword, Today, progress.
 *
 * Without this only Review and grammar worked offline, so on a train the
 * Lessons tab — the app's starting point — and every Speak session came up
 * blank. Matched by API path prefix and only for data requests (no
 * `destination`), never for page navigations, which the app shell serves.
 * One bounded cache: these are small JSON responses.
 */
const READ_PREFIXES: string[] = [
  ROUTE_BASE_PATHS.LESSONS,
  ROUTE_BASE_PATHS.SPEAK,
  ROUTE_BASE_PATHS.DIALOGUES,
  ROUTE_BASE_PATHS.READINGS,
  ROUTE_BASE_PATHS.PHONETICS,
  ROUTE_BASE_PATHS.CROSSWORD,
  ROUTE_BASE_PATHS.TODAY,
  ROUTE_BASE_PATHS.PROGRESS
]
/**
 * Reference content: a kanji, a word, a dictionary search. Public, the same
 * for every learner, and changed only by a deploy or an approval, so a copy
 * already here is shown at once and refreshed behind it for next time. These
 * were NetworkFirst with the rest, so every tap on a word waited on a round
 * trip to Europe for an answer the device already had.
 *
 * Nothing that carries a learner's own state belongs here (dialogue and
 * reading lists show what you know; sound series which kanji you have): a
 * stale copy of those would show yesterday's progress.
 */
const CONTENT_PREFIXES: string[] = [
  ROUTE_BASE_PATHS.WORDS,
  ROUTE_BASE_PATHS.KANJI,
  ROUTE_BASE_PATHS.DICTIONARY
]

function isApiUnder(url: URL, prefixes: string[]): boolean {
  return prefixes.some(p => url.pathname === p || url.pathname.startsWith(`${p}/`) || url.pathname.includes(`/api${p}`))
}

registerRoute(
  ({ url, request }) => request.method === 'GET' && request.destination === '' && isApiUnder(url, CONTENT_PREFIXES),
  new StaleWhileRevalidate({
    cacheName: 'go-content',
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 2000, maxAgeSeconds: 30 * 24 * 60 * 60, purgeOnQuotaError: true })
    ]
  })
)

registerRoute(
  ({ url, request }) => request.method === 'GET'
    && request.destination === ''
    && isApiUnder(url, READ_PREFIXES),
  new NetworkFirst({
    cacheName: 'go-reading',
    networkTimeoutSeconds: 3,
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 400, maxAgeSeconds: 30 * 24 * 60 * 60, purgeOnQuotaError: true })
    ]
  })
)

// Signing out clears every cached API response: they are this learner's own
// data, and the next person on a shared phone must not be served them.
self.addEventListener('message', (event) => {
  if (event.data?.type === 'CLEAR_USER_CACHES') {
    event.waitUntil(Promise.all(['go-study', 'go-grammar', 'go-reading'].map(name => caches.delete(name))))
  }
})

self.addEventListener('push', (event) => {
  // A push with no readable payload still deserves a notification: on iPhone a
  // push the worker does not show costs the subscription. `readPushMessage`
  // never throws and always has something to show.
  let raw: unknown = null
  try {
    raw = event.data?.json() ?? null
  } catch {
    raw = null
  }
  const message = readPushMessage(raw, self.location.origin)

  event.waitUntil((async () => {
    // The tag should make a new reminder replace the last one, and does in
    // Chrome. Safari still stacks them (WebKit bugs 258922 and 319860, both
    // open as of July 2026), so close the old one by hand first. Guarded:
    // nothing here may stop the notification below from showing.
    try {
      for (const old of await self.registration.getNotifications({ tag: PUSH_NOTIFICATION_TAG }))
        old.close()
    } catch {
      // Nothing to close, or the platform cannot list them.
    }

    await self.registration.showNotification(message.title, {
      body: message.body,
      icon: '/logo192.png',
      badge: '/logo192.png',
      tag: PUSH_NOTIFICATION_TAG,
      data: { url: message.url }
    })

    if (message.badge !== undefined)
      await applyBadge(self.navigator, message.badge)
  })())
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const target = (event.notification.data?.url as string | undefined) ?? '/study'

  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    // Focus an existing tab rather than opening a duplicate, and have the app
    // route itself there. `client.navigate()` was used and quietly did
    // nothing on an installed iPhone app: it only works on a window this
    // worker controls, and it reloads the page besides. A message lets the
    // router move without a reload, whoever controls the window.
    for (const client of clients) {
      if ('focus' in client) {
        await client.focus()
        client.postMessage({ type: 'NAVIGATE', url: target })
        return
      }
    }
    await self.clients.openWindow(target)
  })())
})

/**
 * The browser replaced this device's push subscription (Safari does rotate
 * them). Subscribe again and tell the server, or reminders would go to the
 * dead endpoint until the app was next opened. The server drops the old row
 * the first time it answers "gone", and the app's next start ties the new row
 * to this device's id.
 */
interface SubscriptionChangeEvent extends ExtendableEvent {
  oldSubscription?: PushSubscription | null
  newSubscription?: PushSubscription | null
}
self.addEventListener('pushsubscriptionchange', ((event: SubscriptionChangeEvent) => {
  event.waitUntil((async () => {
    const api = `${self.location.origin}/api`
    let subscription = event.newSubscription ?? null
    if (!subscription) {
      const key = event.oldSubscription?.options.applicationServerKey
        ?? (await fetch(`${api}${API_ENDPOINTS.NOTIFICATIONS.VAPID_KEY}`).then(r => r.json()) as { publicKey: string | null }).publicKey
      if (!key)
        return
      subscription = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key })
    }
    const json = subscription.toJSON()
    await fetch(`${api}${API_ENDPOINTS.NOTIFICATIONS.SUBSCRIBE}`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: json.endpoint, keys: json.keys })
    })
  })())
}) as EventListener)

// Let the page trigger an immediate activation after an update.
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING')
    void self.skipWaiting()
})

self.addEventListener('activate', () => {
  void self.clients.claim()
})
