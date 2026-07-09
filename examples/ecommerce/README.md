# Ecommerce Checkout Example (reference)

Accept USDC at checkout and fulfil orders from a verified webhook.

```ts
// Server: create a payment request (hosted checkout link).
const request = await eb.payments.createRequest({
  asset: 'USDC',
  amount: '49.00',
  description: 'Order #1234',
  expiresInSeconds: 900,
});
// Redirect the customer to `request.url`.

// Webhook: fulfil the order when payment_request.paid arrives.
// See the Express example for verified webhook handling.
```
