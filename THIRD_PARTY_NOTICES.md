# Third-party notices

The original code of Base Tip Jar is released under the [MIT License](LICENSE). Third-party software, services, and assets remain under their own licenses and terms. The MIT License for this project does not relicense any third-party material.

Versions below are the resolved versions in [package-lock.json](package-lock.json). Update this document when dependencies change. All license and copyright notices supplied with each dependency must be retained when redistributing that dependency.

## Direct runtime dependencies

| Package | Version | License | Project |
| --- | --- | --- | --- |
| [@tanstack/react-query](https://www.npmjs.com/package/@tanstack/react-query/v/5.109.0) | 5.109.0 | MIT | [Source / homepage](https://github.com/TanStack/query) |
| [ox](https://www.npmjs.com/package/ox/v/0.16.9) | 0.16.9 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [react](https://www.npmjs.com/package/react/v/19.3.1) | 19.3.1 | MIT | [Source / homepage](https://github.com/react/react) |
| [react-dom](https://www.npmjs.com/package/react-dom/v/19.3.1) | 19.3.1 | MIT | [Source / homepage](https://github.com/react/react) |
| [viem](https://www.npmjs.com/package/viem/v/2.58.18) | 2.58.18 | MIT | [Source / homepage](https://github.com/wevm/viem) |
| [wagmi](https://www.npmjs.com/package/wagmi/v/2.19.5) | 2.19.5 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |

## Direct development dependencies

| Package | Version | License | Project |
| --- | --- | --- | --- |
| [@types/react](https://www.npmjs.com/package/@types/react/v/19.3.4) | 19.3.4 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/react-dom](https://www.npmjs.com/package/@types/react-dom/v/19.3.0) | 19.3.0 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@vitejs/plugin-react](https://www.npmjs.com/package/@vitejs/plugin-react/v/5.2.0) | 5.2.0 | MIT | [Source / homepage](https://github.com/vitejs/vite-plugin-react) |
| [typescript](https://www.npmjs.com/package/typescript/v/5.9.3) | 5.9.3 | Apache-2.0 | [Source / homepage](https://github.com/microsoft/TypeScript) |
| [vite](https://www.npmjs.com/package/vite/v/7.3.8) | 7.3.8 | MIT | [Source / homepage](https://github.com/vitejs/vite) |

## Wallets

The frontend uses the injected browser wallet connector (for example, MetaMask) and the Coinbase Wallet connector provided by [wagmi](https://github.com/wevm/wagmi). These are implemented by [@wagmi/connectors](https://github.com/wevm/wagmi) 6.2.0 (MIT). The Coinbase connector uses [@coinbase/wallet-sdk](https://github.com/coinbase/coinbase-wallet-sdk) 4.3.6 (Apache-2.0).

## Assets and contracts

- **Fonts:** This project does not bundle or download font files. The stylesheet names Inter, system fonts, Segoe UI, and sans-serif fallbacks, and uses whichever of those fonts is available on the visitor's device. Third-party dependencies may include their own assets under their respective licenses.
- **Icons:** The heart icons in [public/favicon.svg](public/favicon.svg) and [src/App.tsx](src/App.tsx), and the simple geometric ETH icon in [src/App.tsx](src/App.tsx), are inline SVG drawings included with this project. The project's own source code uses no icon library or external image files. The ETH icon represents Ethereum; the Ethereum name and marks belong to their respective owners.
- **Contracts and tests:** [contracts/TipJar.sol](contracts/TipJar.sol) and [test/TipJar.t.sol](test/TipJar.t.sol) are marked MIT. The contract declares its own minimal ERC-20 interface, and the tests declare the Foundry cheatcode interface they need. Neither forge-std nor OpenZeppelin is included in this repository.
- **Circle test USDC:** The deployed contract interacts with Circle's existing USDC token contract on Base Sepolia, 0x036CbD53842c5426634e7929541eC2318f3dCF7e. Circle's token code is not copied into this repository. See [Circle's USDC addresses](https://developers.circle.com/stablecoins/usdc-contract-addresses).

## Tools and services

These external tools and services are used to build, deploy, host, or inspect the project.

| Tool or service | Use | License or terms |
| --- | --- | --- |
| [Base](https://www.base.org/) (Base Sepolia) | Test network | Public blockchain network; third-party services on it have their own terms |
| [Base Builder Codes](https://docs.base.org/base-chain/builder-codes/builder-codes) | Transaction attribution | Base service; see the Builder Codes documentation |
| [ERC-8021](https://eip.tools/eip/8021) | Calldata suffix standard | Public Ethereum standard |
| [Solidity](https://github.com/argotorg/solidity) | Smart contract language and compiler | GPL-3.0 compiler; the compiler is not included in this repository |
| [Foundry](https://github.com/foundry-rs/foundry) | Contract compilation and tests | Apache-2.0 or MIT |
| [Remix IDE](https://github.com/remix-project-org/remix-project) | Contract deployment | Apache-2.0 |
| [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) | JavaScript runtime and package management | Node.js: MIT and bundled third-party licenses; npm and its registry have their own terms |
| [MetaMask](https://metamask.io/) and [Coinbase Wallet](https://www.coinbase.com/wallet) | Wallet applications | Wallet providers' terms |
| [PublicNode](https://publicnode.com/) and default viem/wagmi RPC endpoints | Blockchain RPC access | Service providers' terms |
| [Netlify](https://www.netlify.com/) | Current website hosting | Netlify terms of service |
| [Vercel](https://vercel.com/) | Alternative hosting | Vercel terms of service |
| [Basescan](https://sepolia.basescan.org/) | Block explorer | Basescan terms of service |
| [GitHub](https://github.com/) | Source code hosting | GitHub terms of service |

## Dependencies with other or restricted licenses

The following are transitive dependencies resolved by the lockfile.

| Package | Version | License | Project |
| --- | --- | --- | --- |
| [@ethereumjs/rlp](https://www.npmjs.com/package/@ethereumjs/rlp/v/4.0.1) | 4.0.1 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@ethereumjs/tx](https://www.npmjs.com/package/@ethereumjs/tx/v/4.2.0) | 4.2.0 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@ethereumjs/util](https://www.npmjs.com/package/@ethereumjs/util/v/8.1.0) | 8.1.0 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@metamask/eth-json-rpc-provider](https://www.npmjs.com/package/@metamask/eth-json-rpc-provider/v/1.0.1) | 1.0.1 | Not declared in this version; upstream later added ISC | [Source / homepage](https://github.com/MetaMask/eth-json-rpc-provider) |
| [@metamask/sdk](https://www.npmjs.com/package/@metamask/sdk/v/0.33.1) | 0.33.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [@metamask/sdk-communication-layer](https://www.npmjs.com/package/@metamask/sdk-communication-layer/v/0.33.1) | 0.33.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [@metamask/sdk-install-modal-web](https://www.npmjs.com/package/@metamask/sdk-install-modal-web/v/0.32.1) | 0.32.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [caniuse-lite](https://www.npmjs.com/package/caniuse-lite/v/1.0.30001835) | 1.0.30001835 | CC-BY-4.0 | [Source / homepage](https://github.com/browserslist/caniuse-lite) |
| [lru-cache](https://www.npmjs.com/package/lru-cache/v/11.6.8) | 11.6.8 | BlueOak-1.0.0 | [Source / homepage](https://github.com/isaacs/node-lru-cache) |
| [pony-cause](https://www.npmjs.com/package/pony-cause/v/2.1.11) | 2.1.11 | 0BSD | [Source / homepage](https://github.com/voxpelli/pony-cause) |
| [tslib](https://www.npmjs.com/package/tslib/v/1.14.1) | 1.14.1 | 0BSD | [Source / homepage](https://github.com/Microsoft/tslib) |
| [tslib](https://www.npmjs.com/package/tslib/v/2.9.1) | 2.9.1 | 0BSD | [Source / homepage](https://github.com/Microsoft/tslib) |
| [webextension-polyfill](https://www.npmjs.com/package/webextension-polyfill/v/0.10.0) | 0.10.0 | MPL-2.0 | [Source / homepage](https://github.com/mozilla/webextension-polyfill) |

- **MetaMask SDK:** The three MetaMask SDK packages are installed because [@wagmi/connectors](https://github.com/wevm/wagmi) depends on the MetaMask SDK. This frontend does not enable wagmi's dedicated MetaMask SDK connector; it uses the generic injected connector. These packages use a proprietary ConsenSys license limited to non-commercial use. It requires prominent notice, and the resulting program and its distributions must carry the same notice and non-commercial restriction. The full license text is reproduced below. The project's MIT License does not override these terms.
- **MPL-2.0:** Mozilla Public License 2.0 applies at the file level. If any of these files are modified and distributed, those files must remain available under MPL-2.0.
- **CC-BY-4.0:** caniuse-lite contains browser support data from [Can I use](https://caniuse.com/) and is a development dependency. Credit: Can I use and the caniuse-lite contributors, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **0BSD and BlueOak-1.0.0:** permissive licenses with their own terms.
- **@metamask/eth-json-rpc-provider 1.0.1:** neither npm nor the installed package declares a license for this version. The upstream repository [added an ISC license](https://github.com/MetaMask/eth-json-rpc-provider/commit/69d7d5d073de339766117658ea23293870a45e11) later.

## Packages included in the production frontend build

A production build of the current frontend included code from the 88 third-party package versions below. Vite also contributes small runtime helpers. None of the MetaMask SDK packages or MPL-2.0 packages listed above appeared in this build. The original license files distributed with these installed packages are copied in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

| Package | Version | License | Project |
| --- | --- | --- | --- |
| [@coinbase/wallet-sdk](https://www.npmjs.com/package/@coinbase/wallet-sdk/v/4.3.6) | 4.3.6 | Apache-2.0 | [Source / homepage](https://github.com/coinbase/coinbase-wallet-sdk) |
| [@metamask/safe-event-emitter](https://www.npmjs.com/package/@metamask/safe-event-emitter/v/2.0.0) | 2.0.0 | ISC | [Source / homepage](https://www.npmjs.com/package/@metamask/safe-event-emitter) |
| [@metamask/safe-event-emitter](https://www.npmjs.com/package/@metamask/safe-event-emitter/v/3.1.3) | 3.1.3 | ISC | [Source / homepage](https://github.com/MetaMask/safe-event-emitter) |
| [@metamask/utils](https://www.npmjs.com/package/@metamask/utils/v/5.0.2) | 5.0.2 | ISC | [Source / homepage](https://github.com/MetaMask/utils) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.9.1) | 1.9.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.4.0) | 1.4.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.8.0) | 1.8.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.8.2) | 1.8.2 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@tanstack/query-core](https://www.npmjs.com/package/@tanstack/query-core/v/5.109.0) | 5.109.0 | MIT | [Source / homepage](https://github.com/TanStack/query) |
| [@tanstack/react-query](https://www.npmjs.com/package/@tanstack/react-query/v/5.109.0) | 5.109.0 | MIT | [Source / homepage](https://github.com/TanStack/query) |
| [@wagmi/connectors](https://www.npmjs.com/package/@wagmi/connectors/v/6.2.0) | 6.2.0 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |
| [@wagmi/core](https://www.npmjs.com/package/@wagmi/core/v/2.22.1) | 2.22.1 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |
| [abitype](https://www.npmjs.com/package/abitype/v/1.2.3) | 1.2.3 | MIT | [Source / homepage](https://github.com/wevm/abitype) |
| [async-function](https://www.npmjs.com/package/async-function/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/ljharb/async-function) |
| [async-generator-function](https://www.npmjs.com/package/async-generator-function/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/ljharb/async-generator-function) |
| [async-mutex](https://www.npmjs.com/package/async-mutex/v/0.2.6) | 0.2.6 | MIT | [Source / homepage](https://github.com/DirtyHairy/async-mutex) |
| [available-typed-arrays](https://www.npmjs.com/package/available-typed-arrays/v/1.0.7) | 1.0.7 | MIT | [Source / homepage](https://github.com/inspect-js/available-typed-arrays) |
| [base64-js](https://www.npmjs.com/package/base64-js/v/1.5.1) | 1.5.1 | MIT | [Source / homepage](https://github.com/beatgammit/base64-js) |
| [bn.js](https://www.npmjs.com/package/bn.js/v/5.2.5) | 5.2.5 | MIT | [Source / homepage](https://github.com/indutny/bn.js) |
| [buffer](https://www.npmjs.com/package/buffer/v/6.0.3) | 6.0.3 | MIT | [Source / homepage](https://github.com/feross/buffer) |
| [call-bind](https://www.npmjs.com/package/call-bind/v/1.0.9) | 1.0.9 | MIT | [Source / homepage](https://github.com/ljharb/call-bind) |
| [call-bind-apply-helpers](https://www.npmjs.com/package/call-bind-apply-helpers/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/ljharb/call-bind-apply-helpers) |
| [call-bound](https://www.npmjs.com/package/call-bound/v/1.0.4) | 1.0.4 | MIT | [Source / homepage](https://github.com/ljharb/call-bound) |
| [cbw-sdk](https://www.npmjs.com/package/cbw-sdk/v/3.9.3) | 3.9.3 | Apache-2.0 | [Source / homepage](https://github.com/coinbase/coinbase-wallet-sdk) |
| [clsx](https://www.npmjs.com/package/clsx/v/1.2.1) | 1.2.1 | MIT | [Source / homepage](https://github.com/lukeed/clsx) |
| [debug](https://www.npmjs.com/package/debug/v/4.4.3) | 4.4.3 | MIT | [Source / homepage](https://github.com/debug-js/debug) |
| [define-data-property](https://www.npmjs.com/package/define-data-property/v/1.1.4) | 1.1.4 | MIT | [Source / homepage](https://github.com/ljharb/define-data-property) |
| [dunder-proto](https://www.npmjs.com/package/dunder-proto/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/es-shims/dunder-proto) |
| [es-define-property](https://www.npmjs.com/package/es-define-property/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/ljharb/es-define-property) |
| [es-errors](https://www.npmjs.com/package/es-errors/v/1.3.0) | 1.3.0 | MIT | [Source / homepage](https://github.com/ljharb/es-errors) |
| [es-object-atoms](https://www.npmjs.com/package/es-object-atoms/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/ljharb/es-object-atoms) |
| [eth-block-tracker](https://www.npmjs.com/package/eth-block-tracker/v/7.1.0) | 7.1.0 | MIT | [Source / homepage](https://github.com/MetaMask/eth-block-tracker) |
| [eth-json-rpc-filters](https://www.npmjs.com/package/eth-json-rpc-filters/v/6.0.1) | 6.0.1 | ISC | [Source / homepage](https://github.com/MetaMask/eth-json-rpc-filters) |
| [eth-query](https://www.npmjs.com/package/eth-query/v/2.1.2) | 2.1.2 | ISC | [Source / homepage](https://github.com/ethereumjs/eth-query) |
| [eth-rpc-errors](https://www.npmjs.com/package/eth-rpc-errors/v/4.0.3) | 4.0.3 | MIT | [Source / homepage](https://github.com/MetaMask/eth-rpc-errors) |
| [eventemitter3](https://www.npmjs.com/package/eventemitter3/v/5.0.1) | 5.0.1 | MIT | [Source / homepage](https://github.com/primus/eventemitter3) |
| [events](https://www.npmjs.com/package/events/v/3.3.0) | 3.3.0 | MIT | [Source / homepage](https://github.com/Gozala/events) |
| [fast-safe-stringify](https://www.npmjs.com/package/fast-safe-stringify/v/2.1.1) | 2.1.1 | MIT | [Source / homepage](https://github.com/davidmarkclements/fast-safe-stringify) |
| [for-each](https://www.npmjs.com/package/for-each/v/0.3.5) | 0.3.5 | MIT | [Source / homepage](https://github.com/Raynos/for-each) |
| [function-bind](https://www.npmjs.com/package/function-bind/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/Raynos/function-bind) |
| [generator-function](https://www.npmjs.com/package/generator-function/v/2.0.1) | 2.0.1 | MIT | [Source / homepage](https://github.com/TimothyGu/generator-function) |
| [get-intrinsic](https://www.npmjs.com/package/get-intrinsic/v/1.3.2) | 1.3.2 | MIT | [Source / homepage](https://github.com/ljharb/get-intrinsic) |
| [get-proto](https://www.npmjs.com/package/get-proto/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/ljharb/get-proto) |
| [gopd](https://www.npmjs.com/package/gopd/v/1.2.0) | 1.2.0 | MIT | [Source / homepage](https://github.com/ljharb/gopd) |
| [has-property-descriptors](https://www.npmjs.com/package/has-property-descriptors/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/inspect-js/has-property-descriptors) |
| [has-symbols](https://www.npmjs.com/package/has-symbols/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/inspect-js/has-symbols) |
| [has-tostringtag](https://www.npmjs.com/package/has-tostringtag/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/inspect-js/has-tostringtag) |
| [hasown](https://www.npmjs.com/package/hasown/v/2.0.4) | 2.0.4 | MIT | [Source / homepage](https://github.com/inspect-js/hasOwn) |
| [idb-keyval](https://www.npmjs.com/package/idb-keyval/v/6.2.1) | 6.2.1 | Apache-2.0 | [Source / homepage](https://github.com/jakearchibald/idb-keyval) |
| [ieee754](https://www.npmjs.com/package/ieee754/v/1.2.1) | 1.2.1 | BSD-3-Clause | [Source / homepage](https://github.com/feross/ieee754) |
| [inherits](https://www.npmjs.com/package/inherits/v/2.0.4) | 2.0.4 | ISC | [Source / homepage](https://github.com/isaacs/inherits) |
| [is-callable](https://www.npmjs.com/package/is-callable/v/1.2.7) | 1.2.7 | MIT | [Source / homepage](https://github.com/inspect-js/is-callable) |
| [is-typed-array](https://www.npmjs.com/package/is-typed-array/v/1.1.15) | 1.1.15 | MIT | [Source / homepage](https://github.com/inspect-js/is-typed-array) |
| [isarray](https://www.npmjs.com/package/isarray/v/2.0.5) | 2.0.5 | MIT | [Source / homepage](https://github.com/juliangruber/isarray) |
| [json-rpc-engine](https://www.npmjs.com/package/json-rpc-engine/v/6.1.0) | 6.1.0 | ISC | [Source / homepage](https://github.com/MetaMask/json-rpc-engine) |
| [json-rpc-random-id](https://www.npmjs.com/package/json-rpc-random-id/v/1.0.1) | 1.0.1 | ISC | [Source / homepage](https://github.com/kumavis/json-rpc-random-id) |
| [keccak](https://www.npmjs.com/package/keccak/v/3.0.4) | 3.0.4 | MIT | [Source / homepage](https://github.com/cryptocoinjs/keccak) |
| [math-intrinsics](https://www.npmjs.com/package/math-intrinsics/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/es-shims/math-intrinsics) |
| [mipd](https://www.npmjs.com/package/mipd/v/0.0.7) | 0.0.7 | MIT | [Source / homepage](https://github.com/wagmi-dev/mipd) |
| [ms](https://www.npmjs.com/package/ms/v/2.1.3) | 2.1.3 | MIT | [Source / homepage](https://github.com/vercel/ms) |
| [ox](https://www.npmjs.com/package/ox/v/0.16.9) | 0.16.9 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [ox](https://www.npmjs.com/package/ox/v/0.6.9) | 0.6.9 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [pify](https://www.npmjs.com/package/pify/v/3.0.0) | 3.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/pify) |
| [pify](https://www.npmjs.com/package/pify/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/pify) |
| [possible-typed-array-names](https://www.npmjs.com/package/possible-typed-array-names/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/ljharb/possible-typed-array-names) |
| [preact](https://www.npmjs.com/package/preact/v/10.24.2) | 10.24.2 | MIT | [Source / homepage](https://github.com/preactjs/preact) |
| [react](https://www.npmjs.com/package/react/v/19.3.1) | 19.3.1 | MIT | [Source / homepage](https://github.com/react/react) |
| [react-dom](https://www.npmjs.com/package/react-dom/v/19.3.1) | 19.3.1 | MIT | [Source / homepage](https://github.com/react/react) |
| [readable-stream](https://www.npmjs.com/package/readable-stream/v/3.6.2) | 3.6.2 | MIT | [Source / homepage](https://github.com/nodejs/readable-stream) |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.1.2) | 5.1.2 | MIT | [Source / homepage](https://github.com/feross/safe-buffer) |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.2.1) | 5.2.1 | MIT | [Source / homepage](https://github.com/feross/safe-buffer) |
| [scheduler](https://www.npmjs.com/package/scheduler/v/0.28.0) | 0.28.0 | MIT | [Source / homepage](https://github.com/react/react) |
| [semver](https://www.npmjs.com/package/semver/v/7.8.6) | 7.8.6 | ISC | [Source / homepage](https://github.com/npm/node-semver) |
| [set-function-length](https://www.npmjs.com/package/set-function-length/v/1.2.2) | 1.2.2 | MIT | [Source / homepage](https://github.com/ljharb/set-function-length) |
| [sha.js](https://www.npmjs.com/package/sha.js/v/2.4.12) | 2.4.12 | (MIT AND BSD-3-Clause) | [Source / homepage](https://github.com/crypto-browserify/sha.js) |
| [string_decoder](https://www.npmjs.com/package/string_decoder/v/1.1.1) | 1.1.1 | MIT | [Source / homepage](https://github.com/nodejs/string_decoder) |
| [superstruct](https://www.npmjs.com/package/superstruct/v/1.0.4) | 1.0.4 | MIT | [Source / homepage](https://github.com/ianstormtaylor/superstruct) |
| [to-buffer](https://www.npmjs.com/package/to-buffer/v/1.2.2) | 1.2.2 | MIT | [Source / homepage](https://github.com/browserify/to-buffer) |
| [tslib](https://www.npmjs.com/package/tslib/v/2.9.1) | 2.9.1 | 0BSD | [Source / homepage](https://github.com/Microsoft/tslib) |
| [typed-array-buffer](https://www.npmjs.com/package/typed-array-buffer/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/inspect-js/typed-array-buffer) |
| [use-sync-external-store](https://www.npmjs.com/package/use-sync-external-store/v/1.4.0) | 1.4.0 | MIT | [Source / homepage](https://github.com/facebook/react) |
| [util-deprecate](https://www.npmjs.com/package/util-deprecate/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/TooTallNate/util-deprecate) |
| [viem](https://www.npmjs.com/package/viem/v/2.58.18) | 2.58.18 | MIT | [Source / homepage](https://github.com/wevm/viem) |
| [wagmi](https://www.npmjs.com/package/wagmi/v/2.19.5) | 2.19.5 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |
| [which-typed-array](https://www.npmjs.com/package/which-typed-array/v/1.1.24) | 1.1.24 | MIT | [Source / homepage](https://github.com/inspect-js/which-typed-array) |
| [xtend](https://www.npmjs.com/package/xtend/v/4.0.2) | 4.0.2 | MIT | [Source / homepage](https://github.com/Raynos/xtend) |
| [zustand](https://www.npmjs.com/package/zustand/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/pmndrs/zustand) |
| [zustand](https://www.npmjs.com/package/zustand/v/5.0.3) | 5.0.3 | MIT | [Source / homepage](https://github.com/pmndrs/zustand) |

## All transitive dependencies

The lockfile contains these additional package versions, including development and optional platform-specific packages. Being in the lockfile does not mean every package is included in the website.

| Package | Version | License | Project |
| --- | --- | --- | --- |
| [@adraffy/ens-normalize](https://www.npmjs.com/package/@adraffy/ens-normalize/v/1.11.1) | 1.11.1 | MIT | [Source / homepage](https://github.com/adraffy/ens-normalize.js) |
| [@babel/code-frame](https://www.npmjs.com/package/@babel/code-frame/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/compat-data](https://www.npmjs.com/package/@babel/compat-data/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/core](https://www.npmjs.com/package/@babel/core/v/7.29.21) | 7.29.21 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/generator](https://www.npmjs.com/package/@babel/generator/v/7.29.21) | 7.29.21 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-compilation-targets](https://www.npmjs.com/package/@babel/helper-compilation-targets/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-globals](https://www.npmjs.com/package/@babel/helper-globals/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-module-imports](https://www.npmjs.com/package/@babel/helper-module-imports/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-module-transforms](https://www.npmjs.com/package/@babel/helper-module-transforms/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-plugin-utils](https://www.npmjs.com/package/@babel/helper-plugin-utils/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-string-parser](https://www.npmjs.com/package/@babel/helper-string-parser/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-validator-identifier](https://www.npmjs.com/package/@babel/helper-validator-identifier/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helper-validator-option](https://www.npmjs.com/package/@babel/helper-validator-option/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/helpers](https://www.npmjs.com/package/@babel/helpers/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/parser](https://www.npmjs.com/package/@babel/parser/v/7.29.21) | 7.29.21 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/plugin-transform-react-jsx-self](https://www.npmjs.com/package/@babel/plugin-transform-react-jsx-self/v/7.29.7) | 7.29.7 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/plugin-transform-react-jsx-source](https://www.npmjs.com/package/@babel/plugin-transform-react-jsx-source/v/7.29.7) | 7.29.7 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/runtime](https://www.npmjs.com/package/@babel/runtime/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/template](https://www.npmjs.com/package/@babel/template/v/7.29.17) | 7.29.17 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/traverse](https://www.npmjs.com/package/@babel/traverse/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@babel/types](https://www.npmjs.com/package/@babel/types/v/7.29.20) | 7.29.20 | MIT | [Source / homepage](https://github.com/babel/babel) |
| [@base-org/account](https://www.npmjs.com/package/@base-org/account/v/2.4.0) | 2.4.0 | Apache-2.0 | [Source / homepage](https://github.com/base/account-sdk) |
| [@coinbase/cdp-sdk](https://www.npmjs.com/package/@coinbase/cdp-sdk/v/1.65.0) | 1.65.0 | MIT | [Source / homepage](https://github.com/coinbase/cdp-sdk) |
| [@coinbase/wallet-sdk](https://www.npmjs.com/package/@coinbase/wallet-sdk/v/4.3.6) | 4.3.6 | Apache-2.0 | [Source / homepage](https://github.com/coinbase/coinbase-wallet-sdk) |
| [@ecies/ciphers](https://www.npmjs.com/package/@ecies/ciphers/v/0.2.8) | 0.2.8 | MIT | [Source / homepage](https://github.com/ecies/js-ciphers) |
| [@esbuild/aix-ppc64](https://www.npmjs.com/package/@esbuild/aix-ppc64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/aix-ppc64) |
| [@esbuild/android-arm](https://www.npmjs.com/package/@esbuild/android-arm/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/android-arm) |
| [@esbuild/android-arm64](https://www.npmjs.com/package/@esbuild/android-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/android-arm64) |
| [@esbuild/android-x64](https://www.npmjs.com/package/@esbuild/android-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/android-x64) |
| [@esbuild/darwin-arm64](https://www.npmjs.com/package/@esbuild/darwin-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/darwin-arm64) |
| [@esbuild/darwin-x64](https://www.npmjs.com/package/@esbuild/darwin-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/darwin-x64) |
| [@esbuild/freebsd-arm64](https://www.npmjs.com/package/@esbuild/freebsd-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/freebsd-arm64) |
| [@esbuild/freebsd-x64](https://www.npmjs.com/package/@esbuild/freebsd-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/freebsd-x64) |
| [@esbuild/linux-arm](https://www.npmjs.com/package/@esbuild/linux-arm/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-arm) |
| [@esbuild/linux-arm64](https://www.npmjs.com/package/@esbuild/linux-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-arm64) |
| [@esbuild/linux-ia32](https://www.npmjs.com/package/@esbuild/linux-ia32/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-ia32) |
| [@esbuild/linux-loong64](https://www.npmjs.com/package/@esbuild/linux-loong64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-loong64) |
| [@esbuild/linux-mips64el](https://www.npmjs.com/package/@esbuild/linux-mips64el/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-mips64el) |
| [@esbuild/linux-ppc64](https://www.npmjs.com/package/@esbuild/linux-ppc64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-ppc64) |
| [@esbuild/linux-riscv64](https://www.npmjs.com/package/@esbuild/linux-riscv64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-riscv64) |
| [@esbuild/linux-s390x](https://www.npmjs.com/package/@esbuild/linux-s390x/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/linux-s390x) |
| [@esbuild/linux-x64](https://www.npmjs.com/package/@esbuild/linux-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://github.com/evanw/esbuild) |
| [@esbuild/netbsd-arm64](https://www.npmjs.com/package/@esbuild/netbsd-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/netbsd-arm64) |
| [@esbuild/netbsd-x64](https://www.npmjs.com/package/@esbuild/netbsd-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/netbsd-x64) |
| [@esbuild/openbsd-arm64](https://www.npmjs.com/package/@esbuild/openbsd-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/openbsd-arm64) |
| [@esbuild/openbsd-x64](https://www.npmjs.com/package/@esbuild/openbsd-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/openbsd-x64) |
| [@esbuild/openharmony-arm64](https://www.npmjs.com/package/@esbuild/openharmony-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/openharmony-arm64) |
| [@esbuild/sunos-x64](https://www.npmjs.com/package/@esbuild/sunos-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/sunos-x64) |
| [@esbuild/win32-arm64](https://www.npmjs.com/package/@esbuild/win32-arm64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/win32-arm64) |
| [@esbuild/win32-ia32](https://www.npmjs.com/package/@esbuild/win32-ia32/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/win32-ia32) |
| [@esbuild/win32-x64](https://www.npmjs.com/package/@esbuild/win32-x64/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://www.npmjs.com/package/@esbuild/win32-x64) |
| [@ethereumjs/common](https://www.npmjs.com/package/@ethereumjs/common/v/3.2.0) | 3.2.0 | MIT | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@ethereumjs/rlp](https://www.npmjs.com/package/@ethereumjs/rlp/v/4.0.1) | 4.0.1 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@ethereumjs/tx](https://www.npmjs.com/package/@ethereumjs/tx/v/4.2.0) | 4.2.0 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@ethereumjs/util](https://www.npmjs.com/package/@ethereumjs/util/v/8.1.0) | 8.1.0 | MPL-2.0 | [Source / homepage](https://github.com/ethereumjs/ethereumjs-monorepo) |
| [@gemini-wallet/core](https://www.npmjs.com/package/@gemini-wallet/core/v/0.3.2) | 0.3.2 | MIT | [Source / homepage](https://github.com/gemini/gemini-wallet-core) |
| [@jridgewell/gen-mapping](https://www.npmjs.com/package/@jridgewell/gen-mapping/v/0.3.13) | 0.3.13 | MIT | [Source / homepage](https://github.com/jridgewell/sourcemaps) |
| [@jridgewell/remapping](https://www.npmjs.com/package/@jridgewell/remapping/v/2.3.5) | 2.3.5 | MIT | [Source / homepage](https://github.com/jridgewell/sourcemaps) |
| [@jridgewell/resolve-uri](https://www.npmjs.com/package/@jridgewell/resolve-uri/v/3.1.3) | 3.1.3 | MIT | [Source / homepage](https://github.com/jridgewell/resolve-uri) |
| [@jridgewell/sourcemap-codec](https://www.npmjs.com/package/@jridgewell/sourcemap-codec/v/1.6.0) | 1.6.0 | MIT | [Source / homepage](https://github.com/jridgewell/sourcemaps) |
| [@jridgewell/trace-mapping](https://www.npmjs.com/package/@jridgewell/trace-mapping/v/0.3.31) | 0.3.31 | MIT | [Source / homepage](https://github.com/jridgewell/sourcemaps) |
| [@lit-labs/ssr-dom-shim](https://www.npmjs.com/package/@lit-labs/ssr-dom-shim/v/1.6.0) | 1.6.0 | BSD-3-Clause | [Source / homepage](https://github.com/lit/lit) |
| [@lit/reactive-element](https://www.npmjs.com/package/@lit/reactive-element/v/2.1.2) | 2.1.2 | BSD-3-Clause | [Source / homepage](https://github.com/lit/lit) |
| [@metamask/eth-json-rpc-provider](https://www.npmjs.com/package/@metamask/eth-json-rpc-provider/v/1.0.1) | 1.0.1 | Not declared in this version; upstream later added ISC | [Source / homepage](https://github.com/MetaMask/eth-json-rpc-provider) |
| [@metamask/json-rpc-engine](https://www.npmjs.com/package/@metamask/json-rpc-engine/v/7.3.3) | 7.3.3 | ISC | [Source / homepage](https://github.com/MetaMask/core) |
| [@metamask/json-rpc-engine](https://www.npmjs.com/package/@metamask/json-rpc-engine/v/8.0.2) | 8.0.2 | ISC | [Source / homepage](https://github.com/MetaMask/core) |
| [@metamask/json-rpc-middleware-stream](https://www.npmjs.com/package/@metamask/json-rpc-middleware-stream/v/7.0.2) | 7.0.2 | ISC | [Source / homepage](https://github.com/MetaMask/core) |
| [@metamask/object-multiplex](https://www.npmjs.com/package/@metamask/object-multiplex/v/2.1.0) | 2.1.0 | ISC | [Source / homepage](https://github.com/MetaMask/object-multiplex) |
| [@metamask/onboarding](https://www.npmjs.com/package/@metamask/onboarding/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/MetaMask/metamask-onboarding) |
| [@metamask/providers](https://www.npmjs.com/package/@metamask/providers/v/16.1.0) | 16.1.0 | MIT | [Source / homepage](https://github.com/MetaMask/providers) |
| [@metamask/rpc-errors](https://www.npmjs.com/package/@metamask/rpc-errors/v/6.4.0) | 6.4.0 | MIT | [Source / homepage](https://github.com/MetaMask/rpc-errors) |
| [@metamask/rpc-errors](https://www.npmjs.com/package/@metamask/rpc-errors/v/7.0.2) | 7.0.2 | MIT | [Source / homepage](https://github.com/MetaMask/rpc-errors) |
| [@metamask/safe-event-emitter](https://www.npmjs.com/package/@metamask/safe-event-emitter/v/2.0.0) | 2.0.0 | ISC | [Source / homepage](https://www.npmjs.com/package/@metamask/safe-event-emitter) |
| [@metamask/safe-event-emitter](https://www.npmjs.com/package/@metamask/safe-event-emitter/v/3.1.3) | 3.1.3 | ISC | [Source / homepage](https://github.com/MetaMask/safe-event-emitter) |
| [@metamask/scure-bip39](https://www.npmjs.com/package/@metamask/scure-bip39/v/2.1.1) | 2.1.1 | MIT | [Source / homepage](https://github.com/MetaMask/scure-bip39) |
| [@metamask/sdk](https://www.npmjs.com/package/@metamask/sdk/v/0.33.1) | 0.33.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [@metamask/sdk-analytics](https://www.npmjs.com/package/@metamask/sdk-analytics/v/0.0.5) | 0.0.5 | MIT | [Source / homepage](https://www.npmjs.com/package/@metamask/sdk-analytics) |
| [@metamask/sdk-communication-layer](https://www.npmjs.com/package/@metamask/sdk-communication-layer/v/0.33.1) | 0.33.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [@metamask/sdk-install-modal-web](https://www.npmjs.com/package/@metamask/sdk-install-modal-web/v/0.32.1) | 0.32.1 | ConsenSys proprietary (non-commercial) | [Source / homepage](https://github.com/MetaMask/metamask-sdk) |
| [@metamask/superstruct](https://www.npmjs.com/package/@metamask/superstruct/v/3.4.1) | 3.4.1 | MIT | [Source / homepage](https://github.com/MetaMask/superstruct) |
| [@metamask/utils](https://www.npmjs.com/package/@metamask/utils/v/11.12.1) | 11.12.1 | ISC | [Source / homepage](https://github.com/MetaMask/utils) |
| [@metamask/utils](https://www.npmjs.com/package/@metamask/utils/v/5.0.2) | 5.0.2 | ISC | [Source / homepage](https://github.com/MetaMask/utils) |
| [@metamask/utils](https://www.npmjs.com/package/@metamask/utils/v/8.5.0) | 8.5.0 | ISC | [Source / homepage](https://github.com/MetaMask/utils) |
| [@metamask/utils](https://www.npmjs.com/package/@metamask/utils/v/9.3.0) | 9.3.0 | ISC | [Source / homepage](https://github.com/MetaMask/utils) |
| [@noble/ciphers](https://www.npmjs.com/package/@noble/ciphers/v/1.2.1) | 1.2.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-ciphers) |
| [@noble/ciphers](https://www.npmjs.com/package/@noble/ciphers/v/1.3.0) | 1.3.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-ciphers) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.4.2) | 1.4.2 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.8.0) | 1.8.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.8.1) | 1.8.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.9.1) | 1.9.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/curves](https://www.npmjs.com/package/@noble/curves/v/1.9.8) | 1.9.8 | MIT | [Source / homepage](https://github.com/paulmillr/noble-curves) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.3.3) | 1.3.3 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.4.0) | 1.4.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.7.0) | 1.7.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.7.1) | 1.7.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.8.0) | 1.8.0 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/hashes](https://www.npmjs.com/package/@noble/hashes/v/1.8.2) | 1.8.2 | MIT | [Source / homepage](https://github.com/paulmillr/noble-hashes) |
| [@noble/post-quantum](https://www.npmjs.com/package/@noble/post-quantum/v/0.4.1) | 0.4.1 | MIT | [Source / homepage](https://github.com/paulmillr/noble-post-quantum) |
| [@paulmillr/qr](https://www.npmjs.com/package/@paulmillr/qr/v/0.2.1) | 0.2.1 | (MIT OR Apache-2.0) | [Source / homepage](https://github.com/paulmillr/qr) |
| [@reown/appkit](https://www.npmjs.com/package/@reown/appkit/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-common](https://www.npmjs.com/package/@reown/appkit-common/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-controllers](https://www.npmjs.com/package/@reown/appkit-controllers/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-pay](https://www.npmjs.com/package/@reown/appkit-pay/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-polyfills](https://www.npmjs.com/package/@reown/appkit-polyfills/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-scaffold-ui](https://www.npmjs.com/package/@reown/appkit-scaffold-ui/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-ui](https://www.npmjs.com/package/@reown/appkit-ui/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-utils](https://www.npmjs.com/package/@reown/appkit-utils/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@reown/appkit-wallet](https://www.npmjs.com/package/@reown/appkit-wallet/v/1.7.8) | 1.7.8 | Apache-2.0 | [Source / homepage](https://github.com/reown-com/appkit) |
| [@rolldown/pluginutils](https://www.npmjs.com/package/@rolldown/pluginutils/v/1.0.0-rc.3) | 1.0.0-rc.3 | MIT | [Source / homepage](https://github.com/rolldown/rolldown) |
| [@rollup/rollup-android-arm-eabi](https://www.npmjs.com/package/@rollup/rollup-android-arm-eabi/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-android-arm-eabi) |
| [@rollup/rollup-android-arm64](https://www.npmjs.com/package/@rollup/rollup-android-arm64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-android-arm64) |
| [@rollup/rollup-android-x64](https://www.npmjs.com/package/@rollup/rollup-android-x64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-android-x64) |
| [@rollup/rollup-darwin-arm64](https://www.npmjs.com/package/@rollup/rollup-darwin-arm64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-darwin-arm64) |
| [@rollup/rollup-darwin-x64](https://www.npmjs.com/package/@rollup/rollup-darwin-x64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-darwin-x64) |
| [@rollup/rollup-freebsd-arm64](https://www.npmjs.com/package/@rollup/rollup-freebsd-arm64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-freebsd-arm64) |
| [@rollup/rollup-freebsd-x64](https://www.npmjs.com/package/@rollup/rollup-freebsd-x64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-freebsd-x64) |
| [@rollup/rollup-linux-arm-gnueabihf](https://www.npmjs.com/package/@rollup/rollup-linux-arm-gnueabihf/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-arm-gnueabihf) |
| [@rollup/rollup-linux-arm-musleabihf](https://www.npmjs.com/package/@rollup/rollup-linux-arm-musleabihf/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-arm-musleabihf) |
| [@rollup/rollup-linux-arm64-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-arm64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-arm64-gnu) |
| [@rollup/rollup-linux-arm64-musl](https://www.npmjs.com/package/@rollup/rollup-linux-arm64-musl/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-arm64-musl) |
| [@rollup/rollup-linux-loong64-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-loong64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-loong64-gnu) |
| [@rollup/rollup-linux-loong64-musl](https://www.npmjs.com/package/@rollup/rollup-linux-loong64-musl/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-loong64-musl) |
| [@rollup/rollup-linux-ppc64-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-ppc64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-ppc64-gnu) |
| [@rollup/rollup-linux-ppc64-musl](https://www.npmjs.com/package/@rollup/rollup-linux-ppc64-musl/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-ppc64-musl) |
| [@rollup/rollup-linux-riscv64-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-riscv64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-riscv64-gnu) |
| [@rollup/rollup-linux-riscv64-musl](https://www.npmjs.com/package/@rollup/rollup-linux-riscv64-musl/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-riscv64-musl) |
| [@rollup/rollup-linux-s390x-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-s390x-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-s390x-gnu) |
| [@rollup/rollup-linux-x64-gnu](https://www.npmjs.com/package/@rollup/rollup-linux-x64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://github.com/rollup/rollup) |
| [@rollup/rollup-linux-x64-musl](https://www.npmjs.com/package/@rollup/rollup-linux-x64-musl/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-linux-x64-musl) |
| [@rollup/rollup-openbsd-x64](https://www.npmjs.com/package/@rollup/rollup-openbsd-x64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-openbsd-x64) |
| [@rollup/rollup-openharmony-arm64](https://www.npmjs.com/package/@rollup/rollup-openharmony-arm64/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-openharmony-arm64) |
| [@rollup/rollup-win32-arm64-msvc](https://www.npmjs.com/package/@rollup/rollup-win32-arm64-msvc/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-win32-arm64-msvc) |
| [@rollup/rollup-win32-ia32-msvc](https://www.npmjs.com/package/@rollup/rollup-win32-ia32-msvc/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-win32-ia32-msvc) |
| [@rollup/rollup-win32-x64-gnu](https://www.npmjs.com/package/@rollup/rollup-win32-x64-gnu/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-win32-x64-gnu) |
| [@rollup/rollup-win32-x64-msvc](https://www.npmjs.com/package/@rollup/rollup-win32-x64-msvc/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://www.npmjs.com/package/@rollup/rollup-win32-x64-msvc) |
| [@safe-global/safe-apps-provider](https://www.npmjs.com/package/@safe-global/safe-apps-provider/v/0.18.6) | 0.18.6 | MIT | [Source / homepage](https://github.com/safe-global/safe-apps-sdk) |
| [@safe-global/safe-apps-sdk](https://www.npmjs.com/package/@safe-global/safe-apps-sdk/v/9.1.0) | 9.1.0 | MIT | [Source / homepage](https://github.com/safe-global/safe-apps-sdk) |
| [@safe-global/safe-gateway-typescript-sdk](https://www.npmjs.com/package/@safe-global/safe-gateway-typescript-sdk/v/3.23.1) | 3.23.1 | MIT | [Source / homepage](https://github.com/safe-global/safe-gateway-typescript-sdk) |
| [@scure/base](https://www.npmjs.com/package/@scure/base/v/1.1.9) | 1.1.9 | MIT | [Source / homepage](https://github.com/paulmillr/scure-base) |
| [@scure/base](https://www.npmjs.com/package/@scure/base/v/1.2.6) | 1.2.6 | MIT | [Source / homepage](https://github.com/paulmillr/scure-base) |
| [@scure/bip32](https://www.npmjs.com/package/@scure/bip32/v/1.4.0) | 1.4.0 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip32) |
| [@scure/bip32](https://www.npmjs.com/package/@scure/bip32/v/1.6.2) | 1.6.2 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip32) |
| [@scure/bip32](https://www.npmjs.com/package/@scure/bip32/v/1.7.0) | 1.7.0 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip32) |
| [@scure/bip39](https://www.npmjs.com/package/@scure/bip39/v/1.3.0) | 1.3.0 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip39) |
| [@scure/bip39](https://www.npmjs.com/package/@scure/bip39/v/1.5.4) | 1.5.4 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip39) |
| [@scure/bip39](https://www.npmjs.com/package/@scure/bip39/v/1.6.0) | 1.6.0 | MIT | [Source / homepage](https://github.com/paulmillr/scure-bip39) |
| [@socket.io/component-emitter](https://www.npmjs.com/package/@socket.io/component-emitter/v/3.1.2) | 3.1.2 | MIT | [Source / homepage](https://github.com/socketio/emitter) |
| [@solana-program/system](https://www.npmjs.com/package/@solana-program/system/v/0.14.1) | 0.14.1 | Apache-2.0 | [Source / homepage](https://github.com/solana-program/system) |
| [@solana-program/system](https://www.npmjs.com/package/@solana-program/system/v/0.16.0) | 0.16.0 | Apache-2.0 | [Source / homepage](https://github.com/solana-program/system) |
| [@solana-program/token](https://www.npmjs.com/package/@solana-program/token/v/0.16.1) | 0.16.1 | Apache-2.0 | [Source / homepage](https://github.com/solana-program/token) |
| [@solana/accounts](https://www.npmjs.com/package/@solana/accounts/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/addresses](https://www.npmjs.com/package/@solana/addresses/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/assertions](https://www.npmjs.com/package/@solana/assertions/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/codecs](https://www.npmjs.com/package/@solana/codecs/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/codecs-core](https://www.npmjs.com/package/@solana/codecs-core/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/codecs-data-structures](https://www.npmjs.com/package/@solana/codecs-data-structures/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/codecs-numbers](https://www.npmjs.com/package/@solana/codecs-numbers/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/codecs-strings](https://www.npmjs.com/package/@solana/codecs-strings/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/errors](https://www.npmjs.com/package/@solana/errors/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/fast-stable-stringify](https://www.npmjs.com/package/@solana/fast-stable-stringify/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/fixed-points](https://www.npmjs.com/package/@solana/fixed-points/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/functional](https://www.npmjs.com/package/@solana/functional/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/instruction-plans](https://www.npmjs.com/package/@solana/instruction-plans/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/instructions](https://www.npmjs.com/package/@solana/instructions/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/keys](https://www.npmjs.com/package/@solana/keys/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/kit](https://www.npmjs.com/package/@solana/kit/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/nominal-types](https://www.npmjs.com/package/@solana/nominal-types/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/offchain-messages](https://www.npmjs.com/package/@solana/offchain-messages/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/options](https://www.npmjs.com/package/@solana/options/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/plugin-core](https://www.npmjs.com/package/@solana/plugin-core/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/plugin-interfaces](https://www.npmjs.com/package/@solana/plugin-interfaces/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/program-client-core](https://www.npmjs.com/package/@solana/program-client-core/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/programs](https://www.npmjs.com/package/@solana/programs/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/promises](https://www.npmjs.com/package/@solana/promises/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc](https://www.npmjs.com/package/@solana/rpc/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-api](https://www.npmjs.com/package/@solana/rpc-api/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-parsed-types](https://www.npmjs.com/package/@solana/rpc-parsed-types/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-spec](https://www.npmjs.com/package/@solana/rpc-spec/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-spec-types](https://www.npmjs.com/package/@solana/rpc-spec-types/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-subscriptions](https://www.npmjs.com/package/@solana/rpc-subscriptions/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-subscriptions-api](https://www.npmjs.com/package/@solana/rpc-subscriptions-api/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-subscriptions-channel-websocket](https://www.npmjs.com/package/@solana/rpc-subscriptions-channel-websocket/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-subscriptions-spec](https://www.npmjs.com/package/@solana/rpc-subscriptions-spec/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-transformers](https://www.npmjs.com/package/@solana/rpc-transformers/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-transport-http](https://www.npmjs.com/package/@solana/rpc-transport-http/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/rpc-types](https://www.npmjs.com/package/@solana/rpc-types/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/signers](https://www.npmjs.com/package/@solana/signers/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/subscribable](https://www.npmjs.com/package/@solana/subscribable/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/sysvars](https://www.npmjs.com/package/@solana/sysvars/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/transaction-confirmation](https://www.npmjs.com/package/@solana/transaction-confirmation/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/transaction-introspection](https://www.npmjs.com/package/@solana/transaction-introspection/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/transaction-messages](https://www.npmjs.com/package/@solana/transaction-messages/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@solana/transactions](https://www.npmjs.com/package/@solana/transactions/v/8.7.0) | 8.7.0 | MIT | [Source / homepage](https://github.com/anza-xyz/kit) |
| [@tanstack/query-core](https://www.npmjs.com/package/@tanstack/query-core/v/5.109.0) | 5.109.0 | MIT | [Source / homepage](https://github.com/TanStack/query) |
| [@types/babel__core](https://www.npmjs.com/package/@types/babel__core/v/7.20.5) | 7.20.5 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/babel__generator](https://www.npmjs.com/package/@types/babel__generator/v/7.27.1) | 7.27.1 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/babel__template](https://www.npmjs.com/package/@types/babel__template/v/7.4.4) | 7.4.4 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/babel__traverse](https://www.npmjs.com/package/@types/babel__traverse/v/7.28.0) | 7.28.0 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/debug](https://www.npmjs.com/package/@types/debug/v/4.1.13) | 4.1.13 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/estree](https://www.npmjs.com/package/@types/estree/v/1.0.11) | 1.0.11 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/lodash](https://www.npmjs.com/package/@types/lodash/v/4.17.28) | 4.17.28 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/ms](https://www.npmjs.com/package/@types/ms/v/2.1.0) | 2.1.0 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@types/trusted-types](https://www.npmjs.com/package/@types/trusted-types/v/2.0.7) | 2.0.7 | MIT | [Source / homepage](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| [@wagmi/connectors](https://www.npmjs.com/package/@wagmi/connectors/v/6.2.0) | 6.2.0 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |
| [@wagmi/core](https://www.npmjs.com/package/@wagmi/core/v/2.22.1) | 2.22.1 | MIT | [Source / homepage](https://github.com/wevm/wagmi) |
| [@walletconnect/core](https://www.npmjs.com/package/@walletconnect/core/v/2.21.0) | 2.21.0 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/core) |
| [@walletconnect/core](https://www.npmjs.com/package/@walletconnect/core/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/core) |
| [@walletconnect/environment](https://www.npmjs.com/package/@walletconnect/environment/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/ethereum-provider](https://www.npmjs.com/package/@walletconnect/ethereum-provider/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://github.com/walletconnect/walletconnect-monorepo) |
| [@walletconnect/events](https://www.npmjs.com/package/@walletconnect/events/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/heartbeat](https://www.npmjs.com/package/@walletconnect/heartbeat/v/1.2.2) | 1.2.2 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/jsonrpc-http-connection](https://www.npmjs.com/package/@walletconnect/jsonrpc-http-connection/v/1.0.8) | 1.0.8 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/jsonrpc-provider](https://www.npmjs.com/package/@walletconnect/jsonrpc-provider/v/1.0.14) | 1.0.14 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/jsonrpc-types](https://www.npmjs.com/package/@walletconnect/jsonrpc-types/v/1.0.4) | 1.0.4 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/jsonrpc-utils](https://www.npmjs.com/package/@walletconnect/jsonrpc-utils/v/1.0.8) | 1.0.8 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/jsonrpc-ws-connection](https://www.npmjs.com/package/@walletconnect/jsonrpc-ws-connection/v/1.0.16) | 1.0.16 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/keyvaluestorage](https://www.npmjs.com/package/@walletconnect/keyvaluestorage/v/1.1.1) | 1.1.1 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/logger](https://www.npmjs.com/package/@walletconnect/logger/v/2.1.2) | 2.1.2 | MIT | [Source / homepage](https://github.com/WalletConnect/walletconnect-utils) |
| [@walletconnect/relay-api](https://www.npmjs.com/package/@walletconnect/relay-api/v/1.0.11) | 1.0.11 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/relay-auth](https://www.npmjs.com/package/@walletconnect/relay-auth/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/safe-json](https://www.npmjs.com/package/@walletconnect/safe-json/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/sign-client](https://www.npmjs.com/package/@walletconnect/sign-client/v/2.21.0) | 2.21.0 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/sign-client) |
| [@walletconnect/sign-client](https://www.npmjs.com/package/@walletconnect/sign-client/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/sign-client) |
| [@walletconnect/time](https://www.npmjs.com/package/@walletconnect/time/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/types](https://www.npmjs.com/package/@walletconnect/types/v/2.21.0) | 2.21.0 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/types) |
| [@walletconnect/types](https://www.npmjs.com/package/@walletconnect/types/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/types) |
| [@walletconnect/universal-provider](https://www.npmjs.com/package/@walletconnect/universal-provider/v/2.21.0) | 2.21.0 | Apache-2.0 | [Source / homepage](https://github.com/walletconnect/walletconnect-monorepo) |
| [@walletconnect/universal-provider](https://www.npmjs.com/package/@walletconnect/universal-provider/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://github.com/walletconnect/walletconnect-monorepo) |
| [@walletconnect/utils](https://www.npmjs.com/package/@walletconnect/utils/v/2.21.0) | 2.21.0 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/utils) |
| [@walletconnect/utils](https://www.npmjs.com/package/@walletconnect/utils/v/2.21.1) | 2.21.1 | Apache-2.0 | [Source / homepage](https://www.npmjs.com/package/@walletconnect/utils) |
| [@walletconnect/window-getters](https://www.npmjs.com/package/@walletconnect/window-getters/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [@walletconnect/window-metadata](https://www.npmjs.com/package/@walletconnect/window-metadata/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/walletconnect/walletconnect-utils) |
| [abitype](https://www.npmjs.com/package/abitype/v/1.0.8) | 1.0.8 | MIT | [Source / homepage](https://github.com/wevm/abitype) |
| [abitype](https://www.npmjs.com/package/abitype/v/1.2.3) | 1.2.3 | MIT | [Source / homepage](https://github.com/wevm/abitype) |
| [abitype](https://www.npmjs.com/package/abitype/v/1.3.0) | 1.3.0 | MIT | [Source / homepage](https://github.com/wevm/abitype) |
| [agent-base](https://www.npmjs.com/package/agent-base/v/6.0.2) | 6.0.2 | MIT | [Source / homepage](https://github.com/TooTallNate/node-agent-base) |
| [ansi-regex](https://www.npmjs.com/package/ansi-regex/v/5.0.1) | 5.0.1 | MIT | [Source / homepage](https://github.com/chalk/ansi-regex) |
| [ansi-styles](https://www.npmjs.com/package/ansi-styles/v/4.3.0) | 4.3.0 | MIT | [Source / homepage](https://github.com/chalk/ansi-styles) |
| [anymatch](https://www.npmjs.com/package/anymatch/v/3.1.3) | 3.1.3 | ISC | [Source / homepage](https://github.com/micromatch/anymatch) |
| [async-function](https://www.npmjs.com/package/async-function/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/ljharb/async-function) |
| [async-generator-function](https://www.npmjs.com/package/async-generator-function/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/ljharb/async-generator-function) |
| [async-mutex](https://www.npmjs.com/package/async-mutex/v/0.2.6) | 0.2.6 | MIT | [Source / homepage](https://github.com/DirtyHairy/async-mutex) |
| [asynckit](https://www.npmjs.com/package/asynckit/v/0.4.0) | 0.4.0 | MIT | [Source / homepage](https://github.com/alexindigo/asynckit) |
| [atomic-sleep](https://www.npmjs.com/package/atomic-sleep/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/davidmarkclements/atomic-sleep) |
| [available-typed-arrays](https://www.npmjs.com/package/available-typed-arrays/v/1.0.7) | 1.0.7 | MIT | [Source / homepage](https://github.com/inspect-js/available-typed-arrays) |
| [axios](https://www.npmjs.com/package/axios/v/1.23.0) | 1.23.0 | MIT | [Source / homepage](https://github.com/axios/axios) |
| [axios-retry](https://www.npmjs.com/package/axios-retry/v/4.5.0) | 4.5.0 | Apache-2.0 | [Source / homepage](https://github.com/softonic/axios-retry) |
| [base-x](https://www.npmjs.com/package/base-x/v/5.0.1) | 5.0.1 | MIT | [Source / homepage](https://github.com/cryptocoinjs/base-x) |
| [base64-js](https://www.npmjs.com/package/base64-js/v/1.5.1) | 1.5.1 | MIT | [Source / homepage](https://github.com/beatgammit/base64-js) |
| [baseline-browser-mapping](https://www.npmjs.com/package/baseline-browser-mapping/v/2.11.46) | 2.11.46 | Apache-2.0 | [Source / homepage](https://github.com/web-platform-dx/baseline-browser-mapping) |
| [big.js](https://www.npmjs.com/package/big.js/v/6.2.2) | 6.2.2 | MIT | [Source / homepage](https://github.com/MikeMcl/big.js) |
| [bn.js](https://www.npmjs.com/package/bn.js/v/5.2.5) | 5.2.5 | MIT | [Source / homepage](https://github.com/indutny/bn.js) |
| [bowser](https://www.npmjs.com/package/bowser/v/2.15.1) | 2.15.1 | MIT | [Source / homepage](https://github.com/bowser-js/bowser) |
| [browserslist](https://www.npmjs.com/package/browserslist/v/4.30.0) | 4.30.0 | MIT | [Source / homepage](https://github.com/browserslist/browserslist) |
| [bs58](https://www.npmjs.com/package/bs58/v/6.0.0) | 6.0.0 | MIT | [Source / homepage](https://github.com/cryptocoinjs/bs58) |
| [buffer](https://www.npmjs.com/package/buffer/v/6.0.3) | 6.0.3 | MIT | [Source / homepage](https://github.com/feross/buffer) |
| [bufferutil](https://www.npmjs.com/package/bufferutil/v/4.3.0) | 4.3.0 | MIT | [Source / homepage](https://github.com/websockets/bufferutil) |
| [call-bind](https://www.npmjs.com/package/call-bind/v/1.0.9) | 1.0.9 | MIT | [Source / homepage](https://github.com/ljharb/call-bind) |
| [call-bind-apply-helpers](https://www.npmjs.com/package/call-bind-apply-helpers/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/ljharb/call-bind-apply-helpers) |
| [call-bound](https://www.npmjs.com/package/call-bound/v/1.0.4) | 1.0.4 | MIT | [Source / homepage](https://github.com/ljharb/call-bound) |
| [camelcase](https://www.npmjs.com/package/camelcase/v/5.3.1) | 5.3.1 | MIT | [Source / homepage](https://github.com/sindresorhus/camelcase) |
| [caniuse-lite](https://www.npmjs.com/package/caniuse-lite/v/1.0.30001835) | 1.0.30001835 | CC-BY-4.0 | [Source / homepage](https://github.com/browserslist/caniuse-lite) |
| [cbw-sdk](https://www.npmjs.com/package/cbw-sdk/v/3.9.3) | 3.9.3 | Apache-2.0 | [Source / homepage](https://github.com/coinbase/coinbase-wallet-sdk) |
| [chalk](https://www.npmjs.com/package/chalk/v/5.6.2) | 5.6.2 | MIT | [Source / homepage](https://github.com/chalk/chalk) |
| [charenc](https://www.npmjs.com/package/charenc/v/0.0.2) | 0.0.2 | BSD-3-Clause | [Source / homepage](https://github.com/pvorb/node-charenc) |
| [chokidar](https://www.npmjs.com/package/chokidar/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/paulmillr/chokidar) |
| [cliui](https://www.npmjs.com/package/cliui/v/6.0.0) | 6.0.0 | ISC | [Source / homepage](https://github.com/yargs/cliui) |
| [clsx](https://www.npmjs.com/package/clsx/v/1.2.1) | 1.2.1 | MIT | [Source / homepage](https://github.com/lukeed/clsx) |
| [color-convert](https://www.npmjs.com/package/color-convert/v/2.0.1) | 2.0.1 | MIT | [Source / homepage](https://github.com/Qix-/color-convert) |
| [color-name](https://www.npmjs.com/package/color-name/v/1.1.4) | 1.1.4 | MIT | [Source / homepage](https://github.com/colorjs/color-name) |
| [combined-stream](https://www.npmjs.com/package/combined-stream/v/1.0.8) | 1.0.8 | MIT | [Source / homepage](https://github.com/felixge/node-combined-stream) |
| [commander](https://www.npmjs.com/package/commander/v/15.1.0) | 15.1.0 | MIT | [Source / homepage](https://github.com/tj/commander.js) |
| [convert-source-map](https://www.npmjs.com/package/convert-source-map/v/2.0.0) | 2.0.0 | MIT | [Source / homepage](https://github.com/thlorenz/convert-source-map) |
| [cookie-es](https://www.npmjs.com/package/cookie-es/v/1.2.3) | 1.2.3 | MIT | [Source / homepage](https://github.com/unjs/cookie-es) |
| [core-util-is](https://www.npmjs.com/package/core-util-is/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/isaacs/core-util-is) |
| [crc-32](https://www.npmjs.com/package/crc-32/v/1.2.2) | 1.2.2 | Apache-2.0 | [Source / homepage](https://github.com/SheetJS/js-crc32) |
| [cross-fetch](https://www.npmjs.com/package/cross-fetch/v/3.2.0) | 3.2.0 | MIT | [Source / homepage](https://github.com/lquixada/cross-fetch) |
| [cross-fetch](https://www.npmjs.com/package/cross-fetch/v/4.1.0) | 4.1.0 | MIT | [Source / homepage](https://github.com/lquixada/cross-fetch) |
| [crossws](https://www.npmjs.com/package/crossws/v/0.3.5) | 0.3.5 | MIT | [Source / homepage](https://github.com/h3js/crossws) |
| [crypt](https://www.npmjs.com/package/crypt/v/0.0.2) | 0.0.2 | BSD-3-Clause | [Source / homepage](https://github.com/pvorb/node-crypt) |
| [csstype](https://www.npmjs.com/package/csstype/v/3.2.4) | 3.2.4 | MIT | [Source / homepage](https://github.com/frenic/csstype) |
| [date-fns](https://www.npmjs.com/package/date-fns/v/2.30.0) | 2.30.0 | MIT | [Source / homepage](https://github.com/date-fns/date-fns) |
| [dayjs](https://www.npmjs.com/package/dayjs/v/1.11.13) | 1.11.13 | MIT | [Source / homepage](https://github.com/iamkun/dayjs) |
| [debug](https://www.npmjs.com/package/debug/v/4.3.4) | 4.3.4 | MIT | [Source / homepage](https://github.com/debug-js/debug) |
| [debug](https://www.npmjs.com/package/debug/v/4.4.3) | 4.4.3 | MIT | [Source / homepage](https://github.com/debug-js/debug) |
| [decamelize](https://www.npmjs.com/package/decamelize/v/1.2.0) | 1.2.0 | MIT | [Source / homepage](https://github.com/sindresorhus/decamelize) |
| [decode-uri-component](https://www.npmjs.com/package/decode-uri-component/v/0.2.2) | 0.2.2 | MIT | [Source / homepage](https://github.com/SamVerschueren/decode-uri-component) |
| [define-data-property](https://www.npmjs.com/package/define-data-property/v/1.1.4) | 1.1.4 | MIT | [Source / homepage](https://github.com/ljharb/define-data-property) |
| [defu](https://www.npmjs.com/package/defu/v/6.1.7) | 6.1.7 | MIT | [Source / homepage](https://github.com/unjs/defu) |
| [delayed-stream](https://www.npmjs.com/package/delayed-stream/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/felixge/node-delayed-stream) |
| [derive-valtio](https://www.npmjs.com/package/derive-valtio/v/0.1.0) | 0.1.0 | MIT | [Source / homepage](https://github.com/dai-shi/derive-valtio) |
| [destr](https://www.npmjs.com/package/destr/v/2.0.5) | 2.0.5 | MIT | [Source / homepage](https://github.com/unjs/destr) |
| [detect-browser](https://www.npmjs.com/package/detect-browser/v/5.3.0) | 5.3.0 | MIT | [Source / homepage](https://github.com/DamonOehlman/detect-browser) |
| [dijkstrajs](https://www.npmjs.com/package/dijkstrajs/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/tcort/dijkstrajs) |
| [dunder-proto](https://www.npmjs.com/package/dunder-proto/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/es-shims/dunder-proto) |
| [duplexify](https://www.npmjs.com/package/duplexify/v/4.1.3) | 4.1.3 | MIT | [Source / homepage](https://github.com/mafintosh/duplexify) |
| [eciesjs](https://www.npmjs.com/package/eciesjs/v/0.4.18) | 0.4.18 | MIT | [Source / homepage](https://github.com/ecies/js) |
| [electron-to-chromium](https://www.npmjs.com/package/electron-to-chromium/v/1.5.517) | 1.5.517 | ISC | [Source / homepage](https://github.com/Kilian/electron-to-chromium) |
| [emoji-regex](https://www.npmjs.com/package/emoji-regex/v/8.0.0) | 8.0.0 | MIT | [Source / homepage](https://github.com/mathiasbynens/emoji-regex) |
| [encode-utf8](https://www.npmjs.com/package/encode-utf8/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/LinusU/encode-utf8) |
| [end-of-stream](https://www.npmjs.com/package/end-of-stream/v/1.4.5) | 1.4.5 | MIT | [Source / homepage](https://github.com/mafintosh/end-of-stream) |
| [engine.io-client](https://www.npmjs.com/package/engine.io-client/v/6.6.9) | 6.6.9 | MIT | [Source / homepage](https://github.com/socketio/socket.io) |
| [engine.io-parser](https://www.npmjs.com/package/engine.io-parser/v/5.2.3) | 5.2.3 | MIT | [Source / homepage](https://github.com/socketio/socket.io) |
| [es-define-property](https://www.npmjs.com/package/es-define-property/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/ljharb/es-define-property) |
| [es-errors](https://www.npmjs.com/package/es-errors/v/1.3.0) | 1.3.0 | MIT | [Source / homepage](https://github.com/ljharb/es-errors) |
| [es-object-atoms](https://www.npmjs.com/package/es-object-atoms/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/ljharb/es-object-atoms) |
| [es-set-tostringtag](https://www.npmjs.com/package/es-set-tostringtag/v/2.1.0) | 2.1.0 | MIT | [Source / homepage](https://github.com/es-shims/es-set-tostringtag) |
| [es-toolkit](https://www.npmjs.com/package/es-toolkit/v/1.33.0) | 1.33.0 | MIT | [Source / homepage](https://github.com/toss/es-toolkit) |
| [esbuild](https://www.npmjs.com/package/esbuild/v/0.28.2) | 0.28.2 | MIT | [Source / homepage](https://github.com/evanw/esbuild) |
| [escalade](https://www.npmjs.com/package/escalade/v/3.2.0) | 3.2.0 | MIT | [Source / homepage](https://github.com/lukeed/escalade) |
| [eth-block-tracker](https://www.npmjs.com/package/eth-block-tracker/v/7.1.0) | 7.1.0 | MIT | [Source / homepage](https://github.com/MetaMask/eth-block-tracker) |
| [eth-json-rpc-filters](https://www.npmjs.com/package/eth-json-rpc-filters/v/6.0.1) | 6.0.1 | ISC | [Source / homepage](https://github.com/MetaMask/eth-json-rpc-filters) |
| [eth-query](https://www.npmjs.com/package/eth-query/v/2.1.2) | 2.1.2 | ISC | [Source / homepage](https://github.com/ethereumjs/eth-query) |
| [eth-rpc-errors](https://www.npmjs.com/package/eth-rpc-errors/v/4.0.3) | 4.0.3 | MIT | [Source / homepage](https://github.com/MetaMask/eth-rpc-errors) |
| [ethereum-cryptography](https://www.npmjs.com/package/ethereum-cryptography/v/2.2.1) | 2.2.1 | MIT | [Source / homepage](https://github.com/ethereum/js-ethereum-cryptography) |
| [eventemitter2](https://www.npmjs.com/package/eventemitter2/v/6.4.9) | 6.4.9 | MIT | [Source / homepage](https://github.com/hij1nx/EventEmitter2) |
| [eventemitter3](https://www.npmjs.com/package/eventemitter3/v/5.0.1) | 5.0.1 | MIT | [Source / homepage](https://github.com/primus/eventemitter3) |
| [events](https://www.npmjs.com/package/events/v/3.3.0) | 3.3.0 | MIT | [Source / homepage](https://github.com/Gozala/events) |
| [extension-port-stream](https://www.npmjs.com/package/extension-port-stream/v/3.0.0) | 3.0.0 | ISC | [Source / homepage](https://git@github.com/MetaMask/extension-port-stream) |
| [fast-deep-equal](https://www.npmjs.com/package/fast-deep-equal/v/3.1.5) | 3.1.5 | MIT | [Source / homepage](https://github.com/epoberezkin/fast-deep-equal) |
| [fast-redact](https://www.npmjs.com/package/fast-redact/v/3.5.0) | 3.5.0 | MIT | [Source / homepage](https://github.com/davidmarkclements/fast-redact) |
| [fast-safe-stringify](https://www.npmjs.com/package/fast-safe-stringify/v/2.1.1) | 2.1.1 | MIT | [Source / homepage](https://github.com/davidmarkclements/fast-safe-stringify) |
| [fdir](https://www.npmjs.com/package/fdir/v/6.5.0) | 6.5.0 | MIT | [Source / homepage](https://github.com/thecodrr/fdir) |
| [filter-obj](https://www.npmjs.com/package/filter-obj/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/sindresorhus/filter-obj) |
| [find-up](https://www.npmjs.com/package/find-up/v/4.1.0) | 4.1.0 | MIT | [Source / homepage](https://github.com/sindresorhus/find-up) |
| [follow-redirects](https://www.npmjs.com/package/follow-redirects/v/1.16.3) | 1.16.3 | MIT | [Source / homepage](https://github.com/follow-redirects/follow-redirects) |
| [for-each](https://www.npmjs.com/package/for-each/v/0.3.5) | 0.3.5 | MIT | [Source / homepage](https://github.com/Raynos/for-each) |
| [form-data](https://www.npmjs.com/package/form-data/v/4.0.7) | 4.0.7 | MIT | [Source / homepage](https://github.com/form-data/form-data) |
| [fsevents](https://www.npmjs.com/package/fsevents/v/2.3.3) | 2.3.3 | MIT | [Source / homepage](https://www.npmjs.com/package/fsevents) |
| [function-bind](https://www.npmjs.com/package/function-bind/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/Raynos/function-bind) |
| [generator-function](https://www.npmjs.com/package/generator-function/v/2.0.1) | 2.0.1 | MIT | [Source / homepage](https://github.com/TimothyGu/generator-function) |
| [gensync](https://www.npmjs.com/package/gensync/v/1.0.0-beta.2) | 1.0.0-beta.2 | MIT | [Source / homepage](https://github.com/loganfsmyth/gensync) |
| [get-caller-file](https://www.npmjs.com/package/get-caller-file/v/2.0.5) | 2.0.5 | ISC | [Source / homepage](https://github.com/stefanpenner/get-caller-file) |
| [get-intrinsic](https://www.npmjs.com/package/get-intrinsic/v/1.3.2) | 1.3.2 | MIT | [Source / homepage](https://github.com/ljharb/get-intrinsic) |
| [get-proto](https://www.npmjs.com/package/get-proto/v/1.0.1) | 1.0.1 | MIT | [Source / homepage](https://github.com/ljharb/get-proto) |
| [gopd](https://www.npmjs.com/package/gopd/v/1.2.0) | 1.2.0 | MIT | [Source / homepage](https://github.com/ljharb/gopd) |
| [h3](https://www.npmjs.com/package/h3/v/1.15.11) | 1.15.11 | MIT | [Source / homepage](https://github.com/h3js/h3) |
| [has-property-descriptors](https://www.npmjs.com/package/has-property-descriptors/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/inspect-js/has-property-descriptors) |
| [has-symbols](https://www.npmjs.com/package/has-symbols/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/inspect-js/has-symbols) |
| [has-tostringtag](https://www.npmjs.com/package/has-tostringtag/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/inspect-js/has-tostringtag) |
| [hasown](https://www.npmjs.com/package/hasown/v/2.0.4) | 2.0.4 | MIT | [Source / homepage](https://github.com/inspect-js/hasOwn) |
| [hono](https://www.npmjs.com/package/hono/v/4.13.28) | 4.13.28 | MIT | [Source / homepage](https://github.com/honojs/hono) |
| [https-proxy-agent](https://www.npmjs.com/package/https-proxy-agent/v/5.0.2) | 5.0.2 | MIT | [Source / homepage](https://github.com/TooTallNate/proxy-agents) |
| [idb-keyval](https://www.npmjs.com/package/idb-keyval/v/6.2.1) | 6.2.1 | Apache-2.0 | [Source / homepage](https://github.com/jakearchibald/idb-keyval) |
| [ieee754](https://www.npmjs.com/package/ieee754/v/1.2.1) | 1.2.1 | BSD-3-Clause | [Source / homepage](https://github.com/feross/ieee754) |
| [inherits](https://www.npmjs.com/package/inherits/v/2.0.4) | 2.0.4 | ISC | [Source / homepage](https://github.com/isaacs/inherits) |
| [iron-webcrypto](https://www.npmjs.com/package/iron-webcrypto/v/1.2.4) | 1.2.4 | MIT | [Source / homepage](https://github.com/brc-dd/iron-webcrypto) |
| [is-arguments](https://www.npmjs.com/package/is-arguments/v/1.2.0) | 1.2.0 | MIT | [Source / homepage](https://github.com/inspect-js/is-arguments) |
| [is-buffer](https://www.npmjs.com/package/is-buffer/v/1.1.6) | 1.1.6 | MIT | [Source / homepage](https://github.com/feross/is-buffer) |
| [is-callable](https://www.npmjs.com/package/is-callable/v/1.2.7) | 1.2.7 | MIT | [Source / homepage](https://github.com/inspect-js/is-callable) |
| [is-fullwidth-code-point](https://www.npmjs.com/package/is-fullwidth-code-point/v/3.0.0) | 3.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/is-fullwidth-code-point) |
| [is-generator-function](https://www.npmjs.com/package/is-generator-function/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/inspect-js/is-generator-function) |
| [is-regex](https://www.npmjs.com/package/is-regex/v/1.2.1) | 1.2.1 | MIT | [Source / homepage](https://github.com/inspect-js/is-regex) |
| [is-retry-allowed](https://www.npmjs.com/package/is-retry-allowed/v/2.2.0) | 2.2.0 | MIT | [Source / homepage](https://github.com/sindresorhus/is-retry-allowed) |
| [is-stream](https://www.npmjs.com/package/is-stream/v/2.0.1) | 2.0.1 | MIT | [Source / homepage](https://github.com/sindresorhus/is-stream) |
| [is-typed-array](https://www.npmjs.com/package/is-typed-array/v/1.1.15) | 1.1.15 | MIT | [Source / homepage](https://github.com/inspect-js/is-typed-array) |
| [isarray](https://www.npmjs.com/package/isarray/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/juliangruber/isarray) |
| [isarray](https://www.npmjs.com/package/isarray/v/2.0.5) | 2.0.5 | MIT | [Source / homepage](https://github.com/juliangruber/isarray) |
| [isows](https://www.npmjs.com/package/isows/v/1.0.6) | 1.0.6 | MIT | [Source / homepage](https://github.com/wevm/isows) |
| [isows](https://www.npmjs.com/package/isows/v/1.0.7) | 1.0.7 | MIT | [Source / homepage](https://github.com/wevm/isows) |
| [jose](https://www.npmjs.com/package/jose/v/6.3.1) | 6.3.1 | MIT | [Source / homepage](https://github.com/panva/jose) |
| [js-tokens](https://www.npmjs.com/package/js-tokens/v/4.0.0) | 4.0.0 | MIT | [Source / homepage](https://github.com/lydell/js-tokens) |
| [jsesc](https://www.npmjs.com/package/jsesc/v/3.1.0) | 3.1.0 | MIT | [Source / homepage](https://github.com/mathiasbynens/jsesc) |
| [json-rpc-engine](https://www.npmjs.com/package/json-rpc-engine/v/6.1.0) | 6.1.0 | ISC | [Source / homepage](https://github.com/MetaMask/json-rpc-engine) |
| [json-rpc-random-id](https://www.npmjs.com/package/json-rpc-random-id/v/1.0.1) | 1.0.1 | ISC | [Source / homepage](https://github.com/kumavis/json-rpc-random-id) |
| [json5](https://www.npmjs.com/package/json5/v/2.2.3) | 2.2.3 | MIT | [Source / homepage](https://github.com/json5/json5) |
| [keccak](https://www.npmjs.com/package/keccak/v/3.0.4) | 3.0.4 | MIT | [Source / homepage](https://github.com/cryptocoinjs/keccak) |
| [keyvaluestorage-interface](https://www.npmjs.com/package/keyvaluestorage-interface/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/pedrouid/keyvaluestorage-interface) |
| [lit](https://www.npmjs.com/package/lit/v/3.3.0) | 3.3.0 | BSD-3-Clause | [Source / homepage](https://github.com/lit/lit) |
| [lit-element](https://www.npmjs.com/package/lit-element/v/4.2.2) | 4.2.2 | BSD-3-Clause | [Source / homepage](https://github.com/lit/lit) |
| [lit-html](https://www.npmjs.com/package/lit-html/v/3.3.3) | 3.3.3 | BSD-3-Clause | [Source / homepage](https://github.com/lit/lit) |
| [locate-path](https://www.npmjs.com/package/locate-path/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/locate-path) |
| [lodash](https://www.npmjs.com/package/lodash/v/4.18.1) | 4.18.1 | MIT | [Source / homepage](https://github.com/lodash/lodash) |
| [lru-cache](https://www.npmjs.com/package/lru-cache/v/11.6.8) | 11.6.8 | BlueOak-1.0.0 | [Source / homepage](https://github.com/isaacs/node-lru-cache) |
| [lru-cache](https://www.npmjs.com/package/lru-cache/v/5.1.1) | 5.1.1 | ISC | [Source / homepage](https://github.com/isaacs/node-lru-cache) |
| [math-intrinsics](https://www.npmjs.com/package/math-intrinsics/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/es-shims/math-intrinsics) |
| [md5](https://www.npmjs.com/package/md5/v/2.3.0) | 2.3.0 | BSD-3-Clause | [Source / homepage](https://github.com/pvorb/node-md5) |
| [micro-ftch](https://www.npmjs.com/package/micro-ftch/v/0.3.1) | 0.3.1 | MIT | [Source / homepage](https://www.npmjs.com/package/micro-ftch) |
| [mime-db](https://www.npmjs.com/package/mime-db/v/1.52.0) | 1.52.0 | MIT | [Source / homepage](https://github.com/jshttp/mime-db) |
| [mime-types](https://www.npmjs.com/package/mime-types/v/2.1.35) | 2.1.35 | MIT | [Source / homepage](https://github.com/jshttp/mime-types) |
| [mipd](https://www.npmjs.com/package/mipd/v/0.0.7) | 0.0.7 | MIT | [Source / homepage](https://github.com/wagmi-dev/mipd) |
| [ms](https://www.npmjs.com/package/ms/v/2.1.2) | 2.1.2 | MIT | [Source / homepage](https://github.com/zeit/ms) |
| [ms](https://www.npmjs.com/package/ms/v/2.1.3) | 2.1.3 | MIT | [Source / homepage](https://github.com/vercel/ms) |
| [multiformats](https://www.npmjs.com/package/multiformats/v/9.9.0) | 9.9.0 | (Apache-2.0 AND MIT) | [Source / homepage](https://github.com/multiformats/js-multiformats) |
| [nanoid](https://www.npmjs.com/package/nanoid/v/3.3.20) | 3.3.20 | MIT | [Source / homepage](https://github.com/ai/nanoid) |
| [node-addon-api](https://www.npmjs.com/package/node-addon-api/v/2.0.2) | 2.0.2 | MIT | [Source / homepage](https://github.com/nodejs/node-addon-api) |
| [node-fetch](https://www.npmjs.com/package/node-fetch/v/2.7.0) | 2.7.0 | MIT | [Source / homepage](https://github.com/bitinn/node-fetch) |
| [node-fetch-native](https://www.npmjs.com/package/node-fetch-native/v/1.6.7) | 1.6.7 | MIT | [Source / homepage](https://github.com/unjs/node-fetch-native) |
| [node-gyp-build](https://www.npmjs.com/package/node-gyp-build/v/4.8.4) | 4.8.4 | MIT | [Source / homepage](https://github.com/prebuild/node-gyp-build) |
| [node-mock-http](https://www.npmjs.com/package/node-mock-http/v/1.0.5) | 1.0.5 | MIT | [Source / homepage](https://github.com/unjs/node-mock-http) |
| [node-releases](https://www.npmjs.com/package/node-releases/v/2.0.72) | 2.0.72 | MIT | [Source / homepage](https://github.com/chicoxyzzy/node-releases) |
| [normalize-path](https://www.npmjs.com/package/normalize-path/v/3.0.0) | 3.0.0 | MIT | [Source / homepage](https://github.com/jonschlinkert/normalize-path) |
| [obj-multiplex](https://www.npmjs.com/package/obj-multiplex/v/1.0.0) | 1.0.0 | ISC | [Source / homepage](https://www.npmjs.com/package/obj-multiplex) |
| [ofetch](https://www.npmjs.com/package/ofetch/v/1.5.1) | 1.5.1 | MIT | [Source / homepage](https://github.com/unjs/ofetch) |
| [on-exit-leak-free](https://www.npmjs.com/package/on-exit-leak-free/v/0.2.0) | 0.2.0 | MIT | [Source / homepage](https://github.com/mcollina/on-exit-or-gc) |
| [once](https://www.npmjs.com/package/once/v/1.4.0) | 1.4.0 | ISC | [Source / homepage](https://github.com/isaacs/once) |
| [openapi-fetch](https://www.npmjs.com/package/openapi-fetch/v/0.13.8) | 0.13.8 | MIT | [Source / homepage](https://github.com/openapi-ts/openapi-typescript) |
| [openapi-typescript-helpers](https://www.npmjs.com/package/openapi-typescript-helpers/v/0.0.15) | 0.0.15 | MIT | [Source / homepage](https://github.com/openapi-ts/openapi-typescript) |
| [ox](https://www.npmjs.com/package/ox/v/0.6.7) | 0.6.7 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [ox](https://www.npmjs.com/package/ox/v/0.6.9) | 0.6.9 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [ox](https://www.npmjs.com/package/ox/v/0.9.17) | 0.9.17 | MIT | [Source / homepage](https://github.com/wevm/ox) |
| [p-limit](https://www.npmjs.com/package/p-limit/v/2.3.0) | 2.3.0 | MIT | [Source / homepage](https://github.com/sindresorhus/p-limit) |
| [p-locate](https://www.npmjs.com/package/p-locate/v/4.1.0) | 4.1.0 | MIT | [Source / homepage](https://github.com/sindresorhus/p-locate) |
| [p-try](https://www.npmjs.com/package/p-try/v/2.2.0) | 2.2.0 | MIT | [Source / homepage](https://github.com/sindresorhus/p-try) |
| [path-exists](https://www.npmjs.com/package/path-exists/v/4.0.0) | 4.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/path-exists) |
| [picocolors](https://www.npmjs.com/package/picocolors/v/1.1.1) | 1.1.1 | ISC | [Source / homepage](https://github.com/alexeyraspopov/picocolors) |
| [picomatch](https://www.npmjs.com/package/picomatch/v/2.3.2) | 2.3.2 | MIT | [Source / homepage](https://github.com/micromatch/picomatch) |
| [picomatch](https://www.npmjs.com/package/picomatch/v/4.0.7) | 4.0.7 | MIT | [Source / homepage](https://github.com/micromatch/picomatch) |
| [pify](https://www.npmjs.com/package/pify/v/3.0.0) | 3.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/pify) |
| [pify](https://www.npmjs.com/package/pify/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/sindresorhus/pify) |
| [pino](https://www.npmjs.com/package/pino/v/7.11.0) | 7.11.0 | MIT | [Source / homepage](https://github.com/pinojs/pino) |
| [pino-abstract-transport](https://www.npmjs.com/package/pino-abstract-transport/v/0.5.0) | 0.5.0 | MIT | [Source / homepage](https://github.com/pinojs/pino-abstract-transport) |
| [pino-std-serializers](https://www.npmjs.com/package/pino-std-serializers/v/4.0.0) | 4.0.0 | MIT | [Source / homepage](https://github.com/pinojs/pino-std-serializers) |
| [pngjs](https://www.npmjs.com/package/pngjs/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/lukeapage/pngjs) |
| [pony-cause](https://www.npmjs.com/package/pony-cause/v/2.1.11) | 2.1.11 | 0BSD | [Source / homepage](https://github.com/voxpelli/pony-cause) |
| [porto](https://www.npmjs.com/package/porto/v/0.2.35) | 0.2.35 | MIT | [Source / homepage](https://github.com/ithacaxyz/porto) |
| [possible-typed-array-names](https://www.npmjs.com/package/possible-typed-array-names/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/ljharb/possible-typed-array-names) |
| [postcss](https://www.npmjs.com/package/postcss/v/8.5.35) | 8.5.35 | MIT | [Source / homepage](https://github.com/postcss/postcss) |
| [preact](https://www.npmjs.com/package/preact/v/10.24.2) | 10.24.2 | MIT | [Source / homepage](https://github.com/preactjs/preact) |
| [process-nextick-args](https://www.npmjs.com/package/process-nextick-args/v/2.0.1) | 2.0.1 | MIT | [Source / homepage](https://github.com/calvinmetcalf/process-nextick-args) |
| [process-warning](https://www.npmjs.com/package/process-warning/v/1.0.0) | 1.0.0 | MIT | [Source / homepage](https://github.com/fastify/processs-warning) |
| [proxy-compare](https://www.npmjs.com/package/proxy-compare/v/2.6.0) | 2.6.0 | MIT | [Source / homepage](https://github.com/dai-shi/proxy-compare) |
| [pump](https://www.npmjs.com/package/pump/v/3.0.4) | 3.0.4 | MIT | [Source / homepage](https://github.com/mafintosh/pump) |
| [qrcode](https://www.npmjs.com/package/qrcode/v/1.5.3) | 1.5.3 | MIT | [Source / homepage](https://github.com/soldair/node-qrcode) |
| [query-string](https://www.npmjs.com/package/query-string/v/7.1.3) | 7.1.3 | MIT | [Source / homepage](https://github.com/sindresorhus/query-string) |
| [quick-format-unescaped](https://www.npmjs.com/package/quick-format-unescaped/v/4.0.4) | 4.0.4 | MIT | [Source / homepage](https://github.com/davidmarkclements/quick-format) |
| [radix3](https://www.npmjs.com/package/radix3/v/1.1.2) | 1.1.2 | MIT | [Source / homepage](https://github.com/unjs/radix3) |
| [react-refresh](https://www.npmjs.com/package/react-refresh/v/0.18.0) | 0.18.0 | MIT | [Source / homepage](https://github.com/facebook/react) |
| [readable-stream](https://www.npmjs.com/package/readable-stream/v/2.3.8) | 2.3.8 | MIT | [Source / homepage](https://github.com/nodejs/readable-stream) |
| [readable-stream](https://www.npmjs.com/package/readable-stream/v/3.6.2) | 3.6.2 | MIT | [Source / homepage](https://github.com/nodejs/readable-stream) |
| [readdirp](https://www.npmjs.com/package/readdirp/v/5.1.1) | 5.1.1 | MIT | [Source / homepage](https://github.com/paulmillr/readdirp) |
| [real-require](https://www.npmjs.com/package/real-require/v/0.1.0) | 0.1.0 | MIT | [Source / homepage](https://github.com/pinojs/real-require) |
| [require-directory](https://www.npmjs.com/package/require-directory/v/2.1.1) | 2.1.1 | MIT | [Source / homepage](https://github.com/troygoode/node-require-directory) |
| [require-main-filename](https://www.npmjs.com/package/require-main-filename/v/2.0.0) | 2.0.0 | ISC | [Source / homepage](https://github.com/yargs/require-main-filename) |
| [rollup](https://www.npmjs.com/package/rollup/v/4.71.1) | 4.71.1 | MIT | [Source / homepage](https://github.com/rollup/rollup) |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.1.2) | 5.1.2 | MIT | [Source / homepage](https://github.com/feross/safe-buffer) |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.2.1) | 5.2.1 | MIT | [Source / homepage](https://github.com/feross/safe-buffer) |
| [safe-regex-test](https://www.npmjs.com/package/safe-regex-test/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/ljharb/safe-regex-test) |
| [safe-stable-stringify](https://www.npmjs.com/package/safe-stable-stringify/v/2.5.0) | 2.5.0 | MIT | [Source / homepage](https://github.com/BridgeAR/safe-stable-stringify) |
| [scheduler](https://www.npmjs.com/package/scheduler/v/0.28.0) | 0.28.0 | MIT | [Source / homepage](https://github.com/react/react) |
| [semver](https://www.npmjs.com/package/semver/v/6.3.2) | 6.3.2 | ISC | [Source / homepage](https://github.com/npm/node-semver) |
| [semver](https://www.npmjs.com/package/semver/v/7.8.6) | 7.8.6 | ISC | [Source / homepage](https://github.com/npm/node-semver) |
| [set-blocking](https://www.npmjs.com/package/set-blocking/v/2.0.0) | 2.0.0 | ISC | [Source / homepage](https://github.com/yargs/set-blocking) |
| [set-function-length](https://www.npmjs.com/package/set-function-length/v/1.2.2) | 1.2.2 | MIT | [Source / homepage](https://github.com/ljharb/set-function-length) |
| [sha.js](https://www.npmjs.com/package/sha.js/v/2.4.12) | 2.4.12 | (MIT AND BSD-3-Clause) | [Source / homepage](https://github.com/crypto-browserify/sha.js) |
| [socket.io-client](https://www.npmjs.com/package/socket.io-client/v/4.8.4) | 4.8.4 | MIT | [Source / homepage](https://github.com/socketio/socket.io) |
| [socket.io-parser](https://www.npmjs.com/package/socket.io-parser/v/4.2.8) | 4.2.8 | MIT | [Source / homepage](https://github.com/socketio/socket.io) |
| [sonic-boom](https://www.npmjs.com/package/sonic-boom/v/2.8.0) | 2.8.0 | MIT | [Source / homepage](https://github.com/pinojs/sonic-boom) |
| [source-map-js](https://www.npmjs.com/package/source-map-js/v/1.3.0) | 1.3.0 | BSD-3-Clause | [Source / homepage](https://github.com/7rulnik/source-map-js) |
| [split-on-first](https://www.npmjs.com/package/split-on-first/v/1.1.0) | 1.1.0 | MIT | [Source / homepage](https://github.com/sindresorhus/split-on-first) |
| [split2](https://www.npmjs.com/package/split2/v/4.2.0) | 4.2.0 | ISC | [Source / homepage](https://github.com/mcollina/split2) |
| [stream-shift](https://www.npmjs.com/package/stream-shift/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/mafintosh/stream-shift) |
| [strict-uri-encode](https://www.npmjs.com/package/strict-uri-encode/v/2.0.0) | 2.0.0 | MIT | [Source / homepage](https://github.com/kevva/strict-uri-encode) |
| [string-width](https://www.npmjs.com/package/string-width/v/4.2.3) | 4.2.3 | MIT | [Source / homepage](https://github.com/sindresorhus/string-width) |
| [string_decoder](https://www.npmjs.com/package/string_decoder/v/1.1.1) | 1.1.1 | MIT | [Source / homepage](https://github.com/nodejs/string_decoder) |
| [strip-ansi](https://www.npmjs.com/package/strip-ansi/v/6.0.1) | 6.0.1 | MIT | [Source / homepage](https://github.com/chalk/strip-ansi) |
| [superstruct](https://www.npmjs.com/package/superstruct/v/1.0.4) | 1.0.4 | MIT | [Source / homepage](https://github.com/ianstormtaylor/superstruct) |
| [thread-stream](https://www.npmjs.com/package/thread-stream/v/0.15.2) | 0.15.2 | MIT | [Source / homepage](https://github.com/mcollina/thread-stream) |
| [tinyglobby](https://www.npmjs.com/package/tinyglobby/v/0.2.17) | 0.2.17 | MIT | [Source / homepage](https://github.com/SuperchupuDev/tinyglobby) |
| [to-buffer](https://www.npmjs.com/package/to-buffer/v/1.2.2) | 1.2.2 | MIT | [Source / homepage](https://github.com/browserify/to-buffer) |
| [tr46](https://www.npmjs.com/package/tr46/v/0.0.3) | 0.0.3 | MIT | [Source / homepage](https://github.com/Sebmaster/tr46.js) |
| [tslib](https://www.npmjs.com/package/tslib/v/1.14.1) | 1.14.1 | 0BSD | [Source / homepage](https://github.com/Microsoft/tslib) |
| [tslib](https://www.npmjs.com/package/tslib/v/2.9.1) | 2.9.1 | 0BSD | [Source / homepage](https://github.com/Microsoft/tslib) |
| [typed-array-buffer](https://www.npmjs.com/package/typed-array-buffer/v/1.0.3) | 1.0.3 | MIT | [Source / homepage](https://github.com/inspect-js/typed-array-buffer) |
| [ufo](https://www.npmjs.com/package/ufo/v/1.6.4) | 1.6.4 | MIT | [Source / homepage](https://github.com/unjs/ufo) |
| [uint8arrays](https://www.npmjs.com/package/uint8arrays/v/3.1.0) | 3.1.0 | MIT | [Source / homepage](https://github.com/achingbrain/uint8arrays) |
| [uncrypto](https://www.npmjs.com/package/uncrypto/v/0.1.3) | 0.1.3 | MIT | [Source / homepage](https://github.com/unjs/uncrypto) |
| [undici-types](https://www.npmjs.com/package/undici-types/v/8.14.1) | 8.14.1 | MIT | [Source / homepage](https://github.com/nodejs/undici) |
| [unstorage](https://www.npmjs.com/package/unstorage/v/1.17.6) | 1.17.6 | MIT | [Source / homepage](https://github.com/unjs/unstorage) |
| [update-browserslist-db](https://www.npmjs.com/package/update-browserslist-db/v/1.4.1) | 1.4.1 | MIT | [Source / homepage](https://github.com/browserslist/update-db) |
| [use-sync-external-store](https://www.npmjs.com/package/use-sync-external-store/v/1.2.0) | 1.2.0 | MIT | [Source / homepage](https://github.com/facebook/react) |
| [use-sync-external-store](https://www.npmjs.com/package/use-sync-external-store/v/1.4.0) | 1.4.0 | MIT | [Source / homepage](https://github.com/facebook/react) |
| [utf-8-validate](https://www.npmjs.com/package/utf-8-validate/v/5.0.10) | 5.0.10 | MIT | [Source / homepage](https://github.com/websockets/utf-8-validate) |
| [util](https://www.npmjs.com/package/util/v/0.12.5) | 0.12.5 | MIT | [Source / homepage](https://github.com/browserify/node-util) |
| [util-deprecate](https://www.npmjs.com/package/util-deprecate/v/1.0.2) | 1.0.2 | MIT | [Source / homepage](https://github.com/TooTallNate/util-deprecate) |
| [uuid](https://www.npmjs.com/package/uuid/v/8.3.2) | 8.3.2 | MIT | [Source / homepage](https://github.com/uuidjs/uuid) |
| [uuid](https://www.npmjs.com/package/uuid/v/9.0.1) | 9.0.1 | MIT | [Source / homepage](https://github.com/uuidjs/uuid) |
| [valtio](https://www.npmjs.com/package/valtio/v/1.13.2) | 1.13.2 | MIT | [Source / homepage](https://github.com/pmndrs/valtio) |
| [viem](https://www.npmjs.com/package/viem/v/2.23.2) | 2.23.2 | MIT | [Source / homepage](https://github.com/wevm/viem) |
| [webextension-polyfill](https://www.npmjs.com/package/webextension-polyfill/v/0.10.0) | 0.10.0 | MPL-2.0 | [Source / homepage](https://github.com/mozilla/webextension-polyfill) |
| [webidl-conversions](https://www.npmjs.com/package/webidl-conversions/v/3.0.1) | 3.0.1 | BSD-2-Clause | [Source / homepage](https://github.com/jsdom/webidl-conversions) |
| [whatwg-url](https://www.npmjs.com/package/whatwg-url/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/jsdom/whatwg-url) |
| [which-module](https://www.npmjs.com/package/which-module/v/2.0.1) | 2.0.1 | ISC | [Source / homepage](https://github.com/nexdrew/which-module) |
| [which-typed-array](https://www.npmjs.com/package/which-typed-array/v/1.1.24) | 1.1.24 | MIT | [Source / homepage](https://github.com/inspect-js/which-typed-array) |
| [wrap-ansi](https://www.npmjs.com/package/wrap-ansi/v/6.2.0) | 6.2.0 | MIT | [Source / homepage](https://github.com/chalk/wrap-ansi) |
| [wrappy](https://www.npmjs.com/package/wrappy/v/1.0.2) | 1.0.2 | ISC | [Source / homepage](https://github.com/npm/wrappy) |
| [ws](https://www.npmjs.com/package/ws/v/7.5.16) | 7.5.16 | MIT | [Source / homepage](https://github.com/websockets/ws) |
| [ws](https://www.npmjs.com/package/ws/v/8.18.0) | 8.18.0 | MIT | [Source / homepage](https://github.com/websockets/ws) |
| [ws](https://www.npmjs.com/package/ws/v/8.23.1) | 8.23.1 | MIT | [Source / homepage](https://github.com/websockets/ws) |
| [xmlhttprequest-ssl](https://www.npmjs.com/package/xmlhttprequest-ssl/v/2.1.3) | 2.1.3 | MIT | [Source / homepage](https://github.com/mjwwit/node-XMLHttpRequest) |
| [xtend](https://www.npmjs.com/package/xtend/v/4.0.2) | 4.0.2 | MIT | [Source / homepage](https://github.com/Raynos/xtend) |
| [y18n](https://www.npmjs.com/package/y18n/v/4.0.3) | 4.0.3 | ISC | [Source / homepage](https://github.com/yargs/y18n) |
| [yallist](https://www.npmjs.com/package/yallist/v/3.1.1) | 3.1.1 | ISC | [Source / homepage](https://github.com/isaacs/yallist) |
| [yargs](https://www.npmjs.com/package/yargs/v/15.4.1) | 15.4.1 | MIT | [Source / homepage](https://github.com/yargs/yargs) |
| [yargs-parser](https://www.npmjs.com/package/yargs-parser/v/18.1.3) | 18.1.3 | ISC | [Source / homepage](https://github.com/yargs/yargs-parser) |
| [zod](https://www.npmjs.com/package/zod/v/3.22.4) | 3.22.4 | MIT | [Source / homepage](https://github.com/colinhacks/zod) |
| [zod](https://www.npmjs.com/package/zod/v/4.6.7) | 4.6.7 | MIT | [Source / homepage](https://github.com/colinhacks/zod) |
| [zustand](https://www.npmjs.com/package/zustand/v/5.0.0) | 5.0.0 | MIT | [Source / homepage](https://github.com/pmndrs/zustand) |
| [zustand](https://www.npmjs.com/package/zustand/v/5.0.3) | 5.0.3 | MIT | [Source / homepage](https://github.com/pmndrs/zustand) |

## MetaMask SDK license

The following text is the license supplied with @metamask/sdk 0.33.1, @metamask/sdk-communication-layer 0.33.1, and @metamask/sdk-install-modal-web 0.32.1. The MetaMask SDK is the copyright of ConsenSys Software Inc.

~~~text
Copyright ConsenSys Software Inc. 2022. All rights reserved.
 
You acknowledge and agree that ConsenSys Software Inc. (“ConsenSys”) (or ConsenSys’s licensors) own all legal right, title and interest in and to the work, software, application, source code, documentation and any other documents in this repository (collectively, the “Program”), including any intellectual property rights which subsist in the Program (whether those rights happen to be registered or not, and wherever in the world those rights may exist), whether in source code or any other form.
 
Subject to the limited license below, you may not (and you may not permit anyone else to) distribute, publish, copy, modify, merge, combine with another program, create derivative works of, reverse engineer, decompile or otherwise attempt to extract the source code of, the Program or any part thereof, except that you may contribute to this repository.
 
You are granted a non-exclusive, non-transferable, non-sublicensable license to distribute, publish, copy, modify, merge, combine with another program or create derivative works of the Program (such resulting program, collectively, the “Resulting Program”) solely for Non-Commercial Use as long as you:
 1. give prominent notice (“Notice”) with each copy of the Resulting Program that the Program is used in the Resulting Program and that the Program is the copyright of ConsenSys; and
 2. subject the Resulting Program and any distribution, publication, copy, modification, merger therewith, combination with another program or derivative works thereof to the same Notice requirement and Non-Commercial Use restriction set forth herein.
 
“Non-Commercial Use” means each use as described in clauses (1)-(3) below, as reasonably determined by ConsenSys in its sole discretion: 
 1. personal use for research, personal study, private entertainment, hobby projects or amateur pursuits, in each case without any anticipated commercial application;
 2. use by any charitable organization, educational institution, public research organization, public safety or health organization, environmental protection organization or government institution; or
 3. the number of monthly active users of the Resulting Program across all versions thereof and platforms globally do not exceed 10,000 at any time.
 
You will not use any trade mark, service mark, trade name, logo of ConsenSys or any other company or organization in a way that is likely or intended to cause confusion about the owner or authorized user of such marks, names or logos.
 
If you have any questions, comments or interest in pursuing any other use cases, please reach out to us at metamask.license@consensys.net.
~~~

## Trademarks

All product names, logos, and trademarks belong to their respective owners. This project is not affiliated with or endorsed by Base, Coinbase, or any other project or service named here.
