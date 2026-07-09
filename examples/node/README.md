# EtherBranch Node Quickstart

A single script that demonstrates the core EtherBranch flows, fully offline:

1. Create a USDC payment
2. Split revenue across collaborators (exact largest-remainder math)
3. Build a Sign-In With Ethereum (EIP-4361) message
4. Sign and verify a webhook payload

## Run

```bash
pnpm install
pnpm build
pnpm --filter @etherbranch/example-node start
```

Remove the `fetch: mockFetch()` override and set `ETHERBRANCH_API_KEY` to run against the live API.
