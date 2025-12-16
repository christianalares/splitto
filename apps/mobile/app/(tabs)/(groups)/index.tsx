import { useQuery } from '@tanstack/react-query'
import { FlatList, Text, View } from 'react-native'
import { GroupCard } from '@/components/group-card'
import { QueryResults, queryKeys } from '@/query-keys'

export default function GroupsScreen() {
  const { data, isLoading } = useQuery(queryKeys.groups.get())

  const groups = data ?? []

  if (isLoading) {
    return (
      <View className="flex-1 bg-background justify-center items-center p-4">
        <Text className="text-2xl font-bold text-foreground mb-4">Groups</Text>
        <Text className="text-muted text-center">Loading groups</Text>
      </View>
    )
  }

  if (groups.length === 0) {
    return (
      <View className="flex-1 bg-background justify-center items-center p-4">
        <Text className="text-2xl font-bold text-foreground mb-4">Groups</Text>
        <Text className="text-muted text-center">Your groups will appear here.</Text>
      </View>
    )
  }

  return (
    <View className="p-4 bg-background flex-1">
      <FlatList
        data={groups}
        keyExtractor={(item) => item._id}
        contentContainerClassName="gap-4"
        renderItem={({ item, index }) => <GroupCard group={item} index={index} />}
      />
    </View>
  )
}
