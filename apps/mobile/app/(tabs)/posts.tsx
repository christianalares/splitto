import { createId } from '@paralleldrive/cuid2'
import { useLiveQuery } from '@tanstack/react-db'
import { Button } from 'heroui-native'
import { useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import { type Post, postsCollection } from '@/collections/posts-collection'

type PostProps = {
  post: Post
  isPending: boolean
}

const PostCard = ({ post, isPending }: PostProps) => {
  return (
    <View className="bg-surface p-4 rounded-xl mb-3">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-lg font-semibold text-foreground flex-1 mr-2">{post.title}</Text>
        <Button
          size="sm"
          variant="danger"
          onPress={() => postsCollection.delete(post.id)}
          isDisabled={isPending}
        >
          Delete
        </Button>
      </View>
      <Text className="text-sm text-muted mb-2">{post.content}</Text>
      <Text className="text-xs text-muted">{new Date(post.created_at).toLocaleDateString()}</Text>
    </View>
  )
}

export default function PostsScreen() {
  const posts = useLiveQuery((q) => q.from({ posts: postsCollection }))
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set())

  const handleCreate = async () => {
    const id = createId()
    const nextPostNumber = posts.data.length + 1

    setPendingIds((prev) => new Set(prev).add(id))

    const tx = postsCollection.insert({
      id,
      title: `Test ${nextPostNumber}`,
      content: `Test ${nextPostNumber} content`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })

    try {
      await tx.isPersisted.promise
    } finally {
      setPendingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  return (
    <View className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">
        Posts ({posts?.data.length ?? 0})
      </Text>

      <FlatList
        data={posts?.data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ flexGrow: 1 }}
        renderItem={({ item }) => <PostCard post={item} isPending={pendingIds.has(item.id)} />}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center">
            <Text className="text-muted text-center">No posts yet</Text>
          </View>
        }
      />

      <Button
        className="mt-4"
        onPress={() => {
          handleCreate()
        }}
      >
        Create Post
      </Button>
    </View>
  )
}
