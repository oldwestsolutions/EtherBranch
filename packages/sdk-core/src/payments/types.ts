import type { Address, AssetSymbol, ChainId, Hash, TransactionStatus } from '@etherbranch/shared';
import type { SplitRecipient } from './splits.js';

/** A payment moving value on-chain through EtherBranch. */
export interface Payment {
  id: string;
  status: TransactionStatus;
  asset: AssetSymbol;
  /** Amount in the smallest unit, as a decimal string. */
  amount: string;
  from: Address;
  to: Address;
  chainId: ChainId;
  txHash?: Hash;
  createdAt: string;
  metadata?: Record<string, string>;
}

export interface CreatePaymentParams {
  asset: AssetSymbol;
  /** Human-readable amount, e.g. `"25.00"`. */
  amount: string;
  to: Address;
  from?: Address;
  chainId?: ChainId;
  /** Optionally split the payment across multiple recipients. */
  split?: SplitRecipient[];
  metadata?: Record<string, string>;
  idempotencyKey?: string;
}

/** A shareable request that a payer can fulfil. */
export interface PaymentRequest {
  id: string;
  url: string;
  asset: AssetSymbol;
  amount: string;
  status: 'open' | 'paid' | 'expired' | 'canceled';
  chainId: ChainId;
  expiresAt?: string;
}

export interface CreatePaymentRequestParams {
  asset: AssetSymbol;
  amount: string;
  chainId?: ChainId;
  description?: string;
  expiresInSeconds?: number;
  metadata?: Record<string, string>;
}

/** A continuous, per-second payment stream. */
export interface PaymentStream {
  id: string;
  asset: AssetSymbol;
  from: Address;
  to: Address;
  /** Amount released per second, in the smallest unit. */
  ratePerSecond: string;
  startAt: string;
  endAt?: string;
  status: 'active' | 'paused' | 'ended';
}

export interface CreateStreamParams {
  asset: AssetSymbol;
  to: Address;
  /** Total amount to stream, e.g. `"1000"`. */
  totalAmount: string;
  durationSeconds: number;
  chainId?: ChainId;
}

/** Escrow holding funds until release conditions are met. */
export interface Escrow {
  id: string;
  asset: AssetSymbol;
  amount: string;
  payer: Address;
  payee: Address;
  status: 'funded' | 'released' | 'refunded' | 'disputed';
  chainId: ChainId;
}

export interface CreateEscrowParams {
  asset: AssetSymbol;
  amount: string;
  payer: Address;
  payee: Address;
  chainId?: ChainId;
  metadata?: Record<string, string>;
}
