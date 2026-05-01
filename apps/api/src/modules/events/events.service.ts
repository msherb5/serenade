import { and, asc, eq, gte, lte, sql } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { artists, shows, venues } from '../../db/schema/index.js'
import { CACHE_TTL, redis } from '../../lib/redis.js'

interface ShowFilters {
  city?: string
  radiusKm?: number
  latitude?: number
  longitude?: number
  dateFrom?: string
  dateTo?: string
  priceMax?: number
  limit: number
}

export const eventsService = {
  async getShows(filters: ShowFilters) {
    // Geo radius query — PostGIS ST_DWithin requires the extension enabled in Supabase (it is by default)
    if (filters.latitude !== undefined && filters.longitude !== undefined && filters.radiusKm) {
      return db.execute(sql`
        SELECT s.*, row_to_json(v.*) AS venue, row_to_json(a.*) AS artist
        FROM shows s
        JOIN venues v ON v.id = s.venue_id
        JOIN artists a ON a.id = s.artist_id
        WHERE s.status != 'cancelled'
          AND ST_DWithin(
            ST_MakePoint(v.longitude::float, v.latitude::float)::geography,
            ST_MakePoint(${filters.longitude}, ${filters.latitude})::geography,
            ${filters.radiusKm * 1000}
          )
          ${filters.dateFrom ? sql`AND s.date >= ${new Date(filters.dateFrom)}` : sql``}
          ${filters.dateTo ? sql`AND s.date <= ${new Date(filters.dateTo)}` : sql``}
          ${filters.priceMax ? sql`AND s.price_min <= ${filters.priceMax * 100}` : sql``}
        ORDER BY s.date ASC
        LIMIT ${filters.limit}
      `)
    }

    const conditions = [sql`${shows.status} != 'cancelled'`]
    if (filters.city) conditions.push(eq(venues.city, filters.city))
    if (filters.dateFrom) conditions.push(gte(shows.date, new Date(filters.dateFrom)))
    if (filters.dateTo) conditions.push(lte(shows.date, new Date(filters.dateTo)))
    if (filters.priceMax) conditions.push(lte(shows.priceMin, filters.priceMax * 100))

    return db
      .select({ show: shows, venue: venues, artist: artists })
      .from(shows)
      .innerJoin(venues, eq(shows.venueId, venues.id))
      .innerJoin(artists, eq(shows.artistId, artists.id))
      .where(and(...conditions))
      .orderBy(asc(shows.date))
      .limit(filters.limit)
  },

  async getShow(id: string) {
    const cacheKey = `show:${id}`
    const cached = await redis.get(cacheKey)
    if (cached) return cached

    const [result] = await db
      .select({ show: shows, venue: venues, artist: artists })
      .from(shows)
      .innerJoin(venues, eq(shows.venueId, venues.id))
      .innerJoin(artists, eq(shows.artistId, artists.id))
      .where(eq(shows.id, id))

    if (result) await redis.setex(cacheKey, CACHE_TTL.SHOW, JSON.stringify(result))
    return result ?? null
  },

  async getArtist(id: string) {
    const cacheKey = `artist:${id}`
    const cached = await redis.get(cacheKey)
    if (cached) return cached

    const [result] = await db.select().from(artists).where(eq(artists.id, id))
    if (result) await redis.setex(cacheKey, CACHE_TTL.ARTIST, JSON.stringify(result))
    return result ?? null
  },
}
