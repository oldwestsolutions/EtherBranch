# EtherBranch Examples

Production-style examples showing how to integrate EtherBranch.

| Example                                  | Stack              | Status       | What it shows                                            |
| ---------------------------------------- | ------------------ | ------------ | -------------------------------------------------------- |
| [`express`](./express)                   | Node + Express     | ✅ Runnable  | Payments BFF, revenue splits, verified webhooks, demo UI |
| [`node`](./node)                         | Node (tsx)         | ✅ Runnable  | Payments, splits, SIWE, webhook signing/verification     |
| [`nextjs`](./nextjs)                     | Next.js App Router | 📄 Reference | Route handlers, server actions, webhook route            |
| [`react`](./react)                       | React + Vite       | 📄 Reference | `EtherBranchProvider`, wallet connect, payment button    |
| [`marketplace`](./marketplace)           | Node               | 📄 Reference | Escrowed marketplace payments                            |
| [`creator-platform`](./creator-platform) | Node               | 📄 Reference | Creator royalties + revenue routing                      |
| [`ecommerce`](./ecommerce)               | Node               | 📄 Reference | USDC checkout                                            |
| [`gaming`](./gaming)                     | Node               | 📄 Reference | In-game token rewards                                    |
| [`dao`](./dao)                           | Node               | 📄 Reference | Treasury distribution to members                         |
| [`crowdfunding`](./crowdfunding)         | Node               | 📄 Reference | Streaming/escrow-backed campaigns                        |
| [`payroll`](./payroll)                   | Node               | 📄 Reference | Streaming payroll                                        |

## Running the runnable examples

The runnable examples default to an **offline mock mode**, so no API key is required:

```bash
pnpm install
pnpm build                                   # build the workspace packages first
pnpm --filter @etherbranch/example-node start
pnpm --filter @etherbranch/example-express start   # then open http://localhost:4000
```

To run against the live API, set `ETHERBRANCH_API_KEY` and remove the `fetch` override shown in each example's source.
