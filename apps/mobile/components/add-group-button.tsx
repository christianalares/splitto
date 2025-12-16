import { router } from 'expo-router'
import { Button } from 'heroui-native'
import { View } from 'react-native'
import { Icon } from './ui/icon'

export const AddGroupButton = () => {
  return (
    <View className="flex-row gap-2 mr-4">
      <Button isIconOnly size="sm" onPress={() => router.push('/(tabs)/(groups)/create-group')}>
        <Icon name="plus" size={16} className="text-background" />
      </Button>
    </View>
  )
}
