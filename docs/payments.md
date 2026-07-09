# Payments (ETH & USDC)

## One-off payments

```ts
const payment = await eb.payments.create({
  asset: 'USDC',      // or 'ETH', or any supported ERC-20 symbol
  amount: '25.00',    // human-readable; converted to smallest units
  to: '0xRecipient...',
});
```

Amounts you send are human-readable strings. Amounts returned by the API are in the asset's smallest
unit as a decimal string — use `formatUnits` to display them:

```ts
import { formatUnits } from '@etherbranch/sdk-core';
formatUnits(payment.amount, 6); // USDC has 6 decimals
```

## Payment requests (hosted checkout)

```ts
const request = await eb.payments.createRequest({
  asset: 'USDC',
  amount: '49.00',
  description: 'Order #1234',
  expiresInSeconds: 900,
});
// Redirect the customer to request.url
```

## Streaming payments

```ts
const stream = await eb.payments.createStream({
  asset: 'USDC',
  to: employee,
  totalAmount: '8000',
  durationSeconds: 60 * 60 * 24 * 30, // 30 days
});
await eb.payments.pauseStream(stream.id);
```

## Escrow

```ts
const escrow = await eb.payments.createEscrow({ asset: 'USDC', amount: '250.00', payer, payee });
await eb.payments.releaseEscrow(escrow.id); // or refundEscrow(escrow.id)
```

## Gas helpers

```ts
import { applyGasBuffer, estimateGasCost, gweiToWei } from '@etherbranch/sdk-core';

const limit = applyGasBuffer(21000n, 20);           // +20% headroom
const cost = estimateGasCost(limit, gweiToWei(30)); // max fee in wei
```
