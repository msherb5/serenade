import type { FastifyInstance } from 'fastify'
import { ticketsService } from './tickets.service.js'

export async function ticketsRoutes(fastify: FastifyInstance) {
  fastify.get('/show/:showId', async (request) => {
    const { showId } = request.params as { showId: string }
    return ticketsService.getListingsForShow(showId)
  })
}
