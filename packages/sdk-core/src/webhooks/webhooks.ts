import type { ListOptions, Page } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';
import {
  constructEvent as constructEventFn,
  getSignatureHeader,
  verifySignature,
  type VerifyOptions,
} from './verify.js';
import type { CreateWebhookEndpointParams, WebhookEndpoint, WebhookEvent } from './types.js';

/**
 * Manage webhook endpoints and verify inbound webhook payloads.
 *
 * Signature verification helpers are also exported standalone from
 * `@etherbranch/sdk-core` for use in serverless/edge handlers.
 */
export class WebhooksResource extends Resource {
  create(params: CreateWebhookEndpointParams): Promise<WebhookEndpoint> {
    return this.http.request('POST', '/v1/webhook-endpoints', { body: params });
  }

  list(options: ListOptions = {}): Promise<Page<WebhookEndpoint>> {
    return this.http.request('GET', '/v1/webhook-endpoints', { query: { ...options } });
  }

  delete(endpointId: string): Promise<{ id: string; deleted: true }> {
    return this.http.request('DELETE', `/v1/webhook-endpoints/${endpointId}`);
  }

  /** Verify a webhook signature; throws on failure. */
  verify(options: VerifyOptions): Promise<boolean> {
    return verifySignature(options);
  }

  /** Verify a webhook and return the typed, parsed event. */
  constructEvent<T = unknown>(options: VerifyOptions): Promise<WebhookEvent<T>> {
    return constructEventFn<WebhookEvent<T>>(options);
  }

  /** Read the EtherBranch signature header from a Headers-like object. */
  static signatureHeader = getSignatureHeader;
}
