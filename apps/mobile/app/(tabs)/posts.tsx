import { useConvexMutation } from '@convex-dev/react-query'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Button } from 'heroui-native'
import { FlatList, Text, View } from 'react-native'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'
import { type QueryResults, queryKeys } from '@/query-keys'

type PostProps = {
  post: QueryResults['posts']['get'][number]
}

const PostCard = ({ post }: PostProps) => {
  const deletePostMutation = useMutation({
    mutationFn: useConvexMutation(api.posts.deletePost).withOptimisticUpdate((localStore, args) => {
      const currentPosts = localStore.getQuery(api.posts.getPosts) ?? []
      localStore.setQuery(
        api.posts.getPosts,
        {},
        currentPosts.filter((p) => p._id !== args.id),
      )
    }),
  })

  return (
    <View className="bg-surface p-4 rounded-xl mb-3">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-lg font-semibold text-foreground flex-1 mr-2">{post.title}</Text>
        <Button
          size="sm"
          variant="danger"
          isDisabled={deletePostMutation.isPending}
          onPress={() => {
            deletePostMutation.mutate({
              id: post._id,
            })
          }}
        >
          Delete
        </Button>
      </View>
      <Text className="text-sm text-muted mb-2">{post.content}</Text>
      <Text className="text-xs text-muted">{post.createdAt.toLocaleString()}</Text>
    </View>
  )
}

export default function PostsScreen() {
  const { data, isLoading } = useQuery(queryKeys.posts.get())
  const posts = data ?? []
  const createPostMutation = useMutation({
    mutationFn: useConvexMutation(api.posts.createPost).withOptimisticUpdate((localStore, args) => {
      const currentPosts = localStore.getQuery(api.posts.getPosts) ?? []
      localStore.setQuery(api.posts.getPosts, {}, [
        ...currentPosts,
        {
          _creationTime: Date.now(),
          _id: Math.random().toString(36).substring(2, 15) as Id<'posts'>,
          title: args.title,
          content: args.content,
        },
      ])
    }),
  })

  return (
    <View className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">Posts ({posts.length})</Text>

      {isLoading && <Text className="text-muted text-center">Loading...</Text>}

      <FlatList
        data={posts}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ flexGrow: 1 }}
        renderItem={({ item }) => <PostCard post={item} />}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center">
            <Text className="text-muted text-center">No posts yet</Text>
          </View>
        }
      />

      <Button
        className="mt-4"
        onPress={() => {
          createPostMutation.mutate({
            title: `Post ${posts.length + 1}`,
            content: `Content ${posts.length + 1}`,
          })
        }}
      >
        Create Post
      </Button>
    </View>
  )
}
