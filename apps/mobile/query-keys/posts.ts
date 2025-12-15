import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'

const getPosts = () => {
  return queryOptions({
    ...convexQuery(api.posts.getPosts),
    select: (data) =>
      data.map((post) => ({
        ...post,
        createdAt: new Date(post._creationTime),
      })),
  })
}

export const postsQueryKeys = {
  get: getPosts,
}
