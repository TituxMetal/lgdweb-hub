import { websocket } from 'hono/bun'
import { MAX_MESSAGE_LENGTH } from '~/shared/tetrisProtocol'
import { app } from './index'
import { loadConfig } from './lib/config'

const config = loadConfig()

Bun.serve({
  port: config.port,
  hostname: config.host,
  fetch: app.fetch,
  // `websocket` belongs to the Bun adapter, not to the Hono application: the
  // upgrade a route declares is carried by the server the config starts.
  //
  // The frame ceiling is set here because this is where the runtime reads it: it
  // has the transport refuse an oversized frame instead of buffering it, and the
  // endpoint's own check in the message handler stays as the second line.
  websocket: { ...websocket, maxPayloadLength: MAX_MESSAGE_LENGTH }
})
