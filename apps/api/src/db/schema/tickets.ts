import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import { shows } from './shows.ts'

export const ticketListings = pgTable('ticket_listings', {
  id: uuid('id').primaryKey().defaultRandom(),
  showId: uuid('show_id')
    .references(() => shows.id, { onDelete: 'cascade' })
    .notNull(),
  source: text('source', { enum: ['ticketmaster', 'seatgeek', 'stubhub'] }).notNull(),
  externalId: text('external_id'),
  section: text('section'),
  row: text('row'),
  price: integer('price').notNull(), // cents
  currency: text('currency').default('USD').notNull(),
  quantity: integer('quantity'),
  purchaseUrl: text('purchase_url').notNull(),
  cachedAt: timestamp('cached_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at').notNull(), // 30-min TTL, refreshed by background job
})

export const ticketListingsRelations = relations(ticketListings, ({ one }) => ({
  show: one(shows, { fields: [ticketListings.showId], references: [shows.id] }),
}))

export type TicketListing = typeof ticketListings.$inferSelect
export type NewTicketListing = typeof ticketListings.$inferInsert
