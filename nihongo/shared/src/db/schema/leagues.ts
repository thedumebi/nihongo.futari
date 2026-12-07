import { date, index, integer, primaryKey, text, timestamp } from 'drizzle-orm/pg-core'

import { users } from './auth.js'
import { socialSchema } from './schemas.js'

/**
 * Weekly leagues: everyone who studied this week, ranked by the XP they earned.
 *
 * Nobody signs up. The first XP of a week (any answer, lesson or game) puts
 * the learner into a group of up to `LEAGUE_GROUP_SIZE` at their tier, and the
 * week's XP decides who moves up and who drops a tier for the next one.
 *
 * Standings are never stored as running totals: a week's XP is summed from
 * `xp_events` whenever it is read, so a replayed review or a late offline
 * sync cannot count twice. Only the result of a FINISHED week is written
 * down (`finalRank`, `finalXp`), recomputed wholesale for the whole group at
 * once, which is what the next week's tier and the "top 3 finishes" count read.
 */
export const leagueMemberships = socialSchema.table('league_memberships', {
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  /** Sunday, UTC: the week this membership is for. */
  weekStart: date('week_start').notNull(),
  /** 0 is the first tier; see LEAGUE_TIERS. */
  tier: integer('tier').notNull(),
  /** The group of learners this one is ranked against. */
  groupId: text('group_id').notNull(),
  joinedAt: timestamp('joined_at', { withTimezone: true }).notNull().defaultNow(),
  /** Where the week ended, once it has. Null while the week runs. */
  finalRank: integer('final_rank'),
  finalXp: integer('final_xp')
}, t => ({
  pk: primaryKey({ columns: [t.userId, t.weekStart] }),
  groupIdx: index('league_memberships_group_idx').on(t.groupId),
  weekTierIdx: index('league_memberships_week_tier_idx').on(t.weekStart, t.tier)
}))
