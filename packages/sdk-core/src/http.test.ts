import { describe, expect, it, vi } from 'vitest';
import { AuthenticationError, NotFoundError, RateLimitError } from '@etherbranch/shared';
import { resolveConfig } from './config.js';
import { HttpClient } from './http.js';

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
    ...init,
  });
}

function client(fetchImpl: typeof fetch, overrides = {}) {
  const config = resolveConfig({
    apiKey: 'sk_test_123',
    baseUrl: 'https://api.test',
    maxRetries: 2,
    fetch: fetchImpl,
    ...overrides,
  });
  return new HttpClient(config);
}

describe('HttpClient', () => {
  it('sends bearer auth and parses JSON', async () => {
    const fetchMock = vi.fn(async (_url, init) => {
      expect((init?.headers as Record<string, string>).authorization).toBe('Bearer sk_test_123');
      return jsonResponse({ id: 'pay_1' });
    });
    const http = client(fetchMock as unknown as typeof fetch);
    const result = await http.request<{ id: string }>('GET', '/v1/payments/pay_1');
    expect(result.id).toBe('pay_1');
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('serializes body and query params', async () => {
    const fetchMock = vi.fn(async (url, init) => {
      expect(String(url)).toContain('limit=5');
      expect(JSON.parse(init?.body as string)).toEqual({ amount: '10' });
      return jsonResponse({ ok: true });
    });
    const http = client(fetchMock as unknown as typeof fetch);
    await http.request('POST', '/v1/payments', { body: { amount: '10' }, query: { limit: 5 } });
  });

  it('maps status codes to typed errors', async () => {
    const http404 = client((async () =>
      jsonResponse({ error: { message: 'nope' } }, { status: 404 })) as unknown as typeof fetch);
    await expect(http404.request('GET', '/v1/x')).rejects.toBeInstanceOf(NotFoundError);

    const http401 = client((async () =>
      jsonResponse({ error: { message: 'bad key' } }, { status: 401 })) as unknown as typeof fetch);
    await expect(http401.request('GET', '/v1/x')).rejects.toBeInstanceOf(AuthenticationError);
  });

  it('retries retryable status codes for idempotent requests', async () => {
    let calls = 0;
    const fetchMock = vi.fn(async () => {
      calls += 1;
      if (calls < 3) {
        return jsonResponse({ error: { message: 'boom' } }, { status: 503 });
      }
      return jsonResponse({ recovered: true });
    });
    const http = client(fetchMock as unknown as typeof fetch);
    const result = await http.request<{ recovered: boolean }>('GET', '/v1/x');
    expect(result.recovered).toBe(true);
    expect(calls).toBe(3);
  });

  it('does not retry non-idempotent requests', async () => {
    let calls = 0;
    const fetchMock = vi.fn(async () => {
      calls += 1;
      return jsonResponse({ error: { message: 'rate' } }, { status: 429 });
    });
    const http = client(fetchMock as unknown as typeof fetch);
    await expect(http.request('POST', '/v1/x')).rejects.toBeInstanceOf(RateLimitError);
    expect(calls).toBe(1);
  });
});
