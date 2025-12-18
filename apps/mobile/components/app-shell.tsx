import { useConvexAuth } from 'convex/react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Text, View } from 'react-native'
import { useUniwind } from 'uniwind'

import 'react-native-random-uuid'
import 'react-native-reanimated'
import { Button, useThemeColor } from 'heroui-native'

export const AppShell = () => {
  const { theme } = useUniwind()
  const { isAuthenticated, isLoading } = useConvexAuth()
  const backgroundColor = useThemeColor('background')
  const foregroundColor = useThemeColor('foreground')

  // Don't render navigation until we know auth state
  // if (isLoading) {
  //   return (
  //     <View className="flex-1 items-center justify-center bg-background">
  //       {/* You can add a spinner or splash screen here */}
  //     </View>
  //   )
  // }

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
          name="groups/[groupId]"
          options={{
            headerShown: true,
            headerTransparent: true,
            headerTitle: '',
            headerBackTitle: 'Back',
            headerBackButtonDisplayMode: 'minimal',
            headerRight: () => <Button>+</Button>,
            // headerTintColor: 'white',
            // headerBlurEffect: 'dark',
          }}
        />
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </View>
  )
}
