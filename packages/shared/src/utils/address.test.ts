import { describe, expect, it } from 'vitest';
import { addressEquals, isAddress, normalizeAddress, shortenAddress } from './address.js';

const VALID = '0x52908400098527886E0F7030069857D2E4169EE7';

describe('isAddress', () => {
  it('accepts valid addresses', () => {
    expect(isAddress(VALID)).toBe(true);
  });

  it('rejects malformed values', () => {
    expect(isAddress('0x123')).toBe(false);
    expect(isAddress('nope')).toBe(false);
    expect(isAddress(42)).toBe(false);
    expect(isAddress(undefined)).toBe(false);
  });
});

describe('normalizeAddress', () => {
  it('lowercases valid addresses', () => {
    expect(normalizeAddress(VALID)).toBe(VALID.toLowerCase());
  });

  it('throws on invalid input', () => {
    expect(() => normalizeAddress('bad')).toThrow(TypeError);
  });
});

describe('addressEquals', () => {
  it('compares case-insensitively', () => {
    expect(addressEquals(VALID, VALID.toLowerCase())).toBe(true);
    expect(addressEquals(VALID, '0x0000000000000000000000000000000000000000')).toBe(false);
  });
});

describe('shortenAddress', () => {
  it('shortens to a readable form', () => {
    expect(shortenAddress(VALID)).toBe('0x5290…9EE7');
  });
});
