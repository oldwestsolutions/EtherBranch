/**
 * Core primitive types shared across the EtherBranch platform.
 *
 * These types are intentionally structural (branded strings) so that they can be
 * used from any runtime without pulling in a heavyweight Ethereum dependency.
 */

/** A 0x-prefixed hex string. */
export type Hex = `0x${string}`;

/** A 20-byte, 0x-prefixed Ethereum address. */
export type Address = Hex;

/** A 32-byte, 0x-prefixed transaction or block hash. */
export type Hash = Hex;

/** Supported EVM chain identifiers. Cross-chain ready by design. */
export enum ChainId {
  Mainnet = 1,
  Sepolia = 11155111,
  Base = 8453,
  BaseSepolia = 84532,
  Optimism = 10,
  Arbitrum = 42161,
  Polygon = 137,
}

/** Metadata describing an EVM-compatible chain. */
export interface ChainInfo {
  readonly id: ChainId;
  readonly name: string;
  readonly nativeCurrency: { name: string; symbol: string; decimals: number };
  readonly testnet: boolean;
  /** Canonical USDC contract address on this chain, when available. */
  readonly usdc?: Address;
  /** Default public RPC endpoint. */
  readonly rpcUrl?: string;
  /** Block explorer base URL. */
  readonly explorerUrl?: string;
}

/** Assets EtherBranch can move natively. */
export type AssetSymbol = 'ETH' | 'USDC' | (string & {});

/** A monetary amount expressed in the smallest unit (wei-equivalent) plus metadata. */
export interface Amount {
  /** Value in the smallest indivisible unit, as a decimal string to stay JSON-safe. */
  readonly value: string;
  /** Number of decimals the asset uses (18 for ETH, 6 for USDC). */
  readonly decimals: number;
  /** Human readable asset symbol. */
  readonly asset: AssetSymbol;
}

/** Transaction lifecycle states surfaced by the platform. */
export type TransactionStatus = 'pending' | 'confirmed' | 'failed' | 'dropped';

/** Configuration accepted by every EtherBranch client. */
export interface ClientConfig {
  /** Public or secret API key issued from the EtherBranch dashboard. */
  apiKey: string;
  /** Base URL of the EtherBranch API. Defaults to the production endpoint. */
  baseUrl?: string;
  /** Default chain used when a request does not specify one. */
  chainId?: ChainId;
  /** Request timeout in milliseconds. */
  timeoutMs?: number;
  /** Maximum number of automatic retries for idempotent requests. */
  maxRetries?: number;
  /** Custom fetch implementation (useful for testing or non-standard runtimes). */
  fetch?: typeof fetch;
  /** Extra headers merged into every request. */
  headers?: Record<string, string>;
}

/** Standard pagination envelope returned by list endpoints. */
export interface Page<T> {
  data: T[];
  hasMore: boolean;
  nextCursor?: string;
}

/** Options for paginated list requests. */
export interface ListOptions {
  limit?: number;
  cursor?: string;
}
