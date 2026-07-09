import type { AssetSymbol, ChainId } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';

export type MetricInterval = 'hour' | 'day' | 'week' | 'month';

export interface VolumePoint {
  timestamp: string;
  /** Volume in the smallest unit of the asset, as a decimal string. */
  volume: string;
  count: number;
}

export interface AnalyticsQuery {
  from?: string;
  to?: string;
  interval?: MetricInterval;
  asset?: AssetSymbol;
  chainId?: ChainId;
}

export interface AnalyticsSummary {
  totalVolume: string;
  totalPayments: number;
  uniqueWallets: number;
  asset: AssetSymbol;
}

/** Payment analytics: volume time-series, summaries, and transaction history. */
export class AnalyticsResource extends Resource {
  summary(query: AnalyticsQuery = {}): Promise<AnalyticsSummary> {
    return this.http.request('GET', '/v1/analytics/summary', { query: { ...query } });
  }

  volume(query: AnalyticsQuery = {}): Promise<VolumePoint[]> {
    return this.http.request('GET', '/v1/analytics/volume', { query: { ...query } });
  }
}
