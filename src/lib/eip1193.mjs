/** Minimal, read-only EIP-1193 provider diagnostics. No signing or transactions. */
export function isEip1193Provider(value) {
  return value !== null && typeof value === 'object' && typeof value.request === 'function';
}
export function normalizeChainId(value) {
  if (typeof value !== 'string' || !/^0x[0-9a-f]+$/i.test(value)) throw new Error('Invalid chain ID returned by wallet');
  const id = Number.parseInt(value.slice(2), 16);
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid chain ID returned by wallet');
  return id;
}
export function normalizeAccounts(value) {
  if (!Array.isArray(value) || !value.every(a => typeof a === 'string' && /^0x[a-f0-9]{40}$/i.test(a))) throw new Error('Invalid accounts returned by wallet');
  return value;
}
export async function inspectWalletProvider(provider) {
  if (!isEip1193Provider(provider)) throw new Error('EIP-1193 wallet provider unavailable');
  const accounts = normalizeAccounts(await provider.request({ method: 'eth_accounts' }));
  const chainId = normalizeChainId(await provider.request({ method: 'eth_chainId' }));
  return { accounts, chainId };
}
