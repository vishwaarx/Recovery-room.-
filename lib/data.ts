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

  pattern: {
    match: "confirmed",
    kit: "Tesla-Live kit",
    fanOut: 7,
    window: "7 channels this week",
    sequence: ["add key", "rename", "mass-delete", "redirect payout"],
    timing: "key → payout in 2h 14m",
    shared: "same ASN · same payout pattern",
    handback:
      "Confirmed wave: the next locked-out owner matched to this kit clears fast against the validated playbook. Novel tradecraft and contested ownership still go to a person. The handback is a signal — never a write.",
  },

  scoreboard: [
    { label: "Time to restore", value: "~4 hrs", sub: "down from ~3 weeks manually" },
    { label: "Analyst time / case", value: "~2 min", sub: "down from ~45 min across 5 consoles" },
    { label: "Wrong-restore rate", value: "0", sub: "imposter (Claimant B) caught first" },
    { label: "Audit coverage", value: "100%", sub: "every action signed & provenance-linked" },
  ],
};

/**
 * @LumenLabs — a science-explainer channel taken over and rebranded into a
 * crypto "giveaway" front. Videos unlisted (not deleted), payout redirected to
 * a crypto wallet. A clean confirm-and-restore case, like the hero.
 */
export const lumenCase: RecoveryCase = {
  id: "lumen",
  channelWas: "@LumenLabs",
  channelNow: "Quantum Giveaway Live",
  subs: "1.4M",
  videos: 318,
  status: "Compromised · recovery requested",
  filedAgo: "filed 5h ago",
  waveTag: "Matches “Tesla-Live” kit · wave of 7 this week",

  timeline: [
    {
      id: "e1",
      clock: "21:41 UTC",
      offset: "T0",
      title: "Login from new ASN / new geo",
      source: "Login history",
      risk: "high",
      why: "First session from an unrecognised device and country — far outside the owner’s 2-year location baseline.",
    },
    {
      id: "e2",
      clock: "21:43 UTC",
      offset: "+2m",
      title: "Authenticator (TOTP) app re-bound",
      source: "Structural change-log",
      risk: "critical",
      why: "The 2-step authenticator was re-bound to an attacker device two minutes after login — this is the step that locks the real owner out of self-recovery.",
    },
    {
      id: "e3",
      clock: "21:45 UTC",
      offset: "+4m",
      title: "OAuth app token minted — no password change",
      source: "Session-token audit",
      risk: "high",
      why: "A third-party OAuth token was granted full access with no password reset — consistent with session/cookie theft via malware, not a leaked credential.",
    },
    {
      id: "e4",
      clock: "21:48 UTC",
      offset: "+7m",
      title: "Recovery email & phone changed",
      source: "Structural change-log",
      risk: "high",
      why: "Recovery contacts swapped to attacker-controlled addresses, cutting the owner’s last self-service route back in.",
    },
    {
      id: "e5",
      clock: "21:52 UTC",
      offset: "+11m",
      title: "Channel renamed “Quantum Giveaway Live”",
      source: "Structural change-log",
      risk: "high",
      why: "Rebrand to a crypto-giveaway scam identity — consistent with takeover-for-fraud, not an owner action.",
    },
    {
      id: "e6",
      clock: "21:55 UTC",
      offset: "+14m",
      title: "318 videos set to private",
      source: "Content / strike state",
      risk: "high",
      why: "The entire 318-video library was hidden to clear the channel for the scam — reversible via a platform-side state restore.",
    },
    {
      id: "e7",
      clock: "22:01 UTC",
      offset: "+20m",
      title: "4 crypto “giveaway” premieres scheduled · 1 strike",
      source: "Content / strike state",
      risk: "high",
      why: "Scam premieres queued under the channel’s reputation. The strike was incurred by the attacker, not the owner — it should not count against the account.",
    },
    {
      id: "e8",
      clock: "23:18 UTC",
      offset: "+1h 37m",
      title: "Payout wallet changed → crypto ••••a91f",
      source: "Payout state",
      risk: "critical",
      flagged: true,
      why: "Payout redirected to an unverified crypto wallet 1h 37m after the takeover — money exfiltration. Caught and frozen before the first transfer. Prioritise.",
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
        { label: "Device lineage", verdict: "match", detail: "Request from a device present in the owner’s 2-year session history." },
        { label: "Geo / network", verdict: "match", detail: "Same metro and ISP as the pre-compromise baseline." },
        { label: "Account-history knowledge", verdict: "match", detail: "Confirmed creation date and prior monetisation settings correctly." },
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
        { label: "Device lineage", verdict: "mismatch", detail: "⚑ Request originates from the device that re-bound the authenticator at 21:43." },
        { label: "Geo / network", verdict: "mismatch", detail: "New ASN / new geo — matches the takeover session, not the baseline." },
        { label: "Account-history knowledge", verdict: "mismatch", detail: "Could not confirm pre-compromise monetisation or creation date." },
        { label: "Identity proof", verdict: "mismatch", detail: "Submitted ID does not reconcile with the payee on record." },
      ],
    },
  ],
  proposedOwner: "A",

  restoreList: [
    { label: "Revoke attacker OAuth token", detail: "minted 21:45 UTC" },
    { label: "Re-bind authenticator", detail: "to verified owner device" },
    { label: "Reset recovery email & phone", detail: "to verified owner contacts" },
    { label: "Revert channel name", detail: "→ @LumenLabs" },
    { label: "Restore 318 videos to public", detail: "from prior visibility state" },
    { label: "Remove 1 attacker-incurred strike", detail: "not the owner’s" },
    { label: "Reset payout to verified account", detail: "attacker wallet ••••a91f frozen" },
    { label: "Cancel 4 scheduled scam premieres", detail: "queued post-compromise" },
  ],

  recommendation: {
    action:
      "Confirm genuine hijack and approve the scoped restore list (8 actions). True owner re-verified as Claimant A.",
    why:
      "Claimant A reconciles with the pre-compromise baseline on every signal; Claimant B’s request traces to the device that re-bound the authenticator. The payout was frozen pre-transfer and the timeline is unambiguous. Platform / SecOps executes the privileged restore.",
    confidence: 0.94,
  },

  pattern: {
    match: "confirmed",
    kit: "Tesla-Live kit",
    fanOut: 7,
    window: "7 channels this week",
    sequence: ["rebind 2FA", "rename", "mass-hide", "redirect payout"],
    timing: "login → payout in 1h 37m",
    shared: "same kit · same ASN",
    handback:
      "Confirmed wave: a matched owner is restored against the validated playbook in minutes. Novel or contested cases still go to a person. The handback is a signal — never a write.",
  },

  scoreboard: [
    { label: "Time to restore", value: "~6 hrs", sub: "down from ~19 days manually" },
    { label: "Analyst time / case", value: "~90 sec", sub: "down from ~50 min across 5 consoles" },
    { label: "Videos recovered", value: "318", sub: "un-hidden from prior state" },
    { label: "Wrong-restore rate", value: "0", sub: "Claimant B = attacker device" },
  ],
};

