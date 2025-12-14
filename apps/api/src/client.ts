import { hc } from 'hono/client'
import type { AppRouter } from '.'

export const createClient = (baseUrl: string) => {
  const client = hc<AppRouter>(baseUrl)

  return client
}
