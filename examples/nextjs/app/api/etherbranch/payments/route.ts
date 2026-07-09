import { createPaymentsRoute } from '@etherbranch/nextjs';
import { eb } from '../../../../lib/etherbranch';

// Exposes POST (create payment) and GET (list payments).
export const { POST, GET } = createPaymentsRoute(eb);