/**
 * @NorthpineAudio — a music/audio channel hijacked and rebranded to a "BTC
 * Doubler" scam. Bulk-unlist + a planted external manager role. Confirm case.
 */
export const northpineCase: RecoveryCase = {
  id: "northpine",
  channelWas: "@NorthpineAudio",
  channelNow: "BTC Doubler Event",
  subs: "540k",
  videos: 1204,
  status: "Compromised · recovery requested",
  filedAgo: "filed 9h ago",
  waveTag: "Matches “Tesla-Live” kit · wave of 7 this week",

  timeline: [
    {
      id: "e1",
      clock: "13:07 UTC",
      offset: "T0",
      title: "Login from new ASN / new geo",
      source: "Login history",
      risk: "high",
      why: "First session from an unrecognised device and country — well outside the owner’s established location baseline.",
    },
    {
      id: "e2",
      clock: "13:10 UTC",
      offset: "+3m",
      title: "Hardware security key enrolled",
      source: "Structural change-log",
      risk: "critical",
      why: "A new hardware key was added three minutes after the foreign login — the step that defeats normal self-recovery and locks the real owner out.",
    },
    {
      id: "e3",
      clock: "13:12 UTC",
      offset: "+5m",
      title: "Session token cloned — no password change",
      source: "Session-token audit",
      risk: "high",
      why: "An active session was cloned with no password reset — the signature of cookie/session theft via malware, not a leaked credential.",
    },
    {
      id: "e4",
      clock: "13:15 UTC",
      offset: "+8m",
      title: "Recovery email & phone changed",
      source: "Structural change-log",
      risk: "high",
      why: "Recovery contacts were swapped to attacker-controlled addresses, cutting off the owner’s self-service route back in.",
    },
    {
      id: "e5",
      clock: "13:19 UTC",
      offset: "+12m",
      title: "Channel renamed “BTC Doubler Event”",
      source: "Structural change-log",
      risk: "high",
      why: "Rebrand to a crypto-scam identity — consistent with takeover-for-fraud, not an owner action.",
    },
    {
      id: "e6",
      clock: "13:24 UTC",
      offset: "+17m",
      title: "1,204 uploads bulk-unlisted · 3 deleted",
      source: "Content / strike state",
      risk: "high",
      why: "The library was bulk-unlisted and three videos deleted to clear the channel — visibility is restorable from platform state; the 3 deletions need a backup restore.",
    },
    {
      id: "e7",
      clock: "13:31 UTC",
      offset: "+24m",
      title: "External manager role granted",
      source: "Structural change-log",
      risk: "elevated",
      why: "A manager/editor role was granted to an outside account to maintain persistence even if the primary session is revoked.",
    },
    {
      id: "e8",
      clock: "15:02 UTC",
      offset: "+1h 55m",
      title: "Payout IBAN changed → ••••7733",
      source: "Payout state",
      risk: "critical",
      flagged: true,
      why: "Payout redirected to an unverified IBAN ~2h after the key was added — money exfiltration. Caught and frozen before the first transfer. Prioritise.",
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
        { label: "Device lineage", verdict: "match", detail: "Request from a device present in the owner’s long-term session history." },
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
        { label: "Device lineage", verdict: "mismatch", detail: "⚑ Request originates from the same device that enrolled the hardware key at 13:10." },
        { label: "Geo / network", verdict: "mismatch", detail: "New ASN / new geo — matches the takeover session, not the baseline." },
        { label: "Account-history knowledge", verdict: "mismatch", detail: "Could not confirm pre-compromise payout or creation date." },
        { label: "Identity proof", verdict: "mismatch", detail: "Submitted ID does not reconcile with the payee on record." },
      ],
    },
  ],
  proposedOwner: "A",

  restoreList: [
    { label: "Revoke attacker hardware key", detail: "enrolled 13:10 UTC" },
    { label: "Remove external manager role", detail: "granted during takeover" },
    { label: "Reset recovery email & phone", detail: "to verified owner contacts" },
    { label: "Revert channel name", detail: "→ @NorthpineAudio" },
    { label: "Re-list 1,204 uploads", detail: "from prior visibility state" },
    { label: "Restore 3 deleted videos", detail: "from platform backup" },
    { label: "Reset payout to verified IBAN", detail: "attacker IBAN ••••7733 frozen" },
    { label: "Revoke cloned session token", detail: "cloned 13:12 UTC" },
  ],

  recommendation: {
    action:
      "Confirm genuine hijack and approve the scoped restore list (8 actions). True owner re-verified as Claimant A.",
    why:
      "Claimant A matches the long-term baseline on all four signals; Claimant B traces to the takeover device that also planted the external manager role. With the IBAN frozen pre-transfer and the manager role flagged for removal, the restore is safe to approve. Platform / SecOps executes it.",
    confidence: 0.92,
  },

  pattern: {
    match: "confirmed",
    kit: "Tesla-Live kit",
    fanOut: 7,
    window: "7 channels this week",
    sequence: ["add key", "rename", "bulk-unlist", "redirect payout"],
    timing: "key → payout in 1h 55m",
    shared: "same kit · planted manager role",
    handback:
      "Confirmed wave: matched owners clear fast against the validated playbook. Novel or contested cases still go to a person. The handback is a signal — never a write.",
  },

  scoreboard: [
    { label: "Time to restore", value: "~8 hrs", sub: "down from ~26 days manually" },
    { label: "Analyst time / case", value: "~3 min", sub: "down from ~40 min + manager-role audit" },
    { label: "Uploads re-listed", value: "1,204", sub: "+3 restored from backup" },
    { label: "Wrong-restore rate", value: "0", sub: "external manager role revoked" },
  ],
};

