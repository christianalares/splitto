# API Routes Monorepo

A Turborepo monorepo containing a mobile app and an API server.

## Structure

```
apps/
├── api/          # Hono API server
└── mobile/       # Expo/React Native mobile app
```

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm (recommended package manager)

### Installation

```bash
pnpm install
```

### Development

Run both apps in development mode:

```bash
pnpm dev
```

Or run them individually:

```bash
# Run API server only
pnpm api

# Run mobile app only
pnpm mobile
```

### Mobile App Scripts

```bash
# Start Expo dev server
pnpm mobile

# Run on Android
pnpm mobile:android

# Run on iOS
pnpm mobile:ios

# Run on web
pnpm mobile:web
```

### API Server

The API server runs on `http://localhost:3001` and provides:
- `/api/posts` - Electric SQL proxy endpoint
- `/health` - Health check endpoint

### Build

Build all apps:

```bash
pnpm build
```

### Type Checking

Run type checking across all apps:

```bash
pnpm typecheck
```

### Linting

Run linting across all apps:

```bash
pnpm lint
```

## Apps

### @repo/api

A Hono API server that proxies requests to Electric SQL.

**Tech Stack:**
- Hono
- Node.js
- TypeScript

**Scripts:**
- `pnpm dev` - Start development server with watch mode
- `pnpm start` - Start production server
- `pnpm build` - Build TypeScript
- `pnpm typecheck` - Run type checking

### @repo/mobile

An Expo/React Native mobile application.

**Tech Stack:**
- Expo
- React Native
- React Navigation
- TanStack DB
- Electric SQL Collection

**Scripts:**
- `pnpm start` - Start Expo dev server
- `pnpm android` - Run on Android
- `pnpm ios` - Run on iOS
- `pnpm web` - Run on web
- `pnpm lint` - Run Biome
- `pnpm typecheck` - Run type checking

## Turborepo

This monorepo uses [Turborepo](https://turbo.build/repo) for task orchestration and caching.

### Remote Caching

Turborepo can use a technique known as [Remote Caching](https://turbo.build/repo/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

To enable remote caching:

```bash
npx turbo login
npx turbo link
```
