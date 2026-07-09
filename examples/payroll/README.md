# Payroll Example (reference)

Pay contributors with continuous, per-second streaming payments.

```ts
// Stream a monthly salary in USDC over 30 days.
const stream = await eb.payments.createStream({
  asset: 'USDC',
  to: employee,
  totalAmount: '8000',
  durationSeconds: 60 * 60 * 24 * 30,
});

// Pause if someone leaves mid-cycle.
await eb.payments.pauseStream(stream.id);
```

Deploy the `payroll` contract template for non-custodial, on-chain streaming.
