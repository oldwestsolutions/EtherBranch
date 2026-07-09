# Wallet Integration

EtherBranch works with any EIP-1193 compatible wallet — MetaMask, Rabby, Coinbase Wallet, and more.

## Connect a wallet (React)

```tsx
import { WalletConnectButton, EtherBranchProvider, ChainId } from '@etherbranch/react';

<EtherBranchProvider apiBaseUrl="/api/etherbranch" chainId={ChainId.Base}>
  <WalletConnectButton onConnected={(address) => console.log(address)} />
</EtherBranchProvider>;
```

The `useWallet()` hook exposes `address`, `chainId`, `connect()`, and `disconnect()`.

## Link and verify a wallet

```ts
// Link a wallet to the current account.
const wallet = await eb.wallets.link({ address, chainId: ChainId.Base });

// Verify ownership with a signed SIWE message.
const verified = await eb.wallets.verify({ address, message, signature });
```

## Smart accounts

Create or reference an ERC-4337 smart account owned by an address:

```ts
const smart = await eb.wallets.createSmartAccount({ owner: address });
```

## API

| Method                               | Description                      |
| ------------------------------------ | -------------------------------- |
| `wallets.link(params)`               | Link an EOA to the account       |
| `wallets.list(opts)`                 | List linked wallets              |
| `wallets.retrieve(id)`               | Get a wallet                     |
| `wallets.verify(params)`             | Verify ownership via SIWE        |
| `wallets.createSmartAccount(params)` | Create/reference a smart account |
| `wallets.unlink(id)`                 | Remove a linked wallet           |
