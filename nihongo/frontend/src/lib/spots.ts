/**
 * The small drawings on the course path's lesson circles.
 *
 * App art rather than content: bundled with the app, not served from the
 * bucket, and drawn to the same house style as the content drawings
 * (`.claude/rules/media.md`): the palette, one ink, no lettering.
 *
 * A lesson keeps the same drawing every time it is shown, picked by its slug,
 * so the path looks the same tomorrow as today.
 */
const files = import.meta.glob<string>('@/assets/spots/*.svg', { eager: true, query: '?url', import: 'default' })

const SPOTS = Object.keys(files).sort().map(k => files[k]!)

/** A small, stable hash: the same slug always lands on the same drawing. */
function hash(text: string): number {
  let h = 0
  for (const ch of text)
    h = (h * 31 + ch.codePointAt(0)!) >>> 0
  return h
}

export function spotFor(key: string): string {
  return SPOTS[hash(key) % SPOTS.length] ?? ''
}

/** A drawing by name (`teacup`, `torii`…), for a card that always shows the same one. */
export function spot(name: string): string {
  const key = Object.keys(files).find(k => k.endsWith(`/${name}.svg`))
  return key ? files[key]! : spotFor(name)
}
