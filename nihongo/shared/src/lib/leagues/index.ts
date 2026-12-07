import { DateTime } from 'luxon'

import { LEAGUE_DEMOTE, LEAGUE_DEMOTE_MIN_GROUP, LEAGUE_PROMOTE, LEAGUE_TIERS } from '../../constants/endpoints.js'

/**
 * The rules of the weekly leagues, as pure functions.
 *
 * A league week runs Sunday to Sunday in UTC. A league is a competition
 * between people in many timezones, so it needs one clock everybody shares;
 * a learner's own day boundary still decides their streak, not this.
 */

/** Sunday of the week `at` falls in, UTC, as an ISO date. */
export function leagueWeekStart(at: Date): string {
  const day = DateTime.fromJSDate(at, { zone: 'utc' }).startOf('day')
  // Luxon numbers Monday 1 to Sunday 7, so a Sunday steps back 0 days.
  return day.minus({ days: day.weekday % 7 }).toISODate()!
}

/** The moment a league week that began on `weekStart` ends. */
export function leagueWeekEnd(weekStart: string): Date {
  return DateTime.fromISO(weekStart, { zone: 'utc' }).plus({ weeks: 1 }).toJSDate()
}

/** The Sunday before. */
export function previousLeagueWeek(weekStart: string): string {
  return DateTime.fromISO(weekStart, { zone: 'utc' }).minus({ weeks: 1 }).toISODate()!
}

/**
 * How many at the top of a group of this size move up: a third of it, at most
 * `LEAGUE_PROMOTE`. A flat seven would lift everyone out of a group of five,
 * and a league that promotes everybody is not one.
 */
export function promoteCount(groupSize: number): number {
  return Math.min(LEAGUE_PROMOTE, Math.floor(groupSize / 3))
}

/** How many at the bottom of a group of this size drop a tier. */
export function demoteCount(groupSize: number): number {
  return groupSize >= LEAGUE_DEMOTE_MIN_GROUP ? LEAGUE_DEMOTE : 0
}

/**
 * Where a finished week leaves a learner: up a tier for the top of the
 * group, down one for the bottom of a big enough group, otherwise where
 * they were. Never above the highest tier or below the first.
 */
export function leagueOutcome(rank: number, groupSize: number, tier: number): { outcome: 'up' | 'down' | 'stay', tier: number } {
  const top = LEAGUE_TIERS.length - 1
  if (rank <= promoteCount(groupSize) && tier < top)
    return { outcome: 'up', tier: tier + 1 }
  if (rank > groupSize - demoteCount(groupSize) && tier > 0)
    return { outcome: 'down', tier: tier - 1 }
  return { outcome: 'stay', tier }
}

/**
 * Rank a group by XP, highest first. Ties go to whoever joined first, then
 * to the id, so the order is total and the same every time it is worked out.
 */
export function rankLeague<T extends { userId: string, xp: number, joinedAt: Date }>(rows: readonly T[]): Array<T & { rank: number }> {
  return [...rows]
    .sort((a, b) => b.xp - a.xp || a.joinedAt.getTime() - b.joinedAt.getTime() || a.userId.localeCompare(b.userId))
    .map((r, i) => ({ ...r, rank: i + 1 }))
}

/** A stable avatar colour for a learner, from their id. */
export function leagueHue(userId: string): number {
  let h = 0
  for (const ch of userId)
    h = (h * 31 + ch.codePointAt(0)!) >>> 0
  return h % 8
}
