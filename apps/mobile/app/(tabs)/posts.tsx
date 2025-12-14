import { createId } from '@paralleldrive/cuid2'
import { useLiveQuery } from '@tanstack/react-db'
import { Button } from 'heroui-native'
import { FlatList, Text, View } from 'react-native'
import { postsCollection } from '@/collections/posts-collection'

export default function PostsScreen() {
  const posts = useLiveQuery((q) => q.from({ posts: postsCollection }))

  const nextPostNumber = posts.data.length + 1

  return (
    <View className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">
        Posts ({posts?.data.length ?? 0})
      </Text>

      <FlatList
        data={posts?.data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ flexGrow: 1 }}
        renderItem={({ item }) => (
          <View className="bg-surface p-4 rounded-xl mb-3">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-lg font-semibold text-foreground flex-1 mr-2">
                {item.title}
              </Text>
              <Button size="sm" variant="danger" onPress={() => postsCollection.delete(item.id)}>
                Delete
              </Button>
            </View>
            <Text className="text-sm text-muted mb-2">{item.content}</Text>
            <Text className="text-xs text-muted">
              {new Date(item.created_at).toLocaleDateString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center">
            <Text className="text-muted text-center">No posts yet</Text>
          </View>
        }
      />

      <Button
        className="mt-4"
        onPress={() => {
          postsCollection.insert({
            id: createId(),
            title: `Test ${nextPostNumber}`,
            content: `Test ${nextPostNumber} content`,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
        }}
      >
        Create Post
      </Button>
    </View>
  )
}
