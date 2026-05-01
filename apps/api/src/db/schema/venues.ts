import { integer, numeric, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

// latitude/longitude stored as numeric; geo radius queries use PostGIS via raw SQL in eventsService
export const venues = pgTable('venues', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  address: text('address').notNull(),
  city: text('city').notNull(),
  state: text('state'),
  country: text('country').default('US').notNull(),
  postalCode: text('postal_code'),
  latitude: numeric('latitude', { precision: 10, scale: 7 }),
  longitude: numeric('longitude', { precision: 10, scale: 7 }),
  imageUrl: text('image_url'),
  capacity: integer('capacity'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type Venue = typeof venues.$inferSelect
export type NewVenue = typeof venues.$inferInsert
