import type { Address, ChainId } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';

export type NftStandard = 'ERC721' | 'ERC1155';

/** A non-fungible (or semi-fungible) token owned via EtherBranch. */
export interface Nft {
  contract: Address;
  tokenId: string;
  standard: NftStandard;
  owner: Address;
  metadataUri?: string;
  chainId: ChainId;
}

export interface MintNftParams {
  contract: Address;
  to: Address;
  standard?: NftStandard;
  /** Token metadata URI (e.g. ipfs://...). */
  metadataUri: string;
  /** Quantity for ERC-1155 mints. Defaults to 1. */
  amount?: number;
  chainId?: ChainId;
}

/** NFT operations: minting, ownership lookups, and transfers. */
export class NftResource extends Resource {
  mint(params: MintNftParams): Promise<Nft> {
    return this.http.request('POST', '/v1/nfts/mint', { body: params });
  }

  /** List NFTs owned by an address. */
  ownedBy(owner: Address, chainId?: ChainId): Promise<Nft[]> {
    return this.http.request('GET', '/v1/nfts', { query: { owner, chainId } });
  }

  transfer(params: {
    contract: Address;
    tokenId: string;
    to: Address;
    from?: Address;
    amount?: number;
    chainId?: ChainId;
  }): Promise<{ id: string; status: string }> {
    return this.http.request('POST', '/v1/nfts/transfer', { body: params });
  }
}
