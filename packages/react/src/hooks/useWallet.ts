import { useCallback, useEffect, useState } from 'react';
import { isAddress, type Address } from '@etherbranch/sdk-core';
import { getInjectedProvider } from '../eip1193.js';

export interface UseWalletResult {
  address?: Address;
  chainId?: number;
  isConnecting: boolean;
  isConnected: boolean;
  error?: string;
  connect: () => Promise<void>;
  disconnect: () => void;
}

/**
 * Connect to any injected EIP-1193 wallet (MetaMask, Rabby, Coinbase Wallet, …).
 * EtherBranch never requires a specific wallet provider.
 */
export function useWallet(): UseWalletResult {
  const [address, setAddress] = useState<Address | undefined>();
  const [chainId, setChainId] = useState<number | undefined>();
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const connect = useCallback(async () => {
    const provider = getInjectedProvider();
    if (!provider) {
      setError('No Ethereum wallet detected. Install a wallet to continue.');
      return;
    }
    setIsConnecting(true);
    setError(undefined);
    try {
      const accounts = (await provider.request({ method: 'eth_requestAccounts' })) as string[];
      const [account] = accounts;
      if (account && isAddress(account)) {
        setAddress(account);
      }
      const hexChainId = (await provider.request({ method: 'eth_chainId' })) as string;
      setChainId(Number.parseInt(hexChainId, 16));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet.');
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(undefined);
    setChainId(undefined);
  }, []);

  useEffect(() => {
    const provider = getInjectedProvider();
    if (!provider?.on) return;
    const onAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      const next = accounts[0];
      setAddress(next && isAddress(next) ? next : undefined);
    };
    provider.on('accountsChanged', onAccountsChanged);
    return () => provider.removeListener?.('accountsChanged', onAccountsChanged);
  }, []);

  return {
    address,
    chainId,
    isConnecting,
    isConnected: Boolean(address),
    error,
    connect,
    disconnect,
  };
}
