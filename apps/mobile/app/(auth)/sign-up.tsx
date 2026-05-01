import { useState } from 'react'
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function SignUpScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignUp() {
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) Alert.alert('Sign up failed', error.message)
    else Alert.alert('Check your email', 'We sent you a confirmation link.')
  }

  return (
    <View className="flex-1 bg-black justify-center px-8">
      <Text className="text-white text-3xl font-bold mb-2">Create account</Text>
      <Text className="text-gray-400 mb-10">Join Serenade to discover live music.</Text>

      <TextInput
        className="bg-surface text-white rounded-xl px-4 py-4 mb-4"
        placeholder="Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        className="bg-surface text-white rounded-xl px-4 py-4 mb-6"
        placeholder="Password"
        placeholderTextColor="#666"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        className="bg-brand rounded-xl py-4 items-center"
        onPress={handleSignUp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-semibold text-base">Create account</Text>
        )}
      </TouchableOpacity>
    </View>
  )
}
