import { Text, View } from 'react-native'

export default function NotificationsScreen() {
  return (
    <View className="flex-1 bg-background justify-center items-center p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">Notifications</Text>
      <Text className="text-muted text-center">Your notifications will appear here.</Text>
    </View>
  )
}
