# Webhooks & Events

EtherBranch delivers signed webhooks so your backend can react to on-chain activity.

## Verify signatures

Always verify the signature **before** trusting the payload. Use the raw request body — never a
re-serialized object.

```ts
import { constructEvent } from '@etherbranch/sdk-core';

const event = await constructEvent({
  payload: rawBody,
  header: request.headers['etherbranch-signature'],
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
});
```

Signatures are HMAC-SHA256 over `${timestamp}.${payload}`. The header format is `t=<ts>,v1=<sig>`.
Verification enforces a 5-minute timestamp tolerance and uses constant-time comparison.

## Express

```ts
app.post(
  '/webhooks/etherbranch',
  express.raw({ type: 'application/json' }),
  createWebhookMiddleware({
    secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
    onEvent: (event) => console.log(event.type),
  }),
);
```

## Next.js

```ts
export const POST = createWebhookRoute({
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
  onEvent: async (event) => {
    /* ... */
  },
});
```

## Event types

`payment.created`, `payment.confirmed`, `payment.failed`, `payment_request.paid`, `stream.started`,
`stream.ended`, `escrow.funded`, `escrow.released`, `escrow.refunded`, `wallet.linked`,
`wallet.verified`, `contract.deployed`, `treasury.distribution.completed`, `nft.minted`.
