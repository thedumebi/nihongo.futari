import type { LeagueView } from '@nihongo/shared/types'

import { pino } from '@nihongo/shared'
import { LEAGUE_GROUP_SIZE, LEAGUE_TIERS } from '@nihongo/shared/constants'
import db from '@nihongo/shared/db'
import { friendProfiles, leagueMemberships, users, userSettings, xpEvents } from '@nihongo/shared/db/schema'
import {
  demoteCount,
  leagueHue,
  leagueOutcome,
  leagueWeekEnd,
  leagueWeekStart,
  previousLeagueWeek,
  promoteCount,
  rankLeague
} from '@nihongo/shared/lib'
import { and, desc, eq, gte, inArray, isNotNull, isNull, lt, sql } from 'drizzle-orm'
import { randomUUID } from 'node:crypto'

/**
 * Weekly leagues, joined by studying.
 *
 * There is no sign-up and no invitation: the first XP a learner earns in a
 * week puts them into a group at their tier (`joinLeague`, called from the
 * habit rebuild every answer and activity already runs). The week's XP,
 * summed from `xp_events`, ranks the group; when the week ends the top move
 * up a tier for the next one and the bottom of a big group drop one.
 *
 * Nothing is incremented. A week's XP is a sum over the keyed award rows, so
 * a replayed review or a late sync lands on the same number; a finished
 * week's ranks are written for the whole group at once, from that sum.
 */

/** Whether this learner takes part. Off keeps them out of every group. */
async function leaguesEnabled(userId: string): Promise<boolean> {
  const [row] = await db
    .select({ on: userSettings.leaguesEnabled })
    .from(userSettings)
    .where(eq(userSettings.userId, userId))
    .limit(1)
  return row?.on ?? true
}

/** What a member with no name of their own is called. */
const UNNAMED = 'Learner'

/**
 * How a member appears to the rest of their group: the name they chose for
 * friends if they have one, else the first word of their account name. That
 * is what the privacy page and the Settings switch promise, and the Leagues
 * page shows each learner how they appear, beside the way to change it.
 */
export function leagueName(displayName: string | null, accountName: string): string {
  return (displayName ?? accountName.split(' ')[0] ?? '').trim() || UNNAMED
}

/** How many finished a group's week: the size its promotion and demotion are counted from. */
async function finishedGroupSize(groupId: string): Promise<number> {
  const [row] = await db
    .select({ n: sql<number>`count(*)`.mapWith(Number) })
    .from(leagueMemberships)
    .where(and(eq(leagueMemberships.groupId, groupId), isNotNull(leagueMemberships.finalRank)))
  return row?.n ?? 1
}

/** Each member of a group with their XP for the week, ranked. Learners who opted out are left out. */
async function standingsOf(groupId: string, weekStart: string) {
  const start = new Date(`${weekStart}T00:00:00Z`)
  const end = leagueWeekEnd(weekStart)
  const rows = await db
    .select({
      userId: leagueMemberships.userId,
      joinedAt: leagueMemberships.joinedAt,
      accountName: users.name,
      displayName: friendProfiles.displayName,
      enabled: userSettings.leaguesEnabled,
      xp: sql<number>`coalesce((
        select sum(${xpEvents.amount}) from ${xpEvents}
        where ${xpEvents.userId} = ${leagueMemberships.userId}
          and ${xpEvents.createdAt} >= ${start}
          and ${xpEvents.createdAt} < ${end}
      ), 0)`.mapWith(Number)
    })
    .from(leagueMemberships)
    .innerJoin(users, eq(users.id, leagueMemberships.userId))
    .leftJoin(friendProfiles, eq(friendProfiles.userId, leagueMemberships.userId))
    .leftJoin(userSettings, eq(userSettings.userId, leagueMemberships.userId))
    .where(eq(leagueMemberships.groupId, groupId))
  return rankLeague(rows.filter(r => r.enabled !== false))
}

/**
 * Write down how a finished week ended, for every member of the group at
 * once, in one statement. Recomputed whole from the XP sums, and under a
 * lock per group, so two members finishing the same week at the same moment
 * write it once.
 *
 * A finished week is final. XP that syncs late (a review done offline on
 * Saturday, arriving on Monday) still counts towards the learner's total and
 * their streak, but not towards a league week that has already been decided:
 * results that changed after they were announced would be worse than a few
 * points missing.
 */
