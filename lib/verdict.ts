import type { Claimant, ClaimantSignal } from "./types";

export type Read = "owner" | "imposter" | "inconclusive";

/** The AI's verdict for one claim, derived from how its signals reconcile with the baseline. */
export function readOf(signals: ClaimantSignal[]): Read {
  const total = signals.length;
  const match = signals.filter((s) => s.verdict === "match").length;
  const mismatch = signals.filter((s) => s.verdict === "mismatch").length;
  const strong = Math.ceil(total * 0.75); // 3 of 4
  if (mismatch === 0 && match >= strong) return "owner";
  if (match === 0 && mismatch >= strong) return "imposter";
  return "inconclusive";
}

/** A case is contested when no claimant reads as a clear true owner — the escalate path. */
export function isContested(claimants: Claimant[]): boolean {
  return !claimants.some((c) => readOf(c.signals) === "owner");
}
