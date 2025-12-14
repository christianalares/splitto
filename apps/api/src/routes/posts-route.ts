import { sValidator } from '@hono/standard-validator'
import z from 'zod'
import { factory } from '../factory'
import { getTxId } from '../utils'
// import { electricMiddleware } from '../middleware'

export const postsRouter = factory
  .createApp()
  // Create a post
  .post(
    '/',
    sValidator(
      'json',
      z.object({
        id: z.string(),
        title: z.string(),
        content: z.string(),
      }),
    ),
    async (c) => {
      const prisma = c.get('prisma')
      const { id, title, content } = c.req.valid('json')

      const [createdPost, [{ txid }]] = await prisma.$transaction([
        prisma.post.create({
          data: {
            id,
            title,
            content,
          },
        }),
        getTxId(prisma),
      ])

      return c.json({
        ...createdPost,
        txid,
      })
    },
  )
  // Delete a post
  .delete(
    '/:id',
    sValidator(
      'param',
      z.object({
        id: z.string(),
      }),
    ),
    async (c) => {
      const { id } = c.req.valid('param')

      const prisma = c.get('prisma')

      const [deletedPost, [{ txid }]] = await prisma.$transaction([
        prisma.post.delete({
          where: { id },
        }),
        getTxId(prisma),
      ])

      console.log('deleted post', { txid })

      return c.json({
        ...deletedPost,
        txid,
      })
    },
  )
  // Update a post
  .put(
    '/:id',
    sValidator(
      'json',
      z.object({
        title: z.string(),
        content: z.string(),
      }),
    ),
    async (c) => {
      const { title, content } = c.req.valid('json')
      const id = c.req.param('id')

      const prisma = c.get('prisma')

      const [updatedPost, [{ txid }]] = await prisma.$transaction([
        prisma.post.update({
          where: { id },
          data: {
            title,
            content,
          },
        }),
        getTxId(prisma),
      ])

      return c.json({
        ...updatedPost,
        txid,
      })
    },
  )
