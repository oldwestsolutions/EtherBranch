import { formatUnits, type AnalyticsSummary } from '@etherbranch/sdk-core';

export interface RevenueDashboardProps {
  summary: AnalyticsSummary;
  /** Decimals used to format the total volume (6 for USDC, 18 for ETH). */
  decimals?: number;
  className?: string;
}

interface StatProps {
  label: string;
  value: string;
}

function Stat({ label, value }: StatProps) {
  return (
    <div style={{ padding: '16px', border: '1px solid #e5e7eb', borderRadius: 12 }}>
      <div style={{ fontSize: 13, color: '#6b7280' }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600 }}>{value}</div>
    </div>
  );
}

/** A compact revenue dashboard rendering an analytics summary. */
export function RevenueDashboard({ summary, decimals = 6, className }: RevenueDashboardProps) {
  return (
    <div
      className={className}
      style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}
    >
      <Stat
        label="Total Volume"
        value={`${formatUnits(summary.totalVolume, decimals)} ${summary.asset}`}
      />
      <Stat label="Payments" value={String(summary.totalPayments)} />
      <Stat label="Unique Wallets" value={String(summary.uniqueWallets)} />
    </div>
  );
}
