import { useCallback, useState } from 'react';
import type { Address, AssetSymbol, Payment } from '@etherbranch/sdk-core';
import { useEtherBranch } from '../context.js';

export interface CreatePaymentInput {
  asset: AssetSymbol;
  amount: string;
  to: Address;
}

export interface UsePaymentsResult {
  createPayment: (input: CreatePaymentInput) => Promise<Payment>;
  isLoading: boolean;
  error?: string;
}

/**
 * Create payments through your server-side proxy. The proxy holds the secret API
 * key and forwards to the EtherBranch API (see `createPaymentsRouter`).
 */
export function usePayments(): UsePaymentsResult {
  const { apiBaseUrl } = useEtherBranch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const createPayment = useCallback(
    async (input: CreatePaymentInput): Promise<Payment> => {
      setIsLoading(true);
      setError(undefined);
      try {
        const response = await fetch(`${apiBaseUrl.replace(/\/+$/, '')}/payments`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(input),
        });
        const json = await response.json();
        if (!response.ok) {
          throw new Error(json?.error?.message ?? 'Payment failed.');
        }
        return json as Payment;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Payment failed.';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [apiBaseUrl],
  );

  return { createPayment, isLoading, error };
}
