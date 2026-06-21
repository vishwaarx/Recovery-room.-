# HANDOFF — The Recovery Room POC

> Read this first if you're a new agent or developer picking this up on a fresh machine.
> It is the single source of truth for *what this is, why it exists, what's built, and what's next.*
> Companion docs live in [`docs/`](./docs/). Operating rules for an AI agent are in [`CLAUDE.md`](./CLAUDE.md).

---

## 1. What this is (the 30-second version)

**The Recovery Room** is a clickable POC built for a **TCS × Google/YouTube** pitch. TCS is pitching to run YouTube's **Technical Service Delivery (TSD)** — the "residual" tail of support cases automation can't finish. This POC dramatises one residual case: **hijacked-channel account recovery.**

A creator's channel is taken over (attacker enrolls a hardware key, renames the channel, deletes videos, redirects payout). Today a reviewer hand-stitches the breach across ~5 separate consoles before anyone can safely restore it. This console **auto-assembles that breach into one timeline**, helps the analyst verify the true owner, and hands the platform a scoped restore list.

It is **POC #2** in the series. POC #1 ("The Twin", wrongful demonetization) is a *separate* app and is **not** referenced or reused here.

## 2. The governing rules (NON-NEGOTIABLE — they are the pitch)

These come from the manager's concept brief ([`docs/concept.md`](./docs/concept.md)) and must hold in any change:

1. **Read-only · we never execute.** TCS *reads* logs, *assembles*, and *proposes*. Every privileged restore action (revoke key, reset payout, restore videos, etc.) stays Google's — executed by "Google SecOps". **Nothing on screen writes to a platform system.**
2. **AI proposes · a named human decides.** No consequential/irreversible action by the system alone. The analyst signs with a logged rationale. (DSA Art. 20(6) + Art. 17 — *not* Art. 22; the original brief mis-cited this and we corrected it.)
3. **Restore end, not takedown.** This is about *restoring the victim* after a hijack. The takedown/prevention side is a sibling use case ("Surge Room") and is **out of scope** here.
4. **Framework = Shield · Evidence · Pattern.** Evidence (the breach timeline) is the **hero**. Shield = PII/anti-fraud masking. Pattern = attacker-playbook fingerprint (handback is a *signal*, not a write).

## 3. The hard-won lessons (don't repeat these mistakes)

- **The two images in [`docs/ui-reference/`](./docs/ui-reference/) are a STYLE reference ONLY** — palette, fonts, card feel. They are **not** a layout blueprint. An earlier build literally cloned them (a static 3-column board) and was rejected. **Build the product from [`docs/POC-BRIEF.md`](./docs/POC-BRIEF.md)**, styled like the images.
- **Do not mirror or reference "The Twin" app.** This is a standalone product with its own design and data.
- **This is Next.js 16** — newer than most training data. Conventions differ (see `CLAUDE.md` and `AGENTS.md`). Check `node_modules/next/dist/docs/` before assuming an API.

## 4. What's built (current state — verified working)

A single-page-per-route app:

