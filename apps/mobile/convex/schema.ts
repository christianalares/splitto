import { authTables } from '@convex-dev/auth/server'
import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  ...authTables,
  // Groups
  groups: defineTable({
    name: v.string(),
    createdBy: v.id('users'),
    isArchived: v.boolean(),
    imageStorageId: v.optional(v.id('_storage')),
  }).index('by_createdBy', ['createdBy']),

  // Group Members
  groupMembers: defineTable({
    groupId: v.id('groups'),
    userId: v.id('users'),
    role: v.union(v.literal('admin'), v.literal('member')),
  })
    .index('by_groupId', ['groupId'])
    .index('by_userId', ['userId']),

  // Expenses
  expenses: defineTable({
    groupId: v.id('groups'),
    userId: v.id('users'), // who paid for the expense
    amount: v.number(),
    currency: v.string(), // currency code (e.g., "USD", "EUR")
    description: v.string(),
    expenseDate: v.number(), // timestamp of when expense occurred
  })
    .index('by_groupId', ['groupId'])
    .index('by_userId', ['userId']),

  // Expense Splits (who owes what for each expense)
  expenseSplits: defineTable({
    expenseId: v.id('expenses'),
    groupId: v.id('groups'), // denormalized for easier balance queries
    userId: v.id('users'),
    amount: v.number(),
  })
    .index('by_expenseId', ['expenseId'])
    .index('by_groupId_userId', ['groupId', 'userId']),
})
