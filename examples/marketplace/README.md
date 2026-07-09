# Marketplace Example (reference)

An escrow-backed marketplace: buyers fund escrow, sellers ship, funds release on confirmation.

```ts
import { EtherBranch } from '@etherbranch/sdk-core';
const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });

// 1. Buyer funds escrow when placing an order.
const escrow = await eb.payments.createEscrow({
  asset: 'USDC',
  amount: '250.00',
  payer: buyer,
  payee: seller,
});

// 2. Release to the seller once the buyer confirms delivery.
await eb.payments.releaseEscrow(escrow.id);

// 3. Or refund the buyer on dispute.
// await eb.payments.refundEscrow(escrow.id);
```

Deploy the on-chain `Escrow` template from `@etherbranch/contracts` for non-custodial settlement.
