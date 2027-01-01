# Base Tip Jar

A single-page tip jar on the **Base Sepolia** test network. Visitors connect a wallet, send test ETH or test USDC to Shadab, and can leave a short public message. The tip wall shows the 20 most recent tips, newest first.

> **Disclaimer:** This project is a testnet-only educational demo. It has not undergone an independent security audit and is provided as is, without warranty. Do not send real funds; test tokens have no real value. Nothing in this project is financial advice. This project is not affiliated with or endorsed by Base, Coinbase, or any other project or service named here. All product names, logos, and trademarks belong to their respective owners.

## Live deployment

| | |
| --- | --- |
| Website | [shadab-tip-jar.netlify.app](https://shadab-tip-jar.netlify.app) |
| Hosting | Netlify |
| Network | Base Sepolia (chain ID 84532) |
| TipJar contract | [0x2ACe634E14c016ef40D70880467A6BE94F26e0c4](https://sepolia.basescan.org/address/0x2ACe634E14c016ef40D70880467A6BE94F26e0c4) |
| Test USDC | [0x036CbD53842c5426634e7929541eC2318f3dCF7e](https://sepolia.basescan.org/address/0x036CbD53842c5426634e7929541eC2318f3dCF7e) |

Tips go directly to the wallet that deployed the contract. The contract does not hold tips. Messages and wallet addresses are public and permanent.

**New to coding?** Follow the [beginner deployment guide](DEPLOY.md).

## Stack

- Solidity ^0.8.24: one self-contained contract, [contracts/TipJar.sol](contracts/TipJar.sol), ready to copy into Remix.
- Foundry: contract tests with a mock USDC token.
- Vite, React, TypeScript, wagmi v2, viem, and ox: static frontend.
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
| `VITE_BUILDER_CODE` | Optional. Overrides the default Base Builder Code `bc_ku6i1i11` |

Without a contract address, the page shows a setup notice. These are public settings and are included in the built website. Never put private keys or seed phrases in them.

```bash
npm run dev
npm run build
npm run preview
```

Restart the dev server after changing environment variables.

## Builder Code

Every transaction sent by this website is attributed to the Base Builder Code `bc_ku6i1i11`: ETH tips (`tipETH`), USDC approvals (`approve`), and USDC tips (`tipUSDC`). [src/attribution.ts](src/attribution.ts) generates an [ERC-8021](https://eip.tools/eip/8021) suffix with `Attribution.toDataSuffix` from `ox/erc8021`. Each `writeContract` call passes it as `dataSuffix`, as recommended in [Base's integration guide](https://docs.base.org/apps/builder-codes/app-developers). Wagmi does not pass a config-level suffix to the connected wallet client. This requires viem 2.45.0 or later.

The contract does not need to be changed or redeployed. Solidity ignores the extra calldata after the function arguments. The recipient of every tip remains the same.

To use another Builder Code, set the optional `VITE_BUILDER_CODE` environment variable and rebuild the website. No Netlify environment change is needed for the default code.

To check attribution, send a new tip, open the transaction on [Base Sepolia Basescan](https://sepolia.basescan.org/address/0x2ACe634E14c016ef40D70880467A6BE94F26e0c4), and expand the input data. The transaction data should end with:

```text
62635f6b753669316931310b0080218021802180218021802180218021
```

Here, `62635f6b75366931693131` is `bc_ku6i1i11`, followed by its byte length (`0b`), schema ID (`00`), and the 16-byte ERC-8021 marker (`8021` repeated eight times). You can also use the [Builder Code Validation](https://builder-code-checker.vercel.app/) tool listed in Base's documentation. Transactions sent before this integration do not contain the suffix. Base Dashboard analytics only include Base mainnet; Base Sepolia transactions are for testing the integration and can be inspected on Basescan.

Run the offline attribution checks with:

```bash
npm run test:attribution
```

To also simulate the suffixed ETH tip and USDC approval using read-only calls to Base Sepolia:

```bash
npm run test:attribution -- --simulate
```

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
- [Base Builder Codes](https://docs.base.org/base-chain/builder-codes/builder-codes): attributing transactions to this project.
- [ERC-8021](https://eip.tools/eip/8021): calldata suffix standard for transaction attribution.
- [ox](https://github.com/wevm/ox) (MIT): generating and reading ERC-8021 data suffixes.
- [TanStack Query](https://tanstack.com/query): data fetching and caching.
- [MetaMask](https://metamask.io/) and other browser wallets, through wagmi's injected connector, and [Coinbase Wallet](https://www.coinbase.com/wallet), through wagmi's Coinbase Wallet connector.
- [Circle test USDC](https://developers.circle.com/stablecoins/usdc-contract-addresses): test token on Base Sepolia.
- [PublicNode](https://publicnode.com/): fallback RPC access.
- [Netlify](https://www.netlify.com/): website hosting.
- [Basescan](https://sepolia.basescan.org/): block explorer for contracts and transactions.

## License

The original code in this repository is available under the [MIT License](LICENSE). Third-party dependencies and services retain their own licenses and terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
