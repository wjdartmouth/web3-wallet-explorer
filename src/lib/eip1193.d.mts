export interface Eip1193Provider { request(args: { method: string }): Promise<unknown> }
export function isEip1193Provider(value: unknown): value is Eip1193Provider;
export function normalizeChainId(value: unknown): number;
export function normalizeAccounts(value: unknown): string[];
export function inspectWalletProvider(provider: unknown): Promise<{accounts: string[]; chainId: number}>;
