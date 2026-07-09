import {
  buildSiweMessage,
  idempotencyKey,
  type Address,
  type ChainId,
  type EtherBranch,
  type Hex,
  type SiweMessageParams,
} from '@etherbranch/sdk-core';

/**
 * Create a Sign-In With Ethereum challenge for a server action. Persist the
 * returned `nonce` (e.g. in a signed cookie) to validate the eventual signature.
 */
export function createSiweChallenge(
  params: Omit<SiweMessageParams, 'nonce'> & { nonce?: string },
): { message: string; nonce: string } {
  const nonce = params.nonce ?? idempotencyKey('nonce').replace('nonce_', '');
  const message = buildSiweMessage({ ...params, nonce });
  return { message, nonce };
}

export interface VerifyWalletInput {
  address: Address;
  message: string;
  signature: Hex;
  chainId?: ChainId;
}

/**
 * Verify a wallet signature server-side via the EtherBranch API. Use inside a
 * Next.js server action after the client signs the SIWE message.
 */
export async function verifyWallet(eb: EtherBranch, input: VerifyWalletInput) {
  return eb.wallets.verify({
    address: input.address,
    message: input.message,
    signature: input.signature,
  });
}
