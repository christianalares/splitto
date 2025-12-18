import { Stack } from 'expo-router'
import { useThemeColor } from 'heroui-native'

export default function GroupsLayout() {
  const backgroundColor = useThemeColor('background')

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Groups',
          headerShown: true,
          headerTitleAlign: 'left',
        }}
      />
      <Stack.Screen
        name="create-group"
        options={{
          title: 'Create Group',
          headerShown: false,
          presentation: 'modal',
          contentStyle: {
            backgroundColor,
          },
          sheetGrabberVisible: true,
          // sheetAllowedDetents: [0.6],
          // sheetCornerRadius: 16,
        }}
      />
    </Stack>
  )
}
