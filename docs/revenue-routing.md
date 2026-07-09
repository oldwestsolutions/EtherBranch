# Revenue Routing

Split a payment across many recipients by basis points (1 bp = 0.01%). Weights must sum to 10000.

```ts
await eb.payments.create({
  asset: 'USDC',
  amount: '100.00',
  to: '0xTreasury...',
  split: [
    { address: '0xCreator...', bps: 7000, label: 'creator' },
    { address: '0xPlatform...', bps: 3000, label: 'platform' },
  ],
});
```

## Exact, deterministic math

EtherBranch distributes indivisible units using the **largest-remainder method**, so payouts always
sum exactly to the total — no dust is lost or created. The math is available as a pure helper:

```ts
import { computeSplit, parseUnits } from '@etherbranch/sdk-core';

const payouts = computeSplit(parseUnits('100', 6), [
  { address: '0xa...', bps: 3333 },
  { address: '0xb...', bps: 3333 },
  { address: '0xc...', bps: 3334 },
]);
// payouts sum exactly to 100_000000n
```

## On-chain settlement

For non-custodial routing, deploy the `revenue-split` contract template:

```ts
const contract = await eb.contracts.deploy({
  templateId: 'revenue-split',
  args: { payees: ['0xa...', '0xb...'], shares: [7000, 3000] },
});
```

## Helpers

- `percentToBps(12.5) // 1250`
- `bpsToPercent(1250) // 12.5`
- `validateSplit(recipients)` throws on invalid weights or addresses.
