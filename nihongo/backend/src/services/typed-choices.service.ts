import type { ChoicePools } from '@nihongo/shared/types'

import { pino } from '@nihongo/shared'
import db from '@nihongo/shared/db'
import { exercisePrompts, exerciseTemplates } from '@nihongo/shared/db/schema'
import { and, eq, sql } from 'drizzle-orm'

/**
 * The answers of every published typed question, by template: where the
 * "Pick instead of typing" options find their wrong answers (see
 * `lib/typed-choices.ts`).
 *
 * Built once per process and kept, like the glossary: prompts change only
 * when a deploy seeds them, and a deploy restarts the process.
 */
let pools: Promise<{ pools: ChoicePools, readings: ReadonlyMap<string, string> }> | null = null

async function build() {
  const rows = await db
    .selectDistinct({ template: exerciseTemplates.code, primary: sql<string>`${exercisePrompts.answer} ->> 'primary'`,
      // The kana the answer is also accepted in: how a picked option reads.
      kana: sql<string | null>`(select a from jsonb_array_elements_text(${exercisePrompts.answer} -> 'accepted') with ordinality x(a, n) where a !~ '[一-龥々]' order by n limit 1)` })
    .from(exercisePrompts)
    .innerJoin(exerciseTemplates, eq(exerciseTemplates.id, exercisePrompts.templateId))
    .where(and(eq(exerciseTemplates.inputMode, 'text'), eq(exercisePrompts.status, 'published')))

  const out: ChoicePools = new Map()
  const readings = new Map<string, string>()
  for (const { template, primary, kana } of rows) {
    if (!primary)
      continue
    if (kana && !readings.has(primary))
      readings.set(primary, kana)
    const list = out.get(template)
    if (list)
      list.push(primary)
    else
      out.set(template, [primary])
  }
  return { pools: out, readings }
}

/**
 * The pools, or none while they cannot be read: options are a convenience,
 * and a lesson or a review queue must still be served without them. With
 * empty pools a question falls back to options from its own lesson, or to
 * typing. The next request tries again.
 */
async function load() {
  pools ??= build()
  try {
    return await pools
  } catch (err) {
    pools = null
    pino.warn({ err }, '[typed-choices] answer pools unavailable; serving typed questions without options')
    return { pools: new Map() as ChoicePools, readings: new Map<string, string>() }
  }
}

export async function choicePools(): Promise<ChoicePools> {
  return (await load()).pools
}

/** The kana of every typed answer written with kanji, by how it is written. */
export async function choiceReadings(): Promise<ReadonlyMap<string, string>> {
  return (await load()).readings
}
