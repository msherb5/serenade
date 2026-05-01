import { Redis } from '@upstash/redis'
import { config } from '../config.js'

export const redis = new Redis({
  url: config.UPSTASH_REDIS_REST_URL,
  token: config.UPSTASH_REDIS_REST_TOKEN,
})

export const CACHE_TTL = {
  FEED: 300, // 5 min — hot feed segments
  TICKETS: 1800, // 30 min — ticket listings
  SHOW: 900, // 15 min — show detail
  ARTIST: 3600, // 1 hr — artist profile
} as const
