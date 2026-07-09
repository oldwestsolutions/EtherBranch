import { ChainId, InvalidRequestError, isAddress, type Address } from '@etherbranch/shared';

/** Parameters for an EIP-4361 (Sign-In With Ethereum) message. */
export interface SiweMessageParams {
  /** RFC 3986 authority that is requesting the signing, e.g. `app.example.com`. */
  domain: string;
  /** The wallet address performing the signing. */
  address: Address;
  /** Human-readable statement the user is agreeing to. */
  statement?: string;
  /** RFC 3986 URI referring to the resource that is the subject of the signing. */
  uri: string;
  /** Current version of the SIWE message. */
  version?: '1';
  /** EIP-155 chain id. */
  chainId?: ChainId;
  /** Random single-use token (>= 8 alphanumeric chars). */
  nonce: string;
  /** ISO-8601 datetime; defaults to now. */
  issuedAt?: string;
  /** Optional ISO-8601 expiry. */
  expirationTime?: string;
}

/**
 * Build a canonical EIP-4361 message for wallet authentication. The resulting
 * string is what a wallet signs; the signature is later verified server-side.
 */
export function buildSiweMessage(params: SiweMessageParams): string {
  if (!isAddress(params.address)) {
    throw new InvalidRequestError(`Invalid address: ${params.address}`);
  }
  if (!/^[a-zA-Z0-9]{8,}$/.test(params.nonce)) {
    throw new InvalidRequestError('SIWE nonce must be at least 8 alphanumeric characters.');
  }

  const version = params.version ?? '1';
  const chainId = params.chainId ?? ChainId.Mainnet;
  const issuedAt = params.issuedAt ?? new Date().toISOString();

  const lines: string[] = [
    `${params.domain} wants you to sign in with your Ethereum account:`,
    params.address,
    '',
  ];
  if (params.statement) {
    lines.push(params.statement, '');
  }
  lines.push(
    `URI: ${params.uri}`,
    `Version: ${version}`,
    `Chain ID: ${chainId}`,
    `Nonce: ${params.nonce}`,
    `Issued At: ${issuedAt}`,
  );
  if (params.expirationTime) {
    lines.push(`Expiration Time: ${params.expirationTime}`);
  }
  return lines.join('\n');
}
