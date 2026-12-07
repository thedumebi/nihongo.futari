import db, { connection } from '@nihongo/shared/db'
import { leagueMemberships, users, xpEvents } from '@nihongo/shared/db/schema'
import { eq, inArray } from 'drizzle-orm'
import { randomUUID } from 'node:crypto'
import { afterAll, describe, expect, it } from 'vitest'

import { LANGUAGE_ID } from '@/test/learner-specs.js'

import { getLeague, joinLeague, leagueName } from './leagues.service.js'
import { updateSettings } from './users.service.js'

const IDS = Array.from({ length: 6 }, (_, i) => `league-test-${i}`)
// A Wednesday, and the Wednesday after: two league weeks.
const WEEK1 = new Date('2031-03-05T12:00:00Z')
const WEEK2 = new Date('2031-03-12T12:00:00Z')

async function earn(userId: string, amount: number, at: Date) {
  await db.insert(xpEvents).values({ userId, languageId: LANGUAGE_ID, source: 'test', refId: randomUUID(), amount, createdAt: at })
}

describe('weekly leagues', () => {
  afterAll(async () => {
    await db.delete(users).where(inArray(users.id, IDS))
    await connection.end()
  })

  it('joins by earning XP, ranks by the week\'s XP, and moves the top up a tier next week', async () => {
    await db.insert(users).values(IDS.map(id => ({ id, name: `${id} Surname`, email: `${id}@example.test`, emailVerified: true, timezone: 'UTC' })))

    // No XP yet: not in a league.
    expect(await joinLeague(IDS[0]!, WEEK1)).toBe(false)

    // Each learner earns a different amount; the last earns nothing.
    for (const [i, id] of IDS.slice(0, 5).entries())
      await earn(id, (i + 1) * 10, WEEK1)
    for (const id of IDS)
      await joinLeague(id, WEEK1)

    const groups = await db.selectDistinct({ g: leagueMemberships.groupId }).from(leagueMemberships).where(inArray(leagueMemberships.userId, IDS))
    expect(groups).toHaveLength(1)

    const view = await getLeague(IDS[4]!, WEEK1)
    expect(view.standings?.map(s => s.xp)).toEqual([50, 40, 30, 20, 10])
    expect(view.standings?.[0]).toMatchObject({ rank: 1, isMe: true, name: 'league-test-4' })
    expect(view.tier).toBe(0)

    // Joining twice changes nothing.
    await joinLeague(IDS[4]!, WEEK1)
    expect(await db.select().from(leagueMemberships).where(eq(leagueMemberships.userId, IDS[4]!))).toHaveLength(1)

    // A week later: the top of a group of five is one learner, who moves up.
    await earn(IDS[4]!, 5, WEEK2)
    await earn(IDS[0]!, 5, WEEK2)
    const top = await getLeague(IDS[4]!, WEEK2)
    expect(top.lastWeek).toEqual({ tier: 0, rank: 1, xp: 50, outcome: 'up' })
    expect(top.tier).toBe(1)
    expect(top.topThreeFinishes).toBe(1)
    const rest = await getLeague(IDS[0]!, WEEK2)
    expect(rest.tier).toBe(0)
    expect(rest.lastWeek?.outcome).toBe('stay')
  })

  it('names a member by their chosen name, else their first name, else Learner', () => {
    expect(leagueName('Hana', 'Aiko Tanaka')).toBe('Hana')
    expect(leagueName(null, 'Aiko Tanaka')).toBe('Aiko')
    expect(leagueName(null, '  ')).toBe('Learner')
  })

  it('keeps a learner who turned leagues off out of every table', async () => {
    await updateSettings(IDS[1]!, { leaguesEnabled: false })
    const view = await getLeague(IDS[1]!, WEEK1)
    expect(view.enabled).toBe(false)
    expect(view.standings).toBeNull()
  })
})
