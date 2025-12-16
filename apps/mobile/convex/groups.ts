import { getAuthUserId } from '@convex-dev/auth/server'
import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const getGroups = query({
  args: {
    isArchived: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    // Get all memberships for this user
    const memberships = await ctx.db
      .query('groupMembers')
      .withIndex('by_userId', (q) => q.eq('userId', userId))
      .collect()

    // Fetch each group
    const groups = await Promise.all(
      memberships.map(async (membership) => {
        const group = await ctx.db.get(membership.groupId)
        return group
      }),
    )

    // Filter out any null results
    const nonNullGroups = groups.filter((group) => group !== null)
    return nonNullGroups
  },
})

export const createGroup = mutation({
  args: {
    name: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    // Create the group
    const groupId = await ctx.db.insert('groups', {
      name: args.name,
      createdBy: userId,
      isArchived: false,
    })

    // Add creator as admin member
    await ctx.db.insert('groupMembers', {
      groupId,
      userId,
      role: 'admin',
    })

    return groupId
  },
})
