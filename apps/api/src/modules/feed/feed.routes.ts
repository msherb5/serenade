import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { feedService } from './feed.service.js'

const querySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(20).default(10),
})

export async function feedRoutes(fastify: FastifyInstance) {
  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request) => {
    const query = querySchema.parse(request.query)
    const userId = request.user.sub
    return feedService.getFeed(userId, query)
  })
}
