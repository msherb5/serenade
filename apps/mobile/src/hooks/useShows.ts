import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'
import type { Show, ShowFilters } from '@serenade/shared'

export function useShows(filters: ShowFilters = {}) {
  const params = new URLSearchParams()
  if (filters.city) params.set('city', filters.city)
  if (filters.dateFrom) params.set('dateFrom', filters.dateFrom)
  if (filters.dateTo) params.set('dateTo', filters.dateTo)
  if (filters.radiusKm) params.set('radiusKm', String(filters.radiusKm))
  if (filters.latitude) params.set('latitude', String(filters.latitude))
  if (filters.longitude) params.set('longitude', String(filters.longitude))
  if (filters.priceMax) params.set('priceMax', String(filters.priceMax))

  const qs = params.toString()

  return useQuery<Show[]>({
    queryKey: ['shows', filters],
    queryFn: () => api.get<Show[]>(`/events/shows${qs ? `?${qs}` : ''}`),
  })
}
