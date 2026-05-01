import Fastify from 'fastify'
import { config } from './config.js'
import corsPlugin from './plugins/cors.js'
import authPlugin from './plugins/auth.js'
import { feedRoutes } from './modules/feed/feed.routes.js'
import { eventsRoutes } from './modules/events/events.routes.js'
import { videosRoutes } from './modules/videos/videos.routes.js'
import { ticketsRoutes } from './modules/tickets/tickets.routes.js'
import { usersRoutes } from './modules/users/users.routes.js'
import { socialRoutes } from './modules/social/social.routes.js'

const server = Fastify({
  logger: config.NODE_ENV !== 'test',
})

await server.register(corsPlugin)
await server.register(authPlugin)

await server.register(feedRoutes, { prefix: '/feed' })
await server.register(eventsRoutes, { prefix: '/events' })
await server.register(videosRoutes, { prefix: '/videos' })
await server.register(ticketsRoutes, { prefix: '/tickets' })
await server.register(usersRoutes, { prefix: '/users' })
await server.register(socialRoutes, { prefix: '/social' })

server.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }))

try {
  await server.listen({ port: config.PORT, host: '0.0.0.0' })
} catch (err) {
  server.log.error(err)
  process.exit(1)
}
