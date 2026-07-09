import { describe, expect, it, vi } from 'vitest';
import { AuthenticationError, ChainId } from '@etherbranch/shared';
import { EtherBranch, createClient } from './client.js';

describe('EtherBranch client', () => {
  it('requires an api key', () => {
    // @ts-expect-error intentionally missing apiKey
    expect(() => new EtherBranch({})).toThrow(AuthenticationError);
  });

  it('exposes all resource groups', () => {
    const eb = new EtherBranch({ apiKey: 'sk_test', fetch: vi.fn() as unknown as typeof fetch });
    for (const key of [
      'wallets',
      'payments',
      'contracts',
      'treasury',
      'organizations',
      'tokens',
      'nft',
      'analytics',
      'webhooks',
    ] as const) {
      expect(eb[key]).toBeDefined();
    }
  });

  it('applies config defaults and normalizes the base url', () => {
    const eb = createClient({
      apiKey: 'sk_test',
      baseUrl: 'https://api.example.com/',
      chainId: ChainId.Base,
      fetch: vi.fn() as unknown as typeof fetch,
    });
    expect(eb.config.baseUrl).toBe('https://api.example.com');
    expect(eb.config.chainId).toBe(ChainId.Base);
    expect(eb.config.maxRetries).toBeGreaterThanOrEqual(0);
  });

  it('routes a payment create through fetch', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ id: 'pay_1', status: 'pending' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );
    const eb = new EtherBranch({ apiKey: 'sk_test', fetch: fetchMock as unknown as typeof fetch });
    const payment = await eb.payments.create({
      asset: 'USDC',
      amount: '25.00',
      to: '0x1111111111111111111111111111111111111111',
    });
    expect(payment.id).toBe('pay_1');
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
