# Creator Platform Example (reference)

Route revenue to creators automatically with on-chain splits and royalties.

```ts
import { EtherBranch } from '@etherbranch/sdk-core';
const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });

// Split each sale: 85% creator, 10% platform, 5% collaborator.
await eb.payments.create({
  asset: 'USDC',
  amount: '19.99',
  to: platformTreasury,
  split: [
    { address: creator, bps: 8500, label: 'creator' },
    { address: platform, bps: 1000, label: 'platform' },
    { address: collaborator, bps: 500, label: 'collaborator' },
  ],
});
```

Use the `creator-royalties` (EIP-2981) contract template for secondary-sale royalties.
