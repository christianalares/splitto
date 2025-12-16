import '@/global.css'

import { ConvexAuthProvider } from '@convex-dev/auth/react'
import { ConvexQueryClient } from '@convex-dev/react-query'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConvexReactClient, useConvexAuth } from 'convex/react'
import { Stack } from 'expo-router'
import * as SecureStore from 'expo-secure-store'
import { StatusBar } from 'expo-status-bar'
import { HeroUINativeProvider } from 'heroui-native'
import { useEffect } from 'react'
import { Platform, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import 'react-native-random-uuid'
import 'react-native-reanimated'
import { Uniwind, useUniwind } from 'uniwind'

export const unstable_settings = {
  initialRouteName: 'index',
}

function RootRouter() {
  const { theme } = useUniwind()
  const { isAuthenticated, isLoading } = useConvexAuth()

  // Don't render navigation until we know auth state
  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        {/* You can add a spinner or splash screen here */}
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>

        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="index" />
        </Stack.Protected>

        <Stack.Screen
          name="test-modal"
          options={{
            presentation: 'formSheet',
            headerShown: false,
            sheetGrabberVisible: true,
            sheetAllowedDetents: [0.5, 1.0],
            sheetCornerRadius: 24,
          }}
        />
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </View>
  )
}

const secureStorage = {
  getItem: SecureStore.getItemAsync,
  setItem: SecureStore.setItemAsync,
  removeItem: SecureStore.deleteItemAsync,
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
        <ConvexAuthProvider
          client={convex}
          storage={Platform.OS === 'android' || Platform.OS === 'ios' ? secureStorage : undefined}
        >
          <QueryClientProvider client={queryClient}>
            <RootRouter />
          </QueryClientProvider>
        </ConvexAuthProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  )
}
