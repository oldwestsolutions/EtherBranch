# @etherbranch/shared

Framework-agnostic primitives shared across the [EtherBranch](https://github.com/oldwestsolutions/EtherBranch)
developer platform.

- **Types** — `Address`, `Hash`, `Hex`, `ChainId`, `Amount`, `ClientConfig`, and more.
- **Errors** — a structured `EtherBranchError` hierarchy with stable `code`s.
- **Chains** — metadata and canonical USDC addresses for supported EVM chains.
- **Utilities** — pure helpers for hex, address, and token-amount math.

```ts
import { parseUnits, formatAmount, toAmount, isAddress } from '@etherbranch/shared';

parseUnits('1.5', 6); // 1500000n
formatAmount(toAmount('12.5', 'USDC')); // '12.5 USDC'
isAddress('0x52908400098527886E0F7030069857D2E4169EE7'); // true
```

This package has no runtime dependencies and works in Node.js, browsers, and edge runtimes.
