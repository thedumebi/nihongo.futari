/* eslint-disable no-console */
import db, { connection } from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'
import { readdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { AUDIO_KINDS, audioTargetKey, audioTargets } from './lib/audio-targets.js'
import { deleteKeys, listKeys } from './lib/bucket.js'

/**
 * Delete the clips nothing plays any more.
 *
 *   pnpm -C nihongo/backend audio:prune                      # what would go
 *   pnpm -C nihongo/backend audio:prune -- --list=out.tsv    # and every key
 *   pnpm -C nihongo/backend audio:prune -- --delete          # delete them
 *
 * Clips are named for their text and voice (lib/audio-key.ts), so a reworded
 * sentence or line is recorded under a new key and the old clip is simply no
 * longer asked for. Nothing ever removed those. "Asked for" is exactly the
 * list generate-audio records from (lib/audio-targets.ts), read from the
 * local database, so run this only when it holds what production holds: after
 * a deploy, with every seed applied.
 *
 * The bucket is the only copy of a clip, so a deleted one is gone: it can be
 * recorded again, but not restored. So `--delete` refuses a database that has
 * not applied every seed in the repo, always writes the keys it deletes to a
 * file first, and reads what is wanted again just before deleting. Run no
 * audio generation or deploy alongside it.
 */
const SEEDS = path.resolve(process.cwd(), 'src/db/seeds')

/** Every key the content asks for now, all kinds. */
async function wantedKeys(kind: typeof AUDIO_KINDS[number]): Promise<Set<string>> {
  const targets = await audioTargets(kind)
  // An empty list means an empty or unreachable database, not "nothing is
  // wanted": stop rather than delete every clip of the kind.
  if (targets.length === 0)
    throw new Error(`${kind}: no clips wanted. Is the database empty?`)
  return new Set(targets.map(t => audioTargetKey(kind, t)))
}

/** Seeds in the repo the local database has not applied. */
async function unappliedSeeds(): Promise<string[]> {
  const files = (await readdir(SEEDS)).filter(f => f.endsWith('.sql') || f.endsWith('.seed.ts'))
  const { rows } = await db.execute<{ name: string }>(sql`SELECT name FROM public.seed_history`)
  const applied = new Set(rows.map(r => r.name))
  return files.map(f => f.replace(/\.seed\.ts$/, '.seed')).filter(name => !applied.has(name))
}

async function main(): Promise<void> {
  const remove = process.argv.includes('--delete')
  const listTo = process.argv.find(a => a.startsWith('--list='))?.slice('--list='.length)
    ?? (remove ? path.join(tmpdir(), `audio-prune-${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}.tsv`) : undefined)
  if (remove) {
    // A database behind production asks for fewer clips than production plays.
    const missing = await unappliedSeeds()
    if (missing.length > 0)
      throw new Error(`The local database has not applied ${missing.join(', ')}. Run db:seed first.`)
  }
  const orphans: Array<[string, number]> = []

  for (const kind of AUDIO_KINDS) {
    const wanted = await wantedKeys(kind)
    const stored = await listKeys(`audio/${kind}/`)
    const extra = [...stored].filter(([key]) => !wanted.has(key))
    const bytes = extra.reduce((sum, [, size]) => sum + size, 0)
    console.log(`${kind}: ${stored.size} stored, ${wanted.size} wanted, ${extra.length} orphaned (${(bytes / 1e6).toFixed(1)} MB)`)
    orphans.push(...extra)
  }

  const total = orphans.reduce((sum, [, size]) => sum + size, 0)
  console.log(`${orphans.length} orphaned clips, ${(total / 1e6).toFixed(1)} MB`)
  if (listTo) {
    await writeFile(listTo, `${orphans.map(([key, size]) => `${key}\t${size}`).join('\n')}\n`)
    console.log(`Listed in ${listTo}`)
  }
  if (remove && orphans.length > 0) {
    // Asked again, in case content arrived while the bucket was listed.
    const now = new Set<string>()
    for (const kind of AUDIO_KINDS) {
      for (const key of await wantedKeys(kind)) now.add(key)
    }
    const doomed = orphans.map(([key]) => key).filter(key => !now.has(key))
    await deleteKeys(doomed)
    console.log(`Deleted ${doomed.length}`)
  }
}

main()
  .catch((err) => {
    console.error('Audio prune failed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
