import type { Address, ChainId, ListOptions, Page } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';
import type { SplitRecipient } from '../payments/splits.js';

/** An organization treasury account holding multiple assets. */
export interface Treasury {
  id: string;
  name: string;
  address: Address;
  chainId: ChainId;
  signers: Address[];
  threshold: number;
  createdAt: string;
}

/** A single asset balance held by a treasury. */
export interface TreasuryBalance {
  asset: string;
  /** Balance in the smallest unit, as a decimal string. */
  balance: string;
  decimals: number;
}

export interface CreateTreasuryParams {
  name: string;
  signers: Address[];
  threshold: number;
  chainId?: ChainId;
}

export interface DistributeParams {
  asset: string;
  amount: string;
  recipients: SplitRecipient[];
}

/** Treasury management: multi-sig accounts, balances, and distributions. */
export class TreasuryResource extends Resource {
  create(params: CreateTreasuryParams): Promise<Treasury> {
    return this.http.request('POST', '/v1/treasuries', { body: params });
  }

  retrieve(treasuryId: string): Promise<Treasury> {
    return this.http.request('GET', `/v1/treasuries/${treasuryId}`);
  }

  list(options: ListOptions = {}): Promise<Page<Treasury>> {
    return this.http.request('GET', '/v1/treasuries', { query: { ...options } });
  }

  balances(treasuryId: string): Promise<TreasuryBalance[]> {
    return this.http.request('GET', `/v1/treasuries/${treasuryId}/balances`);
  }

  /** Distribute treasury funds across recipients by basis points. */
  distribute(
    treasuryId: string,
    params: DistributeParams,
  ): Promise<{ id: string; status: string }> {
    return this.http.request('POST', `/v1/treasuries/${treasuryId}/distribute`, { body: params });
  }
}
