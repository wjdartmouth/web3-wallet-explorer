const MESSAGES = {
  4001: 'Request rejected in your wallet. No changes were made.',
  4100: 'Wallet authorization is required. Reconnect and try again.',
  4200: 'This operation is not supported by your wallet.',
  4900: 'Your wallet is disconnected from the blockchain. Check its connection.',
  4901: 'Your wallet is not connected to the requested network.',
  '-32002': 'A wallet request is already pending. Open your wallet to respond.'
};
export function walletErrorMessage(error, fallback = 'Wallet request failed. Please try again.') {
  if (!error || typeof error !== 'object') return fallback;
  const code = error.code ?? error.cause?.code;
  if (Object.hasOwn(MESSAGES, String(code))) return MESSAGES[String(code)];
  const text = typeof error.message === 'string' ? error.message : '';
  if (/user rejected|user denied|rejected the request/i.test(text)) return MESSAGES[4001];
  if (/already pending|already processing/i.test(text)) return MESSAGES['-32002'];
  return fallback;
}
