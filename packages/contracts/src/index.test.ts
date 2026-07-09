import { describe, expect, it } from 'vitest';
import {
  CONTRACT_SOURCES,
  TEMPLATE_CONTRACT,
  getContractSource,
  getTemplateSource,
  listContractNames,
} from './index.js';

describe('@etherbranch/contracts', () => {
  it('embeds the core Solidity templates', () => {
    for (const name of ['RevenueSplit', 'Escrow', 'SubscriptionBilling', 'OrganizationTreasury']) {
      expect(listContractNames()).toContain(name);
      expect(getContractSource(name)).toContain(`contract ${name}`);
    }
  });

  it('sources declare an SPDX license and pragma', () => {
    for (const source of Object.values(CONTRACT_SOURCES)) {
      expect(source).toMatch(/SPDX-License-Identifier/);
      expect(source).toMatch(/pragma solidity/);
    }
  });

  it('maps template ids to embedded sources', () => {
    for (const [templateId, name] of Object.entries(TEMPLATE_CONTRACT)) {
      expect(getTemplateSource(templateId)).toBe(getContractSource(name));
    }
  });
});
