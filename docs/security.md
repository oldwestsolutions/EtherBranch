# Security Best Practices

- **Never expose secret keys.** Keep `sk_…` keys server-side. Use a proxy for browser/mobile clients.
- **Never hard-code secrets or private keys.** Load them from environment variables or a secrets manager.
- **Verify every webhook.** Use `constructEvent`/`verifySignature` with the raw body before trusting a payload.
- **Rotate keys** regularly and scope them to the minimum role required (RBAC).
- **Use idempotency keys** for mutating requests to make retries safe.
- **Validate addresses** with `isAddress`/`normalizeAddress` before use.
- **Prefer testnets** (`Sepolia`, `Base Sepolia`) during development.
- **Rate limiting & audit logs** are enforced server-side; handle `rate_limited` errors with backoff (the SDK retries idempotent requests automatically).

## Supported auth mechanisms

API keys, OAuth, JWT sessions, wallet verification (SIWE), transaction signing, and webhook signature
verification. See [Authentication](./authentication.md).
