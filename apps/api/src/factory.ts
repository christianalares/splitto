/// <reference path="../worker-configuration.d.ts" />
import { getPrismaClient } from '@repo/db'
import { createFactory } from 'hono/factory'

export type Variables = {
  prisma: ReturnType<typeof getPrismaClient>
}

export const factory = createFactory<{ Bindings: Cloudflare.Env; Variables: Variables }>({
  initApp: (app) => {
    app.use(async (c, next) => {
      const prisma = getPrismaClient(c.env.DATABASE_URL)

      c.set('prisma', prisma)
      await next()
    })
  },
})
