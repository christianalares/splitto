# Hono API Server

A simple Hono API server that proxies requests to Electric SQL.

## Running the server

```bash
pnpm api
```

The server will start on `http://localhost:3001`

## Endpoints

- `GET /api/posts` - Electric SQL proxy endpoint for posts
- `GET /health` - Health check endpoint

## How it works

The server proxies requests to Electric SQL Cloud, handling authentication credentials server-side for security. The Electric client in your React Native app connects to this API endpoint instead of directly to Electric SQL.

