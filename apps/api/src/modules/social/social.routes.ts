import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { socialService } from './social.service.js'

const artistIdSchema = z.object({ artistId: z.string().uuid() })
const showIdSchema = z.object({ showId: z.string().uuid() })

export async function socialRoutes(fastify: FastifyInstance) {
  fastify.post('/follow/:artistId', { preHandler: [fastify.authenticate] }, async (request) => {
    const { artistId } = artistIdSchema.parse(request.params)
    return socialService.followArtist(request.user.sub, artistId)
  })

  fastify.delete('/follow/:artistId', { preHandler: [fastify.authenticate] }, async (request) => {
    const { artistId } = artistIdSchema.parse(request.params)
    return socialService.unfollowArtist(request.user.sub, artistId)
  })

  fastify.post('/save/:showId', { preHandler: [fastify.authenticate] }, async (request) => {
    const { showId } = showIdSchema.parse(request.params)
    return socialService.saveShow(request.user.sub, showId)
  })

  fastify.delete('/save/:showId', { preHandler: [fastify.authenticate] }, async (request) => {
    const { showId } = showIdSchema.parse(request.params)
    return socialService.unsaveShow(request.user.sub, showId)
  })

  fastify.get('/saved-shows', { preHandler: [fastify.authenticate] }, async (request) => {
    return socialService.getSavedShows(request.user.sub)
  })

  fastify.get('/following', { preHandler: [fastify.authenticate] }, async (request) => {
    return socialService.getFollowing(request.user.sub)
  })
}
