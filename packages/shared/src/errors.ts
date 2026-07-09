/**
 * Structured error hierarchy for the EtherBranch platform.
 *
 * Every error carries a stable machine-readable `code` so integrators can branch
 * on failures without string matching.
 */

export type ErrorCode =
  | 'invalid_request'
  | 'authentication_error'
  | 'authorization_error'
  | 'not_found'
  | 'rate_limited'
  | 'conflict'
  | 'insufficient_funds'
  | 'transaction_failed'
  | 'network_error'
  | 'timeout'
  | 'signature_error'
  | 'webhook_verification_error'
  | 'unsupported_chain'
  | 'internal_error';

export interface EtherBranchErrorOptions {
  code: ErrorCode;
  message: string;
  /** HTTP status code when the error originated from an API response. */
  status?: number;
  /** Request id echoed by the API for support/debugging. */
  requestId?: string;
  /** Arbitrary structured details. */
  details?: Record<string, unknown>;
  /** Underlying cause. */
  cause?: unknown;
}

/** Base class for every error thrown by the EtherBranch SDKs. */
export class EtherBranchError extends Error {
  readonly code: ErrorCode;
  readonly status?: number;
  readonly requestId?: string;
  readonly details?: Record<string, unknown>;

  constructor(options: EtherBranchErrorOptions) {
    super(options.message, { cause: options.cause });
    this.name = 'EtherBranchError';
    this.code = options.code;
    this.status = options.status;
    this.requestId = options.requestId;
    this.details = options.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Serialize to a plain object safe for logging and JSON transport. */
  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      status: this.status,
      requestId: this.requestId,
      details: this.details,
    };
  }
}

export class InvalidRequestError extends EtherBranchError {
  constructor(message: string, details?: Record<string, unknown>) {
    super({ code: 'invalid_request', message, status: 400, details });
    this.name = 'InvalidRequestError';
  }
}

export class AuthenticationError extends EtherBranchError {
  constructor(message = 'Invalid or missing API key.', details?: Record<string, unknown>) {
    super({ code: 'authentication_error', message, status: 401, details });
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends EtherBranchError {
  constructor(message = 'You do not have access to this resource.') {
    super({ code: 'authorization_error', message, status: 403 });
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends EtherBranchError {
  constructor(message = 'Resource not found.') {
    super({ code: 'not_found', message, status: 404 });
    this.name = 'NotFoundError';
  }
}

export class RateLimitError extends EtherBranchError {
  /** Seconds to wait before retrying, if provided by the API. */
  readonly retryAfter?: number;
  constructor(message = 'Too many requests.', retryAfter?: number) {
    super({ code: 'rate_limited', message, status: 429, details: { retryAfter } });
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

export class InsufficientFundsError extends EtherBranchError {
  constructor(message = 'Insufficient funds to complete the transaction.') {
    super({ code: 'insufficient_funds', message, status: 402 });
    this.name = 'InsufficientFundsError';
  }
}

export class WebhookVerificationError extends EtherBranchError {
  constructor(message = 'Webhook signature verification failed.') {
    super({ code: 'webhook_verification_error', message, status: 400 });
    this.name = 'WebhookVerificationError';
  }
}

export class UnsupportedChainError extends EtherBranchError {
  constructor(chainId: number) {
    super({
      code: 'unsupported_chain',
      message: `Chain ${chainId} is not supported.`,
      status: 400,
      details: { chainId },
    });
    this.name = 'UnsupportedChainError';
  }
}

export class NetworkError extends EtherBranchError {
  constructor(message = 'A network error occurred.', cause?: unknown) {
    super({ code: 'network_error', message, cause });
    this.name = 'NetworkError';
  }
}

export class TimeoutError extends EtherBranchError {
  constructor(message = 'The request timed out.') {
    super({ code: 'timeout', message });
    this.name = 'TimeoutError';
  }
}

/** Type guard for narrowing unknown values to EtherBranchError. */
export function isEtherBranchError(value: unknown): value is EtherBranchError {
  return value instanceof EtherBranchError;
}
