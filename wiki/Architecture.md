# Architecture

EtherBranch is a pnpm monorepo of small, composable, strongly-typed packages.

## Layers

```
┌───────────────────────────────────────────────────────────────┐
│ Adapters:  @etherbranch/react   @etherbranch/nextjs   node     │
├───────────────────────────────────────────────────────────────┤
│ Core:      @etherbranch/sdk-core  (client + resources + logic) │
├───────────────────────────────────────────────────────────────┤
│ Shared:    @etherbranch/shared   (types, errors, utils, chains)│
└───────────────────────────────────────────────────────────────┘
        │                       │                       │
   OpenAPI 3.1            Solidity templates       Focused packages
 @etherbranch/         @etherbranch/contracts     wallets · payments
  openapi-client                                  treasury · analytics · webhooks
```

## Principles

- **Single source of truth.** All domain logic lives in `sdk-core`. Focused packages
  (`wallets`, `payments`, …) re-export slices of it, so there is no duplication or drift.
- **Framework-agnostic core.** `sdk-core` uses only Web-standard APIs (`fetch`, Web Crypto), so it
  runs in Node.js, browsers, and edge runtimes. Adapters add framework glue.
- **Secure by construction.** Secret keys stay server-side; adapters ship proxies. Webhooks are
  verified with HMAC-SHA256 and constant-time comparison.
- **Testable pure helpers.** Money math, revenue splits, gas, SIWE, and webhook signing are pure
  functions with unit tests.

## HTTP client

`sdk-core` includes a dependency-free HTTP client with bearer auth, JSON encode/decode, request
timeouts, exponential backoff for idempotent/retryable requests, and structured error mapping.

## Build & release

Each package builds dual ESM/CJS bundles with type declarations via `tsup`. Versioning and publishing
are managed with Changesets and GitHub Actions.
