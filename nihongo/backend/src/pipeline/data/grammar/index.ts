import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { AuthoredChapter } from './types.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))

/**
 * Every authored chapter: `<level>/chNN.ts`, each with a default export.
 *
 * Read from the folders rather than listed by hand, so chapters drafted in
 * parallel never fight over one index file. Order is not taken from here;
 * `lessonsInOrder` sorts by level and chapter number.
 */
export async function loadGrammarChapters(): Promise<AuthoredChapter[]> {
  const chapters: AuthoredChapter[] = []
  for (const level of ['n5', 'n4', 'n3', 'n2', 'n1']) {
    const dir = path.join(HERE, level)
    // A level with no folder yet has no chapters; any other failure is real,
    // and swallowing it would let the checker pass on nothing.
    const files = await readdir(dir).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT')
        return [] as string[]
      throw error
    })
    for (const file of files.filter(f => /^ch\d{2}\.ts$/.test(f)).sort()) {
      const mod = await import(path.join(dir, file)) as { default: AuthoredChapter }
      chapters.push(mod.default)
    }
  }
  return chapters
}
