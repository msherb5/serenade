import { and, desc, eq, lt } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { artists, shows, venues, videos } from '../../db/schema/index.js'
import { CACHE_TTL, redis } from '../../lib/redis.js'

interface FeedQuery {
  cursor?: string
  limit: number
}

export const feedService = {
  async getFeed(userId: string, { cursor, limit }: FeedQuery) {
    const cacheKey = `feed:${userId}:${cursor ?? 'start'}:${limit}`
    const cached = await redis.get(cacheKey)
    if (cached) return cached

    const conditions = [eq(videos.status, 'ready')]
    if (cursor) conditions.push(lt(videos.createdAt, new Date(cursor)))

    const rows = await db
      .select({ video: videos, artist: artists, show: shows, venue: venues })
      .from(videos)
      .innerJoin(artists, eq(videos.artistId, artists.id))
      .leftJoin(shows, eq(videos.showId, shows.id))
      .leftJoin(venues, eq(shows.venueId, venues.id))
      .where(and(...conditions))
      .orderBy(desc(videos.createdAt))
      .limit(limit + 1)

    const hasMore = rows.length > limit
    const items = hasMore ? rows.slice(0, limit) : rows
    const nextCursor = hasMore ? items[items.length - 1].video.createdAt.toISOString() : null

    const page = { items, nextCursor }
    await redis.setex(cacheKey, CACHE_TTL.FEED, JSON.stringify(page))
    return page
  },
}
