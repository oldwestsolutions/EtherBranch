/**
 * @etherbranch/contracts
 *
 * Solidity smart-contract templates for EtherBranch, plus machine-readable
 * metadata and the raw source for each template.
 */
import { CONTRACT_TEMPLATES, getTemplate, type ContractTemplate } from '@etherbranch/sdk-core';
import { CONTRACT_SOURCES } from './sources.js';

export { CONTRACT_TEMPLATES, getTemplate };
export type { ContractTemplate };
export { CONTRACT_SOURCES };

/** Map a template id to the Solidity contract name that implements it. */
export const TEMPLATE_CONTRACT: Record<string, string> = {
  'revenue-split': 'RevenueSplit',
  'organization-treasury': 'OrganizationTreasury',
  'subscription-billing': 'SubscriptionBilling',
  escrow: 'Escrow',
};

/** Return the raw Solidity source for a contract by name (e.g. `RevenueSplit`). */
export function getContractSource(name: string): string | undefined {
  return CONTRACT_SOURCES[name];
}

/** Return the raw Solidity source for a template id (e.g. `revenue-split`). */
export function getTemplateSource(templateId: string): string | undefined {
  const name = TEMPLATE_CONTRACT[templateId];
  return name ? CONTRACT_SOURCES[name] : undefined;
}

/** Names of all embedded Solidity contracts. */
export function listContractNames(): string[] {
  return Object.keys(CONTRACT_SOURCES);
}
