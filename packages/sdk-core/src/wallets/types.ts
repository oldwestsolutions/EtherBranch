import type { Address, ChainId, Hex } from '@etherbranch/shared';

/** A wallet linked to an EtherBranch account or organization. */
export interface Wallet {
  id: string;
  address: Address;
  chainId: ChainId;
  label?: string;
  verified: boolean;
  /** True for smart-contract accounts (ERC-4337), false for EOAs. */
  smartAccount: boolean;
  createdAt: string;
}

export interface LinkWalletParams {
  address: Address;
  chainId?: ChainId;
  label?: string;
}

export interface VerifyWalletParams {
  address: Address;
  /** The SIWE message that was presented to the user. */
  message: string;
  /** The signature produced by the wallet. */
  signature: Hex;
}

export interface CreateSmartAccountParams {
  owner: Address;
  chainId?: ChainId;
  label?: string;
}
