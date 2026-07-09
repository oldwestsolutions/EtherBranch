# Treasury Management

Run an organization treasury with multi-sig approvals and programmatic distributions.

```ts
const treasury = await eb.treasury.create({
  name: 'Core Contributors',
  signers: [signer1, signer2, signer3],
  threshold: 2, // 2-of-3 approvals
});

const balances = await eb.treasury.balances(treasury.id);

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

For fully on-chain settlement, deploy the `organization-treasury` contract template.
