import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'

const getGroups = () => {
  return queryOptions({
    ...convexQuery(api.groups.getGroups),
  })
}

export const groupsQueryKeys = {
  get: getGroups,
}
