import { Hono } from 'hono'
import { tetrisRoute } from './games/tetris/route'
import { healthRoute } from './routes/health'
import { staticRoute } from './routes/static'

// The Tetris group is mounted before the static group: the static catch-all
// answers every GET the SPA fallback does not claim, so a group registered after
// it would never see its own path.
export const app = new Hono()
  .route('/api', healthRoute)
  .route('/', tetrisRoute)
  .route('/', staticRoute)
