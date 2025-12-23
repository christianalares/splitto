import { getAuthUserId } from '@convex-dev/auth/server'
import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

/**
 * Create a new expense with splits
 * The current logged-in user is automatically set as the payer
 */
export const createExpense = mutation({
  args: {
    groupId: v.id('groups'),
    amount: v.number(),
    currency: v.string(),
    description: v.string(),
    expenseDate: v.optional(v.number()), // optional, defaults to now
    paidByUserId: v.id('users'),
    splits: v.array(
      v.object({
        userId: v.id('users'),
        amount: v.number(),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('User not authenticated')
    }

    // Verify user is a member of the group
    const membership = await ctx.db
      .query('groupMembers')
      .withIndex('by_groupId', (q) => q.eq('groupId', args.groupId))
      .filter((q) => q.eq(q.field('userId'), userId))
      .first()

    if (!membership) {
      throw new Error('User is not a member of this group')
    }

    // Verify all split users are members of the group
    const groupMembers = await ctx.db
      .query('groupMembers')
      .withIndex('by_groupId', (q) => q.eq('groupId', args.groupId))
      .collect()

    const memberIds = new Set(groupMembers.map((m) => m.userId))

    for (const split of args.splits) {
      if (!memberIds.has(split.userId)) {
        throw new Error(`User ${split.userId} is not a member of this group`)
      }
    }

    // Validate splits sum equals expense amount (with floating point tolerance)
    const splitsTotal = args.splits.reduce((sum, split) => sum + split.amount, 0)
    const tolerance = 0.01

    if (Math.abs(splitsTotal - args.amount) > tolerance) {
      throw new Error(
        `Splits total (${splitsTotal}) does not match expense amount (${args.amount})`,
      )
    }

    // Validate all amounts are positive
    if (args.amount <= 0) {
      throw new Error('Expense amount must be positive')
    }

    for (const split of args.splits) {
      if (split.amount < 0) {
        throw new Error('Split amounts must be non-negative')
      }
    }

    // Create the expense (paidBy is the current logged-in user)
    const expenseId = await ctx.db.insert('expenses', {
      groupId: args.groupId,
      userId: args.paidByUserId,
      amount: args.amount,
      currency: args.currency,
      description: args.description,
      expenseDate: args.expenseDate ?? Date.now(),
    })

    // Create the splits
    await Promise.all(
      args.splits.map((split) =>
        ctx.db.insert('expenseSplits', {
          expenseId,
          groupId: args.groupId,
          userId: split.userId,
          amount: split.amount,
        }),
      ),
    )

    return expenseId
  },
})

/**
 * Get all expenses for a group
 */
export const getExpensesByGroup = query({
  args: {
    groupId: v.id('groups'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('User not authenticated')
    }

    // Verify user is a member of the group
    const membership = await ctx.db
      .query('groupMembers')
      .withIndex('by_groupId', (q) => q.eq('groupId', args.groupId))
      .filter((q) => q.eq(q.field('userId'), userId))
      .first()

    if (!membership) {
      throw new Error('User is not a member of this group')
    }

    const expenses = await ctx.db
      .query('expenses')
      .withIndex('by_groupId', (q) => q.eq('groupId', args.groupId))
      .order('desc')
      .collect()

    // Get all splits for these expenses
    const expensesWithSplits = await Promise.all(
      expenses.map(async (expense) => {
        const splits = await ctx.db
          .query('expenseSplits')
          .withIndex('by_expenseId', (q) => q.eq('expenseId', expense._id))
          .collect()

        // Get user info for the payer
        const payer = await ctx.db.get(expense.userId)

        // Get user info for each split
        const splitsWithUsers = await Promise.all(
          splits.map(async (split) => {
            const user = await ctx.db.get(split.userId)
            return {
              ...split,
              user,
            }
          }),
        )

        return {
          ...expense,
          paidBy: payer,
          splits: splitsWithUsers,
        }
      }),
    )

    return expensesWithSplits
  },
})

/**
 * Delete an expense and its splits
 */
export const deleteExpense = mutation({
  args: {
    expenseId: v.id('expenses'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('User not authenticated')
    }

    const expense = await ctx.db.get(args.expenseId)

    if (!expense) {
      throw new Error('Expense not found')
    }

    // Verify user is a member of the group (and optionally check if they're the creator or admin)
    const membership = await ctx.db
      .query('groupMembers')
      .withIndex('by_groupId', (q) => q.eq('groupId', expense.groupId))
      .filter((q) => q.eq(q.field('userId'), userId))
      .first()

    if (!membership) {
      throw new Error('User is not a member of this group')
    }

    // Delete all splits first
    const splits = await ctx.db
      .query('expenseSplits')
      .withIndex('by_expenseId', (q) => q.eq('expenseId', args.expenseId))
      .collect()

    await Promise.all(splits.map((split) => ctx.db.delete(split._id)))

    // Delete the expense
    await ctx.db.delete(args.expenseId)
  },
})

export const getExpenseById = query({
  args: {
    expenseId: v.id('expenses'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('User not authenticated')
    }

    const expense = await ctx.db.get(args.expenseId)

    if (!expense) {
      throw new Error('Expense not found')
    }

    const expensePaidBy = await ctx.db.get(expense.userId)

    // Get splits for this expense
    const splits = await ctx.db
      .query('expenseSplits')
      .withIndex('by_expenseId', (q) => q.eq('expenseId', expense._id))
      .collect()

    // Get user info for each split
    const splitsWithUsers = await Promise.all(
      splits.map(async (split) => {
        const user = await ctx.db.get(split.userId)
        return {
          ...split,
          user,
        }
      }),
    )

    return {
      ...expense,
      paidBy: expensePaidBy,
      splits: splitsWithUsers,
    }
  },
})
