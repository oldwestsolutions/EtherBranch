# Analytics

Query payment volume, counts, and unique wallets.

```ts
const summary = await eb.analytics.summary({ asset: 'USDC' });
// { totalVolume, totalPayments, uniqueWallets, asset }

const series = await eb.analytics.volume({ interval: 'day', asset: 'USDC' });
// [{ timestamp, volume, count }, ...]
```

Render a summary with the React `RevenueDashboard` component:

```tsx
import { RevenueDashboard } from '@etherbranch/react';
<RevenueDashboard summary={summary} decimals={6} />;
```
