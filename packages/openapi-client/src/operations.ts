import type { Address, AssetSymbol, ChainId, Page } from '@etherbranch/shared';
import { operation } from './index.js';

/** Minimal response shapes mirroring the OpenAPI components. */
export interface PaymentDto {
  id: string;
  status: string;
  asset: AssetSymbol;
  amount: string;
  to: Address;
  chainId: ChainId;
}

export interface WalletDto {
  id: string;
  address: Address;
  verified: boolean;
  chainId: ChainId;
}

export interface CreatePaymentBody {
  asset: AssetSymbol;
  amount: string;
  to: Address;
  chainId?: ChainId;
}

/**
 * Typed operation registry. Each entry infers its request and response types
 * when used with {@link OpenApiClient.call}.
 */
export const operations = {
  createPayment: operation<PaymentDto, CreatePaymentBody>('POST', '/v1/payments'),
  getPayment: operation<PaymentDto>('GET', '/v1/payments/:id'),
  listPayments: operation<Page<PaymentDto>>('GET', '/v1/payments'),
  listWallets: operation<Page<WalletDto>>('GET', '/v1/wallets'),
} as const;
