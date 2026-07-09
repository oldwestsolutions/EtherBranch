import type { ListOptions, Page } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';
import type {
  CreateSmartAccountParams,
  LinkWalletParams,
  VerifyWalletParams,
  Wallet,
} from './types.js';

/**
 * Wallet linking, verification, and smart-account management.
 *
 * Works with any EIP-1193 compatible wallet — EtherBranch never requires a
 * specific wallet provider.
 */
export class WalletsResource extends Resource {
  /** Link an externally-owned wallet to the current account. */
  link(params: LinkWalletParams): Promise<Wallet> {
    return this.http.request('POST', '/v1/wallets', { body: params });
  }

  /** List linked wallets. */
  list(options: ListOptions = {}): Promise<Page<Wallet>> {
    return this.http.request('GET', '/v1/wallets', { query: { ...options } });
  }

  /** Retrieve a single wallet by id. */
  retrieve(walletId: string): Promise<Wallet> {
    return this.http.request('GET', `/v1/wallets/${walletId}`);
  }

  /**
   * Verify wallet ownership by submitting a SIWE message and its signature.
   * Use {@link buildSiweMessage} to construct the message shown to the user.
   */
  verify(params: VerifyWalletParams): Promise<Wallet> {
    return this.http.request('POST', '/v1/wallets/verify', { body: params });
  }

  /** Deploy or reference a smart account (ERC-4337) owned by the given address. */
  createSmartAccount(params: CreateSmartAccountParams): Promise<Wallet> {
    return this.http.request('POST', '/v1/wallets/smart-accounts', { body: params });
  }

  /** Remove a linked wallet. */
  unlink(walletId: string): Promise<{ id: string; deleted: true }> {
    return this.http.request('DELETE', `/v1/wallets/${walletId}`);
  }
}
