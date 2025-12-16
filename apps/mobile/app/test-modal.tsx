import { router } from 'expo-router'
import { Button } from 'heroui-native'
import { Text, View } from 'react-native'

const TestModalScreen = () => {
  return (
    <View className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">FormSheet Modal</Text>
      <Text className="text-muted mb-8">
        This modal uses presentation: 'formSheet' which should scale the parent.
      </Text>

      <Button onPress={() => router.back()}>
        <Text className="text-background">Close</Text>
      </Button>
    </View>
  )
}

export default TestModalScreen
