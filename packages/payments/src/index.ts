/**
 * @etherbranch/payments
 *
 * Focused entry point for payments, revenue splits, streaming, and escrow.
 * Re-exports the payments surface of `@etherbranch/sdk-core`.
 */
export {
  PaymentsResource,
  computeSplit,
  validateSplit,
  percentToBps,
  bpsToPercent,
  TOTAL_BPS,
  type SplitRecipient,
  type SplitPayout,
  type Payment,
  type CreatePaymentParams,
  type PaymentRequest,
  type CreatePaymentRequestParams,
  type PaymentStream,
  type CreateStreamParams,
  type Escrow,
  type CreateEscrowParams,
} from '@etherbranch/sdk-core';
