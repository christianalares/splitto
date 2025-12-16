import { authTables } from '@convex-dev/auth/server'
import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  ...authTables,
  // Posts
  posts: defineTable({
    title: v.string(),
    content: v.string(),
  }),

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
})
