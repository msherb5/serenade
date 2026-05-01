import { useCallback, useState } from 'react'
import { Dimensions, FlatList, View, type ViewToken } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { VideoCard } from '../../src/components/VideoCard'
import { FilterSheet } from '../../src/components/FilterSheet'
import { useFeed } from '../../src/hooks/useFeed'
import type { FeedItem } from '@serenade/shared'

const { height } = Dimensions.get('window')

export default function FeedScreen() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [filtersVisible, setFiltersVisible] = useState(false)
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useFeed()

  const items: FeedItem[] = data?.pages.flatMap((p) => p.items) ?? []

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]?.index != null) setActiveIndex(viewableItems[0].index)
    },
    []
  )

  return (
    <SafeAreaView className="flex-1 bg-black" edges={[]}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.video.id}
        renderItem={({ item, index }) => (
          <VideoCard item={item} isActive={index === activeIndex} />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        onEndReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
        onEndReachedThreshold={3}
        getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
      />
      <FilterSheet visible={filtersVisible} onClose={() => setFiltersVisible(false)} />
    </SafeAreaView>
  )
}
