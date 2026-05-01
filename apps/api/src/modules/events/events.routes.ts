import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { eventsService } from './events.service.js'

const filtersSchema = z.object({
  city: z.string().optional(),
  radiusKm: z.coerce.number().optional(),
  latitude: z.coerce.number().min(-90).max(90).optional(),
  longitude: z.coerce.number().min(-180).max(180).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
  genres: z.string().optional(), // comma-separated
  priceMax: z.coerce.number().optional(), // dollars
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
})

export async function eventsRoutes(fastify: FastifyInstance) {
  fastify.get('/shows', async (request) => {
    const filters = filtersSchema.parse(request.query)
    return eventsService.getShows(filters)
  })

  fastify.get('/shows/:id', async (request) => {
    const { id } = request.params as { id: string }
    return eventsService.getShow(id)
  })

  fastify.get('/artists/:id', async (request) => {
    const { id } = request.params as { id: string }
    return eventsService.getArtist(id)
  })
}
