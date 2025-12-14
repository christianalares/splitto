import { factory } from '../factory'

export const healthRouter = factory.createApp().get('/health', (c) => {
  return c.json({ status: 'ok', message: 'Hono API server is running' })
})
