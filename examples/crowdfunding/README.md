# Crowdfunding Example (reference)

Collect pledges into escrow and stream funds to the creator as milestones are met.

```ts
// Pledges are escrowed until the goal is reached.
const escrow = await eb.payments.createEscrow({
  asset: 'USDC',
  amount: '500.00',
  payer: backer,
  payee: campaignWallet,
});

// On success, stream funds to the creator over the project duration.
await eb.payments.createStream({
  asset: 'USDC',
  to: creator,
  totalAmount: '50000',
  durationSeconds: 60 * 60 * 24 * 90, // 90 days
});
```
