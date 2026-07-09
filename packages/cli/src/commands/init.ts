import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ui } from '../ui.js';

const ENV_EXAMPLE = `# EtherBranch credentials — never commit real secrets.
ETHERBRANCH_API_KEY=sk_test_replace_me
ETHERBRANCH_WEBHOOK_SECRET=whsec_replace_me
ETHERBRANCH_CHAIN_ID=8453
`;

function configJson(chainId: number): string {
  return `${JSON.stringify(
    {
      $schema: 'https://etherbranch.dev/schema/config.json',
      chainId,
      apiKeyEnv: 'ETHERBRANCH_API_KEY',
      webhookSecretEnv: 'ETHERBRANCH_WEBHOOK_SECRET',
    },
    null,
    2,
  )}\n`;
}

const STARTER = `import { EtherBranch } from '@etherbranch/sdk-core';

const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });

async function main() {
  const payment = await eb.payments.create({
    asset: 'USDC',
    amount: '10.00',
    to: '0x0000000000000000000000000000000000000000',
  });
  console.log('Created payment', payment.id);
}

main().catch(console.error);
`;

export interface InitOptions {
  chainId: number;
}

/** Scaffold a starter EtherBranch integration into `dir`. */
export function init(dir: string, options: InitOptions): void {
  const target = resolve(process.cwd(), dir);
  mkdirSync(target, { recursive: true });

  const files: { name: string; contents: string }[] = [
    { name: '.env.example', contents: ENV_EXAMPLE },
    { name: 'etherbranch.config.json', contents: configJson(options.chainId) },
    { name: 'index.ts', contents: STARTER },
  ];

  console.log(ui.bold(`Scaffolding EtherBranch project in ${target}\n`));
  for (const file of files) {
    const path = join(target, file.name);
    if (existsSync(path)) {
      console.log(ui.warn(`skipped ${file.name} (already exists)`));
      continue;
    }
    writeFileSync(path, file.contents);
    console.log(ui.success(`created ${file.name}`));
  }

  console.log(`\n${ui.info('Next steps:')}`);
  console.log(ui.dim('  1. cp .env.example .env and add your API key'));
  console.log(ui.dim('  2. pnpm add @etherbranch/sdk-core'));
  console.log(ui.dim('  3. etherbranch doctor'));
}
