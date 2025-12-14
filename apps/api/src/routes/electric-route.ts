import { sValidator } from '@hono/standard-validator'
import z from 'zod'
import { factory } from '../factory'

export const electricRoute = factory.createApp().get(
  '/',
  sValidator(
    'query',
    z.object({
      // Allowed tables
      table: z.enum(['posts']),
    }),
  ),
  async (c) => {
    const url = new URL(c.req.url)
    const { table } = c.req.valid('query')
    // const prisma = c.get('prisma')

    // // Build WHERE SQL to filter by user access
    // let whereSql: string

    // if (table === 'posts') {
    //   const userPosts = await prisma.post.findMany()

    //   if (userPosts.length === 0) {
    //     whereSql = '1 = 0'
    //   } else {
    //     // Build IN clause with all workbook IDs
    //     const postIds = userPosts.map((post) => `'${post.id}'`).join(', ')
    //     whereSql = `"id" IN (${postIds})`
    //   }
    // }

    const electricUrl = new URL('https://api.electric-sql.cloud/v1/shape')

    // Add Electric SQL credentials
    electricUrl.searchParams.set('source_id', c.env.ELECTRIC_SOURCE_ID)
    electricUrl.searchParams.set('secret', c.env.ELECTRIC_SECRET)

    // Forward all query params from the client, except 'table' (we'll set it)
    for (const [key, value] of url.searchParams.entries()) {
      if (key === 'table') continue
      electricUrl.searchParams.set(key, value)
    }

    // Set the table and WHERE clause
    electricUrl.searchParams.set('table', table)

    try {
      const upstream = await fetch(electricUrl.toString(), {
        method: 'GET',
      })

      // Copy headers from upstream, with modifications
      const headers = new Headers(upstream.headers)

      // Remove any upstream CORS headers to avoid conflicts
      headers.delete('access-control-allow-origin')
      headers.delete('access-control-allow-credentials')

      // Ensure caches vary by Cookie since auth is cookie-based
      // headers.set('Vary', 'Cookie')

      // Return the streaming response
      return new Response(upstream.body, {
        status: upstream.status,
        headers,
      })
    } catch (error) {
      console.error('Electric proxy error:', error)
      return c.json({ error: 'Failed to connect to Electric server' }, 502)
    }
  },
)
