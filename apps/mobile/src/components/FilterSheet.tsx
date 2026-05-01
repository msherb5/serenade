import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFilterStore } from '../store/filterStore'

interface Props {
  visible: boolean
  onClose: () => void
}

export function FilterSheet({ visible, onClose }: Props) {
  const { filters, setFilters, resetFilters } = useFilterStore()

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView className="flex-1 bg-black">
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-800">
          <TouchableOpacity onPress={resetFilters}>
            <Text className="text-gray-400">Reset</Text>
          </TouchableOpacity>
          <Text className="text-white font-semibold text-base">Filters</Text>
          <TouchableOpacity onPress={onClose}>
            <Text className="text-brand font-semibold">Done</Text>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 px-4 pt-6">
          <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Location</Text>
          <TextInput
            className="bg-surface text-white rounded-xl px-4 py-3 mb-4"
            placeholder="City"
            placeholderTextColor="#666"
            value={filters.city ?? ''}
            onChangeText={(city) => setFilters({ city: city || undefined })}
          />

          <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Max Price</Text>
          <TextInput
            className="bg-surface text-white rounded-xl px-4 py-3 mb-4"
            placeholder="e.g. 50"
            placeholderTextColor="#666"
            keyboardType="numeric"
            value={filters.priceMax != null ? String(filters.priceMax) : ''}
            onChangeText={(v) => setFilters({ priceMax: v ? Number(v) : undefined })}
          />

          <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Date From</Text>
          <TextInput
            className="bg-surface text-white rounded-xl px-4 py-3 mb-4"
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#666"
            value={filters.dateFrom ?? ''}
            onChangeText={(dateFrom) => setFilters({ dateFrom: dateFrom || undefined })}
          />

          <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Date To</Text>
          <TextInput
            className="bg-surface text-white rounded-xl px-4 py-3 mb-8"
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#666"
            value={filters.dateTo ?? ''}
            onChangeText={(dateTo) => setFilters({ dateTo: dateTo || undefined })}
          />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}
