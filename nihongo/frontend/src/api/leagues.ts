import type { LeagueView } from '@nihongo/shared/types'

import { API_ENDPOINTS } from '@nihongo/shared/constants'

import client from './client'

/** This week's league. Asking also joins it, once there is XP this week to join with. */
export async function getLeague(): Promise<LeagueView> {
  const { data } = await client.get<LeagueView>(API_ENDPOINTS.LEAGUES.GET)
  return data
}
