import { Stack } from 'expo-router'
import { useThemeColor } from 'heroui-native'

export default function CreateExpenseLayout() {
  const backgroundColor = useThemeColor('background')

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'New Expense',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="splits"
        options={{
          title: 'Split Expense',
          headerShown: false,
        }}
      />
    </Stack>
  )
}
