import { InvalidRequestError } from '@etherbranch/shared';

/** Multiply a gas limit by a gas price (both in wei) to get the max fee in wei. */
export function estimateGasCost(gasLimit: bigint, gasPriceWei: bigint): bigint {
  if (gasLimit < 0n || gasPriceWei < 0n) {
    throw new InvalidRequestError('Gas limit and price must be non-negative.');
  }
  return gasLimit * gasPriceWei;
}

/**
 * Apply a safety buffer to a gas limit, rounding up.
 *
 * @param gasLimit estimated gas units
 * @param bufferPercent percentage headroom to add (default 20%)
 */
export function applyGasBuffer(gasLimit: bigint, bufferPercent = 20): bigint {
  if (bufferPercent < 0) {
    throw new InvalidRequestError('Gas buffer must be non-negative.');
  }
  const scale = BigInt(100 + Math.round(bufferPercent));
  // Ceil division to avoid ever under-estimating gas.
  return (gasLimit * scale + 99n) / 100n;
}

/** Convert a gwei value (may be fractional) to wei. */
export function gweiToWei(gwei: number): bigint {
  if (!Number.isFinite(gwei) || gwei < 0) {
    throw new InvalidRequestError('gwei must be a non-negative finite number.');
  }
  // 1 gwei = 1e9 wei. toFixed(9) avoids scientific notation and caps precision
  // at wei granularity for very small values.
  const [whole = '0', frac = '0'] = gwei.toFixed(9).split('.');
  return BigInt(whole) * 1_000_000_000n + BigInt(frac);
}

/**
 * Compute an EIP-1559 max fee from a base fee and priority tip (both in wei),
 * doubling the base fee to tolerate volatility between blocks.
 */
export function eip1559MaxFee(baseFeeWei: bigint, priorityFeeWei: bigint): bigint {
  if (baseFeeWei < 0n || priorityFeeWei < 0n) {
    throw new InvalidRequestError('Fees must be non-negative.');
  }
  return baseFeeWei * 2n + priorityFeeWei;
}
