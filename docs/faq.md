# FAQ

**Does EtherBranch require a specific wallet?**
No. It works with any EIP-1193 wallet. There is no vendor lock-in.

**Which chains are supported?**
Ethereum, Base, Optimism, Arbitrum, and Polygon (plus Sepolia and Base Sepolia testnets). The API is
cross-chain ready by design.

**Can I use it from the browser?**
Yes, via `@etherbranch/react`, but keep your secret key server-side and call through a proxy.

**ESM or CommonJS?**
Both. Every package ships dual builds with full type declarations.

**How are revenue splits kept exact?**
The largest-remainder method distributes indivisible units so payouts always sum to the total.

**How do I test without credentials?**
Run the `node` and `express` examples — they use an offline mock of the API.

**Is it open source?**
Yes, MIT licensed. Contributions welcome — see [`CONTRIBUTING.md`](../CONTRIBUTING.md).
