import '@/global.css'

import { ConvexQueryClient } from '@convex-dev/react-query'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { HeroUINativeProvider } from 'heroui-native'
import { useEffect } from 'react'
import { View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Uniwind, useUniwind } from 'uniwind'
import 'react-native-random-uuid'
import 'react-native-reanimated'

import { AuthProvider, useAuth } from '@/context/auth-context'

export const unstable_settings = {
  initialRouteName: 'index',
}

function RootRouter() {
  const { theme } = useUniwind()
  const { isLoggedIn } = useAuth()

  return (
    <View className="flex-1 bg-background">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="index" />
        </Stack.Protected>
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </View>
  )
}

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
})

const convexQueryClient = new ConvexQueryClient(convex)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryKeyHashFn: convexQueryClient.hashFn(),
      queryFn: convexQueryClient.queryFn(),
    },
  },
})
convexQueryClient.connect(queryClient)

export default function RootLayout() {
  useEffect(() => {
    Uniwind.setTheme('system')
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <ConvexProvider client={convex}>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <RootRouter />
            </AuthProvider>
          </QueryClientProvider>
        </ConvexProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  )
}
