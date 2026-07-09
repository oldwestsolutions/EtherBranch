import {
  AuthenticationError,
  AuthorizationError,
  EtherBranchError,
  InvalidRequestError,
  NetworkError,
  NotFoundError,
  RateLimitError,
  SDK_VERSION,
  TimeoutError,
  type ErrorCode,
} from '@etherbranch/shared';
import type { ResolvedConfig } from './config.js';

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface RequestOptions {
  /** Query string parameters. `undefined` values are omitted. */
  query?: Record<string, string | number | boolean | undefined>;
  /** JSON request body. */
  body?: unknown;
  /** Idempotency key for safe retries of mutating requests. */
  idempotencyKey?: string;
  /** Abort signal supplied by the caller. */
  signal?: AbortSignal;
}

interface ApiErrorBody {
  error?: { code?: string; message?: string; details?: Record<string, unknown> };
}

const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);

/**
 * Minimal, dependency-free HTTP client tuned for the EtherBranch API.
 *
 * Features: bearer auth, JSON encode/decode, request timeouts, exponential
 * backoff for idempotent/retryable requests, and structured error mapping.
 */
export class HttpClient {
  constructor(private readonly config: ResolvedConfig) {}

  async request<T>(method: HttpMethod, path: string, options: RequestOptions = {}): Promise<T> {
    const url = this.buildUrl(path, options.query);
    const idempotent = method === 'GET' || options.idempotencyKey !== undefined;
    const maxAttempts = idempotent ? this.config.maxRetries + 1 : 1;

    let lastError: unknown;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      try {
        return await this.execute<T>(method, url, options);
      } catch (error) {
        lastError = error;
        if (!this.shouldRetry(error) || attempt === maxAttempts - 1) {
          throw error;
        }
        await delay(backoffMs(attempt, error));
      }
    }
    /* c8 ignore next */
    throw lastError;
  }

  private async execute<T>(method: HttpMethod, url: string, options: RequestOptions): Promise<T> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.config.timeoutMs);
    if (options.signal) {
      options.signal.addEventListener('abort', () => controller.abort(), { once: true });
    }

    let response: Response;
    try {
      response = await this.config.fetch(url, {
        method,
        headers: this.buildHeaders(options),
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        signal: controller.signal,
      });
    } catch (error) {
      if (controller.signal.aborted) {
        throw new TimeoutError();
      }
      throw new NetworkError('Failed to reach the EtherBranch API.', error);
    } finally {
      clearTimeout(timeout);
    }

    return this.parse<T>(response);
  }

  private async parse<T>(response: Response): Promise<T> {
    const requestId = response.headers.get('x-request-id') ?? undefined;
    const text = await response.text();
    const json = text ? (safeJson(text) as ApiErrorBody & T) : ({} as T);

    if (response.ok) {
      return json as T;
    }

    const body = json as ApiErrorBody;
    const message = body.error?.message ?? `Request failed with status ${response.status}`;
    const details = body.error?.details;

    switch (response.status) {
      case 400:
        throw new InvalidRequestError(message, details);
      case 401:
        throw new AuthenticationError(message, details);
      case 403:
        throw new AuthorizationError(message);
      case 404:
        throw new NotFoundError(message);
      case 429: {
        const retryAfter = Number(response.headers.get('retry-after'));
        throw new RateLimitError(message, Number.isFinite(retryAfter) ? retryAfter : undefined);
      }
      default:
        throw new EtherBranchError({
          code: (body.error?.code as ErrorCode) ?? 'internal_error',
          message,
          status: response.status,
          requestId,
          details,
        });
    }
  }

  private buildUrl(path: string, query?: RequestOptions['query']): string {
    const url = new URL(`${this.config.baseUrl}${path.startsWith('/') ? path : `/${path}`}`);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }
    return url.toString();
  }

  private buildHeaders(options: RequestOptions): Record<string, string> {
    const headers: Record<string, string> = {
      authorization: `Bearer ${this.config.apiKey}`,
      'content-type': 'application/json',
      accept: 'application/json',
      'user-agent': `etherbranch-sdk/${SDK_VERSION}`,
      'x-etherbranch-chain': String(this.config.chainId),
      ...this.config.headers,
    };
    if (options.idempotencyKey) {
      headers['idempotency-key'] = options.idempotencyKey;
    }
    return headers;
  }

  private shouldRetry(error: unknown): boolean {
    if (error instanceof NetworkError || error instanceof TimeoutError) {
      return true;
    }
    if (error instanceof RateLimitError) {
      return true;
    }
    return (
      error instanceof EtherBranchError && !!error.status && RETRYABLE_STATUS.has(error.status)
    );
  }
}

function backoffMs(attempt: number, error: unknown): number {
  if (error instanceof RateLimitError && error.retryAfter) {
    return error.retryAfter * 1000;
  }
  const base = 200 * 2 ** attempt;
  const jitter = Math.floor(Math.random() * 100);
  return base + jitter;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return { error: { message: text } };
  }
}
