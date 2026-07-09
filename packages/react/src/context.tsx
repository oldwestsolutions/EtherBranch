import { createContext, createElement, useContext, type ReactNode } from 'react';
import { ChainId } from '@etherbranch/sdk-core';

export interface EtherBranchConfig {
  /**
   * Base URL of your server-side EtherBranch proxy (backend-for-frontend).
   * The secret API key must never be exposed to the browser.
   */
  apiBaseUrl: string;
  /** Default chain for wallet and payment operations. */
  chainId?: ChainId;
}

interface EtherBranchContextValue extends EtherBranchConfig {
  chainId: ChainId;
}

const EtherBranchContext = createContext<EtherBranchContextValue | null>(null);

export interface EtherBranchProviderProps extends EtherBranchConfig {
  children: ReactNode;
}

/** Provides EtherBranch configuration to descendant components and hooks. */
export function EtherBranchProvider({
  apiBaseUrl,
  chainId = ChainId.Mainnet,
  children,
}: EtherBranchProviderProps) {
  const value: EtherBranchContextValue = { apiBaseUrl, chainId };
  return createElement(EtherBranchContext.Provider, { value }, children);
}

/** Access the EtherBranch configuration from context. */
export function useEtherBranch(): EtherBranchContextValue {
  const ctx = useContext(EtherBranchContext);
  if (!ctx) {
    throw new Error('useEtherBranch must be used within an <EtherBranchProvider>.');
  }
  return ctx;
}
