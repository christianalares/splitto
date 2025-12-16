import { getAuthUserId } from '@convex-dev/auth/server'
import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const getGroups = query({
  args: {
    isArchived: v.optional(v.boolean()),
  },
  // TODO: Add isArchived filter
  handler: async (ctx, _args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    // Get all memberships for this user
    const memberships = await ctx.db
      .query('groupMembers')
      .withIndex('by_userId', (q) => q.eq('userId', userId))
      .order('asc')
      .collect()

    // Fetch each group with its image URL
    const groups = await Promise.all(
      memberships.map(async (membership) => {
        const group = await ctx.db.get(membership.groupId)
        if (!group) return null

        const imageUrl = group.imageStorageId
          ? await ctx.storage.getUrl(group.imageStorageId)
          : null

        return { ...group, imageUrl }
      }),
    )

    // Filter out any null results and sort by creation time (newest first)
    const nonNullGroups = groups.filter((group) => group !== null)
    return nonNullGroups.sort((a, b) => b._creationTime - a._creationTime)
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
