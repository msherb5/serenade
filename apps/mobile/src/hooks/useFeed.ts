import { useInfiniteQuery } from '@tanstack/react-query'
import { api } from '../lib/api'
import type { FeedPage } from '@serenade/shared'

export function useFeed() {
  return useInfiniteQuery<FeedPage>({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => {
      const cursor = pageParam as string | undefined
      const qs = cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''
      return api.get<FeedPage>(`/feed${qs}`)
    },
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  })
}
