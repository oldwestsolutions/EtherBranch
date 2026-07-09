<div align="center">

# EtherBranch

### Programmable Ethereum Infrastructure for the Internet

The official EtherBranch developer platform — add Ethereum-native payments, wallet connectivity,
programmable smart contracts, revenue routing, treasury management, and digital-asset ownership to
any application. Make Ethereum payments as simple as integrating Stripe.

[Documentation](./docs) · [Examples](./examples) · [API Reference](./openapi/etherbranch.openapi.yaml) · [Wiki](./wiki) · [Roadmap](./ROADMAP.md)

</div>

---

> This repository is the **developer platform** for EtherBranch: SDKs, smart-contract templates, a
> CLI, documentation, examples, and infrastructure tooling. The production website, dashboard, and
> backend live elsewhere.

## Highlights

- **Wallet-agnostic** — works with any EIP-1193 wallet, no provider lock-in.
- **Strongly typed** — end-to-end TypeScript, ESM + CommonJS, tree-shakeable.
- **Framework-agnostic core** — Node.js, browsers, and edge runtimes, with React / Next.js / Node adapters.
- **Batteries included** — payments, revenue splits, streaming, escrow, treasuries, NFTs, tokens, analytics, webhooks.
- **Secure by default** — server-side secrets, signed webhooks, RBAC, idempotency, nothing hard-coded.
- **Cross-chain ready** — Ethereum, Base, Optimism, Arbitrum, Polygon.

## Quick start

```bash
pnpm add @etherbranch/sdk-core
```

```ts
import { EtherBranch, ChainId } from '@etherbranch/sdk-core';

const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY!, chainId: ChainId.Base });

const payment = await eb.payments.create({ asset: 'USDC', amount: '25.00', to: '0xRecipient...' });
console.log(payment.id, payment.status);
```

Try it live, offline, with no credentials:

```bash
pnpm install && pnpm build
pnpm --filter @etherbranch/example-express start   # http://localhost:4000
```

## Packages

| Package                                                    | Description                          |
| ---------------------------------------------------------- | ------------------------------------ |
| [`@etherbranch/sdk-core`](./packages/sdk-core)             | Framework-agnostic core SDK          |
| [`@etherbranch/react`](./packages/react)                   | React components & hooks             |
| [`@etherbranch/nextjs`](./packages/nextjs)                 | Next.js App Router integration       |
| [`@etherbranch/node`](./packages/node)                     | Express / Node server helpers        |
| [`@etherbranch/cli`](./packages/cli)                       | Official command-line interface      |
| [`@etherbranch/contracts`](./packages/contracts)           | Solidity contract templates          |
| [`@etherbranch/wallets`](./packages/wallets)               | Wallet linking, verification, SIWE   |
| [`@etherbranch/payments`](./packages/payments)             | Payments, splits, streaming, escrow  |
| [`@etherbranch/treasury`](./packages/treasury)             | Treasury management                  |
| [`@etherbranch/analytics`](./packages/analytics)           | Analytics & transaction history      |
| [`@etherbranch/webhooks`](./packages/webhooks)             | Webhook verification (edge-friendly) |
| [`@etherbranch/openapi-client`](./packages/openapi-client) | Lightweight typed HTTP client        |

## Repository structure

```text
packages/     SDKs, CLI, contracts, and focused packages
examples/     runnable and reference integrations
docs/         developer documentation
wiki/         GitHub Wiki sources
openapi/      OpenAPI 3.1 specification
templates/    project starter templates
github-actions/  reusable composite actions
docker/ · kubernetes/ · helm/ · terraform/   deployment tooling
.github/      CI/CD workflows and community health files
```

## Development

Requires Node.js 18.18+ and pnpm 9+.

```bash
pnpm install     # install workspace dependencies
pnpm build       # build all packages
pnpm test        # run the test suite (Vitest)
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit across packages
pnpm format      # Prettier
pnpm changeset   # record a versioned change
```

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) and [`AGENTS.md`](./AGENTS.md).

## Security

Report vulnerabilities per [`SECURITY.md`](./SECURITY.md). Never commit secrets or private keys.

## License

[MIT](./LICENSE) © Old West Solutions — EtherBranch
