import { Text, View } from 'react-native'

export default function GroupsScreen() {
  return (
    <View className="flex-1 bg-background justify-center items-center p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">Groups</Text>
      <Text className="text-muted text-center">Your groups will appear here.</Text>
    </View>
  )
}
