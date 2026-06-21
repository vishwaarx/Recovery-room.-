# The Recovery Room — The Residual Console

A single-page reviewer console for **hijacked-channel account recovery** (Technical Service Delivery), built for a YouTube C-suite pitch. AI assembles the breach, a named human decides, the platform executes. **Synthetic prototype — runs offline.**

POC #2 in the TCS × YouTube TSD series. Built strictly to the locked UI reference in
`../context files/youtube_t&s/06-prototypes/uc3-recovery-room/ui-reference/`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How it works

One scrolling console: chrome + 4 desk tabs (Recovery Room active) → title → governing
banner → 5-step stepper (Alert · Timeline · Scoped · Decided · Handback) → three lenses
**Shield · Evidence (hero) · Pattern** → Decision panel → Scoreboard → footer.

The reconstruction **auto-plays** on load (Alert → Timeline assembles → Scoped). The
analyst types a one-line rationale and signs (`Confirm hijack · approve scoped restore`)
or escalates — advancing to Decided/Handback. "Replay reconstruction" re-runs it.

### The governing rules (enforced on screen)
- **AI proposes; a named human decides; the platform/SecOps executes.** Nothing is
  written to a platform system from this console.
- The sign button is gated on a written rationale (DSA Art. 20(6) / Art. 17 posture).
- The handback is a **signal**, not a write into the stack.

## Intelligence (live + offline)

`lib/ai.ts` resolves the recommendation. With **no credentials** it returns the
deterministic offline fixture (chip reads `Offline`) so the demo always runs and matches
the reference. Set Azure OpenAI creds in `.env.local` (see `.env.local.example`) to
activate a live model (chip reads `Live · Azure`); any failure falls back to offline.

## Stack

Next.js 16 (App Router, TS) · Tailwind v4 · framer-motion · lucide-react. Self-hosted
fonts; no runtime network calls in offline mode.

## Notes

All channels, signals, figures and identities are **synthetic** — no real accounts or
PII. Directional figures are illustrative. The takedown side of the same attack is a
sibling use case ("Surge Room"), out of scope here.
