# Troubleshooting

## `AuthenticationError: An apiKey is required`

Pass `apiKey` to the client, or set `ETHERBRANCH_API_KEY`. In the CLI, run `etherbranch login`.

## `WebhookVerificationError`

- Ensure you pass the **raw** request body, not a parsed/re-serialized object.
- Confirm the signing secret matches the endpoint (`whsec_…`).
- Check server clock skew — signatures expire after 5 minutes by default (`toleranceSeconds`).

## `No global fetch is available`

You're on Node < 18. Upgrade Node, or pass a `fetch` implementation in the client config.

## `RateLimitError`

The SDK automatically retries idempotent requests with backoff. For non-idempotent requests, retry
after `error.retryAfter` seconds.

## Amounts look wrong

API responses use the asset's smallest unit. Format with `formatUnits(value, decimals)` (USDC = 6,
ETH = 18).
