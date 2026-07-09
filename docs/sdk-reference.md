# SDK Reference

The `EtherBranch` client exposes one resource object per domain.

```ts
const eb = new EtherBranch({ apiKey, chainId, baseUrl, timeoutMs, maxRetries });
```

| Resource           | Key methods                                                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `eb.wallets`       | `link`, `list`, `retrieve`, `verify`, `createSmartAccount`, `unlink`                                                          |
| `eb.payments`      | `create`, `retrieve`, `list`, `createRequest`, `createStream`, `pauseStream`, `createEscrow`, `releaseEscrow`, `refundEscrow` |
| `eb.contracts`     | `templates`, `deploy`, `retrieve`, `list`, `call`, `read`, `estimateGas`                                                      |
| `eb.treasury`      | `create`, `retrieve`, `list`, `balances`, `distribute`                                                                        |
| `eb.organizations` | `create`, `retrieve`, `list`, `members`, `invite`                                                                             |
| `eb.tokens`        | `balance`, `transfer`, `reward`                                                                                               |
| `eb.nft`           | `mint`, `ownedBy`, `transfer`                                                                                                 |
| `eb.analytics`     | `summary`, `volume`                                                                                                           |
| `eb.webhooks`      | `create`, `list`, `delete`, `verify`, `constructEvent`                                                                        |

## Pure helpers

Dependency-free, tested utilities re-exported from `@etherbranch/sdk-core`:

- Amounts: `parseUnits`, `formatUnits`, `toAmount`, `formatAmount`, `weiToEth`, `ethToWei`
- Addresses: `isAddress`, `normalizeAddress`, `addressEquals`, `shortenAddress`
- Splits: `computeSplit`, `validateSplit`, `percentToBps`, `bpsToPercent`
- Gas: `estimateGasCost`, `applyGasBuffer`, `gweiToWei`, `eip1559MaxFee`
- Auth: `buildSiweMessage`
- Webhooks: `signPayload`, `verifySignature`, `constructEvent`, `parseSignatureHeader`
- Chains: `CHAINS`, `getChain`, `isSupportedChain`, `ChainId`
