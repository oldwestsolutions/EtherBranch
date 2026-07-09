# Quick Start

Get from zero to your first payment in a few minutes.

## 1. Install

```bash
pnpm add @etherbranch/sdk-core
```

## 2. Initialize the client

```ts
import { EtherBranch, ChainId } from '@etherbranch/sdk-core';

const eb = new EtherBranch({
  apiKey: process.env.ETHERBRANCH_API_KEY!, // secret key — server-side only
  chainId: ChainId.Base,
});
```

## 3. Accept a USDC payment

```ts
const payment = await eb.payments.create({
  asset: 'USDC',
  amount: '25.00',
  to: '0xRecipient...',
});

console.log(payment.id, payment.status);
```

## 4. Split revenue automatically

```ts
await eb.payments.create({
  asset: 'USDC',
  amount: '100.00',
  to: '0xTreasury...',
  split: [
    { address: '0xCreator...', bps: 7000 },
    { address: '0xPlatform...', bps: 3000 },
  ],
});
```

## 5. Verify a webhook

```ts
import { constructEvent } from '@etherbranch/sdk-core';

const event = await constructEvent({
  payload: rawRequestBody,
  header: request.headers['etherbranch-signature'],
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
});
```

## Try the examples

```bash
pnpm install && pnpm build
pnpm --filter @etherbranch/example-node start
pnpm --filter @etherbranch/example-express start   # http://localhost:4000
```

Both run offline with a built-in mock, so no API key is needed to explore.
