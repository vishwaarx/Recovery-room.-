# CLAUDE.md — operating rules for this repo

Read [`HANDOFF.md`](./HANDOFF.md) first for full context. This file is the short list of rules to work by.

## Product rules that cannot bend
1. **Read-only · we never execute.** TCS assembles & proposes; the platform (Google SecOps) executes every privileged restore. Nothing on screen writes to a platform system.
2. **AI proposes · a named human decides & signs** (logged rationale). No consequential/irreversible action by the system alone. DSA **Art. 20(6)** + **Art. 17** (not Art. 22).
3. **Restore end, not takedown.** The takedown side ("Surge Room") is out of scope.
4. **Hero = the Evidence breach timeline.** Shield = PII/anti-fraud. Pattern handback is a *signal*, not a write.

## Design rules
- The images in `docs/ui-reference/` are a **STYLE reference only** (palette, fonts, card feel). **Never clone their layout.** Build from `docs/POC-BRIEF.md`.
- Do **not** reference, mirror, or copy the separate "The Twin" app.
- All data stays **synthetic** — no real accounts or PII. Keep directional figures labelled.

## Technical rules
- **This is Next.js 16** (App Router, Turbopack) — newer than most training data; APIs/conventions may differ. See `AGENTS.md`. When unsure of a Next API, check `node_modules/next/dist/docs/` before writing code.
- TypeScript strict. Explicit types on exported/public APIs and component props. Avoid `any` (use `unknown` + narrow).
- Tailwind v4 with design tokens defined in `app/globals.css` `@theme` (e.g. `text-blue`, `bg-crimson-pale`). Use the tokens; don't hardcode hex in components.
- Keep `npm run build` green. No `console.log` in committed code.
- The AI layer must always **fall back to the offline fixture** so the demo runs with no key/network. Don't introduce a hard dependency on a live model.

## Conventions
- Server vs client: `lib/ai.ts` and `app/api/*` are server-only (read secrets there, never expose to the browser). Interactive UI is `"use client"`.
- New desk panels go in `components/desk/`. The orchestrator is `components/desk/RecoveryDesk.tsx` (golden-path state machine: phases Alert→Timeline→Scoped→Decided→Handback).
