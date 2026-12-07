import { HttpStatusCodes } from '@nihongo/shared/constants'

import type { AppRouteHandler } from '@/lib/types.js'

import { getLeague } from '@/services/leagues.service.js'

import type { GetRoute } from './leagues.routes.js'

export const get: AppRouteHandler<GetRoute> = async (c) => {
  const user = c.get('user')!
  return c.json(await getLeague(user.id), HttpStatusCodes.OK)
}
