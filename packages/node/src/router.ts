import type { Request, Response, Router } from 'express';
import { isEtherBranchError, type EtherBranch } from '@etherbranch/sdk-core';

/**
 * Create an Express router exposing a safe backend-for-frontend over a subset of
 * the EtherBranch API. Keeps your secret API key on the server.
 *
 * Express is imported dynamically so `@etherbranch/node` has no hard dependency
 * on Express for consumers that only use the webhook middleware.
 *
 * @example
 * ```ts
 * const eb = new EtherBranch({ apiKey: process.env.ETHERBRANCH_API_KEY! });
 * app.use('/api/etherbranch', express.json(), await createPaymentsRouter(eb));
 * ```
 */
export async function createPaymentsRouter(eb: EtherBranch): Promise<Router> {
  const { Router: createRouter } = await import('express');
  const router = createRouter();

  const wrap =
    (handler: (req: Request, res: Response) => Promise<unknown>) =>
    async (req: Request, res: Response): Promise<void> => {
      try {
        const result = await handler(req, res);
        res.json(result);
      } catch (error) {
        if (isEtherBranchError(error)) {
          res
            .status(error.status ?? 500)
            .json({ error: { code: error.code, message: error.message } });
          return;
        }
        res.status(500).json({ error: { code: 'internal_error', message: 'Unexpected error.' } });
      }
    };

  router.post(
    '/payments',
    wrap((req) => eb.payments.create(req.body)),
  );
  router.get(
    '/payments/:id',
    wrap((req) => eb.payments.retrieve(req.params.id as string)),
  );
  router.get(
    '/payments',
    wrap((req) => eb.payments.list({ limit: Number(req.query.limit) || undefined })),
  );
  router.get(
    '/wallets',
    wrap(() => eb.wallets.list()),
  );

  return router;
}
