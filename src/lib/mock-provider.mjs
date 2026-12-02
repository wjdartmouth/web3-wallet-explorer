/** Deterministic, read-only EIP-1193 test provider. For browser tests only. */
export function createMockProvider({ accounts = ['0x1234567890123456789012345678901234567890'], chainId = '0x14a34', rejectSwitch = false } = {}) {
  let currentChainId = chainId;
  const listeners = new Map();
  const calls = [];
  const emit = (event, value) => { for (const callback of listeners.get(event) ?? []) callback(value); };
  return {
    isMetaMask: true,
    calls,
    on(event, callback) { const set = listeners.get(event) ?? new Set(); set.add(callback); listeners.set(event, set); return this; },
    removeListener(event, callback) { listeners.get(event)?.delete(callback); return this; },
    async request({ method, params }) {
      calls.push(method);
      if (method === 'eth_accounts' || method === 'eth_requestAccounts') return [...accounts];
      if (method === 'eth_chainId') return currentChainId;
      if (method === 'net_version') return String(Number.parseInt(currentChainId.slice(2), 16));
      if (method === 'wallet_switchEthereumChain') {
        if (rejectSwitch) throw Object.assign(new Error('User rejected the request'), { code: 4001 });
        const next = params?.[0]?.chainId;
        if (typeof next !== 'string' || !/^0x[0-9a-f]+$/i.test(next)) throw Object.assign(new Error('Invalid chain'), { code: -32602 });
        currentChainId = next;
        emit('chainChanged', next);
        return null;
      }
      if (method === 'eth_getBalance') return '0xde0b6b3a7640000';
      if (method === 'eth_blockNumber') return '0x1';
      throw Object.assign(new Error('Unsupported mock method'), { code: 4200 });
    }
  };
}
