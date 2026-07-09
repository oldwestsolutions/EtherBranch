/**
 * @etherbranch/node
 *
 * Server-side helpers for building EtherBranch integrations on Node.js. Re-exports
 * the full core SDK plus Express webhook middleware and a backend-for-frontend router.
 */
export * from '@etherbranch/sdk-core';
export { createWebhookMiddleware } from './webhook.js';
export type { ExpressWebhookOptions } from './webhook.js';
export { createPaymentsRouter } from './router.js';
