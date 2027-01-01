// Checks ERC-8021 attribution without sending any blockchain transaction.
// Pass --simulate to also run read-only eth_call simulations on Base Sepolia.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Attribution } from "ox/erc8021";
import { concat, custom, decodeFunctionData, encodeFunctionData, erc20Abi, hexToString } from "viem";
import { createConfig } from "wagmi";
import { connect, writeContract } from "wagmi/actions";
import { baseSepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors";
import typescript from "typescript";

const tipJar = "0x2ACe634E14c016ef40D70880467A6BE94F26e0c4";
const usdc = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
const sender = "0x1111111111111111111111111111111111111111";
const marker = "8021".repeat(8);
const value = 100000000000000n;

async function loadAttribution(source, env) {
  const replaced = source
    .replaceAll("import.meta.env", JSON.stringify(env))
    .replace('"ox/erc8021"', JSON.stringify(import.meta.resolve("ox/erc8021")));
  const js = typescript.transpileModule(replaced, {
    compilerOptions: { module: typescript.ModuleKind.ESNext, target: typescript.ScriptTarget.ES2022 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}

const source = readFileSync(new URL("../src/attribution.ts", import.meta.url), "utf8");
const { BUILDER_CODE, DATA_SUFFIX } = await loadAttribution(source, {});
assert.equal(BUILDER_CODE, "bc_ku6i1i11");
assert.equal((await loadAttribution(source, { VITE_BUILDER_CODE: "  " })).BUILDER_CODE, BUILDER_CODE);
const overridden = await loadAttribution(source, { VITE_BUILDER_CODE: "bc_override" });
assert.deepEqual(Attribution.fromData(overridden.DATA_SUFFIX).codes, ["bc_override"]);

const abiSource = readFileSync(new URL("../src/abi.ts", import.meta.url), "utf8");
const abiJs = typescript.transpileModule(abiSource, {
  compilerOptions: { module: typescript.ModuleKind.ESNext, target: typescript.ScriptTarget.ES2022 },
}).outputText;
const { tipJarAbi } = await import("data:text/javascript;base64," + Buffer.from(abiJs).toString("base64"));

// Make sure every write in the app, including future ones, includes the shared suffix.
const app = typescript.createSourceFile(
  "App.tsx",
  readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8"),
  typescript.ScriptTarget.Latest,
  true,
  typescript.ScriptKind.TSX,
);
const appWrites = [];
function visit(node) {
  if (typescript.isCallExpression(node)) {
    const name = node.expression.getText(app);
    if (["writeContract", "writeContractAsync", "sendTransaction", "sendTransactionAsync", "sendCalls", "sendCallsAsync", "deployContract"].includes(name)) {
      const params = node.arguments.find(typescript.isObjectLiteralExpression);
      assert.ok(params, name + " must use an object of parameters");
      const suffix = params.properties.find((p) => p.name?.getText(app) === "dataSuffix");
      assert.equal(suffix?.initializer?.getText(app), "DATA_SUFFIX", name + " is missing the Builder Code");
      const fn = params.properties.find((p) => p.name?.getText(app) === "functionName");
      appWrites.push(fn?.initializer?.text);
    }
  }
  typescript.forEachChild(node, visit);
}
visit(app);
assert.deepEqual(appWrites.sort(), ["approve", "tipETH", "tipUSDC"]);

// Capture what wagmi would hand to a connected browser wallet. Nothing is broadcast.
const captured = [];
const provider = {
  on() {},
  removeListener() {},
  async request({ method, params }) {
    if (method === "eth_chainId") return "0x" + baseSepolia.id.toString(16);
    if (method === "eth_accounts" || method === "eth_requestAccounts") return [sender];
    if (method === "eth_sendTransaction" || method === "wallet_sendTransaction") {
      captured.push(params[0]);
      return "0x" + "11".repeat(32);
    }
    throw new Error("Unexpected wallet request: " + method);
  },
};
globalThis.window = { ethereum: provider, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; } };

const config = createConfig({
  chains: [baseSepolia],
  connectors: [injected({ target: { id: "test", name: "Test wallet", provider } })],
  transports: { [baseSepolia.id]: custom(provider) },
  multiInjectedProviderDiscovery: false,
});
await connect(config, { connector: config.connectors[0] });
const calls = [
  { address: tipJar, abi: tipJarAbi, functionName: "tipETH", args: ["Hello, Base!"], value },
  { address: usdc, abi: erc20Abi, functionName: "approve", args: [tipJar, 1000000n] },
  { address: tipJar, abi: tipJarAbi, functionName: "tipUSDC", args: [1000000n, "Hello, Base!"] },
];

const encoded = new Map();
for (const call of calls) {
  const base = encodeFunctionData(call);
  const expected = concat([base, DATA_SUFFIX]);
  await writeContract(config, { ...call, chainId: baseSepolia.id, account: sender, dataSuffix: DATA_SUFFIX });
  const tx = captured.at(-1);
  assert.equal(tx.to.toLowerCase(), call.address.toLowerCase());
  assert.equal(tx.data, expected);
  assert.ok(tx.data.startsWith(base));
  assert.equal(tx.data.slice(-32), marker);
  assert.equal(marker.length / 2, 16);
  const codeHex = Buffer.from(BUILDER_CODE, "ascii").toString("hex");
  assert.ok(tx.data.includes(codeHex));
  const suffix = "0x" + tx.data.slice(base.length);
  assert.equal(hexToString(suffix.slice(0, 2 + codeHex.length)), BUILDER_CODE);
  assert.deepEqual(Attribution.fromData(tx.data).codes, [BUILDER_CODE]);
  const decoded = decodeFunctionData({ abi: call.abi, data: base });
  assert.equal(decoded.functionName, call.functionName);
  assert.deepEqual([...decoded.args], [...call.args]);
  encoded.set(call.functionName, tx);
  console.log("PASS " + call.functionName + ": " + tx.data);
}
assert.equal(captured.length, calls.length);
assert.equal(BigInt(encoded.get("tipETH").value), value);
console.log("Decoded Builder Code: " + BUILDER_CODE);

if (process.argv.includes("--simulate")) {
  let id = 0;
  async function rpc(method, params) {
    const response = await fetch("https://sepolia.base.org", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
    });
    if (!response.ok) throw new Error("RPC HTTP error: " + response.status);
    const body = await response.json();
    if (body.error) throw new Error(method + ": " + JSON.stringify(body.error));
    return body.result;
  }
  assert.equal(Number(await rpc("eth_chainId", [])), baseSepolia.id);
  for (const name of ["tipETH", "approve"]) {
    const tx = encoded.get(name);
    const request = { from: sender, to: tx.to, data: tx.data };
    if (tx.value) request.value = tx.value;
    const result = await rpc("eth_call", [request, "latest"]);
    console.log("Base Sepolia eth_call " + name + " with suffix succeeded: " + result);
  }
}
process.exit(0);
