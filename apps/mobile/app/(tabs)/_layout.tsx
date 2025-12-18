import { useQuery } from '@tanstack/react-query'
import { Tabs } from 'expo-router'
import { useThemeColor } from 'heroui-native'
import { useUniwind } from 'uniwind'
import { AddGroupButton } from '@/components/add-group-button'
import { HapticTab } from '@/components/haptic-tab'
import { Icon } from '@/components/ui/icon'
import { queryKeys } from '@/query-keys'

export default function TabLayout() {
  const { theme } = useUniwind()
  const accentColor = useThemeColor('accent')
  const mutedColor = useThemeColor('muted')
  const backgroundColor = useThemeColor('background')
  const foregroundColor = useThemeColor('foreground')

  // Prefetch posts
  useQuery(queryKeys.posts.get())

  return (
    <Tabs
      screenOptions={{
        // tabBarActiveTintColor: accentColor,
        // tabBarInactiveTintColor: mutedColor,
        // tabBarStyle: {
        //   backgroundColor,
        //   borderTopColor: theme === 'dark' ? '#333' : '#e5e5e5',
        // },
        // headerStyle: {
        //   backgroundColor,
        //   height: 120,
        // },
        // headerTintColor: foregroundColor,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="(groups)"
        options={{
          title: 'Groups',
          headerShown: false,
          // headerTitle: 'Groups',
          // headerTitleAlign: 'left',
          tabBarIcon: ({ color }) => <Icon size={20} name="users" color={color} />,
          // headerRight: () => <AddGroupButton />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color }) => <Icon size={20} name="bell" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <Icon size={20} name="settings" color={color} />,
        }}
      />
      <Tabs.Screen
        name="posts"
        options={{
          title: 'Posts',
          tabBarIcon: ({ color }) => <Icon size={20} name="fileStack" color={color} />,
        }}
      />
    </Tabs>
  )
}
