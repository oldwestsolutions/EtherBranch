/**
 * @etherbranch/react
 *
 * React components and hooks for EtherBranch. Pair with a server-side proxy
 * (see `@etherbranch/node`) so your secret API key stays on the server.
 */
export { EtherBranchProvider, useEtherBranch } from './context.js';
export type { EtherBranchConfig, EtherBranchProviderProps } from './context.js';

export { useWallet } from './hooks/useWallet.js';
export type { UseWalletResult } from './hooks/useWallet.js';
export { usePayments } from './hooks/usePayments.js';
export type { CreatePaymentInput, UsePaymentsResult } from './hooks/usePayments.js';

export { WalletConnectButton } from './components/WalletConnectButton.js';
export type { WalletConnectButtonProps } from './components/WalletConnectButton.js';
export { PaymentButton } from './components/PaymentButton.js';
export type { PaymentButtonProps } from './components/PaymentButton.js';
export { RevenueDashboard } from './components/RevenueDashboard.js';
export type { RevenueDashboardProps } from './components/RevenueDashboard.js';
export { TransactionHistory } from './components/TransactionHistory.js';
export type { TransactionHistoryProps } from './components/TransactionHistory.js';

export { getInjectedProvider } from './eip1193.js';
export type { Eip1193Provider } from './eip1193.js';
