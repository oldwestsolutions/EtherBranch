/**
 * @etherbranch/sdk-core
 *
 * The framework-agnostic core SDK for EtherBranch — programmable Ethereum
 * payment infrastructure for the internet.
 */

// Re-export shared primitives so consumers get a single, cohesive surface.
export * from '@etherbranch/shared';

// Client
export { EtherBranch, createClient } from './client.js';
export { resolveConfig } from './config.js';
export type { ResolvedConfig } from './config.js';
export { HttpClient } from './http.js';
export type { HttpMethod, RequestOptions } from './http.js';
export { Resource } from './resources/base.js';

// Wallets
export { WalletsResource } from './wallets/wallets.js';
export { buildSiweMessage } from './wallets/signature.js';
export type { SiweMessageParams } from './wallets/signature.js';
export type * from './wallets/types.js';

// Payments
export { PaymentsResource } from './payments/payments.js';
export {
  computeSplit,
  validateSplit,
  percentToBps,
  bpsToPercent,
  TOTAL_BPS,
} from './payments/splits.js';
export type { SplitRecipient, SplitPayout } from './payments/splits.js';
export type * from './payments/types.js';

// Contracts
export { ContractsResource } from './contracts/contracts.js';
export {
  CONTRACT_TEMPLATES,
  getTemplate,
  listTemplates,
} from './contracts/templates.js';
export type { ContractTemplate, ContractCategory } from './contracts/templates.js';
export {
  estimateGasCost,
  applyGasBuffer,
  gweiToWei,
  eip1559MaxFee,
} from './contracts/gas.js';
export type * from './contracts/types.js';

// Treasury, organizations, tokens, nft, analytics
export { TreasuryResource } from './treasury/index.js';
export type { Treasury, TreasuryBalance, CreateTreasuryParams, DistributeParams } from './treasury/index.js';
export { OrganizationsResource } from './organizations/index.js';
export type {
  Organization,
  OrganizationMember,
  OrgRole,
  CreateOrganizationParams,
  InviteMemberParams,
} from './organizations/index.js';
export { TokensResource } from './tokens/index.js';
export type { TokenBalance, TransferTokenParams, RewardParams } from './tokens/index.js';
export { NftResource } from './nft/index.js';
export type { Nft, NftStandard, MintNftParams } from './nft/index.js';
export { AnalyticsResource } from './analytics/index.js';
export type {
  AnalyticsQuery,
  AnalyticsSummary,
  VolumePoint,
  MetricInterval,
} from './analytics/index.js';

// Webhooks
export { WebhooksResource } from './webhooks/webhooks.js';
export {
  verifySignature,
  constructEvent,
  signPayload,
  parseSignatureHeader,
  getSignatureHeader,
  timingSafeEqual,
  DEFAULT_TOLERANCE_SECONDS,
} from './webhooks/verify.js';
export type { VerifyOptions } from './webhooks/verify.js';
export type {
  WebhookEvent,
  WebhookEventType,
  WebhookEndpoint,
  CreateWebhookEndpointParams,
} from './webhooks/types.js';
