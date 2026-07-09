import { EtherBranch } from '@etherbranch/sdk-core';
import { readConfig, resolveApiKey } from './config.js';

/** Build an EtherBranch client from CLI config/env, or exit with guidance. */
export function requireClient(): EtherBranch {
  const apiKey = resolveApiKey();
  if (!apiKey) {
    console.error('No API key found. Run `etherbranch login` or set ETHERBRANCH_API_KEY.');
    process.exit(1);
  }
  const config = readConfig();
  return new EtherBranch({ apiKey, baseUrl: config.baseUrl, chainId: config.chainId });
}
