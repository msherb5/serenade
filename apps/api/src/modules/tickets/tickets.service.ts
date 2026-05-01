import { and, eq, gt } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { shows, ticketListings } from '../../db/schema/index.js'
import { CACHE_TTL, redis } from '../../lib/redis.js'
import { config } from '../../config.js'

export const ticketsService = {
  async getListingsForShow(showId: string) {
    const cacheKey = `tickets:${showId}`
    const cached = await redis.get(cacheKey)
    if (cached) return cached

    const now = new Date()
    const valid = await db
      .select()
      .from(ticketListings)
      .where(and(eq(ticketListings.showId, showId), gt(ticketListings.expiresAt, now)))
      .orderBy(ticketListings.price)

    if (valid.length > 0) {
      await redis.setex(cacheKey, CACHE_TTL.TICKETS, JSON.stringify(valid))
      return valid
    }

    const fresh = await this.fetchFromTicketmaster(showId)
    await redis.setex(cacheKey, CACHE_TTL.TICKETS, JSON.stringify(fresh))
    return fresh
  },

  async fetchFromTicketmaster(showId: string) {
    const [show] = await db.select().from(shows).where(eq(shows.id, showId))
    if (!show?.ticketmasterId) return []

    const res = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events/${show.ticketmasterId}.json?apikey=${config.TICKETMASTER_API_KEY}`
    )
    if (!res.ok) return []

    const data = (await res.json()) as Record<string, unknown>
    const listings = normalizeTicketmasterResponse(showId, data)

    if (listings.length > 0) {
      const expiresAt = new Date(Date.now() + CACHE_TTL.TICKETS * 1000)
      await db
        .delete(ticketListings)
        .where(and(eq(ticketListings.showId, showId), eq(ticketListings.source, 'ticketmaster')))
      await db.insert(ticketListings).values(listings.map((l) => ({ ...l, expiresAt })))
    }

    return listings
  },
}

function normalizeTicketmasterResponse(showId: string, data: Record<string, unknown>) {
  // TODO: parse Ticketmaster price ranges and seat availability from event response
  // Reference: https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/
  return [] as Array<{
    showId: string
    source: 'ticketmaster'
    price: number
    currency: string
    purchaseUrl: string
    expiresAt: Date
  }>
}
