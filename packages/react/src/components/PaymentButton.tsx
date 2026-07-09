import type { Address, AssetSymbol, Payment } from '@etherbranch/sdk-core';
import { usePayments } from '../hooks/usePayments.js';

export interface PaymentButtonProps {
  asset: AssetSymbol;
  amount: string;
  to: Address;
  label?: string;
  className?: string;
  onSuccess?: (payment: Payment) => void;
  onError?: (error: unknown) => void;
}

/** A button that initiates an EtherBranch payment through your server proxy. */
export function PaymentButton({
  asset,
  amount,
  to,
  label,
  className,
  onSuccess,
  onError,
}: PaymentButtonProps) {
  const { createPayment, isLoading, error } = usePayments();

  const handleClick = async () => {
    try {
      const payment = await createPayment({ asset, amount, to });
      onSuccess?.(payment);
    } catch (err) {
      onError?.(err);
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={isLoading}
      aria-busy={isLoading}
      title={error}
    >
      {isLoading ? 'Processing…' : (label ?? `Pay ${amount} ${asset}`)}
    </button>
  );
}
