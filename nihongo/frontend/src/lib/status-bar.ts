/**
 * Bring the strip at the top of an iPhone's screen (behind the clock and
 * battery) into line with the page after the theme changes.
 *
 * In a home-screen app on iOS 26 and 27, WebKit colours that strip by sampling
 * the page: an opaque fixed or sticky box against the top edge, else the page
 * background. It samples on load, and again only when a fixed element is
 * added or removed; a theme switch that only changes CSS variables triggers
 * neither, so the strip kept the old theme's colour until the app was
 * restarted. (WebKit bug 305546, open; the fix below is the one reported
 * working on iOS 27.2, open-webui PR 36024, Dec 2026.)
 *
 * So: set `theme-color` (still read on some versions, and by Android), then
 * put a thin opaque strip of the new colour against the top edge, and take it
 * away once the page's own 200ms background fade has finished. Adding it makes
 * WebKit sample the new colour; removing it after the fade makes WebKit
 * sample the page, which by then is the new colour too.
 */

/** Longer than the html/body background transition in style.css (200ms). */
const STRIP_MS = 320

export function syncStatusBar(color: string, options: { resample?: boolean } = {}, doc: Document = document): void {
  if (!color)
    return
  let meta = doc.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = doc.createElement('meta')
    meta.name = 'theme-color'
    doc.head.appendChild(meta)
  }
  meta.content = color

  if (!options.resample || !doc.body)
    return
  const strip = doc.createElement('div')
  strip.setAttribute('aria-hidden', 'true')
  strip.dataset.statusBarStrip = ''
  // Opaque, full width, more than a few pixels tall and touching the top: the
  // shape WebKit samples. Not sized by env(safe-area-inset-top), which can
  // read 0 in a home-screen app and an empty box is ignored.
  Object.assign(strip.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '16px',
    backgroundColor: color,
    zIndex: '2147483647',
    pointerEvents: 'none'
  })
  doc.body.appendChild(strip)
  setTimeout(() => strip.remove(), STRIP_MS)
}
