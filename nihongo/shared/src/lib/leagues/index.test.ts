import { describe, expect, it } from 'vitest'

import { LEAGUE_DEMOTE, LEAGUE_PROMOTE, LEAGUE_TIERS } from '../../constants/endpoints.js'
import { demoteCount, leagueOutcome, leagueWeekEnd, leagueWeekStart, previousLeagueWeek, promoteCount, rankLeague } from './index.js'

describe('leagueWeekStart', () => {
  it('is the Sunday of the week, in UTC', () => {
    // Saturday 23:30 UTC is still the week that began the Sunday before.
    expect(leagueWeekStart(new Date('2026-12-12T23:30:00Z'))).toBe('2026-12-06')
    expect(leagueWeekStart(new Date('2026-12-13T00:00:00Z'))).toBe('2026-12-13')
    expect(leagueWeekStart(new Date('2026-12-09T08:00:00Z'))).toBe('2026-12-06')
  })

  it('ends a week later and steps back a week', () => {
    expect(leagueWeekEnd('2026-12-06').toISOString()).toBe('2026-12-13T00:00:00.000Z')
    expect(previousLeagueWeek('2026-12-06')).toBe('2026-11-29')
  })
})

describe('leagueOutcome', () => {
  it('moves the top of the group up a tier', () => {
    expect(leagueOutcome(LEAGUE_PROMOTE, 30, 0)).toEqual({ outcome: 'up', tier: 1 })
    expect(leagueOutcome(LEAGUE_PROMOTE + 1, 30, 0)).toEqual({ outcome: 'stay', tier: 0 })
  })

  it('drops the bottom of a full group, never below the first tier', () => {
    expect(leagueOutcome(30, 30, 2)).toEqual({ outcome: 'down', tier: 1 })
    expect(leagueOutcome(30 - LEAGUE_DEMOTE, 30, 2)).toEqual({ outcome: 'stay', tier: 2 })
    expect(leagueOutcome(30, 30, 0)).toEqual({ outcome: 'stay', tier: 0 })
  })

  it('sends nobody down from a small group, and lifts only its top third', () => {
    expect(demoteCount(5)).toBe(0)
    expect(promoteCount(5)).toBe(1)
    expect(promoteCount(2)).toBe(0)
    expect(leagueOutcome(1, 5, 3)).toEqual({ outcome: 'up', tier: 4 })
    expect(leagueOutcome(5, 5, 3)).toEqual({ outcome: 'stay', tier: 3 })
  })

  it('cannot rise past the top tier', () => {
    const top = LEAGUE_TIERS.length - 1
    expect(leagueOutcome(1, 30, top)).toEqual({ outcome: 'stay', tier: top })
  })
})

describe('rankLeague', () => {
  it('ranks by XP, then by who joined first', () => {
    const early = new Date('2026-12-07T01:00:00Z')
    const late = new Date('2026-12-07T05:00:00Z')
    const ranked = rankLeague([
      { userId: 'b', xp: 20, joinedAt: late },
      { userId: 'a', xp: 20, joinedAt: early },
      { userId: 'c', xp: 50, joinedAt: late }
    ])
    expect(ranked.map(r => [r.userId, r.rank])).toEqual([['c', 1], ['a', 2], ['b', 3]])
  })
})
