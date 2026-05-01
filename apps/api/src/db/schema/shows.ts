import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import { artists } from './artists.ts'
import { venues } from './venues.ts'

export const shows = pgTable('shows', {
  id: uuid('id').primaryKey().defaultRandom(),
  artistId: uuid('artist_id')
    .references(() => artists.id, { onDelete: 'cascade' })
    .notNull(),
  venueId: uuid('venue_id')
    .references(() => venues.id, { onDelete: 'restrict' })
    .notNull(),
  name: text('name').notNull(),
  date: timestamp('date').notNull(),
  doorsOpen: timestamp('doors_open'),
  priceMin: integer('price_min'), // cents
  priceMax: integer('price_max'), // cents
  status: text('status', { enum: ['announced', 'on_sale', 'sold_out', 'cancelled'] })
    .default('announced')
    .notNull(),
  ticketmasterId: text('ticketmaster_id').unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const showsRelations = relations(shows, ({ one }) => ({
  artist: one(artists, { fields: [shows.artistId], references: [artists.id] }),
  venue: one(venues, { fields: [shows.venueId], references: [venues.id] }),
}))

export type Show = typeof shows.$inferSelect
export type NewShow = typeof shows.$inferInsert
