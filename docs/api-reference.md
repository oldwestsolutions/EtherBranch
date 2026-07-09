# API Reference

The complete REST API is described by the [OpenAPI 3.1 specification](../openapi/etherbranch.openapi.yaml).

- **Base URL:** `https://api.etherbranch.dev`
- **Auth:** `Authorization: Bearer <apiKey>`
- **Content type:** `application/json`
- **Errors:** `{ "error": { "code", "message", "details" } }`

## Generate a client

```bash
npx openapi-typescript openapi/etherbranch.openapi.yaml -o etherbranch.d.ts
```

## Resource groups

| Group      | Base path                                                            |
| ---------- | -------------------------------------------------------------------- |
| Wallets    | `/v1/wallets`                                                        |
| Payments   | `/v1/payments`, `/v1/payment-requests`, `/v1/streams`, `/v1/escrows` |
| Contracts  | `/v1/contracts`                                                      |
| Treasuries | `/v1/treasuries`                                                     |
| Tokens     | `/v1/tokens`                                                         |
| NFTs       | `/v1/nfts`                                                           |
| Analytics  | `/v1/analytics`                                                      |
| Webhooks   | `/v1/webhook-endpoints`                                              |

See the [SDK Reference](./sdk-reference.md) for the typed method mapping.
