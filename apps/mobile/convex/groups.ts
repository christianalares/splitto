import { getAuthUserId } from '@convex-dev/auth/server'
import { v } from 'convex/values'
import type { Doc } from './_generated/dataModel'
import { mutation, type QueryCtx, query } from './_generated/server'

async function fetchGroupWithMembers(ctx: QueryCtx, group: Doc<'groups'>) {
  const imageUrl = group.imageStorageId ? await ctx.storage.getUrl(group.imageStorageId) : null

  const memberRecords = await ctx.db
    .query('groupMembers')
    .withIndex('by_groupId', (q) => q.eq('groupId', group._id))
    .collect()

  const members = await Promise.all(
    memberRecords.map(async (member) => {
      const user = await ctx.db.get(member.userId)

      if (!user) {
        return null
      }

      return {
        id: user._id,
        name: user.name ?? '',
        image: user.image,
        role: member.role,
      }
    }),
  )

  return {
    ...group,
    imageUrl,
    members: members.filter((m) => m !== null),
  }
}

export const getGroup = query({
  args: {
    groupId: v.id('groups'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    const group = await ctx.db.get(args.groupId)

    if (!group) {
      throw new Error('Group not found')
    }

    const groupWithMembers = await fetchGroupWithMembers(ctx, group)

    const isMember = groupWithMembers.members.some((m) => m.id === userId)

    if (!isMember) {
      throw new Error('Not a member of this group')
    }

    return groupWithMembers
  },
})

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

    // Fetch each group with its image URL and members
    const groups = await Promise.all(
      memberships.map(async (membership) => {
        const group = await ctx.db.get(membership.groupId)

        if (!group) {
          return null
        }

        return fetchGroupWithMembers(ctx, group)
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
