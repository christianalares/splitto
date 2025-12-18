import { Stack } from 'expo-router'
import { useThemeColor } from 'heroui-native'

export default function CreateGroupLayout() {
  const backgroundColor = useThemeColor('background')
  const foregroundColor = useThemeColor('foreground')

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Create Group',
          headerShown: true,
          headerStyle: {
            backgroundColor,
          },
          headerTitleStyle: {
            color: foregroundColor,
          },
        }}
      />
      <Stack.Screen
        name="upload-image"
        options={{
          title: 'Upload Image',
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal',
          headerStyle: {
            backgroundColor,
          },
          headerTitleStyle: {
            color: foregroundColor,
          },
        }}
      />
    </Stack>
  )
}
