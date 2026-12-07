import db, { connection } from '@nihongo/shared/db'
import { users, userSettings } from '@nihongo/shared/db/schema'
import { eq } from 'drizzle-orm'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { getSettings, updateSettings } from './users.service.js'

const ID = 'settings-test-streak-goal'

describe('study settings: the streak goal', () => {
  beforeAll(async () => {
    await db.insert(users).values({ id: ID, name: 'Goal Tester', email: `${ID}@example.test`, emailVerified: true, timezone: 'UTC' })
  })

  afterAll(async () => {
    await db.delete(users).where(eq(users.id, ID))
    await connection.end()
  })

  it('starts with no goal, keeps one once chosen, and clears it again', async () => {
    expect((await getSettings(ID)).streakGoal).toBeNull()
    expect((await updateSettings(ID, { streakGoal: 7 })).streakGoal).toBe(7)
    // Another setting saved later leaves the goal alone.
    const after = await updateSettings(ID, { streakCelebrations: false })
    expect(after.streakGoal).toBe(7)
    expect(after.streakCelebrations).toBe(false)
    expect((await updateSettings(ID, { streakGoal: null })).streakGoal).toBeNull()
  })

  it('refuses a goal the streak page does not offer, in the database itself', async () => {
    await expect(db.update(userSettings).set({ streakGoal: 5 }).where(eq(userSettings.userId, ID)))
      .rejects
      .toThrow()
    expect((await getSettings(ID)).streakGoal).toBeNull()
  })
})
