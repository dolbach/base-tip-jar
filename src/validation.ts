import { parseUnits } from "viem";

export type Token = "ETH" | "USDC";
export const MAX_MESSAGE_BYTES = 140;

export function messageBytes(message: string): number {
  return new TextEncoder().encode(message).length;
}

export function parseAmount(value: string, token: Token): { amount: bigint | null; error: string } {
  const text = value.trim();
  if (!text) return { amount: null, error: "" };
  const decimals = token === "ETH" ? 18 : 6;
  if (!/^(\d+(\.\d*)?|\.\d+)$/.test(text)) {
    return { amount: null, error: "Enter a valid amount, for example 1 or 0.5." };
  }
  if (text.length > 80) return { amount: null, error: "That amount is too large." };
  if ((text.split(".")[1]?.length ?? 0) > decimals) {
    return { amount: null, error: `${token} supports up to ${decimals} decimal places.` };
  }
  const amount = parseUnits(text, decimals);
  if (amount <= 0n) return { amount: null, error: "Enter an amount greater than zero." };
  if (amount >= 2n ** 256n) return { amount: null, error: "That amount is too large." };
  return { amount, error: "" };
}

export function shortAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
