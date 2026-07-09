import { EtherBranch, ChainId, formatUnits } from '@etherbranch/sdk-core';

const eb = new EtherBranch({
  apiKey: process.env.ETHERBRANCH_API_KEY!,
  chainId: ChainId.Base,
});

async function main() {
  const payment = await eb.payments.create({
    asset: 'USDC',
    amount: '10.00',
    to: '0x0000000000000000000000000000000000000000',
  });
  console.log(`Created ${payment.id} for ${formatUnits(payment.amount, 6)} USDC`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
