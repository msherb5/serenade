import { Text, FlatList, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../src/lib/api'

export default function SavedScreen() {
  const { data: saved, isLoading } = useQuery({
    queryKey: ['saved-shows'],
    queryFn: () => api.get('/social/saved-shows'),
  })

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="px-4 pt-4 pb-2">
        <Text className="text-white text-2xl font-bold mb-4">Saved Shows</Text>
      </View>

      {isLoading ? (
        <Text className="text-gray-500 text-center mt-8">Loading...</Text>
      ) : (
        <FlatList
          data={saved?.items ?? []}
          keyExtractor={(item: any) => item.show.id}
          renderItem={({ item }: any) => (
            <TouchableOpacity className="bg-surface rounded-xl p-4 mb-3 mx-4">
              <Text className="text-white font-semibold">{item.show.name}</Text>
              <Text className="text-gray-400 text-sm mt-1">
                {item.artist.name} · {item.venue.city}
              </Text>
              <Text className="text-brand text-sm mt-1">
                {new Date(item.show.date).toLocaleDateString()}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text className="text-gray-500 text-center mt-16">
              No saved shows yet.{'\n'}Tap the bookmark on any show to save it.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  )
}
