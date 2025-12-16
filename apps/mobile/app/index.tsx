import { useAuthActions } from '@convex-dev/auth/react'
import { makeRedirectUri } from 'expo-auth-session'
import { openAuthSessionAsync } from 'expo-web-browser'
import { Pressable, Text, View } from 'react-native'

const redirectTo = makeRedirectUri()

export default function LandingScreen() {
  const { signIn } = useAuthActions()

  const handleSignIn = async () => {
    const { redirect } = await signIn('google', { redirectTo })

    if (!redirect) {
      return
    }

    const result = await openAuthSessionAsync(redirect.toString(), redirectTo)

    if (result.type === 'success') {
      const code = new URL(result.url).searchParams.get('code')!

      await signIn('google', { code })
    }
  }

  return (
    <View className="flex-1 bg-background justify-center items-center p-4">
      <Text className="text-3xl font-bold text-foreground mb-8">Welcome</Text>

      <View className="w-full gap-4">
        <Pressable
          className="bg-accent p-4 rounded-lg"
          onPress={() => {
            console.log('logging ing')
            handleSignIn()
          }}
        >
          <Text className="text-white text-center font-semibold">Sign In with Google</Text>
        </Pressable>
      </View>
    </View>
  )
}
