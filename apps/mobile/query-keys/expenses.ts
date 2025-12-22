import { convexQuery } from '@convex-dev/react-query'
import { queryOptions } from '@tanstack/react-query'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'

const getExpensesByGroup = (groupId: Id<'groups'>) => {
  return queryOptions({
    ...convexQuery(api.expenses.getExpensesByGroup, { groupId }),
  })
}

export const getExpenseById = (expenseId: Id<'expenses'>) => {
  return queryOptions({
    ...convexQuery(api.expenses.getExpenseById, { expenseId }),
  })
}

export const expensesQueryKeys = {
  getByGroup: getExpensesByGroup,
  getById: getExpenseById,
}
