import type { Address } from '../types.js';

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;

/** Returns true when the value is a well-formed 20-byte Ethereum address. */
export function isAddress(value: unknown): value is Address {
  return typeof value === 'string' && ADDRESS_RE.test(value);
}

/**
 * Normalize an address to its lowercase canonical form and validate its shape.
 * Throws a `TypeError` when the input is not a valid address.
 */
export function normalizeAddress(value: string): Address {
  if (!isAddress(value)) {
    throw new TypeError(`Invalid Ethereum address: ${value}`);
  }
  return value.toLowerCase() as Address;
}

/** Compare two addresses case-insensitively. */
export function addressEquals(a: string, b: string): boolean {
  return isAddress(a) && isAddress(b) && a.toLowerCase() === b.toLowerCase();
}

/** Shorten an address for display, e.g. `0x1234…abcd`. */
export function shortenAddress(value: string, chars = 4): string {
  if (!isAddress(value)) {
    throw new TypeError(`Invalid Ethereum address: ${value}`);
  }
  return `${value.slice(0, 2 + chars)}…${value.slice(-chars)}`;
}
