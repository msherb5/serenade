import { eq } from 'drizzle-orm'
import { randomUUID } from 'node:crypto'
import { db } from '../../db/index.js'
import { videos } from '../../db/schema/index.js'
import { getPublicUrl, getUploadUrl, thumbnailKey, videoKey } from '../../lib/r2.js'

interface UploadRequest {
  artistId: string
  showId?: string
  title: string
  description?: string
  duration: number
  contentType: string
  thumbnailContentType: string
  sizeBytes: number
}

export const videosService = {
  async createUploadUrl(req: UploadRequest) {
    const videoId = randomUUID()
    const vKey = videoKey(req.artistId, videoId)
    const tKey = thumbnailKey(req.artistId, videoId)

    const [videoUploadUrl, thumbnailUploadUrl] = await Promise.all([
      getUploadUrl(vKey, req.contentType),
      getUploadUrl(tKey, req.thumbnailContentType),
    ])

    const [video] = await db
      .insert(videos)
      .values({
        id: videoId,
        artistId: req.artistId,
        showId: req.showId ?? null,
        title: req.title,
        description: req.description ?? null,
        r2Key: vKey,
        r2ThumbnailKey: tKey,
        playbackUrl: getPublicUrl(vKey),
        thumbnailUrl: getPublicUrl(tKey),
        duration: req.duration,
        sizeBytes: req.sizeBytes,
        status: 'processing',
      })
      .returning()

    return { video, videoUploadUrl, thumbnailUploadUrl }
  },

  async confirmUpload(videoId: string) {
    const [video] = await db
      .update(videos)
      .set({ status: 'ready' })
      .where(eq(videos.id, videoId))
      .returning()
    return video
  },

  async getArtistVideos(artistId: string) {
    return db
      .select()
      .from(videos)
      .where(eq(videos.artistId, artistId) && eq(videos.status, 'ready'))
      .orderBy(videos.createdAt)
  },
}
