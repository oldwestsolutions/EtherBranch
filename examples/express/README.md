# EtherBranch Express Example

A complete Express integration featuring:

- A **backend-for-frontend** (`createPaymentsRouter`) that keeps your secret API key on the server.
- A **webhook endpoint** (`createWebhookMiddleware`) with HMAC signature verification.
- A **revenue-split preview** endpoint using the SDK's exact split math.
- A polished **demo UI** at `/`.

It runs fully offline using an in-memory mock of the EtherBranch API (`src/mockApi.ts`), so you can
try it without credentials.

## Run

```bash
pnpm install
pnpm build
pnpm --filter @etherbranch/example-express start
# open http://localhost:4000
```

## Go live

1. Set `ETHERBRANCH_API_KEY` and `ETHERBRANCH_WEBHOOK_SECRET`.
2. Remove the `fetch: createMockFetch()` override in `src/server.ts`.

That's it — the same code now talks to `https://api.etherbranch.dev`.
