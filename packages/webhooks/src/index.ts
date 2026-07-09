/**
 * @etherbranch/webhooks
 *
 * Focused entry point for verifying inbound webhooks in any runtime, including
 * serverless and edge. Re-exports the webhook surface of `@etherbranch/sdk-core`.
 */
export {
  WebhooksResource,
  verifySignature,
  constructEvent,
  signPayload,
  parseSignatureHeader,
  getSignatureHeader,
  timingSafeEqual,
  DEFAULT_TOLERANCE_SECONDS,
  type VerifyOptions,
  type WebhookEvent,
  type WebhookEventType,
  type WebhookEndpoint,
  type CreateWebhookEndpointParams,
} from '@etherbranch/sdk-core';
