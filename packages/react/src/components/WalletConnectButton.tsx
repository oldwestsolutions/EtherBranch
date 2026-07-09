import { shortenAddress } from '@etherbranch/sdk-core';
import { useWallet } from '../hooks/useWallet.js';

export interface WalletConnectButtonProps {
  label?: string;
  className?: string;
  onConnected?: (address: string) => void;
}

/** A drop-in button that connects to any injected Ethereum wallet. */
export function WalletConnectButton({
  label = 'Connect Wallet',
  className,
  onConnected,
}: WalletConnectButtonProps) {
  const { address, isConnecting, connect, disconnect, error } = useWallet();

  const handleClick = async () => {
    if (address) {
      disconnect();
      return;
    }
    await connect();
    if (address) onConnected?.(address);
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={isConnecting}
      aria-busy={isConnecting}
      title={error}
    >
      {isConnecting ? 'Connecting…' : address ? shortenAddress(address) : label}
    </button>
  );
}
