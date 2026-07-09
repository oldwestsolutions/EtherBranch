/**
 * Registry of audited smart-contract templates that EtherBranch can deploy on a
 * developer's behalf. The Solidity sources live in the `@etherbranch/contracts`
 * package; this registry exposes machine-readable metadata for tooling and the CLI.
 */

export type ContractCategory =
  | 'revenue'
  | 'treasury'
  | 'subscription'
  | 'escrow'
  | 'payroll'
  | 'rewards'
  | 'nft'
  | 'token';

export interface ContractTemplate {
  /** Stable identifier used by the API and CLI. */
  id: string;
  name: string;
  description: string;
  category: ContractCategory;
  /** Solidity standards this template implements. */
  standards: string[];
  /** Constructor parameters expected at deploy time. */
  parameters: { name: string; type: string; description: string }[];
}

export const CONTRACT_TEMPLATES: readonly ContractTemplate[] = [
  {
    id: 'revenue-split',
    name: 'RevenueSplit',
    description: 'Immutable, gas-efficient splitter that forwards ETH and ERC-20 by basis points.',
    category: 'revenue',
    standards: ['ERC-20'],
    parameters: [
      { name: 'payees', type: 'address[]', description: 'Recipient addresses.' },
      { name: 'shares', type: 'uint256[]', description: 'Basis points per payee (sum = 10000).' },
    ],
  },
  {
    id: 'organization-treasury',
    name: 'OrganizationTreasury',
    description: 'Multi-sig treasury with role-based spending limits and audit events.',
    category: 'treasury',
    standards: ['ERC-20', 'ERC-721'],
    parameters: [
      { name: 'owners', type: 'address[]', description: 'Initial signer set.' },
      { name: 'threshold', type: 'uint256', description: 'Required approvals per transfer.' },
    ],
  },
  {
    id: 'subscription-billing',
    name: 'SubscriptionBilling',
    description: 'Recurring USDC billing with on-chain plans and cancellation.',
    category: 'subscription',
    standards: ['ERC-20'],
    parameters: [
      { name: 'token', type: 'address', description: 'Billing token (e.g. USDC).' },
      { name: 'merchant', type: 'address', description: 'Treasury receiving payments.' },
    ],
  },
  {
    id: 'escrow',
    name: 'Escrow',
    description: 'Two-party escrow with arbiter-based dispute resolution.',
    category: 'escrow',
    standards: ['ERC-20'],
    parameters: [
      { name: 'payer', type: 'address', description: 'Funding party.' },
      { name: 'payee', type: 'address', description: 'Receiving party.' },
      { name: 'arbiter', type: 'address', description: 'Dispute resolver.' },
    ],
  },
  {
    id: 'payroll',
    name: 'Payroll',
    description: 'Streaming payroll releasing funds to employees per second.',
    category: 'payroll',
    standards: ['ERC-20'],
    parameters: [{ name: 'token', type: 'address', description: 'Payout token.' }],
  },
  {
    id: 'creator-royalties',
    name: 'CreatorRoyalties',
    description: 'EIP-2981 royalty router for creator monetization.',
    category: 'revenue',
    standards: ['ERC-721', 'EIP-2981'],
    parameters: [
      { name: 'creator', type: 'address', description: 'Royalty recipient.' },
      { name: 'feeBps', type: 'uint96', description: 'Royalty fee in basis points.' },
    ],
  },
  {
    id: 'membership-rewards',
    name: 'MembershipRewards',
    description: 'Token-gated membership with claimable reward epochs.',
    category: 'rewards',
    standards: ['ERC-1155'],
    parameters: [{ name: 'rewardToken', type: 'address', description: 'ERC-20 reward token.' }],
  },
  {
    id: 'nft-collection',
    name: 'NftCollection',
    description: 'Configurable ERC-721 collection with lazy minting and royalties.',
    category: 'nft',
    standards: ['ERC-721', 'EIP-2981'],
    parameters: [
      { name: 'name', type: 'string', description: 'Collection name.' },
      { name: 'symbol', type: 'string', description: 'Collection symbol.' },
    ],
  },
] as const;

/** Look up a template by id. */
export function getTemplate(id: string): ContractTemplate | undefined {
  return CONTRACT_TEMPLATES.find((template) => template.id === id);
}

/** List templates filtered by category. */
export function listTemplates(category?: ContractCategory): readonly ContractTemplate[] {
  return category ? CONTRACT_TEMPLATES.filter((t) => t.category === category) : CONTRACT_TEMPLATES;
}
