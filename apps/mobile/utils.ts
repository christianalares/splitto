import type { Id } from './convex/_generated/dataModel'
import type { QueryResults } from './query-keys'

export const getUserInitials = (name: string) => {
  const chunks = name.split(' ')

  if (chunks.length < 2) {
    return name.substring(0, 2).toUpperCase()
  }

  return `${chunks[0].substring(0, 1)}${chunks[1].substring(0, 1)}`.toUpperCase()
}

/**
 * Distributes an amount evenly among users, handling rounding
 * so that the sum equals exactly the total amount.
 *
 * @param params.amount - The total amount to distribute
 * @param params.userIds - Array of user IDs to split among
 * @param params.priorityUserId - Optional userId of the person who should receive extra cents first
 * @param params.decimalPlaces - Number of decimal places (default: 1)
 * @returns Array of amounts that sum exactly to totalAmount, in the same order as userIds
 *
 * @example
 * distributeAmount({ amount: 100, userIds: ['a', 'b', 'c'] })
 * // [33.4, 33.3, 33.3]
 *
 * distributeAmount({ amount: 100, userIds: ['a', 'b', 'c'], priorityUserId: 'c' })
 * // [33.3, 33.3, 33.4] - user 'c' gets the extra amount
 */
export const distributeAmount = ({
  amount,
  userIds,
  priorityUserId,
  decimalPlaces = 1,
}: {
  amount: number
  userIds: Id<'users'>[]
  priorityUserId?: Id<'users'>
  decimalPlaces?: number
}): number[] => {
  const numberOfPeople = userIds.length

  if (numberOfPeople === 0) {
    return []
  }

  if (numberOfPeople === 1) {
    return [amount]
  }

  // Find the index of the priority user, default to 0 if not found
  const priorityIndex = priorityUserId ? userIds.indexOf(priorityUserId) : -1
  const startIndex = priorityIndex >= 0 ? priorityIndex : 0

  const multiplier = 10 ** decimalPlaces

  // Convert to integer cents to avoid floating point issues
  const totalCents = Math.round(amount * multiplier)

  // Calculate base amount per person (floor)
  const baseCents = Math.floor(totalCents / numberOfPeople)

  // Calculate how many extra cents we need to distribute
  const remainderCents = totalCents - baseCents * numberOfPeople

  // Create array of amounts
  const amounts = new Array(numberOfPeople).fill(baseCents)

  // Distribute the remainder, prioritizing the specified user
  for (let i = 0; i < remainderCents; i++) {
    // Start from priority index and wrap around
    const targetIndex = (startIndex + i) % numberOfPeople
    amounts[targetIndex] += 1
  }

  // Convert back from cents to currency
  return amounts.map((cents) => cents / multiplier)
}

export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatDate = (date: Date) => {
  return date.toLocaleDateString('sv-SE')
}

export const getPaidByText = (
  expense: QueryResults['expenses']['getByGroup'][number],
  userId: Id<'users'>,
): string => {
  const splitsCount = expense.splits.length
  const isUserInSplits = expense.splits.some((split) => split.userId === userId)

  // Case 1: Only you
  if (isUserInSplits && splitsCount === 1) {
    return 'Only you'
  }

  // Case 2: You and X others
  if (isUserInSplits && splitsCount > 1) {
    const othersCount = splitsCount - 1
    return `You and ${othersCount} ${othersCount === 1 ? 'other' : 'others'}`
  }

  // Case 3: Only X
  if (!isUserInSplits && splitsCount === 1) {
    const person = expense.splits[0]
    return `Only ${person.user?.name ?? 'Unknown'}`
  }

  // Case 4: X people
  if (!isUserInSplits && splitsCount > 1) {
    return `${splitsCount} people`
  }

  // Fallback
  return `${splitsCount} people`
}
