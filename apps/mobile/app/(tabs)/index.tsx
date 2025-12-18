import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import { Button } from 'heroui-native'
import { FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { GroupCard } from '@/components/group-card'
import { FADE_HEIGHT, HEADER_HEIGHT, Header } from '@/components/header'
import { Icon } from '@/components/ui/icon'
import { queryKeys } from '@/query-keys'

function GroupsHeader() {
  const router = useRouter()

  return (
    <Header>
      <View className="flex-1 flex-row items-center justify-between">
        <Text
          className="text-xl font-bold text-foreground"
          onPress={() => {
            router.navigate('/groups/create')
          }}
        >
          Groups
        </Text>

        <Button
          isIconOnly
          size="sm"
          onPress={() => {
            router.navigate('/groups/create')
          }}
        >
          <Icon name="plus" className="text-white" />
        </Button>
      </View>
    </Header>
  )
}

export default function GroupsScreen() {
  const insets = useSafeAreaInsets()
  const { data, isLoading } = useQuery(queryKeys.groups.get())

  const groups = data ?? []
  const headerTotalHeight = insets.top + HEADER_HEIGHT + FADE_HEIGHT

  if (isLoading) {
    return (
      <View className="flex-1 bg-background">
        <GroupsHeader />
        <View className="flex-1 justify-center items-center p-4">
          <Text className="text-muted text-center">Loading groups</Text>
        </View>
      </View>
    )
  }

  if (groups.length === 0) {
    return (
      <View className="flex-1 bg-background">
        <GroupsHeader />
        <View className="flex-1 justify-center items-center p-4">
          <Text className="text-muted text-center">Your groups will appear here.</Text>
        </View>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <GroupsHeader />

      <FlatList
        data={groups}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{
          paddingTop: headerTotalHeight,
          paddingHorizontal: 16,
          paddingBottom: 16,
          gap: 16,
        }}
        className="flex-1"
        renderItem={({ item, index }) => <GroupCard group={item} index={index} />}
      />
    </View>
  )
}
