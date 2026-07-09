/**
 * @etherbranch/wallets
 *
 * Focused entry point for wallet linking, verification, SIWE authentication, and
 * smart accounts. Re-exports the wallet surface of `@etherbranch/sdk-core`.
 */
export {
  WalletsResource,
  buildSiweMessage,
  type SiweMessageParams,
  type Wallet,
  type LinkWalletParams,
  type VerifyWalletParams,
  type CreateSmartAccountParams,
} from '@etherbranch/sdk-core';
