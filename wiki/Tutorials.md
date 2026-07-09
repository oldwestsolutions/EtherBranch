# Tutorials

## Tutorial 1 — Accept your first USDC payment (Node)

```ts
import { EtherBranch } from '@etherbranch/sdk-core';
const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });

const payment = await eb.payments.create({ asset: 'USDC', amount: '25.00', to: '0x...' });
console.log(payment.id, payment.status);
```

Run the `node` example to see this end-to-end offline:
`pnpm --filter @etherbranch/example-node start`.

## Tutorial 2 — Add a Pay button to a React app

1. Stand up a server proxy (see the `express` example, `createPaymentsRouter`).
2. Wrap your app in `<EtherBranchProvider apiBaseUrl="/api/etherbranch">`.
3. Drop in `<WalletConnectButton />` and `<PaymentButton asset="USDC" amount="25.00" to="0x..." />`.

## Tutorial 3 — Verify webhooks in Next.js

```ts
// app/api/etherbranch/webhook/route.ts
export const POST = createWebhookRoute({
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
  onEvent: async (event) => {
    /* fulfil order */
  },
});
```

## Tutorial 4 — Split revenue on-chain

Deploy the `revenue-split` template and route funds automatically. See
[Revenue Routing](Revenue-Routing).
