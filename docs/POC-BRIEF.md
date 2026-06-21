# POC BRIEF — THE RECONSTRUCTION

*The build's source of truth. Recovery Room · hijacked-channel account recovery. Demoed live to YouTube C-suite.*
*Chosen idea: **The Reconstruction** (hero Evidence block) with **The Imposter Check** integrated as the decision beat. Governing rules from `concept.md` apply: read-only · AI proposes · a named human decides · Google executes · passback is a signal.*

---

## One-liner
A recovery analyst's console that, the moment a hijacked-channel case opens, **auto-assembles the breach across five separate Google logs into one risk-tagged timeline** — read in ten seconds instead of hand-stitched across five consoles for the better part of an hour — then helps the analyst confirm the true owner and hands Google a verified, scoped restore list to execute. *"Five consoles, two minutes of an analyst's morning — replayed as one ten-second story."*

## Target users
- **Primary — Recovery analyst (TCS BPS).** Works the residual hijacked-channel recovery queue; today does the manual cross-console reconstruction.
- **Affected — the hijacked creator (victim)** awaiting restore; **Tier-3 accountable decision-maker** who signs scope on contested/high-value cases.
- **Executive owner of the outcome — Head of Global Scaled Operations / GVO** (economic buyer; owns human-minutes-per-case, time-to-restore, risk). **Coe (brand/revenue protection)** co-owns the wrong-restore/trust risk.

## Problem & root cause
A hijacked-channel recovery forces the analyst to hop across ~5 separate Google consoles — login history, session-token audit, structural change-log, content/strike state, payout state — and hand-stitch what happened before anyone can safely restore. It's slow, and it risks restoring the wrong party. **Root cause (DIAGNOSE H2):** there is no cross-system assembly layer for this residual queue — tooling followed the high-volume self-serve head, not the tail — so the reconstruction is manual glue work. The Reconstruction **removes** that root by assembling the case automatically; it doesn't speed up the swivel-chair, it eliminates it.

## The wow moment
The analyst opens a fresh hijack case and, instead of a stack of raw logs, **the entire breach assembles itself on screen in one continuous motion** — a single chronological timeline drawing across all five log sources, each event risk-tagged, and the load-bearing line igniting:

> ⚑ *"Payout bank ••••4821 changed 2h 14m after the attacker's security key was added → money exfiltration → prioritise."*

What an analyst does by hand in ~45 minutes across five tabs becomes one ten-second, plain-English story. **The executive watches the glue-work vanish.**

## Demo golden path
1. **The queue.** Analyst opens the hero case — *"@MissingReel — locked out; channel now 'Tesla Live Events' running crypto streams."*
2. **Assemble (the wow).** The console reads the five logs and the breach timeline **self-assembles** — risk-tagged, the money-exfiltration line flagged.
3. **Read the story.** Analyst expands one event; "Why this is flagged" shows the reasoning and the source log (provenance). Shield is on — PII masked.
4. **Who's the owner? (Imposter Check).** Two recovery claimants appear, each scored against the pre-compromise baseline. Flag: *"Claimant B's recovery request originates from the same device that added the attacker's key."*
5. **The human decides.** Analyst confirms *Genuine hijack ✓*, selects the true owner (Claimant A), enters a one-line rationale, and signs. AI proposed; human decided.
6. **Hand to Google.** The console produces the scoped, verified restore list and hands it to Google SecOps; the screen shows *"Restore executed by platform"* — visibly theirs, not ours.
7. **Scoreboard (value proof).** Time-to-restore: multi-week → hours; investigation-glue minutes removed; wrong-restore averted. Land the line.

## Success metrics, baselines & target uplift
*(All figures directional pending BPS baselines — tag as such in the room.)*

| Metric (ties to success-metrics) | Baseline today | Target |
|---|---|---|
| **Time-to-restore** (headline) | multi-week | **hours** |
| **Investigation-glue / human-minutes per case** | ~45 min hand-stitching 5 consoles | **~2 min** review (~90%+ ↓) |
| **Wrong-restore rate** (guardrail metric) | rationed, manual, error-prone | **near-zero** (Imposter flag + human sign-off) |
| **Audit-trail coverage** | partial | every event provenance-linked, every decision signed |

## Screens & components
1. **Recovery queue** — synthetic recovery tickets, status chips, hero case pinned.
2. **The Recovery Desk (hero console):**
   - Case header — channel (renamed), status, **Shield toggle** (PII/anti-fraud).
   - **Reconstruction timeline (A · hero)** — self-assembling, risk-tagged; event cards expand to provenance + "reasoning shown".
   - **Imposter Check panel (B)** — two claimant cards scored vs baseline; the imposter flag.
   - **Decision bar** — confirm hijack · select true owner · rationale · sign.
   - **Restore handoff** — scoped restore list → "Hand to Google SecOps" → confirmed-by-platform state.
3. **Scoreboard** — value metric tiles (panel on the desk or a small page).

*Reusable components:* timeline event card, risk-tag chip, provenance tag, shield-masked value, claimant card, decision/sign control, restore-list item, metric tile.

