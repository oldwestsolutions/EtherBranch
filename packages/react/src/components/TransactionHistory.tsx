import { formatUnits, shortenAddress, ASSET_DECIMALS, type Payment } from '@etherbranch/sdk-core';

export interface TransactionHistoryProps {
  payments: Payment[];
  className?: string;
}

/** A table rendering a list of EtherBranch payments. */
export function TransactionHistory({ payments, className }: TransactionHistoryProps) {
  return (
    <table className={className} style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ textAlign: 'left', color: '#6b7280', fontSize: 13 }}>
          <th style={{ padding: 8 }}>Status</th>
          <th style={{ padding: 8 }}>Amount</th>
          <th style={{ padding: 8 }}>To</th>
          <th style={{ padding: 8 }}>Date</th>
        </tr>
      </thead>
      <tbody>
        {payments.map((payment) => (
          <tr key={payment.id} style={{ borderTop: '1px solid #e5e7eb' }}>
            <td style={{ padding: 8 }}>{payment.status}</td>
            <td style={{ padding: 8 }}>
              {formatUnits(payment.amount, ASSET_DECIMALS[payment.asset] ?? 18)} {payment.asset}
            </td>
            <td style={{ padding: 8 }}>{shortenAddress(payment.to)}</td>
            <td style={{ padding: 8 }}>{new Date(payment.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
