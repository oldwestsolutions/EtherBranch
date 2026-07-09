/** Minimal EIP-1193 provider surface (e.g. `window.ethereum`). */
export interface Eip1193Provider {
  request(args: { method: string; params?: unknown[] | object }): Promise<unknown>;
  on?(event: string, listener: (...args: unknown[]) => void): void;
  removeListener?(event: string, listener: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
  }
}

/** Return the injected EIP-1193 provider, if one is available. */
export function getInjectedProvider(): Eip1193Provider | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.ethereum;
}
