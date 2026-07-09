# Smart Contracts

EtherBranch ships audited-style Solidity templates you can deploy through the API or directly. The
sources live in [`@etherbranch/contracts`](../packages/contracts).

## Templates

| Template id             | Contract               | Purpose                            |
| ----------------------- | ---------------------- | ---------------------------------- |
| `revenue-split`         | `RevenueSplit`         | Forward ETH/ERC-20 by basis points |
| `organization-treasury` | `OrganizationTreasury` | M-of-N multisig treasury           |
| `subscription-billing`  | `SubscriptionBilling`  | Recurring USDC billing             |
| `escrow`                | `Escrow`               | Two-party escrow with arbiter      |
| `creator-royalties`     | —                      | EIP-2981 royalty router            |
| `payroll`               | —                      | Streaming payroll                  |
| `membership-rewards`    | —                      | Token-gated rewards (ERC-1155)     |
| `nft-collection`        | —                      | ERC-721 collection with royalties  |

List them programmatically:

```ts
import { CONTRACT_TEMPLATES, listTemplates } from '@etherbranch/sdk-core';
listTemplates('revenue'); // filter by category
```

## Deploy

```ts
const contract = await eb.contracts.deploy({
  templateId: 'escrow',
  chainId: ChainId.Base,
  args: { payer, payee, arbiter },
});
```

## Interact

```ts
await eb.contracts.call({ contractId: contract.id, method: 'release', args: [] });
const gas = await eb.contracts.estimateGas({ contractId: contract.id, method: 'release' });
```

## Use the raw sources

```ts
import { getTemplateSource } from '@etherbranch/contracts';
const solidity = getTemplateSource('revenue-split'); // full .sol source
```
