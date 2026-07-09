import { SDK_VERSION } from '@etherbranch/sdk-core';
import { CONFIG_PATH, readConfig, resolveApiKey } from '../config.js';
import { ui } from '../ui.js';

/** Diagnose the local EtherBranch developer environment. */
export function doctor(): void {
  console.log(ui.bold('EtherBranch environment check\n'));

  const nodeMajor = Number(process.versions.node.split('.')[0]);
  const checks: { label: string; ok: boolean; detail: string }[] = [];

  checks.push({
    label: 'Node.js version',
    ok: nodeMajor >= 18,
    detail: `v${process.versions.node} (requires >= 18)`,
  });

  const apiKey = resolveApiKey();
  checks.push({
    label: 'API key',
    ok: Boolean(apiKey),
    detail: apiKey
      ? `found (${apiKey.slice(0, 6)}…)`
      : 'not set — run `etherbranch login` or set ETHERBRANCH_API_KEY',
  });

  const config = readConfig();
  checks.push({
    label: 'CLI config',
    ok: true,
    detail: Object.keys(config).length ? CONFIG_PATH : 'using defaults',
  });

  checks.push({
    label: 'SDK version',
    ok: true,
    detail: SDK_VERSION,
  });

  for (const check of checks) {
    const line = `${check.label}: ${ui.dim(check.detail)}`;
    console.log(check.ok ? ui.success(line) : ui.warn(line));
  }

  const healthy = checks.every((c) => c.ok);
  console.log(
    `\n${healthy ? ui.success('Your environment looks healthy.') : ui.warn('Some checks need attention.')}`,
  );
  if (!healthy) process.exitCode = 1;
}
