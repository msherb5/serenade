import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { usersService } from './users.service.js'

const createUserSchema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-z0-9_]+$/),
  displayName: z.string().min(1).max(50),
})

export async function usersRoutes(fastify: FastifyInstance) {
  fastify.post('/', { preHandler: [fastify.authenticate] }, async (request) => {
    const body = createUserSchema.parse(request.body)
    return usersService.createUser({ ...body, id: request.user.sub, email: request.user.email })
  })

  fastify.get('/me', { preHandler: [fastify.authenticate] }, async (request) => {
    return usersService.getUser(request.user.sub)
  })

  fastify.get('/:username', async (request) => {
    const { username } = request.params as { username: string }
    return usersService.getUserByUsername(username)
  })
}
