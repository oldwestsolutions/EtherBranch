import type { Address, ChainId, Hash, TransactionStatus } from '@etherbranch/shared';

/** A smart contract deployed or tracked by EtherBranch. */
export interface Contract {
  id: string;
  templateId: string;
  address: Address;
  chainId: ChainId;
  deployTxHash?: Hash;
  createdAt: string;
}

export interface DeployContractParams {
  templateId: string;
  chainId?: ChainId;
  /** Constructor arguments keyed by parameter name. */
  args: Record<string, unknown>;
  metadata?: Record<string, string>;
}

export interface CallContractParams {
  contractId: string;
  method: string;
  args?: unknown[];
  /** Value (in wei) to send with a payable call. */
  value?: string;
}

export interface ContractCallResult {
  txHash?: Hash;
  status: TransactionStatus;
  returnValue?: unknown;
}

export interface GasEstimate {
  gasLimit: string;
  maxFeePerGas: string;
  maxPriorityFeePerGas: string;
  /** Total estimated cost in wei. */
  estimatedCostWei: string;
}
