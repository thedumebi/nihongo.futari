import db, { connection } from '@nihongo/shared/db'
import { srsDailyStats, users, userXp, xpEvents } from '@nihongo/shared/db/schema'
import { and, eq, inArray } from 'drizzle-orm'
import { DateTime } from 'luxon'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { LANGUAGE_ID } from '@/test/learner-specs.js'

import { recomputeHabit } from './progress.service.js'
import { updateSettings } from './users.service.js'

const ID = 'streak-goal-test'
const LATE = 'streak-goal-test-late'

/** The last `n` study days ending today, in UTC with a midnight boundary. */
function lastDays(n: number): string[] {
  const today = DateTime.utc().startOf('day')
  return Array.from({ length: n }, (_, i) => today.minus({ days: n - 1 - i }).toISODate()!)
}

async function goalAwards(userId = ID) {
  return db.select({ refId: xpEvents.refId, amount: xpEvents.amount }).from(xpEvents).where(and(eq(xpEvents.userId, userId), eq(xpEvents.source, 'streak-goal')))
}

describe('the streak goal pays once', () => {
  beforeAll(async () => {
    await db.insert(users).values([ID, LATE].map(id => ({ id, name: 'Goal Runner', email: `${id}@example.test`, emailVerified: true, timezone: 'UTC' })))
  })

  afterAll(async () => {
    await db.delete(users).where(inArray(users.id, [ID, LATE]))
    await connection.end()
  })

  it('pays nothing short of the goal, then once on reaching it, however often the habit is rebuilt', async () => {
    const [d1, d2, d3] = lastDays(3)
    await updateSettings(ID, { streakGoal: 3 })
    await db.insert(srsDailyStats).values([d1!, d2!].map(localDate => ({ userId: ID, languageId: LANGUAGE_ID, localDate, timezone: 'UTC', reviewCount: 5 })))
    await recomputeHabit(ID, LANGUAGE_ID)
    expect(await goalAwards()).toEqual([])

    await db.insert(srsDailyStats).values({ userId: ID, languageId: LANGUAGE_ID, localDate: d3!, timezone: 'UTC', reviewCount: 5 })
    await recomputeHabit(ID, LANGUAGE_ID)
    await recomputeHabit(ID, LANGUAGE_ID)
    // Clearing the goal and choosing it again is the same run: still once.
    await updateSettings(ID, { streakGoal: null })
    await updateSettings(ID, { streakGoal: 3 })
    await recomputeHabit(ID, LANGUAGE_ID)

    expect(await goalAwards()).toEqual([{ refId: `3:${d3}`, amount: 30 }])
    const [xp] = await db.select({ total: userXp.totalXp }).from(userXp).where(and(eq(userXp.userId, ID), eq(userXp.languageId, LANGUAGE_ID)))
    expect(xp?.total).toBe(30)
  })

  it('pays nothing for a goal the run had already passed when it was chosen', async () => {
    await db.insert(srsDailyStats).values(lastDays(4).map(localDate => ({ userId: LATE, languageId: LANGUAGE_ID, localDate, timezone: 'UTC', reviewCount: 5 })))
    // Four days in, choosing three: reached yesterday, before it was chosen.
    await updateSettings(LATE, { streakGoal: 3 })
    await recomputeHabit(LATE, LANGUAGE_ID)
    expect(await goalAwards(LATE)).toEqual([])
  })
})
