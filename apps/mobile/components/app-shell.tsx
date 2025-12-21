import { useConvexAuth } from 'convex/react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { View } from 'react-native'
import { useUniwind } from 'uniwind'

import 'react-native-random-uuid'
import 'react-native-reanimated'

export const AppShell = () => {
  console.log(process.env.NODE_ENV)
  const { theme } = useUniwind()
  const { isAuthenticated, isLoading } = useConvexAuth()

  // Don't render navigation until we know auth state
  if (process.env.NODE_ENV === 'production' && isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        {/* You can add a spinner or splash screen here */}
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={process.env.NODE_ENV === 'development' ? true : isAuthenticated}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>

        <Stack.Protected guard={process.env.NODE_ENV === 'development' ? false : !isAuthenticated}>
          <Stack.Screen name="index" />
        </Stack.Protected>

        <Stack.Screen name="groups/[groupId]/index" />

        <Stack.Screen
          name="groups/create"
          options={{
            presentation: 'modal',
            headerShown: false,
            sheetGrabberVisible: true,
          }}
        />

        <Stack.Screen
          name="groups/[groupId]/create-expense"
          options={{
            presentation: 'modal',
            headerShown: false,
            sheetGrabberVisible: true,
          }}
        />
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </View>
  )
}
