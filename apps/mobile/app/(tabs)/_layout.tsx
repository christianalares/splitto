import { useQuery } from '@tanstack/react-query'
import { Tabs } from 'expo-router'
import { useThemeColor } from 'heroui-native'
import { Pressable, Text } from 'react-native'
import { useUniwind } from 'uniwind'
import { HapticTab } from '@/components/haptic-tab'
import { IconSymbol } from '@/components/ui/icon-symbol'
import { useAuth } from '@/context/auth-context'
import { queryKeys } from '@/query-keys'

export default function TabLayout() {
  const { theme } = useUniwind()
  const accentColor = useThemeColor('accent')
  const mutedColor = useThemeColor('muted')
  const backgroundColor = useThemeColor('background')
  const foregroundColor = useThemeColor('foreground')
  const { signOut } = useAuth()

  // Prefetch posts
  useQuery(queryKeys.posts.get())

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: accentColor,
        tabBarInactiveTintColor: mutedColor,
        tabBarStyle: {
          backgroundColor,
          borderTopColor: theme === 'dark' ? '#333' : '#e5e5e5',
        },
        headerStyle: {
          backgroundColor,
        },
        headerTintColor: foregroundColor,
        headerShown: true,
        tabBarButton: HapticTab,
        headerRight: () => (
          <Pressable onPress={signOut} className="mr-4">
            <Text className="text-accent">Sign Out</Text>
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Groups',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.3.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="bell.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="gearshape.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="posts"
        options={{
          title: 'Posts',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="doc.text.fill" color={color} />,
        }}
      />
    </Tabs>
  )
}
