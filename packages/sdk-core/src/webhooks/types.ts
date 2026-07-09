/** All webhook event types emitted by EtherBranch. */
export type WebhookEventType =
  | 'payment.created'
  | 'payment.confirmed'
  | 'payment.failed'
  | 'payment_request.paid'
  | 'stream.started'
  | 'stream.ended'
  | 'escrow.funded'
  | 'escrow.released'
  | 'escrow.refunded'
  | 'wallet.linked'
  | 'wallet.verified'
  | 'contract.deployed'
  | 'treasury.distribution.completed'
  | 'nft.minted';

/** Envelope wrapping every webhook payload. */
export interface WebhookEvent<T = unknown> {
  id: string;
  type: WebhookEventType;
  /** Unix timestamp (seconds) when the event was created. */
  created: number;
  /** API version that produced the payload. */
  apiVersion: string;
  data: T;
}

/** A registered webhook endpoint. */
export interface WebhookEndpoint {
  id: string;
  url: string;
  events: WebhookEventType[];
  /** The signing secret (`whsec_...`) is only returned on creation. */
  secret?: string;
  enabled: boolean;
  createdAt: string;
}

export interface CreateWebhookEndpointParams {
  url: string;
  events: WebhookEventType[];
}
