import type { Variables } from './factory'

export const getTxId = (prismaClient: Variables['prisma']) => {
  return prismaClient.$queryRaw<
    [{ txid: number }]
  >`SELECT pg_current_xact_id()::xid::text::int as txid`
}
