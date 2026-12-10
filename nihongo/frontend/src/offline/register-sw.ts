/** How often an open app asks whether a new version has been deployed. */
const CHECK_EVERY_MS = 10 * 60 * 1000

/** Where the built service worker is served (vite-plugin-pwa, injectManifest, `sw.ts`). */
const WORKER_URL = `${import.meta.env.BASE_URL}sw.js`

/**
 * Register the service worker, and keep noticing new versions for as long as
 * the page lives.
 *
 * The browser only checks for a new worker when a page loads, and an installed
 * app on a phone is rarely loaded fresh: iOS resumes it from memory, so one
 * page can live for days. So the app also checks every ten minutes and
 * whenever it comes back to the foreground.
 *
 * This used to be vite-plugin-pwa's `registerSW`, built on workbox-window. That
 * calls any update found more than a minute after the page loaded "external",
 * and after the first one it stops listening for updates at all
 * (`removeEventListener('updatefound')` in Workbox.js). On a phone that is
 * every update after the first, so a second deploy in the same day went
 * unnoticed until iOS happened to restart the app. Here every `updatefound`
 * is heard, however long the page has been open.
 *
 * `onNeedRefresh` is called when a new version has installed and is waiting.
 * The caller decides WHEN to swap (see app.vue), so it can wait for a moment
 * that drops nothing, then calls the function returned here.
 */
export function setupServiceWorker(onNeedRefresh: () => void): (reload?: boolean) => Promise<void> {
  // No worker in development (vite-plugin-pwa's devOptions are off).
  if (import.meta.env.DEV || typeof navigator === 'undefined' || !('serviceWorker' in navigator))
    return async () => {}
  return registerWorker(navigator.serviceWorker, onNeedRefresh)
}

/**
 * `setupServiceWorker` without the environment checks: the container, and how
 * to reload the page, are passed in.
 */
export function registerWorker(
  container: ServiceWorkerContainer,
  onNeedRefresh: () => void,
  reloadPage: () => void = () => window.location.reload()
): (reload?: boolean) => Promise<void> {
  let registration: ServiceWorkerRegistration | undefined
  let reloading = false

  /**
   * Announce `worker` once it has installed, if it is an UPDATE: a worker
   * installing on the very first visit, with none in control yet, is not a
   * new version of anything.
   */
  function announceWhenInstalled(worker: ServiceWorker | null) {
    if (!worker)
      return
    const check = () => {
      if (worker.state === 'installed' && container.controller)
        onNeedRefresh()
    }
    if (worker.state === 'installed')
      check()
    else
      worker.addEventListener('statechange', check)
  }

  void container.register(WORKER_URL, { scope: import.meta.env.BASE_URL }).then((reg) => {
    registration = reg
    // Installed on an earlier visit and never applied: the app was closed
    // before it could swap.
    announceWhenInstalled(reg.waiting)
    reg.addEventListener('updatefound', () => announceWhenInstalled(reg.installing))

    const check = () => {
      if (navigator.onLine)
        void reg.update().catch(() => {})
    }
    setInterval(check, CHECK_EVERY_MS)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible')
        check()
    })
  }).catch(() => {
    // No worker: the app still works, it just will not work offline.
  })

  /** Swap to the waiting version: it takes control, and the page reloads onto it. */
  return async (reload = true) => {
    const waiting = registration?.waiting
    if (!waiting)
      return
    if (reload) {
      container.addEventListener('controllerchange', () => {
        if (reloading)
          return
        reloading = true
        reloadPage()
      }, { once: true })
    }
    waiting.postMessage({ type: 'SKIP_WAITING' })
  }
}
