import { createMiddleware } from 'hono/factory'

type TableName = 'posts'

type ElectricVariables = {
  electricResponse: Response
  electricHeaders: Headers
}

export const electricMiddleware = (tableName: TableName) => {
  return createMiddleware<{ Bindings: Cloudflare.Env; Variables: ElectricVariables }>(
    async (c, next) => {
      const requestUrl = new URL(c.req.url)
      const electricUrl = new URL('https://api.electric-sql.cloud/v1/shape')

      // Add Electric SQL credentials
      electricUrl.searchParams.set('source_id', c.env.ELECTRIC_SOURCE_ID)
      electricUrl.searchParams.set('secret', c.env.ELECTRIC_SECRET)

      // Pass through Electric SQL protocol parameters
      requestUrl.searchParams.forEach((value, key) => {
        if (['live', 'table', 'handle', 'offset', 'cursor'].includes(key)) {
          electricUrl.searchParams.set(key, value)
        }
      })

      electricUrl.searchParams.set('table', tableName)

      // Only set default offset if not already provided
      if (!requestUrl.searchParams.has('offset')) {
        electricUrl.searchParams.set('offset', '-1')
      }

      console.log('🔌 Fetching from Electric SQL:', electricUrl.toString())

      // Proxy the request to Electric SQL
      const response = await fetch(electricUrl)

      console.log('✅ Electric SQL response status:', response.status)

      // CRITICAL: Do NOT read the body (no .text() or .json())
      // Reading it causes decompression issues. Just stream it through.
      const headers = new Headers(response.headers)
      headers.delete('content-encoding')
      headers.delete('content-length')

      // Store the Electric response in context for the handler to use
      c.set('electricResponse', response)
      c.set('electricHeaders', headers)

      await next()
    },
  )
}
