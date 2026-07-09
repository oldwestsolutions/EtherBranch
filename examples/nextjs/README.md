# EtherBranch Next.js Example (reference)

Reference code for integrating EtherBranch with the Next.js **App Router**. Copy these files into a
Next.js 14+ project (`npx create-next-app@latest`) and install `@etherbranch/nextjs`.

## Files

- `lib/etherbranch.ts` — server-only EtherBranch client.
- `app/api/etherbranch/payments/route.ts` — payments proxy route handler.
- `app/api/etherbranch/webhook/route.ts` — signature-verified webhook route.
- `app/actions.ts` — a server action verifying a Sign-In With Ethereum signature.

```bash
pnpm add @etherbranch/nextjs @etherbranch/react
# set ETHERBRANCH_API_KEY and ETHERBRANCH_WEBHOOK_SECRET in .env.local
```
