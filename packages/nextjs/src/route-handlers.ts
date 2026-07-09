import {
  constructEvent,
  isEtherBranchError,
  type EtherBranch,
  type WebhookEvent,
} from '@etherbranch/sdk-core';

/** A Next.js App Router route handler. */
export type RouteHandler = (request: Request) => Promise<Response>;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function errorResponse(error: unknown): Response {
  if (isEtherBranchError(error)) {
    return json({ error: { code: error.code, message: error.message } }, error.status ?? 500);
  }
  return json({ error: { code: 'internal_error', message: 'Unexpected error.' } }, 500);
}

/**
 * Create App Router handlers exposing a safe payments proxy. Mount at
 * `app/api/etherbranch/payments/route.ts`:
 *
 * ```ts
 * import { createPaymentsRoute } from '@etherbranch/nextjs';
 * import { eb } from '@/lib/etherbranch';
 * export const { POST, GET } = createPaymentsRoute(eb);
 * ```
 */
export function createPaymentsRoute(eb: EtherBranch): { POST: RouteHandler; GET: RouteHandler } {
  return {
    POST: async (request) => {
      try {
        const body = await request.json();
        return json(await eb.payments.create(body));
      } catch (error) {
        return errorResponse(error);
      }
    },
    GET: async (request) => {
      try {
        const limit = new URL(request.url).searchParams.get('limit');
        return json(await eb.payments.list({ limit: limit ? Number(limit) : undefined }));
      } catch (error) {
        return errorResponse(error);
      }
    },
  };
}

export interface WebhookRouteOptions {
  secret: string;
  onEvent: (event: WebhookEvent) => void | Promise<void>;
  toleranceSeconds?: number;
}

/**
 * Create an App Router webhook handler. Mount at
 * `app/api/etherbranch/webhook/route.ts`:
 *
 * ```ts
 * export const POST = createWebhookRoute({
 *   secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
 *   onEvent: async (event) => { ... },
 * });
 * ```
 */
export function createWebhookRoute(options: WebhookRouteOptions): RouteHandler {
  return async (request) => {
    try {
      const payload = await request.text();
      const header = request.headers.get('etherbranch-signature') ?? '';
      const event = await constructEvent<WebhookEvent>({
        payload,
        header,
        secret: options.secret,
        toleranceSeconds: options.toleranceSeconds,
      });
      await options.onEvent(event);
      return json({ received: true });
    } catch (error) {
      return errorResponse(error);
    }
  };
}
