import { InvalidRequestError, isAddress, type Address } from '@etherbranch/shared';

/** A single recipient in a revenue split, weighted in basis points (1/100 of a percent). */
export interface SplitRecipient {
  address: Address;
  /** Basis points. All recipients in a split must sum to 10_000 (100%). */
  bps: number;
  /** Optional human label surfaced in dashboards. */
  label?: string;
}

/** The computed payout for a single recipient. */
export interface SplitPayout {
  address: Address;
  /** Payout in the smallest indivisible unit. */
  value: bigint;
  bps: number;
}

export const TOTAL_BPS = 10_000;

/**
 * Validate a revenue split definition.
 *
 * @throws InvalidRequestError when addresses are malformed, weights are invalid,
 * or the basis points do not sum to exactly 100%.
 */
export function validateSplit(recipients: SplitRecipient[]): void {
  if (recipients.length === 0) {
    throw new InvalidRequestError('A revenue split must have at least one recipient.');
  }
  let total = 0;
  const seen = new Set<string>();
  for (const recipient of recipients) {
    if (!isAddress(recipient.address)) {
      throw new InvalidRequestError(`Invalid recipient address: ${recipient.address}`);
    }
    const key = recipient.address.toLowerCase();
    if (seen.has(key)) {
      throw new InvalidRequestError(`Duplicate recipient address: ${recipient.address}`);
    }
    seen.add(key);
    if (!Number.isInteger(recipient.bps) || recipient.bps <= 0) {
      throw new InvalidRequestError(`Recipient bps must be a positive integer: ${recipient.bps}`);
    }
    total += recipient.bps;
  }
  if (total !== TOTAL_BPS) {
    throw new InvalidRequestError(
      `Revenue split basis points must sum to ${TOTAL_BPS}, received ${total}.`,
    );
  }
}

/**
 * Deterministically distribute a total amount across recipients using the
 * largest-remainder method, guaranteeing that payouts sum exactly to the input.
 */
export function computeSplit(total: bigint, recipients: SplitRecipient[]): SplitPayout[] {
  validateSplit(recipients);
  if (total < 0n) {
    throw new InvalidRequestError('Split total must not be negative.');
  }

  const bigTotalBps = BigInt(TOTAL_BPS);
  const payouts = recipients.map((recipient) => {
    const numerator = total * BigInt(recipient.bps);
    const value = numerator / bigTotalBps;
    const remainder = numerator % bigTotalBps;
    return { address: recipient.address, bps: recipient.bps, value, remainder };
  });

  let distributed = payouts.reduce((sum, p) => sum + p.value, 0n);
  let leftover = total - distributed;

  // Assign leftover indivisible units to the largest fractional remainders first.
  const order = [...payouts]
    .map((p, index) => ({ index, remainder: p.remainder }))
    .sort((a, b) =>
      b.remainder === a.remainder ? a.index - b.index : b.remainder > a.remainder ? 1 : -1,
    );

  let cursor = 0;
  while (leftover > 0n && order.length > 0) {
    const target = order[cursor % order.length]!;
    payouts[target.index]!.value += 1n;
    leftover -= 1n;
    distributed += 1n;
    cursor += 1;
  }

  return payouts.map(({ address, value, bps }) => ({ address, value, bps }));
}

/** Convert a percentage (e.g. 12.5) to basis points (1250). */
export function percentToBps(percent: number): number {
  return Math.round(percent * 100);
}

/** Convert basis points (1250) to a percentage (12.5). */
export function bpsToPercent(bps: number): number {
  return bps / 100;
}
