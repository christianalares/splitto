import { useRouter } from 'expo-router'
import { Card, cn, PressableFeedback } from 'heroui-native'
import { Image, Text, View } from 'react-native'
import type { QueryResults } from '@/query-keys'
import { BalancePopover } from './balance-popover'
import { UserAvatar } from './ui/user-avatar'

type GroupCardProps = {
  group: QueryResults['groups']['get'][number]
}

export const GroupCard = ({ group }: GroupCardProps) => {
  const router = useRouter()

  const handlePress = () => {
    router.push({
      pathname: '/groups/[groupId]',
      params: { groupId: group._id, name: group.name },
    })
  }

  return (
    <PressableFeedback className="flex-1 rounded-3xl" onPress={handlePress}>
      <Card className="flex-1">
        <View className="gap-4">
          <Card.Header>
            <View className="flex flex-row items-center gap-4">
              {group.imageUrl ? (
                <Image source={{ uri: group.imageUrl }} className="size-12 rounded-xl" />
              ) : (
                <View className="size-12 rounded-xl bg-accent-soft items-center justify-center">
                  <Text className="text-xl">❤️</Text>
                </View>
              )}

              <Card.Title>{group.name}</Card.Title>
            </View>
          </Card.Header>

          <Card.Footer className="flex-row items-center gap-2">
            <View className="flex flex-row justify-between flex-1 items-center">
              <View className="flex-row">
                {group.members.map((user, index) => (
                  <UserAvatar
                    key={user.id}
                    name={user.name}
                    image={user.image}
                    className={cn('size-8', index !== 0 && '-ml-2')}
                  />
                ))}
              </View>

              <BalancePopover groupId={group._id} />
            </View>
          </Card.Footer>
        </View>
      </Card>
    </PressableFeedback>
  )
}
