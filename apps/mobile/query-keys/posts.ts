import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'

const listPosts = () => {
  return queryOptions({
    ...convexQuery(api.posts.getPosts),
  })
}

export const postsQueryKeys = {
  list: listPosts,
}
