// convex/posts.ts
import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const getPosts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('posts').collect()
  },
})

export const createPost = mutation({
  args: {
    title: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert('posts', args)
  },
})

export const deletePost = mutation({
  args: {
    id: v.id('posts'),
  },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id)
  },
})
