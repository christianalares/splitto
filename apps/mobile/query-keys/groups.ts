import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'

const getGroups = () => {
  return queryOptions({
    ...convexQuery(api.groups.getGroups),
  })
}

const getGroup = (groupId: Id<'groups'>) => {
  return queryOptions({
    ...convexQuery(api.groups.getGroup, { groupId }),
  })
}

export const groupsQueryKeys = {
  get: getGroups,
  getById: getGroup,
}
