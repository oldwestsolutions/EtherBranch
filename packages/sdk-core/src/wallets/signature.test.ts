import { describe, expect, it } from 'vitest';
import { ChainId, type Address } from '@etherbranch/shared';
import { buildSiweMessage } from './signature.js';

const ADDRESS = '0x52908400098527886E0F7030069857D2E4169EE7' as Address;

describe('buildSiweMessage', () => {
  it('builds a canonical EIP-4361 message', () => {
    const message = buildSiweMessage({
      domain: 'app.etherbranch.dev',
      address: ADDRESS,
      statement: 'Sign in to EtherBranch.',
      uri: 'https://app.etherbranch.dev/login',
      chainId: ChainId.Base,
      nonce: 'abc12345',
      issuedAt: '2026-01-01T00:00:00.000Z',
    });
    expect(message).toContain('app.etherbranch.dev wants you to sign in');
    expect(message).toContain(ADDRESS);
    expect(message).toContain('Chain ID: 8453');
    expect(message).toContain('Nonce: abc12345');
    expect(message).toContain('Issued At: 2026-01-01T00:00:00.000Z');
  });

  it('rejects a weak nonce', () => {
    expect(() =>
      buildSiweMessage({
        domain: 'x',
        address: ADDRESS,
        uri: 'https://x',
        nonce: 'short',
      }),
    ).toThrow(/nonce/);
  });

  it('rejects an invalid address', () => {
    expect(() =>
      buildSiweMessage({
        domain: 'x',
        address: '0xbad' as Address,
        uri: 'https://x',
        nonce: 'abcd1234',
      }),
    ).toThrow();
  });
});
