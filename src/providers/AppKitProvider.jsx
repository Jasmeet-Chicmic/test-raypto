import {createAppKit} from "@reown/appkit/react";
import {WagmiProvider} from "wagmi";
import {arbitrum, mainnet} from "@reown/appkit/networks";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {WagmiAdapter} from "@reown/appkit-adapter-wagmi";

const queryClient = new QueryClient();

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID?.trim();

const metadata = {
 name: "Casino Betting",
 description: "Casino Betting wallet integration",
 url: import.meta.env.VITE_PUBLIC_SITE_URL,
 icons: ["https://avatars.githubusercontent.com/u/179229932"],
};

const networks = [mainnet, arbitrum];

const wagmiAdapter = new WagmiAdapter({
 networks,
 projectId,
 ssr: false,
});

const runtimeScope = typeof globalThis !== "undefined" ? globalThis : window;

if (!runtimeScope.__APP_KIT__) {
 runtimeScope.__APP_KIT__ = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
   analytics: true,
   email: false,
   socials: false,
  },
 });
}

export const appKitClient = runtimeScope.__APP_KIT__;

export const openAppKitModal = (options) => {
 appKitClient?.open?.(options);
};

export const disconnectWallet = async () => {
 try {
  await appKitClient?.disconnect?.();
 } catch (error) {
  console.error("Failed to disconnect wallet:", error);
 }
};

export function AppKitProvider({children}) {
 return (
  <WagmiProvider config={wagmiAdapter.wagmiConfig}>
   <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  </WagmiProvider>
 );
}
