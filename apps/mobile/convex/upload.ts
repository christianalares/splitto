import { getAuthUserId } from '@convex-dev/auth/server'
import { v } from 'convex/values'
import { mutation } from './_generated/server'

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    const uploadUrl = await ctx.storage.generateUploadUrl()

    return uploadUrl
  },
})

export const setGroupImage = mutation({
  args: {
    storageId: v.id('_storage'),
    groupId: v.id('groups'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('Not authenticated')
    }

    // Check if user is a member of this group
    const membership = await ctx.db
      .query('groupMembers')
      .withIndex('by_userId', (q) => q.eq('userId', userId))
      .filter((q) => q.eq(q.field('groupId'), args.groupId))
      .first()

    if (!membership) {
      throw new Error('User is not a member of this group')
    }

    await ctx.db.patch(args.groupId, {
      imageStorageId: args.storageId,
    })
  },
})
