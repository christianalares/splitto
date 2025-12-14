# @splitto/db

Database package using Prisma ORM with Neon PostgreSQL.

## Setup

1. Get your Neon connection strings from [Neon Console](https://console.neon.tech)
2. Create a `.env` file in this directory with:

```env
# Pooled connection string (for queries)
DATABASE_URL="postgresql://user:password@ep-xxxxx-pooler.us-east-2.aws.neon.tech/dbname?sslmode=require"

# Direct connection string (for migrations)
DIRECT_URL="postgresql://user:password@ep-xxxxx.us-east-2.aws.neon.tech/dbname?sslmode=require"
```

3. Generate Prisma Client:
```bash
pnpm db:generate
```

4. Push schema to database:
```bash
pnpm db:push
```

Or create a migration:
```bash
pnpm db:migrate
```

## Usage

### In Cloudflare Workers (Hono)

```typescript
import { getPrismaClient } from "@splitto/db";

// In your Hono handler
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const prisma = getPrismaClient(env.DATABASE_URL);
    const users = await prisma.user.findMany();
    return Response.json(users);
  }
};
```

### In Node.js environments

```typescript
import { prisma } from "@splitto/db";

// Use directly
const users = await prisma.user.findMany();
```

## Scripts

- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:push` - Push schema changes to database (dev)
- `pnpm db:migrate` - Create a new migration
- `pnpm db:migrate:deploy` - Deploy migrations (production)
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:seed` - Run seed script (if configured)

