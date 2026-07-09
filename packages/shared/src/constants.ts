import { ChainId, type Address, type ChainInfo } from './types.js';

/** Registry of chains supported by EtherBranch. */
export const CHAINS: Readonly<Record<ChainId, ChainInfo>> = {
  [ChainId.Mainnet]: {
    id: ChainId.Mainnet,
    name: 'Ethereum',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    testnet: false,
    usdc: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' as Address,
    explorerUrl: 'https://etherscan.io',
  },
  [ChainId.Sepolia]: {
    id: ChainId.Sepolia,
    name: 'Sepolia',
    nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
    testnet: true,
    usdc: '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238' as Address,
    explorerUrl: 'https://sepolia.etherscan.io',
  },
  [ChainId.Base]: {
    id: ChainId.Base,
    name: 'Base',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    testnet: false,
    usdc: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as Address,
    explorerUrl: 'https://basescan.org',
  },
  [ChainId.BaseSepolia]: {
    id: ChainId.BaseSepolia,
    name: 'Base Sepolia',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    testnet: true,
    usdc: '0x036CbD53842c5426634e7929541eC2318f3dCF7e' as Address,
    explorerUrl: 'https://sepolia.basescan.org',
  },
  [ChainId.Optimism]: {
    id: ChainId.Optimism,
    name: 'OP Mainnet',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    testnet: false,
    usdc: '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85' as Address,
    explorerUrl: 'https://optimistic.etherscan.io',
  },
  [ChainId.Arbitrum]: {
    id: ChainId.Arbitrum,
    name: 'Arbitrum One',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    testnet: false,
    usdc: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831' as Address,
    explorerUrl: 'https://arbiscan.io',
  },
  [ChainId.Polygon]: {
    id: ChainId.Polygon,
    name: 'Polygon',
    nativeCurrency: { name: 'POL', symbol: 'POL', decimals: 18 },
    testnet: false,
    usdc: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359' as Address,
    explorerUrl: 'https://polygonscan.com',
  },
};

/** The default EtherBranch API endpoint. */
export const DEFAULT_BASE_URL = 'https://api.etherbranch.dev';

/** Default request timeout in milliseconds. */
export const DEFAULT_TIMEOUT_MS = 30_000;

/** Default number of automatic retries for idempotent requests. */
export const DEFAULT_MAX_RETRIES = 2;

/** SDK version string, surfaced in the User-Agent header. */
export const SDK_VERSION = '0.1.0';

/** Look up chain metadata, returning undefined for unsupported chains. */
export function getChain(chainId: ChainId): ChainInfo | undefined {
  return CHAINS[chainId];
}

/** Returns true when EtherBranch supports the given chain id. */
export function isSupportedChain(chainId: number): chainId is ChainId {
  return chainId in CHAINS;
}
