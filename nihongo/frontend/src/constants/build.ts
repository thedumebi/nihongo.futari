/**
 * Which build of the app is running: the commit it came from and when it was
 * built. Shown, small, at the foot of Profile, so "am I on the new version?"
 * has an answer on the phone itself.
 *
 * Defined by vite.config at build time; the fallbacks cover the test runner,
 * which does not apply those defines.
 */
export const BUILD_ID: string = typeof __BUILD_ID__ === 'undefined' ? 'dev' : __BUILD_ID__
export const BUILD_TIME: string | null = typeof __BUILD_TIME__ === 'undefined' ? null : __BUILD_TIME__
