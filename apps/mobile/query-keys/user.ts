import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'

const getMe = () => {
  return queryOptions({
    ...convexQuery(api.users.currentUser),
  })
}

export const userQueryKeys = {
  me: getMe,
}
