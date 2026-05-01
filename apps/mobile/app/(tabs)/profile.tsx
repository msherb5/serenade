import { Alert, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { supabase } from '../../src/lib/supabase'
import { useSession } from '../../src/hooks/useSession'

export default function ProfileScreen() {
  const { session } = useSession()

  async function handleSignOut() {
    Alert.alert('Sign out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => supabase.auth.signOut() },
    ])
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="px-4 pt-4">
        <Text className="text-white text-2xl font-bold mb-6">Profile</Text>
        <View className="bg-surface rounded-xl p-4 mb-4">
          <Text className="text-gray-400 text-sm">Signed in as</Text>
          <Text className="text-white mt-1">{session?.user.email}</Text>
        </View>
        <TouchableOpacity
          className="bg-red-900/40 border border-red-800 rounded-xl py-4 items-center"
          onPress={handleSignOut}
        >
          <Text className="text-red-400 font-semibold">Sign out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}
