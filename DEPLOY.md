# Deploy your tip jar: a beginner's guide

You do not need to write any code. Use a computer with Google Chrome or another browser that supports wallet extensions. Start on the free **Base Sepolia** test network, where the money is only for practice. The website button names may change slightly over time.

**Keep your recovery phrase and private key secret.** No step below asks for either one. Sharing your public wallet address (the one starting with `0x`) is safe.

## 1. Get a wallet and free test ETH

1. Install [MetaMask](https://metamask.io/download/) or [Coinbase Wallet](https://www.coinbase.com/wallet) as a browser extension. MetaMask is straightforward to use with Remix.
2. Create a wallet and store its recovery phrase privately, offline. You can then use that same wallet to receive tips.
3. Copy your **public wallet address**. In MetaMask, click your account or network to find the copy option, depending on the version.
4. Switch your wallet to **Base Sepolia**.
   - If you do not see it, open [Chainlist for Base Sepolia](https://chainlist.org/chain/84532) and choose **Add to wallet** or **Connect Wallet**.
   - In MetaMask, you may also need to enable **Show test networks** in the network menu or settings.
   - Base Sepolia and Ethereum Sepolia are different networks. Choose **Base Sepolia**.
5. Get free test ETH from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/products/faucet), or choose another faucet listed by [Base](https://docs.base.org/get-started/get-funds). Select **Base Sepolia** and enter your public wallet address. Some faucets require signing in or have other limits.
6. Optional: get free test USDC from [Circle's faucet](https://faucet.circle.com/) by selecting **Base Sepolia**. You still need test ETH to pay network fees.

## 2. Deploy the contract with Remix

1. Open [contracts/TipJar.sol](contracts/TipJar.sol) on GitHub and use the **Copy raw file** button to copy the whole file.
2. Open [Remix](https://remix.ethereum.org/). In the **File Explorer** at the top left, create a new file named `TipJar.sol`. Paste the copied code and save it.
3. Click the **Solidity Compiler** icon in the left sidebar. Choose compiler version **0.8.28** (or another 0.8 version that is at least 0.8.24), then click **Compile TipJar.sol**. Wait for the green check mark.
4. Click the **Deploy & Run transactions** icon in the left sidebar.
5. Under **Environment**, choose **Browser Extension** and then your wallet. In some Remix versions this is called **Injected Provider - MetaMask**. Approve the connection in your wallet. Do not choose **Remix VM**, which is only a simulation.
6. Check that Remix shows **84532** as the network number. Your wallet must still be on Base Sepolia. Check that **Account** is the wallet where you want to receive tips. You cannot change the recipient after deployment.
7. Under **Contract**, choose **TipJar**. Leave **Value** at **0**.
8. Paste this Base Sepolia **USDC** address into the box beside the **Deploy** button:

   ```text
   0x036CbD53842c5426634e7929541eC2318f3dCF7e
   ```

9. Click **Deploy**, review the network and fee in your wallet, and confirm. Wait a few seconds until the new contract appears under **Deployed Contracts**.

## 3. Copy your contract address

Under **Deployed Contracts**, find the new **TipJar** entry and click the **copy** icon beside it. Save this address somewhere, such as a notes app.

This new address is different from the USDC address you pasted in step 2. You can check it by pasting it into [Base Sepolia Basescan](https://sepolia.basescan.org/).

## 4. Publish the website

The live website for this project is hosted on **Netlify**: [shiny-snickerdoodle-0a833a.netlify.app](https://shiny-snickerdoodle-0a833a.netlify.app). Vercel is described below as an alternative.

### Netlify (used by this project)

1. Go to [Netlify](https://app.netlify.com/signup) and choose **Sign up with GitHub**.
2. Choose **Add new project** (or **Add new site**), then **Import an existing project**, then **GitHub**. Select `dolbach/base-tip-jar`, or your own copy of this repository. If it is not listed, choose **Configure Netlify on GitHub** and allow access to that repository only.
3. Use these build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

   Leave the base directory as the root of the repository.
4. Choose **Add environment variables** and add these two settings:

   | Name | Value |
   | --- | --- |
   | `VITE_TIPJAR_ADDRESS` | The **TipJar contract address** you copied in step 3 |
   | `VITE_CHAIN` | `baseSepolia` |

   Enter the values without spaces or quotation marks. These are public settings, so you do not need to mark them as secret.
5. Click **Deploy**. When Netlify finishes, open the website link it provides (ending in `.netlify.app`). The page should show **Base Sepolia** and a test-network banner.
6. If you change an environment variable later, change it in the Netlify project's environment variable settings and deploy the site again. New values only take effect after a new build.

### Alternative: Vercel

1. Go to [Vercel](https://vercel.com/) and sign in with GitHub. For personal use, the free Hobby plan is suitable.
2. Choose **Add New → Project**, then **Import** the repository `dolbach/base-tip-jar`. If it is not listed, allow Vercel to access that repository on GitHub.
3. Keep the default settings: **Framework Preset: Vite**, **Build Command: `npm run build`**, and **Output Directory: `dist`**. Leave the root directory as the root of the repository.
4. Expand **Environment Variables** and add these two settings:

   | Name | Value |
   | --- | --- |
   | `VITE_TIPJAR_ADDRESS` | The **TipJar contract address** you copied in step 3 |
   | `VITE_CHAIN` | `baseSepolia` |

   Enter the values without quotation marks.

5. Click **Deploy**. When Vercel finishes, open the website link it provides. The page should show **Base Sepolia** and a test-network banner.

## 5. Send a test tip

1. Open your website and connect your wallet. If the page asks you to switch networks, click **Switch to Base Sepolia**.
2. Choose **ETH**, enter `0.0001`, write a short message, and click **Send**.
3. Confirm in your wallet. After confirmation, your message should appear on the **Tip wall**. Use **View tip on Basescan** to see the transaction.
4. To test USDC, get test USDC from step 1, choose **USDC**, enter `1`, and send it. Confirm **two** transactions: first the approval, then the actual tip.

If you tip yourself, the wallet sends the test funds back to you and still pays a small test network fee. The message will still appear on the wall.

## 6. Optional: move to Base mainnet later (not used by this project)

**This section is optional reference information and is not used by this project.** This project is a testnet-only educational demo and remains on Base Sepolia. The contract has not been independently audited.

Base mainnet uses **real money**. Only do this when you are ready. Tips are permanent and cannot be reversed by the website.

1. Add some real ETH on **Base mainnet** to your wallet and switch the wallet to **Base**. If Base is missing, add it through [Chainlist](https://chainlist.org/chain/8453).
2. Repeat step 2 with the wallet that should receive your tips, but paste the **Base mainnet USDC** address:

   ```text
   0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
   ```

3. Copy the **new** TipJar contract address.
4. Open your hosting project's environment variable settings. On Netlify, these are in the project's configuration. On Vercel, open **Settings → Environment Variables**. Update both values for **Production**:
   - `VITE_TIPJAR_ADDRESS`: your new mainnet TipJar address.
   - `VITE_CHAIN`: `base`.
5. Save and start a new deployment. On Netlify, open **Deploys** and trigger a new deploy. On Vercel, open **Deployments**, open the menu for the latest deployment, and choose **Redeploy**. Changing environment variables only takes effect after a new deployment.
6. Open the website and check that it shows **Base**. The mainnet tip wall starts empty; test tips remain on Base Sepolia.

## Quick fixes

- **The page says the tip jar is not set up or cannot read the contract:** check that `VITE_TIPJAR_ADDRESS` is your TipJar address, not the USDC address, and that `VITE_CHAIN` matches the deployment network. Redeploy the website on Netlify (or Vercel if you use it).
- **Not enough funds:** check that your wallet has ETH on the same network as the website.
- **USDC approval succeeded but the tip did not:** try sending the same USDC amount again. If the previous approval is still sufficient, the page skips the approval step.
- **No wallet on a phone:** open the website inside your wallet app's built-in browser.
