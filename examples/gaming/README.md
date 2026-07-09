# Gaming Rewards Example (reference)

Distribute in-game ERC-20 token rewards to players in batches.

```ts
await eb.tokens.reward({
  token: gameToken,
  recipients: [
    { address: player1, amount: '100' },
    { address: player2, amount: '250' },
    { address: player3, amount: '50' },
  ],
});
```

Combine with the `membership-rewards` (ERC-1155) contract template for token-gated perks.
