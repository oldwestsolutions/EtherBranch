import type { Address, AssetSymbol } from '@etherbranch/sdk-core';
import { requireClient } from '../client.js';
import { printError, ui } from '../ui.js';

function output(value: unknown): void {
  console.log(JSON.stringify(value, null, 2));
}

async function run(action: () => Promise<unknown>): Promise<void> {
  try {
    output(await action());
  } catch (error) {
    printError(error);
    process.exitCode = 1;
  }
}

export interface CreatePaymentOptions {
  asset: AssetSymbol;
  amount: string;
  to: Address;
}

/** Create a payment. */
export function createPayment(options: CreatePaymentOptions): Promise<void> {
  const eb = requireClient();
  return run(() => eb.payments.create(options));
}

/** List recent payments. */
export function listPayments(options: { limit?: string }): Promise<void> {
  const eb = requireClient();
  return run(() => eb.payments.list({ limit: options.limit ? Number(options.limit) : undefined }));
}

/** List linked wallets. */
export function listWallets(): Promise<void> {
  const eb = requireClient();
  return run(() => eb.wallets.list());
}

/** List treasuries. */
export function listTreasuries(): Promise<void> {
  const eb = requireClient();
  return run(() => eb.treasury.list());
}

export interface RewardOptions {
  token: Address;
  to: Address;
  amount: string;
}

/** Send a token reward to a recipient. */
export function sendReward(options: RewardOptions): Promise<void> {
  const eb = requireClient();
  return run(() =>
    eb.tokens.reward({
      token: options.token,
      recipients: [{ address: options.to, amount: options.amount }],
    }),
  );
}

/** Print an analytics summary. */
export function analyticsSummary(): Promise<void> {
  const eb = requireClient();
  console.log(ui.dim('Fetching analytics summary…'));
  return run(() => eb.analytics.summary());
}
