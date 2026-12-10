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
let pools: Promise<ChoicePools> | null = null

async function build(): Promise<ChoicePools> {
  const rows = await db
    .selectDistinct({ template: exerciseTemplates.code, primary: sql<string>`${exercisePrompts.answer} ->> 'primary'` })
    .from(exercisePrompts)
    .innerJoin(exerciseTemplates, eq(exerciseTemplates.id, exercisePrompts.templateId))
    .where(and(eq(exerciseTemplates.inputMode, 'text'), eq(exercisePrompts.status, 'published')))

  const out: ChoicePools = new Map()
  for (const { template, primary } of rows) {
    if (!primary)
      continue
    const list = out.get(template)
    if (list)
      list.push(primary)
    else
      out.set(template, [primary])
  }
  return out
}

/**
 * The pools, or none while they cannot be read: options are a convenience,
 * and a lesson or a review queue must still be served without them. With
 * empty pools a question falls back to options from its own lesson, or to
 * typing. The next request tries again.
 */
export async function choicePools(): Promise<ChoicePools> {
  pools ??= build()
  try {
    return await pools
  } catch (err) {
    pools = null
    pino.warn({ err }, '[typed-choices] answer pools unavailable; serving typed questions without options')
    return new Map()
  }
}
