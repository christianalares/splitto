import { Avatar, Card, Chip, cn, PressableFeedback } from 'heroui-native'
import { Image, View } from 'react-native'
import type { QueryResults } from '@/query-keys'
import { Icon } from './ui/icon'

type GroupCardProps = {
  group: QueryResults['groups']['get'][number]
  index: number
}

export const GroupCard = ({ group, index }: GroupCardProps) => {
  const isPlus = index % 2 === 0

  return (
    <PressableFeedback className="flex-1 rounded-3xl">
      <Card className="flex-1">
        <View className="gap-4">
          <Card.Header>
            <View className="flex flex-row items-center gap-4">
              <Image
                source={{
                  uri:
                    group.imageUrl ??
                    'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg',
                }}
                className="size-12 rounded-xl"
              />

              <Card.Title>{group.name}</Card.Title>
            </View>
          </Card.Header>

          <Card.Footer className="flex-row items-center gap-2">
            <View className="flex flex-row justify-between flex-1 items-center">
              <View className="flex-row">
                {[
                  {
                    id: 1,
                    image: 'https://img.heroui.chat/image/avatar?w=400&h=400&u=3',
                    name: 'John Doe',
                  },
                  {
                    id: 2,
                    image: 'https://img.heroui.chat/image/avatar?w=400&h=400&u=5',
                    name: 'Kate Wilson',
                  },
                  {
                    id: 3,
                    image: 'https://img.heroui.chat/image/avatar?w=400&h=400&u=20',
                    name: 'Emily Chen',
                  },
                  {
                    id: 4,
                    image: 'https://img.heroui.chat/image/avatar?w=400&h=400&u=23',
                    name: 'Michael Brown',
                  },
                ].map((user, index) => (
                  <Avatar
                    key={user.id}
                    className={cn('border-background border-2 size-8', index !== 0 && '-ml-2')}
                    alt={user.name}
                  >
                    <Avatar.Image source={{ uri: user.image }} />
                    <Avatar.Fallback
                      classNames={{
                        container: 'bg-warning',
                        text: 'text-warning-foreground',
                      }}
                    >
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </Avatar.Fallback>
                  </Avatar>
                ))}
              </View>

              <View>
                <Chip variant="soft" color={isPlus ? 'success' : 'danger'}>
                  {/* <Icon
                    name={isPlus ? 'tendingUp' : 'tendingDown'}
                    size={16}
                    className={isPlus ? 'text-success' : 'text-danger'}
                  /> */}
                  <Chip.Label>
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0,
                    }).format(isPlus ? 127 : -248)}
                  </Chip.Label>
                </Chip>
              </View>
            </View>
          </Card.Footer>
        </View>
      </Card>
    </PressableFeedback>
  )
}
