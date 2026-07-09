import type { ClientConfig } from '@etherbranch/shared';
import { resolveConfig, type ResolvedConfig } from './config.js';
import { HttpClient } from './http.js';
import { WalletsResource } from './wallets/wallets.js';
import { PaymentsResource } from './payments/payments.js';
import { ContractsResource } from './contracts/contracts.js';
import { TreasuryResource } from './treasury/index.js';
import { OrganizationsResource } from './organizations/index.js';
import { TokensResource } from './tokens/index.js';
import { NftResource } from './nft/index.js';
import { AnalyticsResource } from './analytics/index.js';
import { WebhooksResource } from './webhooks/webhooks.js';

/**
 * The primary entry point to the EtherBranch platform.
 *
 * @example
 * ```ts
 * import { EtherBranch, ChainId } from '@etherbranch/sdk-core';
 *
 * const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY!, chainId: ChainId.Base });
 * const payment = await eb.payments.create({ asset: 'USDC', amount: '25.00', to: '0x...' });
 * ```
 */
export class EtherBranch {
  readonly config: ResolvedConfig;
  readonly wallets: WalletsResource;
  readonly payments: PaymentsResource;
  readonly contracts: ContractsResource;
  readonly treasury: TreasuryResource;
  readonly organizations: OrganizationsResource;
  readonly tokens: TokensResource;
  readonly nft: NftResource;
  readonly analytics: AnalyticsResource;
  readonly webhooks: WebhooksResource;

  constructor(config: ClientConfig) {
    this.config = resolveConfig(config);
    const http = new HttpClient(this.config);
    this.wallets = new WalletsResource(http);
    this.payments = new PaymentsResource(http);
    this.contracts = new ContractsResource(http);
    this.treasury = new TreasuryResource(http);
    this.organizations = new OrganizationsResource(http);
    this.tokens = new TokensResource(http);
    this.nft = new NftResource(http);
    this.analytics = new AnalyticsResource(http);
    this.webhooks = new WebhooksResource(http);
  }
}

/** Convenience factory mirroring `new EtherBranch(config)`. */
export function createClient(config: ClientConfig): EtherBranch {
  return new EtherBranch(config);
}
