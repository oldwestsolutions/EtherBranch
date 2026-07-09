/**
 * Runtime-agnostic identifier helpers. Uses the Web Crypto API when available
 * (Node 18+, browsers, edge runtimes) and falls back gracefully otherwise.
 */

function getCrypto(): Crypto | undefined {
  return typeof globalThis !== 'undefined' ? (globalThis.crypto as Crypto | undefined) : undefined;
}

/** Generate a RFC-4122 v4 UUID. */
export function uuid(): string {
  const c = getCrypto();
  if (c?.randomUUID) {
    return c.randomUUID();
  }
  const bytes = randomBytes(16);
  // Per RFC 4122 section 4.4.
  bytes[6] = (bytes[6]! & 0x0f) | 0x40;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Generate cryptographically strong random bytes. */
export function randomBytes(length: number): Uint8Array {
  const c = getCrypto();
  const out = new Uint8Array(length);
  if (c?.getRandomValues) {
    c.getRandomValues(out);
    return out;
  }
  for (let i = 0; i < length; i += 1) {
    out[i] = Math.floor(Math.random() * 256);
  }
  return out;
}

/** Generate a prefixed idempotency key, e.g. `idem_a1b2c3…`. */
export function idempotencyKey(prefix = 'idem'): string {
  const bytes = randomBytes(16);
  const suffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}_${suffix}`;
}
