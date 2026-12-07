import { HttpStatusCodes, LEAGUE_ROUTES } from '@nihongo/shared/constants'
import { createSecuredRoute, jsonContent } from '@nihongo/shared/openapi'
import { leagueViewSchema } from '@nihongo/shared/types'

import authMiddleware from '@/middlewares/auth.js'

const tags = ['Leagues']

export const get = createSecuredRoute({
  tags,
  path: LEAGUE_ROUTES.GET,
  method: 'get',
  summary: 'This week\'s league: the learner\'s group, ranked by XP, and how last week ended',
  description: 'Not a pure read: asking joins the learner if they have earned XP this week and are not in a group yet, and writes the results of any of their past weeks that ended unrecorded. Both writes are idempotent.',
  middleware: [authMiddleware],
  responses: {
    [HttpStatusCodes.OK]: jsonContent(leagueViewSchema, 'League')
  }
})
export type GetRoute = typeof get
