import { getAuthUserId } from '@convex-dev/auth/server'
import { query } from './_generated/server'

export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) {
      throw new Error('User not authenticated')
    }

    const user = await ctx.db.get(userId)

    if (!user) {
      throw new Error('No user found')
    }

    return {
      id: user._id,
      email: user.email ?? '',
      name: user.name ?? '',
      image: user.image,
      phone: user.phone,
    }
  },
})
