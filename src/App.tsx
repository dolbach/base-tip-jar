import { useRef, useState, type FormEvent } from "react";
import {
  useAccount, useBalance, useConnect, useDisconnect, usePublicClient,
  useReadContract, useSwitchChain,
} from "wagmi";
import { getAccount, writeContract } from "wagmi/actions";
import { BaseError, ContractFunctionRevertedError, erc20Abi, formatUnits, zeroAddress, type Hash } from "viem";
import { tipJarAbi } from "./abi";
import { DATA_SUFFIX } from "./attribution";
import {
  chain, configError, explorer, isMainnet, networkName, tipJarAddress,
  usdcAddress, wagmiConfig,
} from "./config";
import { MAX_MESSAGE_BYTES, messageBytes, parseAmount, shortAddress, type Token } from "./validation";

type Feedback = {
  kind: "progress" | "success" | "error";
  text: string;
  approval?: Hash;
  transaction?: Hash;
};

class FriendlyError extends Error {}

function friendlyError(error: unknown): string {
  const names: string[] = [];
  const messages: string[] = [];
  let current: unknown = error;
  for (let i = 0; current && typeof current === "object" && i < 12; i++) {
    const e = current as { name?: string; shortMessage?: string; message?: string; code?: number; cause?: unknown };
    if (typeof e.name === "string") names.push(e.name);
    if (typeof e.shortMessage === "string") messages.push(e.shortMessage);
    if (typeof e.message === "string") messages.push(e.message);
    if (e.code === 4001) names.push("UserRejectedRequestError");
    current = e.cause;
  }
  const all = messages.join(" ");
  if (names.includes("UserRejectedRequestError") || /user rejected|user denied/i.test(all)) {
    return "You cancelled the request in your wallet.";
  }
  if (error instanceof BaseError) {
    const reverted = error.walk((e) => e instanceof ContractFunctionRevertedError);
    if (reverted instanceof ContractFunctionRevertedError) {
      switch (reverted.data?.errorName) {
        case "MessageTooLong": return "Your message is too long. Shorten it to 140 bytes or fewer.";
        case "ZeroAmount": return "Enter an amount greater than zero.";
        case "EthTransferFailed": return "The recipient could not receive this ETH. No tip was recorded.";
        case "UsdcTransferFailed": return "The USDC transfer failed. No tip was recorded.";
        case "ReentrantCall": return "Another transfer was in progress. Please try again.";
      }
    }
  }
  if (error instanceof FriendlyError) return error.message;
  if (/insufficient funds/i.test(all)) {
    return "Your wallet does not have enough ETH for this amount and the network fee.";
  }
  if (names.some((n) => n === "ProviderNotFoundError" || n === "ConnectorNotFoundError")) {
    return "No browser wallet was found. Install MetaMask or connect with Coinbase Wallet.";
  }
  if (/transfer amount exceeds balance|insufficient balance/i.test(all)) {
    return "Your wallet does not have enough funds for this tip.";
  }
  return "Something went wrong. Check your wallet and connection, then try again.";
}

