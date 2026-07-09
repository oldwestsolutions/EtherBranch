# NFTs & Tokens

## ERC-20 tokens

```ts
const balance = await eb.tokens.balance(tokenAddress, ownerAddress);
await eb.tokens.transfer({ token: tokenAddress, to: recipient, amount: '100' });

// Batch reward distribution
await eb.tokens.reward({
  token: tokenAddress,
  recipients: [
    { address: player1, amount: '100' },
    { address: player2, amount: '250' },
  ],
});
```

## NFTs (ERC-721 & ERC-1155)

```ts
const nft = await eb.nft.mint({
  contract: collectionAddress,
  to: owner,
  standard: 'ERC721',
  metadataUri: 'ipfs://…',
});

const owned = await eb.nft.ownedBy(owner);

await eb.nft.transfer({ contract: collectionAddress, tokenId: nft.tokenId, to: recipient });
```
