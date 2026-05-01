import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { videosService } from './videos.service.js'

const uploadRequestSchema = z.object({
  artistId: z.string().uuid(),
  showId: z.string().uuid().optional(),
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  duration: z.number().int().min(1).max(90), // 90s max — enforced here and in mobile
  contentType: z.enum(['video/mp4', 'video/quicktime']),
  thumbnailContentType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  sizeBytes: z.number().int().max(500_000_000), // 500MB hard cap
})

export async function videosRoutes(fastify: FastifyInstance) {
  // Returns a presigned R2 URL; client uploads directly — never touches our server
  fastify.post('/upload-url', { preHandler: [fastify.authenticate] }, async (request) => {
    const body = uploadRequestSchema.parse(request.body)
    return videosService.createUploadUrl(body)
  })

  // Called after client finishes the direct upload to R2
  fastify.post('/:id/confirm', { preHandler: [fastify.authenticate] }, async (request) => {
    const { id } = request.params as { id: string }
    return videosService.confirmUpload(id)
  })

  fastify.get('/artist/:artistId', async (request) => {
    const { artistId } = request.params as { artistId: string }
    return videosService.getArtistVideos(artistId)
  })
}
