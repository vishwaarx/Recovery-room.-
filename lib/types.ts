// Domain model for the Recovery Room. All data is synthetic — no real PII.

export type LogSource =
  | "Login history"
  | "Session-token audit"
  | "Structural change-log"
  | "Content / strike state"
  | "Payout state";

export type RiskLevel = "info" | "elevated" | "high" | "critical";

/** One reconstructed event on the breach timeline (the hero, self-assembling). */
export interface BreachEvent {
  id: string;
  clock: string; // wall clock, e.g. "02:02 UTC"
  offset: string; // relative to compromise, e.g. "+2m"
  title: string;
  source: LogSource;
  risk: RiskLevel;
  why: string; // "why this is flagged" — reasoning shown on expand
  flagged?: boolean; // the load-bearing money-exfiltration line
}

export type SignalVerdict = "match" | "mismatch" | "neutral";

export interface ClaimantSignal {
  label: string;
  verdict: SignalVerdict;
  detail: string;
}

export interface Claimant {
  id: "A" | "B";
  label: string;
  contact: string; // masked
  signals: ClaimantSignal[];
  summary: string;
  isTrueOwner: boolean;
}

export interface RestoreItem {
  label: string;
  detail: string;
}

export interface MetricTile {
  label: string;
  value: string;
  sub: string;
}

export interface Recommendation {
  action: string;
  why: string;
  confidence: number; // 0..1
}

/** The Pattern lens — attacker-kit fingerprint and the handback signal. */
export interface AttackPattern {
  match: "confirmed" | "partial"; // confirmed wave vs novel/partial → a person
  kit: string; // attacker kit / wave label
  fanOut: number; // channels hit in the wave
  window: string; // e.g. "7 channels this week"
  sequence: string[]; // tactic steps, e.g. ["add key", "rename", "mass-delete", "redirect payout"]
  timing: string; // e.g. "key → payout in 2h 14m"
  shared: string; // what's shared across the wave, e.g. "same ASN · same payout pattern"
  handback: string; // the handback note (a signal, never a write)
}

/** A queue row — minimal header info for the list. */
export interface QueueItem {
  id: string;
  channelNow: string;
  channelWas: string;
  status: string;
  filedAgo: string;
  seeded: boolean; // only the hero is fully built
}

export interface RecoveryCase {
  id: string;
  channelWas: string;
  channelNow: string;
  subs: string;
  videos: number;
  status: string;
  filedAgo: string;
  waveTag: string;
  timeline: BreachEvent[];
  claimants: Claimant[];
  proposedOwner: "A" | "B";
  restoreList: RestoreItem[];
  recommendation: Recommendation;
  pattern: AttackPattern;
  scoreboard: MetricTile[];
}

export type ProposalSource = "live" | "offline";

export interface Proposal {
  recommendation: Recommendation;
  source: ProposalSource;
}
