import { describe, expect, it } from 'vitest';
import {
  ethToWei,
  formatAmount,
  formatUnits,
  parseUnits,
  toAmount,
  weiToEth,
} from './amount.js';

describe('parseUnits', () => {
  it('parses whole numbers', () => {
    expect(parseUnits('1', 6)).toBe(1_000_000n);
    expect(parseUnits('100', 18)).toBe(100_000_000_000_000_000_000n);
  });

  it('parses fractional values', () => {
    expect(parseUnits('1.5', 6)).toBe(1_500_000n);
    expect(parseUnits('0.000001', 6)).toBe(1n);
    expect(parseUnits('.5', 2)).toBe(50n);
  });

  it('handles negative values', () => {
    expect(parseUnits('-2.5', 6)).toBe(-2_500_000n);
  });

  it('rejects too many decimals', () => {
    expect(() => parseUnits('1.1234567', 6)).toThrow(RangeError);
  });

  it('rejects invalid strings', () => {
    expect(() => parseUnits('abc', 6)).toThrow(TypeError);
    expect(() => parseUnits('', 6)).toThrow(TypeError);
    expect(() => parseUnits('.', 6)).toThrow(TypeError);
  });
});

describe('formatUnits', () => {
  it('formats whole and fractional values', () => {
    expect(formatUnits(1_500_000n, 6)).toBe('1.5');
    expect(formatUnits(1_000_000n, 6)).toBe('1');
    expect(formatUnits(1n, 6)).toBe('0.000001');
  });

  it('is the inverse of parseUnits', () => {
    for (const value of ['0', '1', '1.5', '123.456789', '0.000001']) {
      expect(formatUnits(parseUnits(value, 6), 6)).toBe(value === '0' ? '0' : value);
    }
  });

  it('formats negatives', () => {
    expect(formatUnits(-2_500_000n, 6)).toBe('-2.5');
  });
});

describe('eth helpers', () => {
  it('converts between eth and wei', () => {
    expect(ethToWei('1')).toBe(1_000_000_000_000_000_000n);
    expect(weiToEth(1_000_000_000_000_000_000n)).toBe('1');
  });
});

describe('Amount helpers', () => {
  it('builds and formats amounts', () => {
    const amount = toAmount('12.5', 'USDC');
    expect(amount).toEqual({ value: '12500000', decimals: 6, asset: 'USDC' });
    expect(formatAmount(amount)).toBe('12.5 USDC');
  });

  it('defaults unknown assets to 18 decimals', () => {
    const amount = toAmount('1', 'FOO');
    expect(amount.decimals).toBe(18);
  });
});
