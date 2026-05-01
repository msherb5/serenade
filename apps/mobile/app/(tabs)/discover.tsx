import { useState } from 'react'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useShows } from '../../src/hooks/useShows'
import { useFilterStore } from '../../src/store/filterStore'
import type { Show } from '@serenade/shared'

export default function DiscoverScreen() {
  const [city, setCity] = useState('')
  const filters = useFilterStore((s) => s.filters)
  const setFilters = useFilterStore((s) => s.setFilters)

  const { data: shows, isLoading } = useShows({ ...filters, city: city || undefined })

  function renderShow({ item }: { item: Show }) {
    const date = new Date(item.date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
    const price =
      item.priceMin != null ? `From $${(item.priceMin / 100).toFixed(0)}` : 'Price TBA'

    return (
      <TouchableOpacity className="bg-surface rounded-xl p-4 mb-3 mx-4">
        <Text className="text-white font-semibold text-base">{item.name}</Text>
        <Text className="text-gray-400 text-sm mt-1">{date}</Text>
        <Text className="text-brand text-sm mt-1">{price}</Text>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="px-4 pt-4 pb-2">
        <Text className="text-white text-2xl font-bold mb-4">Discover</Text>
        <TextInput
          className="bg-surface text-white rounded-xl px-4 py-3"
          placeholder="Search city..."
          placeholderTextColor="#666"
          value={city}
          onChangeText={setCity}
        />
      </View>

      {isLoading ? (
        <Text className="text-gray-500 text-center mt-8">Loading shows...</Text>
      ) : (
        <FlatList
          data={shows}
          keyExtractor={(item) => item.id}
          renderItem={renderShow}
          contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
          ListEmptyComponent={
            <Text className="text-gray-500 text-center mt-16">No shows found.</Text>
          }
        />
      )}
    </SafeAreaView>
  )
}
