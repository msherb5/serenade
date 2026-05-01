import { Share, Text, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import type { FeedItem } from '@serenade/shared'

interface Props {
  item: FeedItem
}

export function ShowOverlay({ item }: Props) {
  const qc = useQueryClient()
  const { video, artist, show, venue } = item

  const saveShow = useMutation({
    mutationFn: () => api.post(`/social/save/${show!.id}`, {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['saved-shows'] }),
  })

  async function handleShare() {
    await Share.share({
      message: show
        ? `Check out ${artist.name} at ${venue?.name} on ${new Date(show.date).toLocaleDateString()} — via Serenade`
        : `Check out ${artist.name} on Serenade`,
    })
  }

  return (
    <View className="absolute bottom-0 left-0 right-0 p-4 pb-8">
      {/* gradient-like overlay via background */}
      <View className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

      <View className="flex-row items-end justify-between">
        <View className="flex-1 mr-4">
          <Text className="text-white font-bold text-lg">{artist.name}</Text>
          <Text className="text-white text-sm opacity-90">{video.title}</Text>
          {show && venue && (
            <View className="mt-2 bg-white/10 rounded-lg px-3 py-2 self-start">
              <Text className="text-white font-semibold text-sm">{show.name}</Text>
              <Text className="text-gray-300 text-xs mt-0.5">
                {venue.name} · {venue.city}
              </Text>
              <Text className="text-brand text-xs mt-0.5">
                {new Date(show.date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
                {show.priceMin != null && ` · From $${(show.priceMin / 100).toFixed(0)}`}
              </Text>
            </View>
          )}
        </View>

        <View className="gap-4 items-center">
          {show && (
            <TouchableOpacity onPress={() => saveShow.mutate()} className="items-center">
              <Ionicons name="bookmark-outline" size={28} color="white" />
              <Text className="text-white text-xs mt-1">Save</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleShare} className="items-center">
            <Ionicons name="share-outline" size={28} color="white" />
            <Text className="text-white text-xs mt-1">Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
