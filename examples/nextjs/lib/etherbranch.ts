import 'server-only';
import { EtherBranch } from '@etherbranch/nextjs';

/** Server-only EtherBranch client. Never import this into a client component. */
export const eb = new EtherBranch({
  apiKey: process.env.ETHERBRANCH_API_KEY!,
});
