import { and, eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { savedShows, shows, userFollows, artists, venues } from '../../db/schema/index.js'

export const socialService = {
  async followArtist(userId: string, artistId: string) {
    await db.insert(userFollows).values({ userId, artistId }).onConflictDoNothing()
    return { following: true }
  },

  async unfollowArtist(userId: string, artistId: string) {
    await db
      .delete(userFollows)
      .where(and(eq(userFollows.userId, userId), eq(userFollows.artistId, artistId)))
    return { following: false }
  },

  async saveShow(userId: string, showId: string) {
    await db.insert(savedShows).values({ userId, showId }).onConflictDoNothing()
    return { saved: true }
  },

  async unsaveShow(userId: string, showId: string) {
    await db
      .delete(savedShows)
      .where(and(eq(savedShows.userId, userId), eq(savedShows.showId, showId)))
    return { saved: false }
  },

  async getSavedShows(userId: string) {
    return db
      .select({ show: shows, venue: venues, artist: artists })
      .from(savedShows)
      .innerJoin(shows, eq(savedShows.showId, shows.id))
      .innerJoin(venues, eq(shows.venueId, venues.id))
      .innerJoin(artists, eq(shows.artistId, artists.id))
      .where(eq(savedShows.userId, userId))
      .orderBy(shows.date)
  },

  async getFollowing(userId: string) {
    return db
      .select({ artist: artists })
      .from(userFollows)
      .innerJoin(artists, eq(userFollows.artistId, artists.id))
      .where(eq(userFollows.userId, userId))
  },
}
