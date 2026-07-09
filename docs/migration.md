# Migration Guides

## From a direct RPC / ethers integration

- Replace bespoke transaction plumbing with `eb.payments.create(...)`.
- Replace manual `SafeERC20` transfers with `eb.tokens.transfer(...)`.
- Replace custom splitter contracts with the `revenue-split` template or `split` on a payment.

## From Stripe (mental model)

| Stripe                   | EtherBranch                              |
| ------------------------ | ---------------------------------------- |
| `PaymentIntent`          | `payments.create`                        |
| `Checkout Session`       | `payments.createRequest`                 |
| `Subscription`           | `subscription-billing` contract template |
| `Connect` transfers      | revenue `split` / `treasury.distribute`  |
| Webhook `constructEvent` | `constructEvent` (same ergonomics)       |

## Versioning

EtherBranch follows [Semantic Versioning](https://semver.org). Breaking changes are released in major
versions with a migration note here and a Changesets entry in `CHANGELOG.md`.
