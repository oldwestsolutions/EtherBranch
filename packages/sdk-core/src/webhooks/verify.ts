import { WebhookVerificationError } from '@etherbranch/shared';

/** Default tolerance (in seconds) for the signature timestamp. */
export const DEFAULT_TOLERANCE_SECONDS = 300;

const SIGNATURE_HEADER = 'etherbranch-signature';

function toBytes(input: string): BufferSource {
  // Cast keeps this portable across DOM/Node lib typings where TextEncoder
  // returns Uint8Array<ArrayBufferLike> rather than Uint8Array<ArrayBuffer>.
  return new TextEncoder().encode(input) as unknown as BufferSource;
}

function bytesToHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

let subtleCryptoPromise: Promise<SubtleCrypto> | undefined;

/** Web Crypto subtle API — global in modern runtimes, `node:crypto` on Node 18. */
async function getSubtleCrypto(): Promise<SubtleCrypto> {
  if (!subtleCryptoPromise) {
    subtleCryptoPromise = (async (): Promise<SubtleCrypto> => {
      const globalSubtle = globalThis.crypto?.subtle;
      if (globalSubtle) {
        return globalSubtle;
      }
      const { webcrypto } = await import('node:crypto');
      return webcrypto.subtle as SubtleCrypto;
    })();
  }
  return subtleCryptoPromise;
}

/** Constant-time string comparison to prevent timing attacks. */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

/**
 * Compute the HMAC-SHA256 signature for a webhook payload, matching the value
 * EtherBranch sends in the `EtherBranch-Signature` header.
 */
export async function signPayload(
  secret: string,
  payload: string,
  timestamp: number,
): Promise<string> {
  const subtle = await getSubtleCrypto();
  const key = await subtle.importKey(
    'raw',
    toBytes(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await subtle.sign('HMAC', key, toBytes(`${timestamp}.${payload}`));
  return bytesToHex(signature);
}

/** Parse a `t=...,v1=...` signature header into its parts. */
export function parseSignatureHeader(header: string): { timestamp: number; signatures: string[] } {
  const parts = header.split(',').map((p) => p.trim());
  let timestamp = NaN;
  const signatures: string[] = [];
  for (const part of parts) {
    const [key, value] = part.split('=');
    if (key === 't' && value) {
      timestamp = Number(value);
    } else if (key === 'v1' && value) {
      signatures.push(value);
    }
  }
  return { timestamp, signatures };
}

export interface VerifyOptions {
  /** Raw request body exactly as received (do not re-serialize). */
  payload: string;
  /** Value of the `EtherBranch-Signature` header. */
  header: string;
  /** Endpoint signing secret from the dashboard (`whsec_...`). */
  secret: string;
  /** Allowed clock skew in seconds. */
  toleranceSeconds?: number;
  /** Override current time (seconds since epoch) — primarily for testing. */
  now?: number;
}

/**
 * Verify a webhook signature. Resolves to `true` on success and throws a
 * {@link WebhookVerificationError} otherwise.
 */
export async function verifySignature(options: VerifyOptions): Promise<boolean> {
  const { payload, header, secret } = options;
  const tolerance = options.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;
  const now = options.now ?? Math.floor(Date.now() / 1000);

  if (!header) {
    throw new WebhookVerificationError('Missing signature header.');
  }
  const { timestamp, signatures } = parseSignatureHeader(header);
  if (!Number.isFinite(timestamp) || signatures.length === 0) {
    throw new WebhookVerificationError('Malformed signature header.');
  }
  if (Math.abs(now - timestamp) > tolerance) {
    throw new WebhookVerificationError('Signature timestamp is outside the tolerance window.');
  }

  const expected = await signPayload(secret, payload, timestamp);
  const matched = signatures.some((sig) => timingSafeEqual(sig, expected));
  if (!matched) {
    throw new WebhookVerificationError('No matching signature found.');
  }
  return true;
}

/**
 * Verify a webhook and return the parsed event. Prefer this over manual JSON
 * parsing so verification always happens before the payload is trusted.
 */
export async function constructEvent<T = unknown>(options: VerifyOptions): Promise<T> {
  await verifySignature(options);
  try {
    return JSON.parse(options.payload) as T;
  } catch {
    throw new WebhookVerificationError('Payload is not valid JSON.');
  }
}

/** Convenience helper to read the signature header from a `Headers`-like object. */
export function getSignatureHeader(headers: Headers | Record<string, string | undefined>): string {
  if (headers instanceof Headers) {
    return headers.get(SIGNATURE_HEADER) ?? '';
  }
  return headers[SIGNATURE_HEADER] ?? headers[SIGNATURE_HEADER.toLowerCase()] ?? '';
}
