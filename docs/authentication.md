# Authentication

## API keys

EtherBranch authenticates requests with a bearer API key issued from the dashboard.

- **Secret keys** (`sk_live_…`, `sk_test_…`) — full access. **Server-side only.**
- **Publishable keys** (`pk_live_…`) — safe for the browser, limited to public operations.

```ts
const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });
```

Every request is sent with `Authorization: Bearer <apiKey>` over TLS.

## Keep secret keys server-side

Never ship a secret key to the browser. Instead, expose a thin proxy from your backend and call it
from the client. The `@etherbranch/node` and `@etherbranch/nextjs` packages provide ready-made proxies:

```ts
// Express
app.use('/api/etherbranch', express.json(), await createPaymentsRouter(eb));
```

```ts
// Next.js App Router — app/api/etherbranch/payments/route.ts
export const { POST, GET } = createPaymentsRoute(eb);
```

## Wallet authentication (SIWE)

Authenticate users by their wallet using Sign-In With Ethereum (EIP-4361):

```ts
import { buildSiweMessage } from '@etherbranch/sdk-core';

const message = buildSiweMessage({
  domain: 'app.example.com',
  address: userAddress,
  uri: 'https://app.example.com/login',
  nonce, // store server-side to prevent replay
});
// The wallet signs `message`; verify server-side with eb.wallets.verify(...)
```

## Idempotency

Mutating requests accept an `Idempotency-Key`. The SDK generates one automatically for payments so
retries never double-charge.
