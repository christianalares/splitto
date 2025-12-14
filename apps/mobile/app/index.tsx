import { useRouter } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { useAuth } from '@/context/auth-context'

export default function LandingScreen() {
  const router = useRouter()
  const { signIn } = useAuth()

  const handleSignIn = () => {
    signIn()
    router.replace('/(tabs)')
  }

  return (
    <View className="flex-1 bg-background justify-center items-center p-4">
      <Text className="text-3xl font-bold text-foreground mb-8">Welcome</Text>

      <View className="w-full gap-4">
        <Pressable className="bg-accent p-4 rounded-lg" onPress={handleSignIn}>
          <Text className="text-white text-center font-semibold">Sign In</Text>
        </Pressable>

        <Pressable className="border border-accent p-4 rounded-lg" onPress={handleSignIn}>
          <Text className="text-accent text-center font-semibold">Sign Up</Text>
        </Pressable>
      </View>
    </View>
  )
}
