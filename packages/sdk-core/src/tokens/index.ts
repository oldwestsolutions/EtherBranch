import type { Address, ChainId } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';

/** ERC-20 token metadata and balance. */
export interface TokenBalance {
  token: Address;
  symbol: string;
  decimals: number;
  /** Balance in the smallest unit, as a decimal string. */
  balance: string;
}

export interface TransferTokenParams {
  token: Address;
  to: Address;
  /** Human-readable amount, e.g. `"100"`. */
  amount: string;
  from?: Address;
  chainId?: ChainId;
}

export interface RewardParams {
  token: Address;
  recipients: { address: Address; amount: string }[];
  chainId?: ChainId;
}

/** ERC-20 token operations: balances, transfers, and reward distribution. */
export class TokensResource extends Resource {
  balance(token: Address, owner: Address, chainId?: ChainId): Promise<TokenBalance> {
    return this.http.request('GET', `/v1/tokens/${token}/balance`, {
      query: { owner, chainId },
    });
  }

  transfer(params: TransferTokenParams): Promise<{ id: string; status: string }> {
    return this.http.request('POST', '/v1/tokens/transfer', { body: params });
  }

  /** Distribute token rewards to many recipients in a single batch. */
  reward(params: RewardParams): Promise<{ id: string; status: string }> {
    return this.http.request('POST', '/v1/tokens/rewards', { body: params });
  }
}
