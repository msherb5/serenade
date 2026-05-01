import { useEffect } from 'react'
import { Dimensions, Pressable, View } from 'react-native'
import { useVideoPlayer, VideoView } from 'expo-video'
import { ShowOverlay } from './ShowOverlay'
import type { FeedItem } from '@serenade/shared'

const { height } = Dimensions.get('window')

interface Props {
  item: FeedItem
  isActive: boolean
}

export function VideoCard({ item, isActive }: Props) {
  const player = useVideoPlayer(item.video.playbackUrl, (p) => {
    p.loop = true
  })

  useEffect(() => {
    if (isActive) {
      player.play()
    } else {
      player.pause()
    }
  }, [isActive, player])

  return (
    <View style={{ height }} className="bg-black">
      <Pressable className="absolute inset-0 z-10" onPress={() => {
        if (player.playing) player.pause()
        else player.play()
      }} />
      <VideoView
        player={player}
        style={{ flex: 1 }}
        nativeControls={false}
        contentFit="cover"
      />
      <ShowOverlay item={item} />
    </View>
  )
}
