import type { Hex } from '../types.js';

const HEX_RE = /^0x[0-9a-fA-F]*$/;

/** Returns true when the value is a 0x-prefixed hex string. */
export function isHex(value: unknown): value is Hex {
  return typeof value === 'string' && HEX_RE.test(value);
}

/** Assert and narrow a value to a `Hex`, throwing on failure. */
export function assertHex(value: unknown): asserts value is Hex {
  if (!isHex(value)) {
    throw new TypeError(`Expected a 0x-prefixed hex string, received: ${String(value)}`);
  }
}

/** Convert a non-negative integer (number or bigint) to a 0x hex string. */
export function toHex(value: number | bigint): Hex {
  const big = typeof value === 'bigint' ? value : BigInt(value);
  if (big < 0n) {
    throw new RangeError('toHex does not support negative values.');
  }
  return `0x${big.toString(16)}`;
}

/** Parse a 0x hex string into a bigint. */
export function hexToBigInt(value: Hex): bigint {
  assertHex(value);
  return value === '0x' ? 0n : BigInt(value);
}

/** Left-pad a hex string to a fixed byte length (default 32 bytes). */
export function padHex(value: Hex, bytes = 32): Hex {
  assertHex(value);
  const stripped = value.slice(2);
  const target = bytes * 2;
  if (stripped.length > target) {
    throw new RangeError(`Value ${value} exceeds ${bytes} bytes.`);
  }
  return `0x${stripped.padStart(target, '0')}`;
}

/** Encode a UTF-8 string as hex. */
export function utf8ToHex(input: string): Hex {
  const bytes = new TextEncoder().encode(input);
  let out = '0x';
  for (const byte of bytes) {
    out += byte.toString(16).padStart(2, '0');
  }
  return out as Hex;
}
