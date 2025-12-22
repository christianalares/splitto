import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'

const getExpensesByGroup = (groupId: Id<'groups'>) => {
  return queryOptions({
    ...convexQuery(api.expenses.getExpensesByGroup, { groupId }),
  })
}

export const expensesQueryKeys = {
  getByGroup: getExpensesByGroup,
}
