import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: [
    './src/db/schema/users.ts',
    './src/db/schema/artists.ts',
    './src/db/schema/venues.ts',
    './src/db/schema/shows.ts',
    './src/db/schema/videos.ts',
    './src/db/schema/tickets.ts',
    './src/db/schema/social.ts',
  ],
  out: './src/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
