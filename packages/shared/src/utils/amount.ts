import type { Amount, AssetSymbol } from '../types.js';

/** Number of decimals for well-known assets. */
export const ASSET_DECIMALS: Record<string, number> = {
  ETH: 18,
  WETH: 18,
  USDC: 6,
  USDT: 6,
  DAI: 18,
};

/**
 * Parse a human-readable decimal string into the smallest indivisible unit.
 *
 * @example parseUnits('1.5', 6) // 1500000n
 */
export function parseUnits(value: string, decimals: number): bigint {
  if (!Number.isInteger(decimals) || decimals < 0) {
    throw new RangeError(`decimals must be a non-negative integer, received ${decimals}`);
  }
  const trimmed = value.trim();
  if (!/^-?\d*(\.\d*)?$/.test(trimmed) || trimmed === '' || trimmed === '.') {
    throw new TypeError(`Invalid numeric string: ${value}`);
  }
  const negative = trimmed.startsWith('-');
  const unsigned = negative ? trimmed.slice(1) : trimmed;
  const [wholePart = '0', fractionPart = ''] = unsigned.split('.');
  if (fractionPart.length > decimals) {
    throw new RangeError(`Too many decimal places for a ${decimals}-decimal asset: ${value}`);
  }
  const paddedFraction = fractionPart.padEnd(decimals, '0');
  const combined = `${wholePart}${paddedFraction}`.replace(/^0+(?=\d)/, '');
  const result = BigInt(combined === '' ? '0' : combined);
  return negative ? -result : result;
}

/**
 * Format a smallest-unit value (bigint or decimal string) into a human string.
 *
 * @example formatUnits(1500000n, 6) // '1.5'
 */
export function formatUnits(value: bigint | string, decimals: number): string {
  if (!Number.isInteger(decimals) || decimals < 0) {
    throw new RangeError(`decimals must be a non-negative integer, received ${decimals}`);
  }
  const big = typeof value === 'bigint' ? value : BigInt(value);
  const negative = big < 0n;
  const digits = (negative ? -big : big).toString().padStart(decimals + 1, '0');
  const whole = digits.slice(0, digits.length - decimals);
  const fraction = digits.slice(digits.length - decimals).replace(/0+$/, '');
  const formatted = fraction ? `${whole}.${fraction}` : whole;
  return negative ? `-${formatted}` : formatted;
}

/** Convert wei to a decimal ETH string. */
export function weiToEth(wei: bigint | string): string {
  return formatUnits(wei, 18);
}

/** Convert a decimal ETH string to wei. */
export function ethToWei(eth: string): bigint {
  return parseUnits(eth, 18);
}

/** Build a structured {@link Amount} from a human-readable value. */
export function toAmount(value: string, asset: AssetSymbol): Amount {
  const decimals = ASSET_DECIMALS[asset] ?? 18;
  return { value: parseUnits(value, decimals).toString(), decimals, asset };
}

/** Render an {@link Amount} as a human-readable string, e.g. `1.5 USDC`. */
export function formatAmount(amount: Amount): string {
  return `${formatUnits(amount.value, amount.decimals)} ${amount.asset}`;
}
