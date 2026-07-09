import {
  AuthenticationError,
  ChainId,
  DEFAULT_BASE_URL,
  DEFAULT_MAX_RETRIES,
  DEFAULT_TIMEOUT_MS,
  type ClientConfig,
} from '@etherbranch/shared';

/** Fully-resolved client configuration with all defaults applied. */
export interface ResolvedConfig {
  apiKey: string;
  baseUrl: string;
  chainId: ChainId;
  timeoutMs: number;
  maxRetries: number;
  fetch: typeof fetch;
  headers: Record<string, string>;
}

/**
 * Resolve a user-supplied {@link ClientConfig} into a complete configuration,
 * validating required fields and applying platform defaults.
 */
export function resolveConfig(config: ClientConfig): ResolvedConfig {
  if (!config.apiKey || typeof config.apiKey !== 'string') {
    throw new AuthenticationError('An `apiKey` is required to create an EtherBranch client.');
  }

  const fetchImpl = config.fetch ?? globalThis.fetch;
  if (typeof fetchImpl !== 'function') {
    throw new TypeError(
      'No global `fetch` is available. Pass a `fetch` implementation in the client config.',
    );
  }

  return {
    apiKey: config.apiKey,
    baseUrl: (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, ''),
    chainId: config.chainId ?? ChainId.Mainnet,
    timeoutMs: config.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    maxRetries: config.maxRetries ?? DEFAULT_MAX_RETRIES,
    fetch: fetchImpl,
    headers: config.headers ?? {},
  };
}
