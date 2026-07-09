# Installation

EtherBranch ships as a set of small, tree-shakeable packages. Install only what you need.

## Core

```bash
pnpm add @etherbranch/sdk-core
```

## Framework adapters

```bash
pnpm add @etherbranch/react react react-dom     # React
pnpm add @etherbranch/nextjs                     # Next.js App Router
pnpm add @etherbranch/node express               # Express / Node servers
```

## CLI

```bash
pnpm add -g @etherbranch/cli
etherbranch doctor
```

## Focused packages

If you only need one domain, use a focused package that re-exports the relevant surface:

```bash
pnpm add @etherbranch/payments   # payments, splits, streaming, escrow
pnpm add @etherbranch/wallets    # linking, verification, SIWE
pnpm add @etherbranch/webhooks   # signature verification (edge-friendly)
```

## Requirements

- Node.js 18.18+ (for `fetch` and Web Crypto). Browsers and edge runtimes are supported.
- ESM and CommonJS builds are both provided.
