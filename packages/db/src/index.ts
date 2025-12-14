import { PrismaNeon } from '@prisma/adapter-neon'
import { PrismaClient } from './generated/client'

export function getPrismaClient(connectionString: string) {
  const adapter = new PrismaNeon({ connectionString })
  return new PrismaClient({ adapter })
}

// import { PrismaNeon } from '@prisma/adapter-neon'
// import { PrismaClient } from './generated/client'

// export type { Prisma } from './generated/client'

// /**
//  * Get Prisma Client instance for Cloudflare Workers
//  * Uses Neon adapter for serverless compatibility
//  *
//  * @param connectionString - Neon database connection string (pooled recommended)
//  * @returns PrismaClient instance configured for Cloudflare Workers
//  */

// export function getPrismaClient(connectionString: string): PrismaClient {
//   const adapter = new PrismaNeon({ connectionString })

//   return new PrismaClient({ adapter })
// }

// /**
//  * Default Prisma Client for Node.js environments
//  * Uses singleton pattern to avoid multiple connections in development
//  *
//  * For Cloudflare Workers, use getPrismaClient() instead
//  */
// declare global {
//   // eslint-disable-next-line no-var
//   var __prisma: PrismaClient | undefined
// }

// const prisma: PrismaClient = globalThis.__prisma ?? new PrismaClient()

// if (process.env.NODE_ENV !== 'production') {
//   globalThis.__prisma = prisma
// }

// export { prisma, PrismaClient }
