import { electricCollectionOptions } from '@tanstack/electric-db-collection'
import { createCollection } from '@tanstack/react-db'
import { z } from 'zod'
import { apiClient } from '@/api/client'

// import { API_URL } from '@/config'

const postsSchema = z.object({
  id: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  title: z.string(),
  content: z.string(),
})

export type Post = z.infer<typeof postsSchema>

export const postsCollection = createCollection(
  electricCollectionOptions({
    id: 'posts',
    schema: postsSchema,
    shapeOptions: {
      // Proxy through your Hono API server for security (credentials handled server-side)
      url: 'http://localhost:8787/electric',
      params: {
        table: 'posts',
      },
    },
    getKey: (item) => item.id,
    onInsert: async ({ transaction }) => {
      const newPost = transaction.mutations[0].modified

      const res = await apiClient.posts.$post({
        json: {
          id: newPost.id,
          title: newPost.title,
          content: newPost.content,
        },
      })

      const { txid } = await res.json()

      return { txid }
    },
    onUpdate: async ({ transaction }) => {
      const updatedPost = transaction.mutations[0].modified
      const res = await apiClient.posts[':id'].$put({
        param: { id: updatedPost.id },
        json: {
          title: updatedPost.title,
          content: updatedPost.content,
        },
      })

      const { txid } = await res.json()

      return { txid }
    },
    onDelete: async ({ transaction }) => {
      const deletedPost = transaction.mutations[0].original

      const res = await apiClient.posts[':id'].$delete({
        param: { id: deletedPost.id },
      })

      const { txid } = await res.json()
      return { txid }
    },
  }),
)
