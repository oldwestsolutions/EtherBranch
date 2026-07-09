import type { NextFunction, Request, RequestHandler, Response } from 'express';
import {
  constructEvent,
  WebhookVerificationError,
  type WebhookEvent,
} from '@etherbranch/sdk-core';

const SIGNATURE_HEADER = 'etherbranch-signature';

export interface ExpressWebhookOptions {
  /** Endpoint signing secret from the dashboard (`whsec_...`). */
  secret: string;
  /** Handler invoked with the verified event. Throwing rejects the delivery. */
  onEvent: (event: WebhookEvent, req: Request, res: Response) => void | Promise<void>;
  /** Allowed clock skew in seconds. */
  toleranceSeconds?: number;
}

function getRawBody(req: Request): string {
  const body: unknown = req.body;
  if (Buffer.isBuffer(body)) {
    return body.toString('utf8');
  }
  if (typeof body === 'string') {
    return body;
  }
  throw new WebhookVerificationError(
    'Raw request body unavailable. Mount `express.raw({ type: "application/json" })` before this middleware.',
  );
}

/**
 * Express middleware that verifies an EtherBranch webhook signature and invokes
 * `onEvent` with the parsed event.
 *
 * @example
 * ```ts
 * app.post(
 *   '/webhooks/etherbranch',
 *   express.raw({ type: 'application/json' }),
 *   createWebhookMiddleware({
 *     secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
 *     onEvent: (event) => console.log('received', event.type),
 *   }),
 * );
 * ```
 */
export function createWebhookMiddleware(options: ExpressWebhookOptions): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = getRawBody(req);
      const header = (req.headers[SIGNATURE_HEADER] as string | undefined) ?? '';
      const event = await constructEvent<WebhookEvent>({
        payload,
        header,
        secret: options.secret,
        toleranceSeconds: options.toleranceSeconds,
      });
      await options.onEvent(event, req, res);
      if (!res.headersSent) {
        res.status(200).json({ received: true });
      }
    } catch (error) {
      if (error instanceof WebhookVerificationError) {
        res.status(400).json({ error: { code: error.code, message: error.message } });
        return;
      }
      next(error);
    }
  };
}
