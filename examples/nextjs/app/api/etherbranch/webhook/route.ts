import { createWebhookRoute } from '@etherbranch/nextjs';

export const POST = createWebhookRoute({
  secret: process.env.ETHERBRANCH_WEBHOOK_SECRET!,
  onEvent: async (event) => {
    // Handle verified events (fulfil orders, grant access, etc.)
    console.log('Verified EtherBranch event:', event.type, event.id);
  },
});
