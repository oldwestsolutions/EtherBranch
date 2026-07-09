import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import express from 'express';
import {
  EtherBranch,
  computeSplit,
  createPaymentsRouter,
  createWebhookMiddleware,
  signPayload,
  type SplitRecipient,
} from '@etherbranch/node';
import { createMockFetch } from './mockApi.js';

const PORT = Number(process.env.PORT ?? 4000);
const WEBHOOK_SECRET = process.env.ETHERBRANCH_WEBHOOK_SECRET ?? 'whsec_demo_secret';

// In production, drop the `fetch` override and provide a real ETHERBRANCH_API_KEY.
const useMock = !process.env.ETHERBRANCH_API_KEY || process.env.EXAMPLE_MOCK === '1';
const eb = new EtherBranch({
  apiKey: process.env.ETHERBRANCH_API_KEY ?? 'sk_test_demo',
  baseUrl: 'https://api.etherbranch.dev',
  fetch: useMock ? createMockFetch() : undefined,
});

const app = express();
const here = dirname(fileURLToPath(import.meta.url));

// Webhook endpoint must receive the raw body for signature verification.
app.post(
  '/api/etherbranch/webhook',
  express.raw({ type: '*/*' }),
  createWebhookMiddleware({
    secret: WEBHOOK_SECRET,
    onEvent: (event) => {
      console.log(`[webhook] verified event: ${event.type} (${event.id})`);
    },
  }),
);

app.use(express.json());

// Backend-for-frontend: keeps the secret API key on the server.
app.use('/api/etherbranch', await createPaymentsRouter(eb));

// Revenue-split preview using the SDK's pure math helpers.
app.post('/api/etherbranch/split-preview', (req, res) => {
  try {
    const { amount, recipients } = req.body as { amount: string; recipients: SplitRecipient[] };
    const total = BigInt(Math.round(Number(amount) * 1_000_000)); // USDC has 6 decimals
    const payouts = computeSplit(total, recipients).map((p) => ({
      address: p.address,
      bps: p.bps,
      usdc: (Number(p.value) / 1_000_000).toFixed(6),
    }));
    res.json({ total: amount, payouts });
  } catch (error) {
    res.status(400).json({ error: { message: (error as Error).message } });
  }
});

// Demo helper: sign and deliver a webhook to our own endpoint to prove verification.
app.post('/api/etherbranch/demo-webhook', async (_req, res) => {
  const payload = JSON.stringify({
    id: `evt_${Date.now()}`,
    type: 'payment.confirmed',
    created: Math.floor(Date.now() / 1000),
    apiVersion: '2026-01-01',
    data: { object: 'payment' },
  });
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = await signPayload(WEBHOOK_SECRET, payload, timestamp);
  const response = await fetch(`http://localhost:${PORT}/api/etherbranch/webhook`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'etherbranch-signature': `t=${timestamp},v1=${signature}`,
    },
    body: payload,
  });
  res.json({ delivered: response.ok, status: response.status });
});

app.get('/health', (_req, res) => res.json({ ok: true, mock: useMock }));
app.get('/', (_req, res) => res.sendFile(join(here, 'public', 'index.html')));

app.listen(PORT, () => {
  console.log(`\n  EtherBranch Express example running at http://localhost:${PORT}`);
  console.log(`  Mode: ${useMock ? 'MOCK (offline)' : 'LIVE (api.etherbranch.dev)'}\n`);
});
