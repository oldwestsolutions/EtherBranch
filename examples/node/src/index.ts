/**
 * EtherBranch Node quickstart.
 *
 * Runs fully offline by injecting a mock `fetch`. To run against the live API,
 * remove the `fetch` option and set ETHERBRANCH_API_KEY.
 */
import {
  EtherBranch,
  buildSiweMessage,
  computeSplit,
  formatUnits,
  parseUnits,
  signPayload,
  verifySignature,
  type Address,
} from '@etherbranch/sdk-core';

function mockFetch(): typeof fetch {
  return (async (_url, init) => {
    const body = init?.body ? JSON.parse(init.body as string) : {};
    const payment = {
      id: `pay_${Math.random().toString(16).slice(2, 12)}`,
      status: 'confirmed',
      asset: body.asset ?? 'USDC',
      amount: parseUnits(body.amount ?? '0', 6).toString(),
      to: body.to,
      chainId: 8453,
      txHash: `0x${'ab'.repeat(32)}`,
      createdAt: new Date().toISOString(),
    };
    return new Response(JSON.stringify(payment), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }) as typeof fetch;
}

async function main() {
  const eb = new EtherBranch({ apiKey: 'sk_test_demo', fetch: mockFetch() });

  console.log('1) Create a USDC payment');
  const payment = await eb.payments.create({
    asset: 'USDC',
    amount: '25.00',
    to: '0x52908400098527886E0F7030069857D2E4169EE7' as Address,
  });
  console.log(
    `   → ${payment.id} for ${formatUnits(payment.amount, 6)} USDC (${payment.status})\n`,
  );

  console.log('2) Split $100 USDC across collaborators (70 / 30)');
  const payouts = computeSplit(parseUnits('100', 6), [
    { address: '0x1111111111111111111111111111111111111111', bps: 7000, label: 'creator' },
    { address: '0x2222222222222222222222222222222222222222', bps: 3000, label: 'platform' },
  ]);
  for (const p of payouts) {
    console.log(`   → ${p.address} receives ${formatUnits(p.value, 6)} USDC`);
  }
  console.log();

  console.log('3) Build a Sign-In With Ethereum message');
  const siwe = buildSiweMessage({
    domain: 'app.example.com',
    address: '0x52908400098527886E0F7030069857D2E4169EE7' as Address,
    uri: 'https://app.example.com/login',
    nonce: 'abc12345',
    statement: 'Sign in to the EtherBranch demo.',
  });
  console.log(`   ${siwe.split('\n')[0]}\n`);

  console.log('4) Sign and verify a webhook payload');
  const secret = 'whsec_demo';
  const eventPayload = JSON.stringify({ id: 'evt_1', type: 'payment.confirmed' });
  const ts = Math.floor(Date.now() / 1000);
  const sig = await signPayload(secret, eventPayload, ts);
  const verified = await verifySignature({
    payload: eventPayload,
    header: `t=${ts},v1=${sig}`,
    secret,
  });
  console.log(`   → signature verified: ${verified}\n`);

  console.log('Done ✓');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
