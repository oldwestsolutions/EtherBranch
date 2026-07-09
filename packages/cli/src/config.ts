import { homedir } from 'node:os';
import { join } from 'node:path';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

export interface CliConfig {
  apiKey?: string;
  baseUrl?: string;
  chainId?: number;
}

const CONFIG_DIR = join(homedir(), '.etherbranch');
const CONFIG_PATH = join(CONFIG_DIR, 'config.json');

/** Read persisted CLI config, returning an empty object when absent. */
export function readConfig(): CliConfig {
  if (!existsSync(CONFIG_PATH)) return {};
  try {
    return JSON.parse(readFileSync(CONFIG_PATH, 'utf8')) as CliConfig;
  } catch {
    return {};
  }
}

/** Persist CLI config to `~/.etherbranch/config.json`. */
export function writeConfig(config: CliConfig): string {
  mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(CONFIG_PATH, `${JSON.stringify(config, null, 2)}\n`, { mode: 0o600 });
  return CONFIG_PATH;
}

/** Resolve the API key from the environment, then persisted config. */
export function resolveApiKey(): string | undefined {
  return process.env.ETHERBRANCH_API_KEY ?? readConfig().apiKey;
}

export { CONFIG_PATH };
