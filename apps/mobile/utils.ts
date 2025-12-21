export const getUserInitials = (name: string) => {
  const chunks = name.split(' ')

  if (chunks.length < 2) {
    return name.substring(0, 2).toUpperCase()
  }

  return `${chunks[0].substring(0, 1)}${chunks[1].substring(0, 1)}`.toUpperCase()
}

/**
 * Distributes an amount evenly among a number of people, handling rounding
 * so that the sum equals exactly the total amount.
 *
 * @param totalAmount - The total amount to distribute
 * @param numberOfPeople - Number of people to split among
 * @param decimalPlaces - Number of decimal places (default: 2 for cents)
 * @param creatorIndex - Optional index of the person who should receive extra cents first (default: 0)
 * @returns Array of amounts that sum exactly to totalAmount
 *
 * @example
 * distributeAmount(100, 3) // [33.34, 33.33, 33.33]
 * distributeAmount(100, 3, 2, 2) // [33.33, 33.33, 33.34] - creator is last
 */
export const distributeAmount = (
  totalAmount: number,
  numberOfPeople: number,
  decimalPlaces = 1,
  creatorIndex = 0,
): number[] => {
  if (numberOfPeople === 0) {
    return []
  }

  if (numberOfPeople === 1) {
    return [totalAmount]
  }

  const multiplier = 10 ** decimalPlaces

  // Convert to integer cents to avoid floating point issues
  const totalCents = Math.round(totalAmount * multiplier)

  // Calculate base amount per person (floor)
  const baseCents = Math.floor(totalCents / numberOfPeople)

  // Calculate how many extra cents we need to distribute
  const remainderCents = totalCents - baseCents * numberOfPeople

  // Create array of amounts
  const amounts = new Array(numberOfPeople).fill(baseCents)

  // Distribute the remainder, prioritizing the creator
  for (let i = 0; i < remainderCents; i++) {
    // Start from creator index and wrap around
    const targetIndex = (creatorIndex + i) % numberOfPeople
    amounts[targetIndex] += 1
  }

  // Convert back from cents to currency
  return amounts.map((cents) => cents / multiplier)
}
