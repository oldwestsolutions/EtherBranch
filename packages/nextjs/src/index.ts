/**
 * @etherbranch/nextjs
 *
 * Next.js App Router integration for EtherBranch: route handlers, webhook routes,
 * and Sign-In With Ethereum helpers for server actions.
 */
export * from '@etherbranch/sdk-core';
export {
  createPaymentsRoute,
  createWebhookRoute,
  type RouteHandler,
  type WebhookRouteOptions,
} from './route-handlers.js';
export { createSiweChallenge, verifyWallet, type VerifyWalletInput } from './auth.js';
