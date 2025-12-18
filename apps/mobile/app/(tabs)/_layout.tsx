import { useQuery } from '@tanstack/react-query'
import { Tabs } from 'expo-router'
import { Label, Icon as NativeIcon, NativeTabs } from 'expo-router/unstable-native-tabs'
import { useThemeColor } from 'heroui-native'
import { useUniwind } from 'uniwind'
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

  // return (
  //   <NativeTabs>
  //     <NativeTabs.Trigger name="groups">
  //       <Label>Groups</Label>
  //       <NativeIcon sf="house" />
  //     </NativeTabs.Trigger>

  //     <NativeTabs.Trigger name="notifications">
  //       <Label>Notifications</Label>
  //       <NativeIcon sf="bell" />
  //     </NativeTabs.Trigger>

  //     <NativeTabs.Trigger name="settings">
  //       <Label>Settings</Label>
  //       <NativeIcon sf="gear" />
  //     </NativeTabs.Trigger>

  //     <NativeTabs.Trigger name="posts">
  //       <Label>Posts</Label>
  //       <NativeIcon sf="doc" />
  //     </NativeTabs.Trigger>
  //   </NativeTabs>
  // )

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: accentColor,
        tabBarInactiveTintColor: mutedColor,
        tabBarStyle: {
          backgroundColor,
          borderTopColor: theme === 'dark' ? '#333' : '#e5e5e5',
        },
        headerTintColor: foregroundColor,
        headerShown: true,
        headerStyle: { backgroundColor },
        headerTitleAlign: 'left',
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Groups',
          headerShown: false, // Nested Stack handles the header
          tabBarIcon: ({ color }) => <Icon size={20} name="users" color={color} />,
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
