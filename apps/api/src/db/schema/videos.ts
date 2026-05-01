import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import { artists } from './artists.ts'
import { shows } from './shows.ts'

export const videos = pgTable('videos', {
  id: uuid('id').primaryKey().defaultRandom(),
  artistId: uuid('artist_id')
    .references(() => artists.id, { onDelete: 'cascade' })
    .notNull(),
  showId: uuid('show_id').references(() => shows.id, { onDelete: 'set null' }),
  title: text('title').notNull(),
  description: text('description'),
  r2Key: text('r2_key').notNull(),
  r2ThumbnailKey: text('r2_thumbnail_key'),
  playbackUrl: text('playback_url').notNull(),
  thumbnailUrl: text('thumbnail_url'),
  duration: integer('duration').notNull(), // seconds, max 90 enforced at upload
  sizeBytes: integer('size_bytes'),
  status: text('status', { enum: ['processing', 'ready', 'rejected'] })
    .default('processing')
    .notNull(),
  viewCount: integer('view_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const videosRelations = relations(videos, ({ one }) => ({
  artist: one(artists, { fields: [videos.artistId], references: [artists.id] }),
  show: one(shows, { fields: [videos.showId], references: [shows.id] }),
}))

export type Video = typeof videos.$inferSelect
export type NewVideo = typeof videos.$inferInsert
