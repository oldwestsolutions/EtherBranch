# @etherbranch/sdk-core

The framework-agnostic core SDK for **EtherBranch** — _Programmable Ethereum Infrastructure for the Internet_.

Make Ethereum payments as simple as integrating Stripe. Works in Node.js, browsers, and edge runtimes
with zero required wallet provider.

## Install

```bash
pnpm add @etherbranch/sdk-core
```

## Quick start

```ts
import { EtherBranch, ChainId } from '@etherbranch/sdk-core';

const eb = new EtherBranch({
  apiKey: process.env.ETHERBRANCH_API_KEY!,
  chainId: ChainId.Base,
});

// Accept a USDC payment
const payment = await eb.payments.create({
  asset: 'USDC',
  amount: '25.00',
  to: '0xRecipient...',
});

// Split revenue across collaborators
const request = await eb.payments.create({
  asset: 'USDC',
  amount: '100.00',
  to: '0xTreasury...',
  split: [
    { address: '0xCreator...', bps: 7000 },
    { address: '0xPlatform...', bps: 3000 },
  ],
});
```

## Resource groups

`wallets`, `payments`, `contracts`, `treasury`, `organizations`, `tokens`, `nft`, `analytics`, `webhooks`.

## Pure helpers

The SDK ships tested, dependency-free helpers you can use anywhere:

```ts
import {
  computeSplit,
  buildSiweMessage,
  verifySignature,
  applyGasBuffer,
} from '@etherbranch/sdk-core';

computeSplit(100n, [
  { address: '0xa...', bps: 3333 },
  { address: '0xb...', bps: 3333 },
  { address: '0xc...', bps: 3334 },
]); // sums exactly to 100n via the largest-remainder method
```

## Webhooks

```ts
import { constructEvent } from '@etherbranch/sdk-core';

const event = await constructEvent({
  payload: rawBody,
  header: req.headers['etherbranch-signature'],
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
});
```

See the [documentation](../../docs) for the full API reference.
