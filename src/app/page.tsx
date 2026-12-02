"use client";
import { useAccount, useBalance, useChainId, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { baseSepolia, mainnet } from "wagmi/chains";
import { explorerAddressUrl, shortenAddress } from "../lib/wallet.mjs";
import { walletErrorMessage } from "../lib/errors.mjs";

const supportedChains = [baseSepolia, mainnet] as const;

export default function Home() {
 const { address, isConnected, status, chainId: walletChainId } = useAccount();
 const configuredChainId = useChainId();
 const chainId = walletChainId ?? configuredChainId;
 const supported = supportedChains.some(chain => chain.id === chainId);
 const { connect, connectors, error: connectError, isPending } = useConnect();
 const { disconnect } = useDisconnect();
 const { switchChain, isPending: switching, error: switchError } = useSwitchChain();
 const { data: balance, isLoading, error: balanceError, refetch } = useBalance({
   address,
   chainId: supported ? chainId : undefined,
   query: { enabled: Boolean(isConnected && address && supported) }
 });
 return <main><header><span className="eyebrow">WEB3 DEV PORTFOLIO / 01</span><h1>Wallet Explorer</h1><p>A read-only EVM dashboard. No transactions or custody.</p></header><section className="panel" aria-live="polite">
 {!isConnected ? <><h2>Connect a wallet</h2><p>Use a browser wallet such as MetaMask. Only public wallet data is read.</p>{connectors.map(c => <button key={c.uid} disabled={isPending} onClick={() => connect({ connector: c })}>Connect {c.name}</button>)}{connectors.length === 0 && <p>No injected wallet detected. Install or enable a compatible browser wallet.</p>}</> : <><div className="split"><h2>Connected wallet</h2><button className="secondary" onClick={() => disconnect()}>Disconnect</button></div><dl><dt>Address</dt><dd title={address}>{shortenAddress(address ?? "")}</dd><dt>Network</dt><dd>{chainId === baseSepolia.id ? "Base Sepolia" : chainId === mainnet.id ? "Ethereum Mainnet" : `Unsupported network (${chainId})`}</dd><dt>Native balance</dt><dd>{!supported ? "Unavailable on this network" : isLoading ? "Loading…" : balanceError ? "Unavailable" : balance ? `${Number(balance.formatted).toLocaleString(undefined, { maximumFractionDigits: 6 })} ${balance.symbol}` : "No balance returned"}</dd></dl>
 <div role="group" aria-label="Select wallet network"><p>Switch wallet network:</p>{supportedChains.map(chain => <button key={chain.id} className={chainId === chain.id ? "secondary" : undefined} disabled={switching || chainId === chain.id} onClick={() => switchChain({ chainId: chain.id })}>{chain.name}</button>)}</div>
 {address && supported && <p><a href={explorerAddressUrl(chainId,address)} target="_blank" rel="noopener noreferrer">View address in block explorer ↗</a></p>}
 {!supported && <p role="alert">This network is unsupported. Select Base Sepolia or Ethereum Mainnet above. Balance requests are disabled until you switch.</p>}
 {switchError && <p role="alert">{walletErrorMessage(switchError, "Network switch failed. Please try again.")}</p>}
 {balanceError && supported && <div role="alert"><p>RPC request failed. Check your connection and try again.</p><button onClick={() => void refetch()}>Retry</button></div>}</>}
 {connectError && <p role="alert">{walletErrorMessage(connectError, "Wallet connection failed. Please try again.")}</p>}{status === "reconnecting" && <p>Reconnecting…</p>}</section><footer>Demo only · Never share seed phrases · No financial advice</footer></main>;
}
