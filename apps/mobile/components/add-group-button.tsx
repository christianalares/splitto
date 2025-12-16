import { Link } from 'expo-router'
import { Button } from 'heroui-native'
import { Icon } from './ui/icon'

export const AddGroupButton = () => {
  return (
    <Button isIconOnly size="sm" className="mr-4">
      <Link href="/(tabs)/index/create-group">
        <Icon name="plus" size={16} className="text-background" />
      </Link>
    </Button>
  )
}
