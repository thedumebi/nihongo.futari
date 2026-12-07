import { z } from '@hono/zod-openapi'

import type { leagueMemberships } from '@/db/schema/leagues.js'

/** One learner's place in one week's league, as stored. */
export type LeagueMembership = typeof leagueMemberships.$inferSelect

/** One row of a league's table: a learner, their XP this week, and where that puts them. */
export const leagueStandingSchema = z.object({
  rank: z.number().int(),
  /** What other learners see: a chosen display name, or the first name. */
  name: z.string(),
  xp: z.number().int(),
  isMe: z.boolean(),
  /** A stable colour index for the avatar circle. */
  hue: z.number().int()
}).openapi('LeagueStanding')

export type LeagueStanding = z.infer<typeof leagueStandingSchema>

export const leagueViewSchema = z.object({
  /** False when the learner has turned leagues off in Settings. */
  enabled: z.boolean(),
  /** Sunday this week, UTC, and the moment the week ends. */
  weekStart: z.string(),
  endsAt: z.string(),
  /** The tier the learner is in this week, or will join at. */
  tier: z.number().int(),
  /** This week's table, or null until the learner's first XP of the week. */
  standings: z.array(leagueStandingSchema).nullable(),
  /** How many at the top move up, and at the bottom drop down, in this group. */
  promote: z.number().int(),
  demote: z.number().int(),
  /** How last week ended, if the learner was in a league. */
  lastWeek: z.object({
    tier: z.number().int(),
    rank: z.number().int(),
    xp: z.number().int(),
    /** Where it moved them: up, down, or the same tier. */
    outcome: z.enum(['up', 'down', 'stay'])
  }).nullable(),
  /** Weeks finished in the top three, ever. */
  topThreeFinishes: z.number().int(),
  /** The highest tier ever reached. */
  bestTier: z.number().int()
}).openapi('LeagueView')

export type LeagueView = z.infer<typeof leagueViewSchema>
