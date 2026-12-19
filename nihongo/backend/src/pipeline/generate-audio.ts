/* eslint-disable no-console */
import { connection } from '@nihongo/shared/db'
import { execFile } from 'node:child_process'
import { readFile, unlink } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path, { basename } from 'node:path'
import { promisify } from 'node:util'

import type { AudioKind } from './lib/audio-targets.js'

import { VOICE_OTHER } from '../lib/audio-key.js'
import { spokenText } from '../lib/spoken-text.js'
import { AUDIO_KINDS, audioTargetKey, audioTargets } from './lib/audio-targets.js'
import { CONTENT_TYPES, listKeys, putAsset } from './lib/bucket.js'

const run = promisify(execFile)

/**
 * Pre-generate pronunciation audio.
 *
 * Real files rather than the browser's SpeechSynthesis: the synthetic voice
 * differs per device, is unavailable offline, and cannot be shadowed against.
 * Generated once, served statically.
 *
 * Uses macOS `say` (Kyoko and Otoya for Japanese), so this is a LOCAL step — the same as
 * the importers. Production audio is meant to live on R2; this script is what
 * produces it. On a non-macOS machine, swap the two commands below for any TTS
 * that writes AIFF and any encoder that writes AAC.
 *
 *   pnpm -C nihongo/backend audio:kana
 *   pnpm -C nihongo/backend audio:words
 *   pnpm -C nihongo/backend audio:sentences
 *   pnpm -C nihongo/backend audio:dialogues
 *   pnpm -C nihongo/backend audio:speak
 *   pnpm -C nihongo/backend audio:all
 *
 * After sentences or words, run `seed:clip-audio`: it writes the seed that
 * tells production which recordings exist, and until it is deployed a new or
 * reworded item plays nothing.
 *
 * Clips go straight to the bucket. They used to be written into
 * `frontend/public/audio`, which grew to 103 MB and eleven thousand files — a
 * tree nothing served from, since the app reads media from R2. Nothing is left
 * on disk but the temporary AIFF each clip is converted from.
 *
 * Skips anything the BUCKET already holds, so it is cheap to re-run after
 * adding content, and clearing the old local tree does not cause every clip to
 * be regenerated. That is the whole reason existence is asked of R2 rather than
 * the filesystem.
 */

const VOICE = VOICE_OTHER

/**
 * How long a single clip may take before it is abandoned.
 *
 * `say` has been seen to hang indefinitely on a particular input — a words run
 * sat for eight hours having produced nothing. A stuck clip must cost one
 * timeout, not the whole run.
 */
const CLIP_TIMEOUT_MS = 20_000

/**
 * Clips recorded at once. `say` and the upload each leave the CPU idle, so four
 * keep it busy; `--jobs=1` for a laptop that should stay cool.
 */
const CONCURRENCY = Number(process.argv.find(a => a.startsWith('--jobs='))?.slice('--jobs='.length) ?? 4)
// No workers would record nothing and still report success.
if (!Number.isInteger(CONCURRENCY) || CONCURRENCY < 1) {
  console.error('--jobs needs a whole number of at least 1, e.g. --jobs=1')
  process.exit(1)
}

/**
 * Synthesise one clip and put it in the bucket.
 *
 * Both intermediates live in the system temp directory and are removed however
 * this exits. Nothing is written to the repo — a clip that is generated but not
 * uploaded would be invisible to the next run's bucket listing and silently
 * regenerated forever.
 */