async function finishGroup(groupId: string, weekStart: string): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`league-finish:${groupId}`}))`)
    const [done] = await tx
      .select({ one: sql<number>`1` })
      .from(leagueMemberships)
      .where(and(eq(leagueMemberships.groupId, groupId), isNotNull(leagueMemberships.finalRank)))
      .limit(1)
    if (done)
      return
    const ranked = await standingsOf(groupId, weekStart)
    if (ranked.length === 0)
      return
    const rows = sql.join(ranked.map(r => sql`(${r.userId}, ${r.rank}::int, ${r.xp}::int)`), sql`, `)
    await tx.execute(sql`
      update ${leagueMemberships} as m
      set final_rank = v.rank, final_xp = v.xp
      from (values ${rows}) as v(user_id, rank, xp)
      where m.user_id = v.user_id and m.week_start = ${weekStart}::date`)
  })
}

/** Groups of this learner's past weeks that ended without a result written: write them. */
async function finishPastWeeks(userId: string, now: Date): Promise<void> {
  const current = leagueWeekStart(now)
  const open = await db
    .select({ groupId: leagueMemberships.groupId, weekStart: leagueMemberships.weekStart })
    .from(leagueMemberships)
    .where(and(
      eq(leagueMemberships.userId, userId),
      lt(leagueMemberships.weekStart, current),
      isNull(leagueMemberships.finalRank)
    ))
  for (const g of open)
    await finishGroup(g.groupId, g.weekStart)
}

/**
 * The tier a learner starts a week at: where last week's finish sent them.
 * A week sat out leaves the tier as it was; nobody is ever in a league they
 * did not study for.
 */
async function startingTier(userId: string, weekStart: string): Promise<number> {
  const [last] = await db
    .select({ weekStart: leagueMemberships.weekStart, tier: leagueMemberships.tier, finalRank: leagueMemberships.finalRank, groupId: leagueMemberships.groupId })
    .from(leagueMemberships)
    .where(and(eq(leagueMemberships.userId, userId), lt(leagueMemberships.weekStart, weekStart)))
    .orderBy(desc(leagueMemberships.weekStart))
    .limit(1)
  if (!last)
    return 0
  if (last.finalRank === null || last.weekStart !== previousLeagueWeek(weekStart))
    return last.tier
  return leagueOutcome(last.finalRank, await finishedGroupSize(last.groupId), last.tier).tier
}

/**
 * Put the learner into this week's league, if they have earned XP this week
 * and are not in one yet. Cheap when they already are: one primary-key read.
 *
 * Groups fill in order: the first group at this tier with room, or a new one.
 * The choice is made under a lock per week and tier, so two learners joining
 * at once cannot both take the last place in a group.
 */
export async function joinLeague(userId: string, now = new Date()): Promise<boolean> {
  const weekStart = leagueWeekStart(now)
  // Runs after every answer batch, so the usual answers (already in, or
  // opted out) cost one round trip.
  const { rows: [state] } = await db.execute<{ joined: boolean, enabled: boolean | null }>(sql`
    select
      exists(select 1 from ${leagueMemberships} where user_id = ${userId} and week_start = ${weekStart}::date) as joined,
      (select leagues_enabled from ${userSettings} where user_id = ${userId}) as enabled`)
  if (state?.joined)
    return true
  if (state?.enabled === false)
    return false

  const [earned] = await db
    .select({ one: sql<number>`1` })
    .from(xpEvents)
    .where(and(
      eq(xpEvents.userId, userId),
      gte(xpEvents.createdAt, new Date(`${weekStart}T00:00:00Z`)),
      lt(xpEvents.createdAt, leagueWeekEnd(weekStart)),
      sql`${xpEvents.amount} > 0`
    ))
    .limit(1)
  if (!earned)
    return false

  await finishPastWeeks(userId, now)
  const tier = await startingTier(userId, weekStart)

  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`league:${weekStart}:${tier}`}))`)
    // Groups fill one at a time, so only the newest can have room: look at
    // that one rather than counting every group at the tier.
    const [newest] = await tx
      .select({ groupId: leagueMemberships.groupId })
      .from(leagueMemberships)
      .where(and(eq(leagueMemberships.weekStart, weekStart), eq(leagueMemberships.tier, tier)))
      .orderBy(desc(leagueMemberships.joinedAt))
      .limit(1)
    let groupId = newest?.groupId ?? null
    if (groupId) {
      const [size] = await tx
        .select({ n: sql<number>`count(*)`.mapWith(Number) })
        .from(leagueMemberships)
        .where(eq(leagueMemberships.groupId, groupId))
      if ((size?.n ?? 0) >= LEAGUE_GROUP_SIZE)
        groupId = null
    }
    await tx
      .insert(leagueMemberships)
      .values({ userId, weekStart, tier, groupId: groupId ?? `${weekStart}:${tier}:${randomUUID()}`, joinedAt: now })
      .onConflictDoNothing()
  })
  return true
}

