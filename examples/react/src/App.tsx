import { useState } from 'react';
import {
  EtherBranchProvider,
  WalletConnectButton,
  PaymentButton,
  TransactionHistory,
  ChainId,
  type Payment,
} from '@etherbranch/react';

function Checkout() {
  const [payments, setPayments] = useState<Payment[]>([]);

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>EtherBranch React Demo</h1>
      <WalletConnectButton onConnected={(address) => console.log('connected', address)} />
      <PaymentButton
        asset="USDC"
        amount="25.00"
        to="0x52908400098527886E0F7030069857D2E4169EE7"
        onSuccess={(payment) => setPayments((prev) => [payment, ...prev])}
        onError={(err) => console.error(err)}
      />
      <h2>History</h2>
      <TransactionHistory payments={payments} />
    </div>
  );
}

export default function App() {
  // `apiBaseUrl` points at your server proxy (see the Express example).
  return (
    <EtherBranchProvider apiBaseUrl="/api/etherbranch" chainId={ChainId.Base}>
      <Checkout />
    </EtherBranchProvider>
  );
}
