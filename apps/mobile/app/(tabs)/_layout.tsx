import { Tabs } from 'expo-router'
import { useThemeColor } from 'heroui-native'
import { useUniwind } from 'uniwind'
import { HapticTab } from '@/components/haptic-tab'
import { Icon } from '@/components/ui/icon'

export default function TabLayout() {
  const { theme } = useUniwind()
  const accentColor = useThemeColor('accent')
  const mutedColor = useThemeColor('muted')
  const backgroundColor = useThemeColor('background')
  const foregroundColor = useThemeColor('foreground')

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
    </Tabs>
  )
}
