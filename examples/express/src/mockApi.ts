/**
 * A tiny in-memory implementation of the EtherBranch API surface, injected into
 * the SDK via its `fetch` option. This lets the example run end-to-end offline.
 *
 * In production you would omit this entirely and let the SDK talk to
 * https://api.etherbranch.dev using your real API key.
 */
import { randomUUID } from 'node:crypto';

interface StoredPayment {
  id: string;
  status: string;
  asset: string;
  amount: string;
  from: string;
  to: string;
  chainId: number;
  txHash: string;
  createdAt: string;
  metadata?: Record<string, string>;
}

const payments: StoredPayment[] = [];

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'x-request-id': `req_${randomUUID()}` },
  });
}

function randomHash(): string {
  return `0x${randomUUID().replace(/-/g, '')}${randomUUID().replace(/-/g, '')}`.slice(0, 66);
}

const DECIMALS: Record<string, number> = { USDC: 6, USDT: 6, ETH: 18, WETH: 18, DAI: 18 };

/** Convert a human-readable amount (e.g. "25.00") into smallest units. */
function toSmallestUnit(amount: string, asset: string): string {
  const decimals = DECIMALS[asset] ?? 18;
  const [whole = '0', frac = ''] = String(amount).split('.');
  const paddedFrac = frac.slice(0, decimals).padEnd(decimals, '0');
  return (BigInt(whole || '0') * 10n ** BigInt(decimals) + BigInt(paddedFrac || '0')).toString();
}

/** Create a fetch implementation that emulates the EtherBranch REST API. */
export function createMockFetch(): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = new URL(typeof input === 'string' ? input : input.toString());
    const method = (init?.method ?? 'GET').toUpperCase();
    const path = url.pathname;
    const body = init?.body ? JSON.parse(init.body as string) : {};

    if (method === 'POST' && path === '/v1/payments') {
      const payment: StoredPayment = {
        id: `pay_${randomUUID().slice(0, 12)}`,
        status: 'confirmed',
        asset: body.asset ?? 'USDC',
        amount: toSmallestUnit(body.amount ?? '0', body.asset ?? 'USDC'),
        from: body.from ?? '0x0000000000000000000000000000000000000000',
        to: body.to ?? '0x0000000000000000000000000000000000000000',
        chainId: body.chainId ?? 8453,
        txHash: randomHash(),
        createdAt: new Date().toISOString(),
        metadata: body.metadata,
      };
      payments.unshift(payment);
      return json(payment);
    }

    if (method === 'GET' && path === '/v1/payments') {
      const limit = Number(url.searchParams.get('limit')) || 10;
      return json({ data: payments.slice(0, limit), hasMore: payments.length > limit });
    }

    if (method === 'GET' && path.startsWith('/v1/payments/')) {
      const id = path.split('/').pop();
      const found = payments.find((p) => p.id === id);
      return found
        ? json(found)
        : json({ error: { code: 'not_found', message: 'No such payment' } }, 404);
    }

    if (method === 'GET' && path === '/v1/wallets') {
      return json({
        data: [
          {
            id: 'wlt_demo',
            address: '0x52908400098527886E0F7030069857D2E4169EE7',
            chainId: 8453,
            verified: true,
            smartAccount: false,
            createdAt: new Date().toISOString(),
          },
        ],
        hasMore: false,
      });
    }

    if (method === 'GET' && path === '/v1/analytics/summary') {
      const totalVolume = payments.reduce((sum, p) => sum + BigInt(p.amount || '0'), 0n);
      return json({
        totalVolume: totalVolume.toString(),
        totalPayments: payments.length,
        uniqueWallets: new Set(payments.map((p) => p.to)).size,
        asset: 'USDC',
      });
    }

    return json({ error: { code: 'not_found', message: `Unhandled ${method} ${path}` } }, 404);
  }) as typeof fetch;
}
