/**
 * How big a word or pattern shown on its own is drawn, from how many
 * characters it has. Japanese has no spaces to wrap at, so a fixed size broke
 * まるで〜よう after よ on a phone; long titles shrink until they fit a 390px
 * screen.
 */
export function displaySize(text: string): string {
  const length = [...text].length
  if (length <= 2)
    return 'text-7xl sm:text-8xl'
  if (length <= 4)
    return 'text-6xl sm:text-7xl'
  if (length <= 6)
    return 'text-5xl sm:text-6xl'
  if (length <= 9)
    return 'text-4xl sm:text-5xl'
  return 'text-2xl sm:text-3xl'
}
