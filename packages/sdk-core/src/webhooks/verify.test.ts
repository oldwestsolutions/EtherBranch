import { describe, expect, it } from 'vitest';
import { WebhookVerificationError } from '@etherbranch/shared';
import { constructEvent, signPayload, timingSafeEqual, verifySignature } from './verify.js';

const SECRET = 'whsec_test_secret';
const PAYLOAD = JSON.stringify({ id: 'evt_1', type: 'payment.confirmed' });

async function buildHeader(timestamp: number, payload = PAYLOAD, secret = SECRET): Promise<string> {
  const signature = await signPayload(secret, payload, timestamp);
  return `t=${timestamp},v1=${signature}`;
}

describe('timingSafeEqual', () => {
  it('compares equal and unequal strings', () => {
    expect(timingSafeEqual('abc', 'abc')).toBe(true);
    expect(timingSafeEqual('abc', 'abd')).toBe(false);
    expect(timingSafeEqual('abc', 'abcd')).toBe(false);
  });
});

describe('verifySignature', () => {
  it('accepts a valid signature', async () => {
    const now = 1_900_000_000;
    const header = await buildHeader(now);
    await expect(verifySignature({ payload: PAYLOAD, header, secret: SECRET, now })).resolves.toBe(
      true,
    );
  });

  it('rejects a tampered payload', async () => {
    const now = 1_900_000_000;
    const header = await buildHeader(now);
    await expect(
      verifySignature({ payload: PAYLOAD + 'x', header, secret: SECRET, now }),
    ).rejects.toBeInstanceOf(WebhookVerificationError);
  });

  it('rejects a stale timestamp', async () => {
    const signedAt = 1_900_000_000;
    const header = await buildHeader(signedAt);
    await expect(
      verifySignature({ payload: PAYLOAD, header, secret: SECRET, now: signedAt + 10_000 }),
    ).rejects.toThrow(/tolerance/);
  });

  it('rejects a malformed header', async () => {
    await expect(
      verifySignature({ payload: PAYLOAD, header: 'garbage', secret: SECRET }),
    ).rejects.toBeInstanceOf(WebhookVerificationError);
  });

  it('constructs a parsed event after verification', async () => {
    const now = 1_900_000_000;
    const header = await buildHeader(now);
    const event = await constructEvent<{ id: string; type: string }>({
      payload: PAYLOAD,
      header,
      secret: SECRET,
      now,
    });
    expect(event.id).toBe('evt_1');
    expect(event.type).toBe('payment.confirmed');
  });
});