function timeAgo(timestamp: bigint): string {
  const seconds = Math.max(0, Math.floor(Date.now() / 1000) - Number(timestamp));
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + " min ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " hr ago";
  if (seconds < 7 * 86400) {
    const days = Math.floor(seconds / 86400);
    return days + (days === 1 ? " day ago" : " days ago");
  }
  return new Date(Number(timestamp) * 1000).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

function compactBalance(value: bigint, decimals: number): string {
  const [whole, fraction = ""] = formatUnits(value, decimals).split(".");
  const shown = fraction.slice(0, 6).replace(/0+$/, "");
  if (whole === "0" && !shown && value > 0n) return "<0.000001";
  return shown ? whole + "." + shown : whole;
}

function Heart({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-8.5-5.3-8.5-11.1A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 8.5 3.3C20.5 15.7 12 21 12 21Z" />
    </svg>
  );
}

function TokenIcon({ token }: { token: Token }) {
  return token === "ETH" ? (
    <span className="token-icon eth" aria-hidden="true">
      <svg width="16" height="23" viewBox="0 0 16 24" fill="currentColor">
        <path d="M8 0 0 12.5 8 17l8-4.5L8 0Z" />
        <path d="m0 14 8 10 8-10-8 4.5L0 14Z" opacity=".65" />
      </svg>
    </span>
  ) : <span className="token-icon usdc" aria-hidden="true">$</span>;
}

const presets: Record<Token, string[]> = {
  ETH: ["0.0001", "0.0005", "0.001"],
  USDC: ["1", "5", "10"],
};

export default function App() {
  const { address, isConnected, chainId } = useAccount();
  const { connectors, connectAsync, isPending: connecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChainAsync, isPending: switching } = useSwitchChain();
  const publicClient = usePublicClient({ config: wagmiConfig, chainId: chain.id });

  const [token, setToken] = useState<Token>("ETH");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const submitting = useRef(false);

  const owner = useReadContract({
    address: tipJarAddress, abi: tipJarAbi, functionName: "owner",
    chainId: chain.id, query: { enabled: !!tipJarAddress },
  });
  const contractUsdc = useReadContract({
    address: tipJarAddress, abi: tipJarAbi, functionName: "usdc",
    chainId: chain.id, query: { enabled: !!tipJarAddress },
  });
  const wall = useReadContract({
    address: tipJarAddress, abi: tipJarAbi, functionName: "getRecentTips",
    args: [20n], chainId: chain.id,
    query: { enabled: !!tipJarAddress, refetchInterval: 15000 },
  });
  const count = useReadContract({
    address: tipJarAddress, abi: tipJarAbi, functionName: "getTipCount",
    chainId: chain.id, query: { enabled: !!tipJarAddress, refetchInterval: 15000 },
  });
  const ethBalance = useBalance({
    address, chainId: chain.id,
    query: { enabled: !!address, refetchInterval: 15000 },
  });
  const usdcBalance = useReadContract({
    address: usdcAddress, abi: erc20Abi, functionName: "balanceOf",
    args: address ? [address] : undefined, chainId: chain.id,
    query: { enabled: !!address, refetchInterval: 15000 },
  });
  const allowance = useReadContract({
    address: usdcAddress, abi: erc20Abi, functionName: "allowance",
    args: address && tipJarAddress ? [address, tipJarAddress] : undefined,
    chainId: chain.id, query: { enabled: !!address && !!tipJarAddress },
  });

  const wrongNetwork = isConnected && chainId !== chain.id;
  const parsed = parseAmount(amount, token);
  const bytes = messageBytes(message);
  const messageTooLong = bytes > MAX_MESSAGE_BYTES;
  const usdcMismatch = !!contractUsdc.data && contractUsdc.data.toLowerCase() !== usdcAddress.toLowerCase();
  const contractReady = !!tipJarAddress && !!owner.data && !!contractUsdc.data &&
    !owner.isError && !contractUsdc.isError && !usdcMismatch;
  const locked = busy || connecting || switching;

  // EIP-6963 discovers installed wallets; show only injected and Coinbase connectors.
  const injectedConnectors = connectors.filter((c) => c.type === "injected");
  const discovered = injectedConnectors.filter((c) => c.id !== "injected");
  const browserConnectors = discovered.length ? discovered : injectedConnectors;
  const coinbaseConnectors = connectors.filter((c) => c.type === "coinbaseWallet");
  const walletOptions = [...browserConnectors, ...coinbaseConnectors];

  function refresh() {
    void wall.refetch();
    void count.refetch();
    if (address) {
      void ethBalance.refetch();
      void usdcBalance.refetch();
      void allowance.refetch();
    }
  }

  async function connect(connector: (typeof connectors)[number]) {
    setFeedback(null);
    try {
      await connectAsync({ connector });
    } catch (error) {
      setFeedback({ kind: "error", text: friendlyError(error) });
    }
  }

  async function switchNetwork() {
    setFeedback(null);
    try {
      await switchChainAsync({ chainId: chain.id });
    } catch (error) {
      setFeedback({ kind: "error", text: friendlyError(error) });
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (submitting.current || !tipJarAddress || !publicClient || !address || !contractReady) return;
    if (parsed.amount === null || messageTooLong || wrongNetwork) return;

    const value = parsed.amount;
    const note = message.trim();
    const sender = address;
    let approval: Hash | undefined;
    let transaction: Hash | undefined;
    let approvalConfirmed = false;
    submitting.current = true;
    setBusy(true);

    const ensureWallet = () => {
      const current = getAccount(wagmiConfig);
      if (!current.address || current.address.toLowerCase() !== sender.toLowerCase()) {
        throw new FriendlyError("Your connected wallet changed. Please start the tip again.");
      }
      if (current.chainId !== chain.id) {
        throw new FriendlyError("Switch your wallet to " + networkName + " before sending a tip.");
      }
    };

    const confirm = async (hash: Hash, stage: "approval" | "tip") => {
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      if (receipt.status !== "success") {
        throw new FriendlyError(
          stage === "approval"
            ? "The USDC approval failed. No tip was sent."
            : "The tip transaction failed on the network. No tip was recorded."
        );
      }
    };

    try {
      ensureWallet();
      setFeedback({ kind: "progress", text: "Checking your tip…" });

      if (token === "USDC") {
        const balance = await publicClient.readContract({
          address: usdcAddress, abi: erc20Abi, functionName: "balanceOf", args: [sender],
        });
        if (balance < value) throw new FriendlyError("Your wallet does not have enough USDC on " + networkName + ".");

        const currentAllowance = await publicClient.readContract({
          address: usdcAddress, abi: erc20Abi, functionName: "allowance",
          args: [sender, tipJarAddress],
        });

        if (currentAllowance < value) {
          ensureWallet();
          setFeedback({ kind: "progress", text: "Step 1 of 2: Approve exactly this amount of USDC in your wallet." });
          approval = await writeContract(wagmiConfig, {
            dataSuffix: DATA_SUFFIX,
            address: usdcAddress, abi: erc20Abi, functionName: "approve",
            args: [tipJarAddress, value], chainId: chain.id, account: sender,
          });
          setFeedback({ kind: "progress", text: "Step 1 of 2: Waiting for the USDC approval to confirm…", approval });
          await confirm(approval, "approval");
          approvalConfirmed = true;
        }

        ensureWallet();
        await publicClient.simulateContract({
          address: tipJarAddress, abi: tipJarAbi, functionName: "tipUSDC",
          args: [value, note], account: sender,
        });
        ensureWallet();
        setFeedback({
          kind: "progress",
          text: approval ? "Step 2 of 2: Confirm the USDC tip in your wallet." : "Confirm the USDC tip in your wallet.",
          approval,
        });
        transaction = await writeContract(wagmiConfig, {
          dataSuffix: DATA_SUFFIX,
          address: tipJarAddress, abi: tipJarAbi, functionName: "tipUSDC",
          args: [value, note], chainId: chain.id, account: sender,
        });
      } else {
        await publicClient.simulateContract({
          address: tipJarAddress, abi: tipJarAbi, functionName: "tipETH",
          args: [note], value, account: sender,
        });
        ensureWallet();
        setFeedback({ kind: "progress", text: "Confirm the ETH tip in your wallet." });
        transaction = await writeContract(wagmiConfig, {
          dataSuffix: DATA_SUFFIX,
          address: tipJarAddress, abi: tipJarAbi, functionName: "tipETH",
          args: [note], value, chainId: chain.id, account: sender,
        });
      }

      setFeedback({ kind: "progress", text: "Waiting for your tip to confirm on " + networkName + "…", approval, transaction });
      await confirm(transaction, "tip");
      setFeedback({ kind: "success", text: "Thank you! Your tip has been sent to Shadab.", approval, transaction });
      setAmount("");
      setMessage("");
    } catch (error) {
      let text = friendlyError(error);
      if (approvalConfirmed) {
        text += " Your USDC approval was confirmed, but no tip was sent. You can retry without approving again for the same amount.";
      }
      if (transaction && !(error instanceof FriendlyError)) {
        text = "We could not confirm the transaction status. Open the transaction on Basescan to check it before sending another tip.";
      } else if (approval && !approvalConfirmed && !(error instanceof FriendlyError)) {
        text = "We could not confirm the approval status. Check the approval on Basescan before trying again.";
      }
      setFeedback({ kind: "error", text, approval, transaction });
    } finally {
      submitting.current = false;
      setBusy(false);
      refresh();
    }
  }

  const needsApproval = token === "USDC" && parsed.amount !== null &&
    (allowance.data === undefined || allowance.data < parsed.amount);
  const selectedBalance = token === "ETH" ? ethBalance.data?.value : usdcBalance.data;

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#" aria-label="Tip Shadab home">
            <span className="brand-mark"><Heart size={18} /></span>
            Tip Shadab
          </a>
          <div className="top-actions">
            <span className={"network " + (isMainnet ? "" : "testnet")}>
              <span className="dot" />{networkName}
            </span>
            {isConnected && address && (
              <div className="wallet-status">
                <a className="wallet-address" href={explorer + "/address/" + address} target="_blank" rel="noreferrer">
                  {shortAddress(address)}
                </a>
                <button className="disconnect" onClick={() => disconnect()} disabled={busy}>Disconnect</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container">
        {!isMainnet && (
          <div className="test-banner">You are viewing the Base Sepolia test network. Tips here use test funds with no real value.</div>
        )}

        <section className="hero">
          <div className="profile" aria-hidden="true">S</div>
          <h1>Tip Shadab</h1>
          <p>Shadab explains crypto in plain language.</p>
        </section>

        {configError && <div className="notice" role="status">{configError}</div>}
        {!!tipJarAddress && (owner.isError || contractUsdc.isError) && (
          <div className="notice error" role="alert">
            Could not read the tip jar contract on {networkName}. The address or network setting may be incorrect, or the network may be unavailable.
            <button className="text-button" onClick={() => { void owner.refetch(); void contractUsdc.refetch(); refresh(); }}>Try again</button>
          </div>
        )}
        {usdcMismatch && (
          <div className="notice error" role="alert">
            This contract was deployed with a different USDC address. The site owner needs to check the contract and network settings.
          </div>
        )}
        {wrongNetwork && (
          <div className="notice wrong-network" role="alert">
            <span>Your wallet is connected to a different network. Switch to {networkName} to send a tip.</span>
            <button className="button primary small" onClick={switchNetwork} disabled={locked}>
              {switching ? "Switching…" : "Switch to " + networkName}
            </button>
          </div>
        )}

        <div className="layout">
          <section className="card tip-card" aria-labelledby="send-heading">
            <h2 id="send-heading">Send a tip</h2>
            <p className="muted intro">Choose an amount and leave an optional message.</p>

            <form onSubmit={submit}>
              <fieldset disabled={busy}>
                <legend>Choose a token</legend>
                <div className="tokens">
                  {(["ETH", "USDC"] as const).map((item) => (
                    <button
                      type="button" key={item}
                      className={"token-choice " + (token === item ? "selected" : "")}
                      aria-pressed={token === item}
                      onClick={() => { if (token !== item) { setToken(item); setAmount(""); } }}
                    >
                      <TokenIcon token={item} />
                      <span>{item}</span>
                      <span className="radio" />
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="label-row">
                <label htmlFor="amount">Amount</label>
                {isConnected && (
                  <span className="field-note">
                    Balance: {selectedBalance === undefined ? "—" : compactBalance(selectedBalance, token === "ETH" ? 18 : 6)} {token}
                  </span>
                )}
              </div>
              <div className={"amount-input " + (parsed.error ? "invalid" : "")}>
                <input
                  id="amount" type="text" inputMode="decimal" autoComplete="off"
                  placeholder="0.00" value={amount} disabled={busy}
                  onChange={(e) => setAmount(e.target.value)}
                  aria-invalid={!!parsed.error}
                  aria-describedby={parsed.error ? "amount-error" : undefined}
                />
                <span>{token}</span>
              </div>
              {parsed.error && <p id="amount-error" className="field-error">{parsed.error}</p>}

              <div className="presets">
                {presets[token].map((preset) => (
                  <button type="button" key={preset} disabled={busy}
                    className={amount === preset ? "active" : ""}
                    onClick={() => setAmount(preset)}>
                    {preset} {token}
                  </button>
                ))}
              </div>

              <div className="label-row">
                <label htmlFor="message">Message <span className="optional">(optional)</span></label>
                <span id="message-count" className={"field-note " + (messageTooLong ? "over" : "")}>
                  {bytes}/{MAX_MESSAGE_BYTES} bytes
                </span>
              </div>
              <textarea
                id="message" rows={3} value={message} disabled={busy}
                placeholder="Say a little something…"
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={messageTooLong}
                aria-describedby="message-help message-count"
              />
              <p id="message-help" className={messageTooLong ? "field-error" : "help"}>
                {messageTooLong ? "Please shorten your message to 140 bytes or fewer. " : ""}
                Messages are public and permanent on the blockchain. Emoji and some characters use more than one byte.
              </p>

              {token === "USDC" && (
                <div className="usdc-info">
                  {needsApproval || parsed.amount === null
                    ? "USDC tips usually need two wallet confirmations: first approve the exact amount, then send the tip."
                    : "USDC is already approved. You only need to confirm the tip."}
                </div>
              )}

              {!isConnected ? (
                <div className="connect-section">
                  <p>Connect a wallet to continue</p>
                  {walletOptions.map((connector) => (
                    <button type="button" key={connector.uid}
                      className={"button " + (connector.type === "coinbaseWallet" ? "secondary" : "primary")}
                      disabled={locked}
                      onClick={() => void connect(connector)}>
                      {connector.type === "coinbaseWallet"
                        ? "Connect Coinbase Wallet"
                        : connector.id === "injected"
                          ? "Connect browser wallet (MetaMask)"
                          : "Connect " + connector.name}
                    </button>
                  ))}
                  {connecting && <p role="status">Waiting for your wallet…</p>}
                </div>
              ) : wrongNetwork ? (
                <button type="button" className="button primary full" onClick={switchNetwork} disabled={locked}>
                  {switching ? "Switching…" : "Switch to " + networkName}
                </button>
              ) : (
                <button type="submit" className="button primary full"
                  disabled={locked || !contractReady || parsed.amount === null || messageTooLong}>
                  {busy ? "Processing tip…" : !contractReady
                    ? (tipJarAddress && owner.isLoading ? "Loading contract…" : "Tip jar unavailable")
                    : parsed.amount !== null && !messageTooLong
                      ? (needsApproval ? "Approve and send " : "Send ") + formatUnits(parsed.amount, token === "ETH" ? 18 : 6) + " " + token
                      : "Send tip"}
                </button>
              )}

              {feedback && (
                <div className={"feedback " + feedback.kind} role={feedback.kind === "error" ? "alert" : "status"} aria-live="polite">
                  <p>{feedback.text}</p>
                  {(feedback.approval || feedback.transaction) && (
                    <div className="tx-links">
                      {feedback.approval && <a href={explorer + "/tx/" + feedback.approval} target="_blank" rel="noreferrer">View approval on Basescan ↗</a>}
                      {feedback.transaction && <a href={explorer + "/tx/" + feedback.transaction} target="_blank" rel="noreferrer">View tip on Basescan ↗</a>}
                    </div>
                  )}
                </div>
              )}
            </form>

            <p className="direct-note">Tips go directly to Shadab's wallet. Your wallet will show the network fee before you confirm.</p>
          </section>

          <section className="card wall-card" aria-labelledby="wall-heading">
            <div className="wall-header">
              <div>
                <h2 id="wall-heading">Tip wall</h2>
                <p className="muted intro">
                  {count.data !== undefined
                    ? count.data.toString() + (count.data === 1n ? " tip received" : " tips received") + (count.data > 20n ? " · showing the latest 20" : "")
                    : "Recent tips and messages"}
                </p>
              </div>
              {tipJarAddress && (
                <button className="refresh" onClick={refresh} disabled={wall.isFetching} aria-label="Refresh tips">
                  Refresh
                </button>
              )}
            </div>

            {!tipJarAddress ? (
              <div className="empty">
                <div className="empty-icon"><Heart size={27} /></div>
                <h3>The tip wall will appear here</h3>
                <p>Once the tip jar is set up, you can see recent tips and messages.</p>
              </div>
            ) : wall.isError ? (
              <div className="empty" role="alert">
                <h3>Could not load tips</h3>
                <p>The network did not respond as expected. Please try again.</p>
                <button className="button secondary small" onClick={refresh}>Try again</button>
              </div>
            ) : wall.isPending ? (
              <div className="empty" role="status"><div className="spinner" /><p>Loading tips…</p></div>
            ) : wall.data.length === 0 ? (
              <div className="empty">
                <div className="empty-icon"><Heart size={27} /></div>
                <h3>No tips yet</h3>
                <p>Be the first to send a tip and leave a message.</p>
              </div>
            ) : (
              <ul className="tips">
                {wall.data.map((tip, index) => {
                  const isEth = tip.token === zeroAddress;
                  const symbol: Token = isEth ? "ETH" : "USDC";
                  return (
                    <li key={count.data !== undefined ? (count.data - BigInt(index)).toString() + "-" + tip.from : index}>
                      <div className="tip-top">
                        <span className="sender-avatar" aria-hidden="true">{tip.from.slice(2, 4).toUpperCase()}</span>
                        <a className="sender" href={explorer + "/address/" + tip.from} target="_blank" rel="noreferrer" title={tip.from}>
                          {shortAddress(tip.from)}
                        </a>
                        <span className="tip-amount">
                          {formatUnits(tip.amount, isEth ? 18 : 6)} <span>{symbol}</span>
                        </span>
                      </div>
                      <p className={"tip-message " + (tip.message ? "" : "no-message")}>
                        {tip.message || "Sent a tip without a message."}
                      </p>
                      <time dateTime={new Date(Number(tip.timestamp) * 1000).toISOString()}
                        title={new Date(Number(tip.timestamp) * 1000).toLocaleString("en-US")}>
                        {timeAgo(tip.timestamp)}
                      </time>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <footer>
          <span>Built on {networkName}</span>
          {tipJarAddress && (
            <a href={explorer + "/address/" + tipJarAddress} target="_blank" rel="noreferrer">
              View contract {shortAddress(tipJarAddress)} ↗
            </a>
          )}
        </footer>
      </main>
    </div>
  );
}
