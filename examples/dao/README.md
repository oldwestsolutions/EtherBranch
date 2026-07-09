# DAO Treasury Example (reference)

Distribute treasury funds to contributors by basis points, with multi-sig approval.

```ts
const treasury = await eb.treasury.create({
  name: 'Core Contributors',
  signers: [signer1, signer2, signer3],
  threshold: 2,
});

await eb.treasury.distribute(treasury.id, {
  asset: 'USDC',
  amount: '10000',
  recipients: [
    { address: contributorA, bps: 4000 },
    { address: contributorB, bps: 3500 },
    { address: contributorC, bps: 2500 },
  ],
});
```

Deploy the `organization-treasury` contract template for on-chain M-of-N settlement.
