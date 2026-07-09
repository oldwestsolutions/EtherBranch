'use server';

import { createSiweChallenge, verifyWallet } from '@etherbranch/nextjs';
import type { Address, Hex } from '@etherbranch/nextjs';
import { eb } from '../lib/etherbranch';

/** Create a SIWE challenge to present to the user's wallet. */
export async function getSiweChallenge(address: Address) {
  return createSiweChallenge({
    domain: 'app.example.com',
    address,
    uri: 'https://app.example.com/login',
    statement: 'Sign in to EtherBranch.',
  });
}

/** Verify the signature returned by the wallet. */
export async function verifySignIn(input: { address: Address; message: string; signature: Hex }) {
  const wallet = await verifyWallet(eb, input);
  return { verified: wallet.verified, address: wallet.address };
}
