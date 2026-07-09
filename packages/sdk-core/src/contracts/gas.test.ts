import { describe, expect, it } from 'vitest';
import { applyGasBuffer, eip1559MaxFee, estimateGasCost, gweiToWei } from './gas.js';

describe('gas helpers', () => {
  it('estimates gas cost', () => {
    expect(estimateGasCost(21_000n, 20_000_000_000n)).toBe(420_000_000_000_000n);
  });

  it('applies a gas buffer with ceil rounding', () => {
    expect(applyGasBuffer(100n, 20)).toBe(120n);
    expect(applyGasBuffer(3n, 20)).toBe(4n); // 3 * 120 / 100 = 3.6 -> 4
  });

  it('converts gwei to wei preserving precision', () => {
    expect(gweiToWei(1)).toBe(1_000_000_000n);
    expect(gweiToWei(1.5)).toBe(1_500_000_000n);
    expect(gweiToWei(0.000000001)).toBe(1n);
  });

  it('computes an eip-1559 max fee', () => {
    expect(eip1559MaxFee(10n, 2n)).toBe(22n);
  });

  it('rejects invalid inputs', () => {
    expect(() => estimateGasCost(-1n, 1n)).toThrow();
    expect(() => gweiToWei(-1)).toThrow();
  });
});
