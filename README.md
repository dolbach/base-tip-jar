# Base Tip Jar

A single-page tip jar on Base. Visitors connect a wallet, send ETH or USDC to Shadab, and can leave a short public message. The tip wall shows the 20 most recent tips, newest first.

Tips go directly to the wallet that deployed the contract. The contract does not hold tips. Messages and wallet addresses are public and permanent.

**New to coding?** Follow the [beginner deployment guide](DEPLOY.md).

## Stack

- Solidity ^0.8.24: one self-contained contract, [contracts/TipJar.sol](contracts/TipJar.sol), ready to copy into Remix.
- Foundry: contract tests with a mock USDC token.
- Vite, React, TypeScript, wagmi v2, and viem: static frontend.
- Browser wallets (such as MetaMask) and Coinbase Wallet. No WalletConnect project ID is needed.

## Local development

Requires Node.js 20.19 or later.

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local`:

| Variable | Value |
| --- | --- |
| `VITE_TIPJAR_ADDRESS` | The address of your deployed **TipJar** contract |
| `VITE_CHAIN` | `baseSepolia` (default) or `base` |

Without a contract address, the page shows a setup notice. These are public settings and are included in the built website. Never put private keys or seed phrases in them.

```bash
npm run dev
npm run build
npm run preview
```

Restart the dev server after changing environment variables.

## Contract tests

Install [Foundry](https://getfoundry.sh/), then run:

```bash
forge test
```

The tests use a self-contained mock ERC-20 token and minimal Foundry cheatcodes, so no additional Solidity libraries are required.

If you change the contract interface, regenerate the frontend ABI as needed. The frontend ABI is in [src/abi.ts](src/abi.ts); view the compiled ABI with:

```bash
forge inspect contracts/TipJar.sol:TipJar abi --json
```

## USDC addresses

Source: [Circle USDC contract addresses](https://developers.circle.com/stablecoins/usdc-contract-addresses).

| Network | USDC address |
| --- | --- |
| Base mainnet | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` |
| Base Sepolia | `0x036CbD53842c5426634e7929541eC2318f3dCF7e` |

## Vercel

Import this repository into Vercel and add both environment variables. [vercel.json](vercel.json) configures a static Vite build: `npm run build`, with output in `dist`.

## Notes

- The deploying wallet is the permanent recipient. The contract has no owner-transfer or withdrawal function.
- Messages are optional and limited to 140 UTF-8 bytes. English letters usually use one byte; emoji and many non-English characters use several.
- The contract does not include moderation. Anyone can post a message with a tip.
- This is a small demo project and has not undergone an independent security audit.