- **`/` — Recovery queue.** The residual queue. Hero case (`@MissingReel`) is clickable; 3 dimmed synthetic context rows show queue depth.
- **`/case/[id]` — The Recovery Desk** (the product). Top-to-bottom:
  1. Case header + corrected DSA governing banner.
  2. **5-step stepper:** Alert → Timeline → Scoped → Decided → Handback.
  3. **Hero row:** the **Reconstruction timeline** (self-assembling, 8 breach events across 5 log sources, risk-colored nodes on a spine, each expandable to "why flagged" + provenance; the payout/exfiltration event ignites crimson) — beside the **Shield panel** (PII masking, reveal-logged) and the **AI Recommend card** (confidence 0.96, "Live · Azure" / "Offline" source chip).
  4. **Imposter check:** two claimants — A (true owner, reconciles with baseline) vs B (imposter, traces to the attacker's device) — analyst selects the true owner.
  5. **Decision bar:** confirm hijack + select owner + one-line rationale → **sign** (gated: button enables only when owner *and* rationale are set; a hint explains why if not). Or **Escalate to Tier-3** (→ a visible escalated state).
  6. **Restore handoff:** the 8-item scoped restore list → "Restore executed by platform" (TCS proposed; platform executed).
  7. **Scoreboard:** time-to-restore (hours vs ~3 weeks), investigation glue (~2 min vs ~45 min), wrong-restore averted, audit trail complete.

The reconstruction **auto-plays** on load (Alert → Timeline assembles → Scoped). "Replay" re-runs it.

## 5. How it's built

- **Stack:** Next.js 16.2.9 (App Router, TS) · React 19 · Tailwind CSS v4 · framer-motion · lucide-react. Fonts self-hosted via `next/font` (Inter + IBM Plex Mono).
- **AI layer (`lib/ai.ts`):** the recommendation is resolved server-side. With **no credentials → deterministic offline fixture** (chip reads "Offline"), so it runs fully offline. Set Azure OpenAI creds in `.env.local` (see `.env.local.example`) → live model (chip "Live · Azure"), with automatic fallback to offline on any failure. Served via `app/api/recommend/route.ts`.
- **All data is synthetic** (`lib/data.ts`) — no real accounts or PII.

### File map
```
app/
  layout.tsx            fonts + metadata
  globals.css           the visual system (tokens from the style ref)
  page.tsx              → Queue
  case/[id]/page.tsx    → RecoveryDesk (SSG for the hero case)
  api/recommend/route.ts  server: live-or-offline recommendation
lib/
  types.ts              domain model
  data.ts               the synthetic hero case + queue
  ai.ts                 live (Azure) + offline-fallback recommendation
components/
  Chrome.tsx            top bar + footer
  Queue.tsx             the recovery queue
  desk/
    RecoveryDesk.tsx        orchestrator + golden-path state machine
    Stepper.tsx
    ReconstructionTimeline.tsx   THE HERO (self-assembling timeline)
    ShieldPanel.tsx
    RecommendCard.tsx
    ImposterCheck.tsx           the two-claimant decision beat
    DecisionBar.tsx             sign gate + escalate
    RestoreHandoff.tsx          scoped restore list + EscalatedPanel
    Scoreboard.tsx
```

## 6. Run it

```bash
npm install
npm run dev      # http://localhost:3000  (queue → click the hero case → desk)
npm run build    # production build (must stay green)
```
Optional live AI: copy `.env.local.example` → `.env.local`, fill Azure OpenAI creds.

## 7. Deployment

- Deployed to **Vercel** (account `vishwaamanish-6028`). Live public alias: **https://recovery-room-three.vercel.app** (use the alias; raw deployment URLs return 401 from default deployment protection).
- Redeploy: `vercel deploy --prod --yes` from this folder.
- Runs offline on Vercel (no Azure key set there → "Offline" chip). Add the key in Vercel env vars to demo "Live · Azure".
- Note: the sibling "The Twin" Vercel project was **paused** (`paused: true`) during this work; reversible via the Vercel API `/v1/projects/{id}/unpause`.

## 8. What's next (open TODOs)

- Optional polish: responsive/mobile pass; reduced-motion verification.
- Optionally set the Azure key on Vercel to demo the live recommendation.
- Later scenes from the brief (currently out of scope): full Pattern/wave matcher + fingerprint passback ("idea D"), deeper Verified-Restore-List ("idea C").
- Capture a final demo walkthrough / screenshots for the pitch.

## 9. Where the deeper context lives

- [`docs/POC-BRIEF.md`](./docs/POC-BRIEF.md) — the build's detailed source of truth (personas, golden path, metrics, data, guardrails).
- [`docs/BUILD-PLAN.md`](./docs/BUILD-PLAN.md) — milestones + component plan.
- [`docs/concept.md`](./docs/concept.md) — the manager's original concept ("The Recovery Room") and the governing rules.
- [`docs/ui-reference/`](./docs/ui-reference/) — the two STYLE-reference images (not a layout blueprint).

---
*TCS × Google/YouTube · Technical Service Delivery · synthetic prototype · runs offline. All channels, signals, figures and identities are synthetic — no real accounts or PII.*
