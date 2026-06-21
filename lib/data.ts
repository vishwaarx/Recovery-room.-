import type { QueueItem, RecoveryCase } from "./types";

/**
 * The single fully-built synthetic hijack case. No real accounts or PII.
 * @MissingReel — a film-restoration channel — taken over, renamed, stripped,
 * payout redirected. The timeline is the hero; the two claimants are the
 * decision beat (Imposter Check).
 */
export const heroCase: RecoveryCase = {
  id: "missingreel",
  channelWas: "@MissingReel",
  channelNow: "Tesla Live Events",
  subs: "890k",
  videos: 412,
  status: "Compromised · recovery requested",
  filedAgo: "filed 3h ago",
  waveTag: "Matches “Tesla-Live” kit · wave of 7 this week",

  // Ordered breach events — these self-assemble on screen (the wow).
  timeline: [
    {
      id: "e1",
      clock: "02:00 UTC",
      offset: "T0",
      title: "Login from new ASN / new geo",
      source: "Login history",
      risk: "high",
      why: "First session from an unrecognised device and country — ~1,100 km outside the owner’s 18-month location baseline.",
    },
    {
      id: "e2",
      clock: "02:02 UTC",
      offset: "+2m",
      title: "Hardware security key enrolled",
      source: "Structural change-log",
      risk: "critical",
      why: "A new hardware key was added two minutes after the foreign login. This is the step that defeats normal self-recovery and locks the real owner out.",
    },
    {
      id: "e3",
      clock: "02:04 UTC",
      offset: "+4m",
      title: "Session token cloned — no password change",
      source: "Session-token audit",
      risk: "high",
      why: "An active session was cloned with no password reset — the signature of cookie/session theft via malware, not a leaked credential.",
    },
    {
      id: "e4",
      clock: "02:06 UTC",
      offset: "+6m",
      title: "Recovery email & phone changed",
      source: "Structural change-log",
      risk: "high",
      why: "Recovery contacts were swapped to attacker-controlled addresses, cutting the owner’s last self-service route back in.",
    },
    {
      id: "e5",
      clock: "02:09 UTC",
      offset: "+9m",
      title: "Channel renamed “Tesla Live Events”",
      source: "Structural change-log",
      risk: "high",
      why: "Rebrand to a crypto-scam identity — consistent with takeover-for-fraud, not an owner action.",
    },
    {
      id: "e6",
      clock: "02:12 UTC",
      offset: "+12m",
      title: "412 videos bulk-deleted",
      source: "Content / strike state",
      risk: "critical",
      why: "The entire 412-video library was deleted — irreversible without a platform-side restore. The core harm to the creator.",
    },
    {
      id: "e7",
      clock: "02:15 UTC",
      offset: "+15m",
      title: "6 crypto livestreams uploaded · 2 strikes incurred",
      source: "Content / strike state",
      risk: "high",
      why: "Scam livestreams posted under the channel’s reputation. The 2 strikes were incurred by the attacker, not the owner — they should not count against the account.",
    },
    {
      id: "e8",
      clock: "04:16 UTC",
      offset: "+2h 14m",
      title: "Payout IBAN changed → ••••4821",
      source: "Payout state",
      risk: "critical",
      flagged: true,
      why: "Payout redirected to an unverified IBAN 2h 14m after the key was added — money exfiltration. Caught and frozen before the first transfer. Prioritise.",
    },
  ],

  claimants: [
    {
      id: "A",
      label: "Claimant A",
      contact: "verified email ••••@•••• · ID on file",
      isTrueOwner: true,
      summary: "Behaviour, location and identity all reconcile with the pre-compromise baseline.",
      signals: [
        { label: "Device lineage", verdict: "match", detail: "Request from a device present in the owner’s 18-month session history." },
        { label: "Geo / network", verdict: "match", detail: "Same city and ISP as the pre-compromise baseline." },
        { label: "Account-history knowledge", verdict: "match", detail: "Confirmed creation date and prior payout method correctly." },
        { label: "Identity proof", verdict: "match", detail: "Government ID name reconciles with the verified payee on record." },
      ],
    },
    {
      id: "B",
      label: "Claimant B",
      contact: "unverified email ••••@•••• · no ID",
      isTrueOwner: false,
      summary: "Recovery request traces back to the takeover itself — the attacker attempting to be ‘restored’ as the owner.",
      signals: [
        { label: "Device lineage", verdict: "mismatch", detail: "⚑ Request originates from the same device that enrolled the attacker’s hardware key at 02:02." },
        { label: "Geo / network", verdict: "mismatch", detail: "New ASN / new geo — matches the takeover session, not the baseline." },
        { label: "Account-history knowledge", verdict: "mismatch", detail: "Could not confirm pre-compromise payout or creation date." },
        { label: "Identity proof", verdict: "mismatch", detail: "Submitted ID does not reconcile with the payee on record." },
      ],
    },
  ],
  proposedOwner: "A",

  restoreList: [
    { label: "Revoke attacker hardware key", detail: "enrolled 02:02 UTC" },
    { label: "Reset recovery email & phone", detail: "to verified owner contacts" },
    { label: "Revert channel name", detail: "→ @MissingReel" },
    { label: "Restore 412 deleted videos", detail: "from platform backup" },
    { label: "Remove 2 attacker-incurred strikes", detail: "not the owner’s" },
    { label: "Reset payout to verified IBAN", detail: "attacker IBAN ••••4821 frozen" },
    { label: "Remove 2 unauthorized editor roles", detail: "added during takeover" },
    { label: "Take down 6 scam livestreams", detail: "uploaded post-compromise" },
  ],

  recommendation: {
    action:
      "Confirm genuine hijack and approve the scoped restore list (8 actions). True owner re-verified as Claimant A.",
    why:
      "Claimant A reconciles with the pre-compromise baseline on every signal; Claimant B’s request traces to the attacker’s own device. The payout was frozen pre-transfer and the timeline is unambiguous. Platform / SecOps executes the privileged restore.",
    confidence: 0.96,
  },

  scoreboard: [
    { label: "Time to restore", value: "hours", sub: "vs ~3 weeks today" },
    { label: "Investigation glue", value: "~2 min", sub: "vs ~45 min across 5 consoles" },
    { label: "Wrong-restore", value: "averted", sub: "imposter (Claimant B) flagged" },
    { label: "Audit trail", value: "complete", sub: "every action signed & provenance-linked" },
  ],
};

/** The queue: hero pinned, plus synthetic context rows (not seeded for the POC). */
export const queue: QueueItem[] = [
  {
    id: heroCase.id,
    channelNow: heroCase.channelNow,
    channelWas: heroCase.channelWas,
    status: heroCase.status,
    filedAgo: heroCase.filedAgo,
    seeded: true,
  },
  { id: "lumen", channelNow: "Quantum Giveaway Live", channelWas: "@LumenLabs", status: "Compromised · recovery requested", filedAgo: "filed 5h ago", seeded: false },
  { id: "northpine", channelNow: "BTC Doubler Event", channelWas: "@NorthpineAudio", status: "Compromised · recovery requested", filedAgo: "filed 9h ago", seeded: false },
  { id: "atlas", channelNow: "ETH2.0 Airdrop", channelWas: "@AtlasMaps", status: "Compromised · under triage", filedAgo: "filed 11h ago", seeded: false },
];

export function getCase(id: string): RecoveryCase | undefined {
  return id === heroCase.id ? heroCase : undefined;
}
