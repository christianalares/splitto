/// <reference path="../worker-configuration.d.ts" />
import { cors } from 'hono/cors'
import { factory } from './factory'
import { electricRoute } from './routes/electric-route'
import { healthRouter } from './routes/health-route'
import { postsRouter } from './routes/posts-route'

const app = factory.createApp()

app.use('/*', cors())

const appRouter = app
  .route('/health', healthRouter)
  .route('/electric', electricRoute)
  .route('/posts', postsRouter)

export type AppRouter = typeof appRouter

export default {
  fetch: appRouter.fetch,
} satisfies ExportedHandler<Cloudflare.Env>
