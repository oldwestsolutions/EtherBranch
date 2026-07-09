import { describe, expect, it } from 'vitest';
import { InvalidRequestError, type Address } from '@etherbranch/shared';
import { bpsToPercent, computeSplit, percentToBps, validateSplit } from './splits.js';

const A = '0x1111111111111111111111111111111111111111' as Address;
const B = '0x2222222222222222222222222222222222222222' as Address;
const C = '0x3333333333333333333333333333333333333333' as Address;

describe('validateSplit', () => {
  it('accepts splits summing to 10000 bps', () => {
    expect(() =>
      validateSplit([
        { address: A, bps: 6000 },
        { address: B, bps: 4000 },
      ]),
    ).not.toThrow();
  });

  it('rejects splits that do not sum to 100%', () => {
    expect(() => validateSplit([{ address: A, bps: 5000 }])).toThrow(InvalidRequestError);
  });

  it('rejects duplicate recipients', () => {
    expect(() =>
      validateSplit([
        { address: A, bps: 5000 },
        { address: A, bps: 5000 },
      ]),
    ).toThrow(/Duplicate/);
  });

  it('rejects invalid addresses', () => {
    expect(() => validateSplit([{ address: '0xbad' as Address, bps: 10000 }])).toThrow();
  });
});

describe('computeSplit', () => {
  it('distributes evenly when divisible', () => {
    const payouts = computeSplit(1000n, [
      { address: A, bps: 5000 },
      { address: B, bps: 5000 },
    ]);
    expect(payouts.map((p) => p.value)).toEqual([500n, 500n]);
  });

  it('never loses value to rounding', () => {
    const total = 100n;
    const payouts = computeSplit(total, [
      { address: A, bps: 3333 },
      { address: B, bps: 3333 },
      { address: C, bps: 3334 },
    ]);
    const sum = payouts.reduce((acc, p) => acc + p.value, 0n);
    expect(sum).toBe(total);
  });

  it('assigns leftover units by largest remainder', () => {
    // 10 units, thirds -> 3,3,3 with 1 leftover to the largest remainder.
    const payouts = computeSplit(10n, [
      { address: A, bps: 3333 },
      { address: B, bps: 3333 },
      { address: C, bps: 3334 },
    ]);
    expect(payouts.reduce((acc, p) => acc + p.value, 0n)).toBe(10n);
    expect(payouts.find((p) => p.address === C)?.value).toBe(4n);
  });

  it('handles zero total', () => {
    const payouts = computeSplit(0n, [{ address: A, bps: 10000 }]);
    expect(payouts[0]?.value).toBe(0n);
  });
});

describe('bps helpers', () => {
  it('converts between percent and bps', () => {
    expect(percentToBps(12.5)).toBe(1250);
    expect(bpsToPercent(1250)).toBe(12.5);
  });
});
