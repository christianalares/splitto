import '@/global.css'

import { ConvexAuthProvider } from '@convex-dev/auth/react'
import { ConvexQueryClient } from '@convex-dev/react-query'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConvexReactClient } from 'convex/react'
import * as SecureStore from 'expo-secure-store'
import { HeroUINativeProvider } from 'heroui-native'
import { useEffect } from 'react'
import { Platform, Text, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Uniwind } from 'uniwind'
import { AppShell } from '@/components/app-shell'

import 'react-native-random-uuid'
import 'react-native-reanimated'

export const unstable_settings = {
  initialRouteName: 'index',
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
            <AppShell />
          </QueryClientProvider>
        </ConvexAuthProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  )
}