/**
 * This week's league as the learner sees it.
 *
 * Asking also does two writes, both idempotent: it joins the learner if they
 * have earned XP this week but the join after it did not happen (it failed,
 * or the XP came from before leagues existed), and it writes down any of
 * their past weeks that ended without a result. Either failing is logged and
 * the page is still served from what is there.
 */
export async function getLeague(userId: string, now = new Date()): Promise<LeagueView> {
  const weekStart = leagueWeekStart(now)
  const previousWeek = previousLeagueWeek(weekStart)
  const enabled = await leaguesEnabled(userId)
  try {
    if (enabled)
      await joinLeague(userId, now)
    await finishPastWeeks(userId, now)
  } catch (err) {
    pino.error({ err, userId }, '[leagues] join or finish failed; serving the league as it stands')
  }

  const [weeks, [stats]] = await Promise.all([
    db
      .select({ weekStart: leagueMemberships.weekStart, tier: leagueMemberships.tier, groupId: leagueMemberships.groupId, finalRank: leagueMemberships.finalRank, finalXp: leagueMemberships.finalXp })
      .from(leagueMemberships)
      .where(and(eq(leagueMemberships.userId, userId), inArray(leagueMemberships.weekStart, [weekStart, previousWeek]))),
    db
      .select({
        topThree: sql<number>`count(*) filter (where ${leagueMemberships.finalRank} <= 3)`.mapWith(Number),
        bestTier: sql<number>`coalesce(max(${leagueMemberships.tier}), 0)`.mapWith(Number)
      })
      .from(leagueMemberships)
      .where(eq(leagueMemberships.userId, userId))
  ])
  const current = weeks.find(m => m.weekStart === weekStart) ?? null
  const previous = weeks.find(m => m.weekStart === previousWeek) ?? null

  let lastWeek: LeagueView['lastWeek'] = null
  if (previous?.finalRank != null) {
    lastWeek = {
      tier: previous.tier,
      rank: previous.finalRank,
      xp: previous.finalXp ?? 0,
      outcome: leagueOutcome(previous.finalRank, await finishedGroupSize(previous.groupId), previous.tier).outcome
    }
  }

  const ranked = current && enabled ? await standingsOf(current.groupId, weekStart) : null
  const tier = current?.tier ?? await startingTier(userId, weekStart)

  return {
    enabled,
    weekStart,
    endsAt: leagueWeekEnd(weekStart).toISOString(),
    tier,
    standings: ranked?.map(r => ({
      rank: r.rank,
      name: leagueName(r.displayName, r.accountName),
      xp: r.xp,
      isMe: r.userId === userId,
      hue: leagueHue(r.userId)
    })) ?? null,
    promote: tier < LEAGUE_TIERS.length - 1 ? promoteCount(ranked?.length ?? 0) : 0,
    demote: tier > 0 ? demoteCount(ranked?.length ?? 0) : 0,
    lastWeek,
    topThreeFinishes: stats?.topThree ?? 0,
    bestTier: Math.max(stats?.bestTier ?? 0, tier)
  }
}

/** Leave this week's group: what turning leagues off does at once, rather than next week. */
export async function leaveLeague(userId: string, now = new Date()): Promise<void> {
  await db
    .delete(leagueMemberships)
    .where(and(eq(leagueMemberships.userId, userId), eq(leagueMemberships.weekStart, leagueWeekStart(now))))
}
