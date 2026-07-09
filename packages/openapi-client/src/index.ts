/**
 * @etherbranch/openapi-client
 *
 * A tiny, strongly-typed HTTP client mirroring the EtherBranch OpenAPI 3.1 spec.
 * Use this when you want a thin, dependency-light client instead of the full SDK.
 */
import {
  DEFAULT_BASE_URL,
  EtherBranchError,
  type ErrorCode,
} from '@etherbranch/shared';

export interface OpenApiClientOptions {
  apiKey: string;
  baseUrl?: string;
  fetch?: typeof fetch;
}

/** HTTP methods used by the EtherBranch API. */
export type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

/** A typed description of an API operation. */
export interface Operation<Response, Body = undefined> {
  method: Method;
  path: string;
  /** Phantom types for request/response inference. */
  __response?: Response;
  __body?: Body;
}

/** Define an operation with inferred request/response types. */
export function operation<Response, Body = undefined>(
  method: Method,
  path: string,
): Operation<Response, Body> {
  return { method, path };
}

export class OpenApiClient {
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof fetch;

  constructor(private readonly options: OpenApiClientOptions) {
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.fetchImpl = options.fetch ?? globalThis.fetch;
  }

  /** Execute a typed operation, substituting `:param` path placeholders. */
  async call<Response, Body>(
    op: Operation<Response, Body>,
    init: {
      params?: Record<string, string>;
      query?: Record<string, string | number | boolean | undefined>;
      body?: Body;
    } = {},
  ): Promise<Response> {
    let path = op.path;
    for (const [key, value] of Object.entries(init.params ?? {})) {
      path = path.replace(`:${key}`, encodeURIComponent(value));
    }
    const url = new URL(`${this.baseUrl}${path}`);
    for (const [key, value] of Object.entries(init.query ?? {})) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }

    const response = await this.fetchImpl(url.toString(), {
      method: op.method,
      headers: {
        authorization: `Bearer ${this.options.apiKey}`,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });

    const text = await response.text();
    const json = text ? JSON.parse(text) : {};
    if (!response.ok) {
      const err = (json as { error?: { code?: string; message?: string } }).error;
      throw new EtherBranchError({
        code: (err?.code as ErrorCode) ?? 'internal_error',
        message: err?.message ?? `Request failed with status ${response.status}`,
        status: response.status,
      });
    }
    return json as Response;
  }
}

export * from './operations.js';