## Sample UI copy
- Queue heading: **"Recovery queue"** · sub: *"Hijacked-channel cases awaiting investigation."*
- Status chip: **"Compromised · recovery requested"**
- Assemble state: *"Assembling breach…"* → **"Breach reconstructed · 5 sources · 8 events"**
- Risk flag: **"⚑ Money exfiltration — prioritise"**
- Reasoning label: **"Why this is flagged"** · Provenance: *"Source: Session-token audit"*
- Shield indicator: **"Shield on · PII masked · every reveal logged"**
- Imposter flag: **"⚑ Ownership conflict — Claimant B matches the attacker's device"**
- Decision buttons: **"Confirm genuine hijack"**, **"Select true owner & sign"** · rationale placeholder: *"One line: why this is the true owner…"*
- Handoff: **"Hand verified restore list to Google SecOps"** → confirmed: *"Restore executed by platform · 09:42"*
- The line: *"We didn't recover the account — your systems did. We removed the hours of reconstructing the breach by hand, and the risk of restoring the wrong person."*
- Empty state: *"No open recovery cases. New hijack reports route here automatically."*
- Error / unsure: *"Reconstruction incomplete — payout log unavailable. Proceed on 4 sources, or route to a specialist."* · AI-unsure: *"Ownership signals inconclusive — escalate to Tier-3 identity review."*

## Representative sample data (synthetic, no PII)
- **1 fully-built hero case + 2–3 thin queue cases.**
- Hero: **@MissingReel** — film-restoration channel, ~890k subs, ~412 videos. Now renamed *"Tesla Live Events."*
- **Five log sources seeded with the breach sequence (timestamps relative to T0):**
  - *Login:* baseline sessions (home city/device) + 1 anomalous (new country/device) at **T0**.
  - *Session-token:* token cloned, no password change (cookie-theft / malware) at **T0+4m**.
  - *Structural change-log:* hardware key added **T0+2m**; recovery email + phone changed; 2 new editor roles; channel renamed; AdSense publisher ID changed.
  - *Content/strike:* 412 videos deleted; 6 crypto livestreams uploaded; 2 strikes.
  - *Payout:* destination bank → ••••4821 at **T0+2h14m** (the flagged exfiltration line).
- **Two claimants:** A (true owner — device lineage matches pre-compromise baseline, proof reconciles) · B (imposter — request from the attacker's device/geo, proof doesn't reconcile).
- **Edge cases to seed for credibility:** the exfiltration-timing flag; a benign-looking but malicious editor-role add; a "1 source unavailable" branch (drives the error state); an optional **novel-tradecraft** queue case with no wave match (shows the human-deep path). Light wave tag: *"Matches 'Tesla-Live' kit — wave of N"* (full matcher = idea D, later).

## Solution approach (plain terms)
- **Pattern:** *agentic case-assembly over read-only logs* + *LLM reasoning* for the narrative/risk-tagging and the claimant reconciliation. Not computer vision; no model training.
- **How it works:** the system **reads** the five logs (never writes), normalizes them onto one timeline, and an LLM (the intelligence) (a) writes the plain-English, risk-tagged narrative with provenance, and (b) reconciles each ownership claim against the reconstructed pre-compromise baseline, surfacing the imposter signal. It **proposes** — it never decides or executes.
- **Where the intelligence sits:** in the assembly + reasoning layer *between* Google's logs (read) and the analyst (decide). POC uses a hosted LLM with a **deterministic fallback** so the demo always runs.
- **Key services (POC):** one LLM endpoint for narrative + reconciliation; everything else deterministic assembly. *(Phase-2: real log connectors, the Pattern/wave matcher, the SecOps handoff API.)*

## Integration points
| Touchpoint | POC status |
|---|---|
| 5 Google logs (login, session-token, structural-change, content/strike, payout) | **Mocked** — synthetic fixtures shaped like real logs |
| LLM narrative + claimant reconciliation | **Real** — live model + deterministic fallback |
| Google SecOps restore execution | **Stubbed by design** — handoff + "confirmed by platform" simulated (TCS never executes) |
| Pattern/wave fingerprint match | **Light stub** — static tag; full matcher is idea D |
| Identity-proof intake | **Mocked** — claimant proof as structured fixtures |

## Scope fence
**IN:** queue → Recovery Desk (Reconstruction timeline + Imposter Check) → human decision/sign → mocked SecOps handoff → scoreboard; one fully-built hero case + a few thin queue cases; live LLM + fallback; Shield PII-masking UI; synthetic data only; desktop console.
**OUT:** real log/system connectors; executing any restore (always Google's); the full Pattern matcher + passback (idea D); deep Verified-Restore-List build (idea C — light handoff only); the takedown / "Surge Room" side; auth/multi-user; real PII/biometrics; mobile-first; persistence/DB beyond session.

## Guardrails
- **GDPR / PII:** all data synthetic; Shield masks identity & financial values by default (least-privilege), every reveal logged; login/IP/geo treated as personal data and masked.
- **PCI / financial:** payout/bank shown masked (••••4821); no real financial data; payout treated as most-sensitive — flagged but quarantined.
- **Regulatory boundary (DSA):** no consequential/irreversible action by the system alone — a named human signs; rationale logged statement-of-reasons-ready. **Citation fix:** the human-review obligation is **DSA Art. 20(6)** + **Art. 17** (statement of reasons) — *not* Art. 22 (trusted flaggers), which the concept file mis-cites. Correct before the deck.
- **Scope boundary (augment-don't-compete):** TCS reads and proposes; Google executes every privileged restore. Nothing on screen writes to a Google system.
- **Bias / fairness check:** ownership signals (device/geo) are **corroborating, never a sole basis** — a travelling creator logs in from new places. Flag conflicts for human review, never auto-deny; show confidence; log reasoning so disparities can be monitored; provenance shown so the analyst can sanity-check.
- **Fallback when AI is unsure or wrong:** incomplete reconstruction (missing source) → say so, proceed on available sources or route to a specialist. Inconclusive ownership → escalate to Tier-3 identity review, never guess. Deterministic fallback guarantees the demo runs with no model. The human can always override the AI's proposal.

---
*All creators, signals, figures and identities synthetic and illustrative — no real accounts or PII. Directional figures tagged. TCS × Google/YouTube · Technical Service Delivery.*
