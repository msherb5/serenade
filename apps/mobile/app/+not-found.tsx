import { Link, Stack } from 'expo-router'
import { Text, View } from 'react-native'

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white text-lg mb-4">Screen not found.</Text>
        <Link href="/" className="text-brand">
          Go home
        </Link>
      </View>
    </>
  )
}
