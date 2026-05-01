export interface User {
  id: string
  email: string
  username: string
  displayName: string
  avatarUrl: string | null
  bio: string | null
  createdAt: string
}

export interface Artist {
  id: string
  name: string
  slug: string
  genres: string[]
  bio: string | null
  imageUrl: string | null
  spotifyId: string | null
  verified: boolean
}

export interface Venue {
  id: string
  name: string
  slug: string
  address: string
  city: string
  state: string | null
  country: string
  postalCode: string | null
  latitude: string | null
  longitude: string | null
  imageUrl: string | null
  capacity: number | null
}

export interface Show {
  id: string
  artistId: string
  venueId: string
  name: string
  date: string
  doorsOpen: string | null
  priceMin: number | null // cents
  priceMax: number | null // cents
  status: 'announced' | 'on_sale' | 'sold_out' | 'cancelled'
  ticketmasterId: string | null
  artist?: Artist
  venue?: Venue
}

export interface Video {
  id: string
  artistId: string
  showId: string | null
  title: string
  description: string | null
  playbackUrl: string
  thumbnailUrl: string | null
  duration: number // seconds, max 90
  status: 'processing' | 'ready' | 'rejected'
  viewCount: number
  createdAt: string
}

export interface TicketListing {
  id: string
  showId: string
  source: 'ticketmaster' | 'seatgeek' | 'stubhub'
  externalId: string | null
  section: string | null
  row: string | null
  price: number // cents
  currency: string
  quantity: number | null
  purchaseUrl: string
}

export interface FeedItem {
  video: Video
  artist: Artist
  show: Show | null
  venue: Venue | null
  isFollowing: boolean
}

export interface FeedPage {
  items: FeedItem[]
  nextCursor: string | null
}

export interface ShowFilters {
  city?: string
  radiusKm?: number
  latitude?: number
  longitude?: number
  dateFrom?: string
  dateTo?: string
  genres?: string[]
  priceMax?: number // dollars
  cursor?: string
  limit?: number
}

export type ApiResponse<T> =
  | { data: T; error: null }
  | { data: null; error: { message: string; code: string } }
