import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { participantsRouter } from './module/participant/router/participants.js'
import { eventsRouter } from './module/event/router/events.js'

const app = new Hono()

app.route('/events', eventsRouter)
app.route('/participants', participantsRouter)

serve({
  fetch: app.fetch,
  port: 8000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
