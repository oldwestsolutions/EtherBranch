import {
  idempotencyKey as generateIdempotencyKey,
  type ListOptions,
  type Page,
} from '@etherbranch/shared';
import { Resource } from '../resources/base.js';
import type {
  CreateEscrowParams,
  CreatePaymentParams,
  CreatePaymentRequestParams,
  CreateStreamParams,
  Escrow,
  Payment,
  PaymentRequest,
  PaymentStream,
} from './types.js';

/**
 * Move value on-chain: one-off ETH/USDC payments, shareable payment requests,
 * streaming payments, and escrow.
 */
export class PaymentsResource extends Resource {
  /** Create a payment. Automatically generates an idempotency key when omitted. */
  create(params: CreatePaymentParams): Promise<Payment> {
    const { idempotencyKey, ...body } = params;
    return this.http.request('POST', '/v1/payments', {
      body,
      idempotencyKey: idempotencyKey ?? generateIdempotencyKey('pay'),
    });
  }

  retrieve(paymentId: string): Promise<Payment> {
    return this.http.request('GET', `/v1/payments/${paymentId}`);
  }

  list(options: ListOptions = {}): Promise<Page<Payment>> {
    return this.http.request('GET', '/v1/payments', { query: { ...options } });
  }

  /** Create a shareable payment request (hosted checkout link). */
  createRequest(params: CreatePaymentRequestParams): Promise<PaymentRequest> {
    return this.http.request('POST', '/v1/payment-requests', { body: params });
  }

  /** Open a streaming payment that releases value per second. */
  createStream(params: CreateStreamParams): Promise<PaymentStream> {
    return this.http.request('POST', '/v1/streams', { body: params });
  }

  /** Pause an active stream. */
  pauseStream(streamId: string): Promise<PaymentStream> {
    return this.http.request('POST', `/v1/streams/${streamId}/pause`);
  }

  /** Create an escrow that holds funds until released or refunded. */
  createEscrow(params: CreateEscrowParams): Promise<Escrow> {
    return this.http.request('POST', '/v1/escrows', { body: params });
  }

  /** Release escrowed funds to the payee. */
  releaseEscrow(escrowId: string): Promise<Escrow> {
    return this.http.request('POST', `/v1/escrows/${escrowId}/release`);
  }

  /** Refund escrowed funds to the payer. */
  refundEscrow(escrowId: string): Promise<Escrow> {
    return this.http.request('POST', `/v1/escrows/${escrowId}/refund`);
  }
}
