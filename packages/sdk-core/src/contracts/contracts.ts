import type { ListOptions, Page } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';
import { CONTRACT_TEMPLATES, type ContractTemplate } from './templates.js';
import type {
  CallContractParams,
  Contract,
  ContractCallResult,
  DeployContractParams,
  GasEstimate,
} from './types.js';

/** Deploy and interact with EtherBranch smart-contract templates. */
export class ContractsResource extends Resource {
  /** List the smart-contract templates available for deployment. */
  templates(): readonly ContractTemplate[] {
    return CONTRACT_TEMPLATES;
  }

  /** Deploy a template to the given chain. */
  deploy(params: DeployContractParams): Promise<Contract> {
    return this.http.request('POST', '/v1/contracts', { body: params });
  }

  retrieve(contractId: string): Promise<Contract> {
    return this.http.request('GET', `/v1/contracts/${contractId}`);
  }

  list(options: ListOptions = {}): Promise<Page<Contract>> {
    return this.http.request('GET', '/v1/contracts', { query: { ...options } });
  }

  /** Execute a state-changing contract method. */
  call(params: CallContractParams): Promise<ContractCallResult> {
    const { contractId, ...body } = params;
    return this.http.request('POST', `/v1/contracts/${contractId}/call`, { body });
  }

  /** Read a view/pure contract method without submitting a transaction. */
  read(params: CallContractParams): Promise<ContractCallResult> {
    const { contractId, ...body } = params;
    return this.http.request('POST', `/v1/contracts/${contractId}/read`, { body });
  }

  /** Estimate gas for a contract call. */
  estimateGas(params: CallContractParams): Promise<GasEstimate> {
    const { contractId, ...body } = params;
    return this.http.request('POST', `/v1/contracts/${contractId}/estimate-gas`, { body });
  }
}
