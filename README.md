# Base Tip Jar

A single-page tip jar on the **Base Sepolia** test network. Visitors connect a wallet, send test ETH or test USDC to Shadab, and can leave a short public message. The tip wall shows the 20 most recent tips, newest first.

> **Disclaimer:** This project is a testnet-only educational demo. It has not undergone an independent security audit and is provided as is, without warranty. Do not send real funds; test tokens have no real value. Nothing in this project is financial advice. This project is not affiliated with or endorsed by Base, Coinbase, or any other project or service named here. All product names, logos, and trademarks belong to their respective owners.

## Live deployment

| | |
| --- | --- |
| Website | [shiny-snickerdoodle-0a833a.netlify.app](https://shiny-snickerdoodle-0a833a.netlify.app) |
| Hosting | Netlify |
| Network | Base Sepolia (chain ID 84532) |
| TipJar contract | [0x2ACe634E14c016ef40D70880467A6BE94F26e0c4](https://sepolia.basescan.org/address/0x2ACe634E14c016ef40D70880467A6BE94F26e0c4) |
| Test USDC | [0x036CbD53842c5426634e7929541eC2318f3dCF7e](https://sepolia.basescan.org/address/0x036CbD53842c5426634e7929541eC2318f3dCF7e) |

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
| `VITE_CHAIN` | `baseSepolia` (default; the only network used by this project) |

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

## Hosting

The live website is hosted on **Netlify**. Import this repository into Netlify, use the build command `npm run build`, set the publish directory to `dist`, and add both environment variables. Changing an environment variable requires a new deployment.

Vercel can be used as an alternative. [vercel.json](vercel.json) configures a static Vite build with the same build command and output directory. See the [deployment guide](DEPLOY.md) for both options.

## Notes

- The deploying wallet is the permanent recipient. The contract has no owner-transfer or withdrawal function.
- Messages are optional and limited to 140 UTF-8 bytes. English letters usually use one byte; emoji and many non-English characters use several.
- The contract does not include moderation. Anyone can post a message with a tip.
- This is a small demo project and has not undergone an independent security audit.
- This project stays on Base Sepolia. The code still contains optional Base mainnet settings, but this project does not use them.

## Built with / Credits

- [Base](https://www.base.org/): the Base Sepolia test network.
- [Solidity](https://soliditylang.org/): smart contract language.
- [Foundry](https://getfoundry.sh/): contract compilation and testing.
- [Remix IDE](https://remix.ethereum.org/): deploying the contract.
- [React](https://react.dev/): user interface.
- [Vite](https://vite.dev/): frontend development and builds.
- [TypeScript](https://www.typescriptlang.org/): frontend language.
- [wagmi](https://wagmi.sh/): wallet and contract integration.
- [viem](https://viem.sh/): Ethereum interactions.
- [TanStack Query](https://tanstack.com/query): data fetching and caching.
- [MetaMask](https://metamask.io/) and other browser wallets, through wagmi's injected connector, and [Coinbase Wallet](https://www.coinbase.com/wallet), through wagmi's Coinbase Wallet connector.
- [Circle test USDC](https://developers.circle.com/stablecoins/usdc-contract-addresses): test token on Base Sepolia.
- [PublicNode](https://publicnode.com/): fallback RPC access.
- [Netlify](https://www.netlify.com/): website hosting.
- [Basescan](https://sepolia.basescan.org/): block explorer for contracts and transactions.

## License

The original code in this repository is available under the [MIT License](LICENSE). Third-party dependencies and services retain their own licenses and terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
