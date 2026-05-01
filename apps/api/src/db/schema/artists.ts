import { boolean, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const artists = pgTable('artists', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  genres: text('genres').array().default([]).notNull(),
  bio: text('bio'),
  imageUrl: text('image_url'),
  spotifyId: text('spotify_id').unique(),
  verified: boolean('verified').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export type Artist = typeof artists.$inferSelect
export type NewArtist = typeof artists.$inferInsert
