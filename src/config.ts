import { createConfig, fallback, http } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";
import { coinbaseWallet, injected } from "wagmi/connectors";
import { getAddress, isAddress, zeroAddress, type Address } from "viem";

const chainSetting = (import.meta.env.VITE_CHAIN ?? "").trim() || "baseSepolia";
const addressSetting = (import.meta.env.VITE_TIPJAR_ADDRESS ?? "").trim();

export const isMainnet = chainSetting === "base";
export const chain = isMainnet ? base : baseSepolia;
export const networkName = isMainnet ? "Base" : "Base Sepolia";
export const explorer = isMainnet ? "https://basescan.org" : "https://sepolia.basescan.org";
export const usdcAddress: Address = isMainnet
  ? "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
  : "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

let error = "";
if (chainSetting !== "base" && chainSetting !== "baseSepolia") {
  error = "The network setting is invalid. Set VITE_CHAIN to base or baseSepolia and rebuild the site.";
} else if (!addressSetting) {
  error = "This tip jar has not been connected to a smart contract yet. The site owner needs to deploy the contract and set VITE_TIPJAR_ADDRESS.";
} else if (!isAddress(addressSetting, { strict: false }) || addressSetting.toLowerCase() === zeroAddress) {
  error = "The contract address is invalid. The site owner needs to correct VITE_TIPJAR_ADDRESS and rebuild the site.";
}

export const configError = error;
export const tipJarAddress: Address | undefined = error ? undefined : getAddress(addressSetting);

export const wagmiConfig = createConfig({
  chains: [baseSepolia, base],
  connectors: [
    injected({ shimDisconnect: true }),
    coinbaseWallet({ appName: "Tip Shadab", version: "4" }),
  ],
  transports: {
    [base.id]: fallback([http(), http("https://base-rpc.publicnode.com")]),
    [baseSepolia.id]: fallback([http(), http("https://base-sepolia-rpc.publicnode.com")]),
  },
});