/**
 * @AtlasMaps — a brand/agency-managed channel where ownership itself is
 * contested. The takeover is real, but BOTH claimants partially reconcile, so
 * the recommendation is to ESCALATE to a Tier-3 identity review rather than
 * restore. This exercises the escalation path, not the confirm path.
 */
export const atlasCase: RecoveryCase = {
  id: "atlas",
  channelWas: "@AtlasMaps",
  channelNow: "ETH2.0 Airdrop",
  subs: "220k",
  videos: 87,
  status: "Compromised · under triage",
  filedAgo: "filed 11h ago",
  waveTag: "Partial kit match · brand-account ownership contested",

  timeline: [
    {
      id: "e1",
      clock: "08:22 UTC",
      offset: "T0",
      title: "Login from new ASN / new geo",
      source: "Login history",
      risk: "high",
      why: "First session from an unrecognised device — but the channel is a brand account with several historical managers, so a new device is not conclusive on its own.",
    },
    {
      id: "e2",
      clock: "08:26 UTC",
      offset: "+4m",
      title: "Recovery email changed",
      source: "Structural change-log",
      risk: "high",
      why: "Recovery email swapped shortly after login. No hardware-key or authenticator change was recorded — the usual lock-out step is absent here.",
    },
    {
      id: "e3",
      clock: "08:31 UTC",
      offset: "+9m",
      title: "Session token cloned",
      source: "Session-token audit",
      risk: "elevated",
      why: "A session was cloned, but the source device has appeared intermittently in the account’s history — consistent with either an attacker or a returning co-manager.",
    },
    {
      id: "e4",
      clock: "08:40 UTC",
      offset: "+18m",
      title: "Channel renamed “ETH2.0 Airdrop”",
      source: "Structural change-log",
      risk: "high",
      why: "Rebrand to a crypto-airdrop scam identity — confirms the channel was taken over for fraud, even if who holds rightful ownership is unresolved.",
    },
    {
      id: "e5",
      clock: "08:47 UTC",
      offset: "+25m",
      title: "87 videos unlisted",
      source: "Content / strike state",
      risk: "elevated",
      why: "The library was unlisted rather than deleted — reversible from platform state once ownership is settled.",
    },
    {
      id: "e6",
      clock: "10:55 UTC",
      offset: "+2h 33m",
      title: "Payout method changed → crypto ••••3d0c",
      source: "Payout state",
      risk: "critical",
      flagged: true,
      why: "Payout redirected to an unverified crypto wallet — money exfiltration. Frozen pre-transfer. The harm is clear; the rightful payee is not.",
    },
  ],

  claimants: [
    {
      id: "A",
      label: "Claimant A",
      contact: "verified email ••••@•••• · partial ID",
      isTrueOwner: true,
      summary: "Founder of record, but has not operated the channel in months; some signals reconcile, others are stale.",
      signals: [
        { label: "Device lineage", verdict: "neutral", detail: "Device last seen in the account’s history 7 months ago — plausible but not current." },
        { label: "Geo / network", verdict: "match", detail: "Metro and ISP match the channel’s earliest baseline." },
        { label: "Account-history knowledge", verdict: "match", detail: "Confirmed creation date and original branding correctly." },
        { label: "Identity proof", verdict: "neutral", detail: "Partial ID submitted; payee-of-record reconciliation incomplete." },
      ],
    },
    {
      id: "B",
      label: "Claimant B",
      contact: "verified email ••••@•••• · ID on file",
      isTrueOwner: false,
      summary: "Day-to-day manager under a since-lapsed agency contract; operationally current but ownership is disputed.",
      signals: [
        { label: "Device lineage", verdict: "match", detail: "Device active on the account through last week — operationally current." },
        { label: "Geo / network", verdict: "neutral", detail: "Different metro from the founder baseline, but stable over the past year." },
        { label: "Account-history knowledge", verdict: "match", detail: "Confirmed recent upload schedule and monetisation settings." },
        { label: "Identity proof", verdict: "mismatch", detail: "Agency contract governing the claim has lapsed; no standing ownership grant on file." },
      ],
    },
  ],
  proposedOwner: "A",

  restoreList: [
    { label: "Hold: revert channel name", detail: "→ @AtlasMaps (pending ownership)" },
    { label: "Hold: re-list 87 videos", detail: "after owner is confirmed" },
    { label: "Reset recovery email", detail: "to a neutral hold address" },
    { label: "Freeze payout changes", detail: "crypto wallet ••••3d0c frozen" },
    { label: "Preserve full change-log", detail: "for the Tier-3 identity review" },
  ],

  recommendation: {
    action:
      "Do not restore yet — escalate to a Tier-3 identity review. The takeover is confirmed, but rightful ownership between Claimant A (founder of record) and Claimant B (current manager, lapsed contract) is not resolvable from the signals on hand.",
    why:
      "Both claimants partially reconcile with different baselines and neither is fully verified; the usual lock-out step (hardware-key / authenticator change) is absent. Restoring to the wrong party is itself a harm, so the standing rule is to escalate rather than guess. Containment actions (payout freeze, name/visibility hold) are preserved meanwhile.",
    confidence: 0.44,
  },

  pattern: {
    match: "partial",
    kit: "partial match",
    fanOut: 0,
    window: "no confirmed wave",
    sequence: ["change recovery", "rename", "unlist", "redirect payout"],
    timing: "no key step · slower cadence",
    shared: "brand-account · ownership contested",
    handback:
      "Only a partial fingerprint match, and ownership is contested — this does not auto-clear. Novel tradecraft and contested cases are routed to a person for a Tier-3 review.",
  },

  scoreboard: [
    { label: "Time to contain", value: "~3 hrs", sub: "payout frozen, channel held" },
    { label: "Analyst time / case", value: "~3 min", sub: "down from ~45 min across 5 consoles" },
    { label: "Wrong-restore rate", value: "0", sub: "contested → Tier-3, not a guess" },
    { label: "Audit coverage", value: "100%", sub: "change-log preserved for Tier-3" },
  ],
};

/** Registry of every fully-built case, keyed by id. */
const cases: RecoveryCase[] = [heroCase, lumenCase, northpineCase, atlasCase];
const caseById = new Map(cases.map((c) => [c.id, c]));

/** The queue: every row is now a fully-seeded, openable case. */
export const queue: QueueItem[] = cases.map((c) => ({
  id: c.id,
  channelNow: c.channelNow,
  channelWas: c.channelWas,
  status: c.status,
  filedAgo: c.filedAgo,
  seeded: true,
}));

export function getCase(id: string): RecoveryCase | undefined {
  return caseById.get(id);
}
