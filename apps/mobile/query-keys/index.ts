import type { UseQueryOptions } from '@tanstack/react-query'
import { expensesQueryKeys } from './expenses'
import { groupsQueryKeys } from './groups'
import { userQueryKeys } from './user'

export const queryKeys = {
  user: userQueryKeys,
  groups: groupsQueryKeys,
  expenses: expensesQueryKeys,
}

// Extracts the 3rd type param (TData) which represents the data after `select` transformation
// UseQueryOptions signature: <TQueryFnData, TError, TData, TQueryKey>
export type QueryResults<T = typeof queryKeys> = {
  [K in keyof T]: T[K] extends (...args: any[]) => infer R
    ? R extends UseQueryOptions<any, any, infer TData, any>
      ? TData
      : never
    : QueryResults<T[K]>
}
