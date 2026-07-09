import { readConfig, writeConfig } from '../config.js';
import { ui } from '../ui.js';

export interface LoginOptions {
  apiKey?: string;
  baseUrl?: string;
}

/** Persist an API key (and optional base URL) to the local CLI config. */
export function login(options: LoginOptions): void {
  const apiKey = options.apiKey ?? process.env.ETHERBRANCH_API_KEY;
  if (!apiKey) {
    console.error(
      ui.error('Provide an API key via --api-key or the ETHERBRANCH_API_KEY environment variable.'),
    );
    process.exitCode = 1;
    return;
  }
  const config = readConfig();
  config.apiKey = apiKey;
  if (options.baseUrl) config.baseUrl = options.baseUrl;
  const path = writeConfig(config);
  console.log(ui.success(`Saved credentials to ${path}`));
}
