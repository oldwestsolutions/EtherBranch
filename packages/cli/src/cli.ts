import { Command } from 'commander';
import { SDK_VERSION } from '@etherbranch/sdk-core';
import { ui } from './ui.js';
import { doctor } from './commands/doctor.js';
import { init } from './commands/init.js';
import { login } from './commands/login.js';
import { deployContract, listContracts } from './commands/contracts.js';
import {
  analyticsSummary,
  createPayment,
  listPayments,
  listTreasuries,
  listWallets,
  sendReward,
} from './commands/api.js';

const program = new Command();

program
  .name('etherbranch')
  .description(`${ui.brand('EtherBranch')} — Programmable Ethereum Infrastructure for the Internet`)
  .version(SDK_VERSION, '-v, --version', 'output the CLI version');

program
  .command('init')
  .argument('[dir]', 'directory to scaffold into', '.')
  .option('--chain-id <id>', 'default chain id', '8453')
  .description('Scaffold a new EtherBranch integration')
  .action((dir: string, opts: { chainId: string }) => {
    init(dir, { chainId: Number(opts.chainId) });
  });

program
  .command('login')
  .option('--api-key <key>', 'API key to store')
  .option('--base-url <url>', 'custom API base URL')
  .description('Store API credentials locally')
  .action((opts) => login(opts));

program.command('doctor').description('Diagnose your local environment').action(doctor);

const contracts = program.command('contracts').description('Manage smart contracts');
contracts.command('list').description('List available contract templates').action(listContracts);
contracts
  .command('deploy')
  .argument('<template>', 'template id, e.g. revenue-split')
  .option('--chain-id <id>', 'chain id', (v) => Number(v))
  .option('--arg <key=value...>', 'constructor argument(s)', [])
  .description('Deploy a contract template')
  .action((template: string, opts) => deployContract(template, opts));

const payments = program.command('payments').description('Manage payments');
payments
  .command('create')
  .requiredOption('--asset <asset>', 'asset symbol, e.g. USDC')
  .requiredOption('--amount <amount>', 'human-readable amount')
  .requiredOption('--to <address>', 'recipient address')
  .description('Create a payment')
  .action((opts) => createPayment(opts));
payments
  .command('list')
  .option('--limit <n>', 'max results')
  .description('List recent payments')
  .action((opts) => listPayments(opts));

program.command('wallets').description('List linked wallets').action(listWallets);
program.command('treasury').description('List treasuries').action(listTreasuries);

program
  .command('rewards')
  .requiredOption('--token <address>', 'ERC-20 token address')
  .requiredOption('--to <address>', 'recipient address')
  .requiredOption('--amount <amount>', 'human-readable amount')
  .description('Send a token reward')
  .action((opts) => sendReward(opts));

program.command('analytics').description('Show an analytics summary').action(analyticsSummary);

program.parseAsync(process.argv).catch((error) => {
  console.error(ui.error(error instanceof Error ? error.message : String(error)));
  process.exit(1);
});