async function synthesise(text: string, key: string, voice = VOICE): Promise<boolean> {
  const stem = path.join(tmpdir(), basename(key))
  const aiff = `${stem}.aiff`
  const m4a = `${stem}.m4a`
  try {
    // Spelled for the voice where it misreads the written form (see spoken-text.ts).
    await run('say', ['-v', voice, '-o', aiff, spokenText(text, voice)], { timeout: CLIP_TIMEOUT_MS })
    await run('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '32000', aiff, m4a], { timeout: CLIP_TIMEOUT_MS })
    await putAsset(key, await readFile(m4a), CONTENT_TYPES.audio!)
    return true
  } catch {
    return false
  } finally {
    await unlink(aiff).catch(() => {})
    await unlink(m4a).catch(() => {})
  }
}

// Comma-separated ids: `audio:sentences -- --redo sent-ex-desu-3,sent-ex-masu-2`
const redoArg = process.argv.find(a => a.startsWith('--redo='))
  ?? (process.argv.includes('--redo') ? process.argv[process.argv.indexOf('--redo') + 1] : undefined)
const redo = new Set((redoArg?.replace(/^--redo=/, '') ?? '').split(',').map(s => s.trim()).filter(Boolean))
// A `--redo` that names nothing re-records nothing, and every clip is then
// skipped as already present — the run reports success having done exactly
// what it was told not to do. Say so instead.
if (process.argv.some(a => a === '--redo' || a.startsWith('--redo=')) && redo.size === 0) {
  console.error('--redo needs comma-separated ids, e.g. --redo sent-ex-desu-3,sent-ex-masu-2')
  process.exit(1)
}

// `--respelled`: record again every clip spelled out for its voice
// (lib/spoken-text.ts), after a word or a line is added there, since those clips say it the wrong way.
const respelled = process.argv.includes('--respelled')

async function generate(kind: AudioKind) {
  // One listing for the run rather than a HEAD per clip: at eleven thousand
  // files the difference is seconds against most of an hour.
  const stored = await listKeys(`audio/${kind}/`)

  const targets = await audioTargets(kind)

  let made = 0
  let skipped = 0
  let failed = 0

  // Everything but kana is named for its text and voice, so an edited line
  // asks for a new file instead of inheriting the old recording. A clip
  // already in the bucket is skipped: safe because the name is the text, so a
  // reworded sentence has a new name and is recorded again. (Filed by id, as
  // sentences and words once were, a reworded one was skipped as present and
  // went on saying the old words.) `--redo` re-records one on purpose.
  const todo = new Map<string, { text: string, voice: string }>()
  for (const t of targets) {
    const key = audioTargetKey(kind, t)
    if (stored.has(key) && !redo.has(t.name) && !(respelled && spokenText(t.text, t.voice ?? VOICE) !== t.text))
      skipped++
    else
      todo.set(key, { text: t.text, voice: t.voice ?? VOICE })
  }

  // A few at once: one at a time, eleven thousand clips took most of a day.
  const queue = [...todo.entries()]
  async function worker() {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const [key, { text, voice }] = next
      if (await synthesise(text, key, voice)) {
        made++
      } else {
        failed++
        // Name it: a clip that fails every run is a text `say` cannot speak,
        // not bad luck, and "4 failed" alone gives nothing to fix.
        console.log(`  failed: ${JSON.stringify(text)} (${voice})`)
      }
      if ((made + failed) % 250 === 0)
        console.log(`  ${kind}: ${made} uploaded, ${failed} failed, ${queue.length} to go…`)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))

  console.log(`${kind}: ${made} generated and uploaded, ${skipped} already in the bucket, ${failed} failed`)
  if (failed > 0) {
    console.log('  (failures usually mean the Kyoko voice is missing — install it in')
    console.log('   System Settings → Accessibility → Spoken Content → System Voice)')
  }
}

// The first argument that is not a flag. `--redo` takes a value, so reading
// argv[2] positionally let `--redo sent-ex-desu-3` occupy the kind slot and the
// script quietly generated KANA instead of what was asked for.
const requested = process.argv.slice(2).find((a, i, all) =>
  !a.startsWith('--') && all[i - 1] !== '--redo' && a !== '--')

// `tsx generate-audio.ts --redo sent-ex-desu-3` names ids but no kind, and the
// unrecognised-kind fallback would quietly run a full KANA pass while the ids
// sat unused. Re-recording is deliberate enough to deserve an error.
if (redo.size > 0 && !requested) {
  console.error('--redo also needs a kind, e.g. `sentences --redo sent-ex-desu-3`')
  process.exit(1)
}
// `all` runs the lot in order, which is what a fresh machine wants; anything
// unrecognised still falls back to kana, as it always did.
const wanted: AudioKind[] = requested === 'all'
  ? AUDIO_KINDS
  : [AUDIO_KINDS.find(k => k === requested) ?? 'kana']

async function main() {
  for (const kind of wanted)
    await generate(kind)
}

main()
  .catch((err) => {
    console.error('Audio generation failed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await connection.end()
  })
