import fastifyJwt from '@fastify/jwt'
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'
import { config } from '../config.js'

async function authPlugin(fastify: FastifyInstance) {
  await fastify.register(fastifyJwt, { secret: config.JWT_SECRET })

  fastify.decorate(
    'authenticate',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify()
      } catch {
        reply.code(401).send({ error: 'Unauthorized' })
      }
    }
  )
}

export default fp(authPlugin)
