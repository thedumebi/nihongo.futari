import { ROUTE_BASE_PATHS } from '@nihongo/shared/constants'

import { createRouter } from '@/lib/create-app.js'

import * as handlers from './leagues.handlers.js'
import * as routes from './leagues.routes.js'

const router = createRouter().basePath(ROUTE_BASE_PATHS.LEAGUES)

router.openapi(routes.get, handlers.get)

export default router
