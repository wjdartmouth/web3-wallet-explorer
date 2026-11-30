"use client";
import { WagmiProvider, createConfig, http } from "wagmi";
import { baseSepolia, mainnet } from "wagmi/chains";
import { injected } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { resolveRpcUrl } from "../lib/rpc.mjs";
const config = createConfig({ chains: [baseSepolia, mainnet], connectors: [injected()], transports: { [baseSepolia.id]: http(resolveRpcUrl(process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL, "Base Sepolia")), [mainnet.id]: http(resolveRpcUrl(process.env.NEXT_PUBLIC_ETHEREUM_RPC_URL, "Ethereum")) }, ssr: true });
export function Providers({children}:{children:ReactNode}) { const [client] = useState(() => new QueryClient()); return <WagmiProvider config={config}><QueryClientProvider client={client}>{children}</QueryClientProvider></WagmiProvider>; }
