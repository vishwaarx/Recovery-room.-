# BUILD PLAN — THE RECOVERY ROOM (The Reconstruction POC)

*Single-page console, built strictly to the two locked UI reference images. Demoed live to YouTube C-suite.*
*Companion to `POC-BRIEF.md`. Where this plan and the brief differ, **this plan + the images win** (see §1 deltas).*

## 0 · UI reference is locked
Frontend is built **strictly** from the two images in `ui-reference/`:
- `01-console-top.png` — chrome, desk tabs, title, governing banner, stepper, the three columns (Shield · Evidence · Pattern).
- `02-console-decision-scoreboard.png` — Shield risk-chips, Evidence Recommend + confidence bar, Decision panel, Scoreboard, footer.

No screens, components, colours, or copy outside these two images. No reference to any other app.

## 1 · Deltas this forces on the brief (read first)
- **One single-page console**, not a multi-page queue→desk→scoreboard flow. Everything is on one scrolling page.
- **Three-column layout: SHIELD · EVIDENCE (hero) · PATTERN**, then a full-width **Decision** panel, then a 4-tile **Scoreboard**, then a footer.
- **The Imposter Check (B) is NOT a two-claimant screen** — that element is absent from the images, so it's out. B is expressed as the **Shield column** (PII/anti-fraud masking + risk chips) + the Evidence **"Owner · identity recovered ✓"** row + the Recommend **"Why"** line. Build it exactly that way.
- **Pattern + Handback are IN, as display** (attacker-playbook tag, the `1 → 7` fan-out, the handback scoreboard tile). No live matcher engine needed — these are presentation, seeded from data.
- **Runs offline · all synthetic.** The AI proposal, confidence (0.96), risk-tags and recommendation are **deterministic and pre-authored** — no live API call. (Optional live-LLM toggle is OUT of this POC.)
- **Sample data is the reference's data** (supersedes the brief's placeholders): channel `@gridtech-news` → "Tesla Live Events"; key added 04:12 UTC; renamed 04:19; 412 videos; confidence 0.96; 40 min vs ~3 weeks; fan-out 1→7; same ASN, 7-minute window; payout IBAN reset/frozen.

## 2 · Tech stack & setup
- **Next.js (App Router, TypeScript)** + **Tailwind CSS v4** + **framer-motion** (assemble animation) + **lucide-react** (icons: §/scale, shield, grid, check, alert-triangle, arrow-right).
- Fonts via `next/font` (self-hosted → works offline): one neutral **sans** for body/headings; one **mono** for the console tag, timestamps (`04:12 UTC`), confidence (`0.96`), and footer-left.
- Fresh standalone project folder (name TBD with user). Built clean — nothing copied or referenced from another app.
- **Offline-first:** no runtime network calls; all data + AI outputs are local fixtures. `npm run build` must pass; `npm run dev` for the demo.

## 3 · Page structure (top → bottom, mapped to the images)
1. **Top chrome bar** — TCS logo · divider · YouTube play-mark + "YouTube" · right (mono, grey): `THE RESIDUAL CONSOLE · Prototype · all synthetic · runs offline`.
2. **Desk tabs** (4, horizontal cards): `Surge Room` (eyebrow TRUST & SAFETY) · `Evidence Desk` (TRUST & SAFETY) · **`Recovery Room` (TECHNICAL SERVICE DELIVERY) — ACTIVE** (blue border, pale-blue fill) · `Copyright Desk` (TRUST & SAFETY · COPYRIGHT). Non-active tabs are inert/visually-disabled (shown, not clickable in POC).
3. **Title block** — eyebrow (blue) `TECHNICAL SERVICE DELIVERY`; H1 `Account hijack — channel renamed & stripped`; sub `Verified channel taken over, renamed "Tesla Live Events", 412 videos deleted, payout redirected.`
4. **Governing banner** (pale-indigo, § glyph) — bold `AI sorts and proposes. A named human decides. Confidence decides who.` + grey `No consequential or irreversible action is taken by the system alone (DSA Art. 22).`
5. **Stepper** (5) — `1 Alert · 2 Timeline · 3 Scoped · 4 Decided · 5 Handback`. Numbered rings; completed/active in blue, step 4 filled, step 5 faint.
6. **Three columns:**
   - **SHIELD** (left) — icon + `SHIELD` / `Protect the person`; `PII / ANTI-FRAUD SHIELD`; body *"Owner and attacker PII masked. Financial details are revealed only to authorise the scoped restore."*; navy **shielded-media panel** (grid glyph + `SYNTHETIC MEDIA — SHIELDED`); risk chips (cream/amber, dot): `Login from new ASN / new geo`, `Payout IBAN changed before first transfer`.
   - **EVIDENCE** (centre, **HERO** — blue 2px border + `HERO` pill) — header `EVIDENCE` / `Assemble & propose · the spine`; rows: `Channel → was @gridtech-news`, `Renamed to → "Tesla Live Events" · 04:19`, `Owner → identity recovered ✓`; `PLATFORM SIGNALS` 2-col stat cards: `Hardware key added · 04:12 UTC`, `Videos deleted · 412`, `Payout account · IBAN reset`, `Session origin · new ASN / new geo`; **RECOMMEND** box (pale blue) with the recommendation + `Why:` line; **Recommendation confidence** row + `0.96` + blue progress bar (~96%).
   - **PATTERN** (right) — `PATTERN` / `Fingerprint & hand back`; `ATTACKER PLAYBOOK`; green tag `tactic · key→rename→strip→payout`; big `1 → 7` `FAN-OUT` card; text *"The same sequence appears on 7 channels this week — same ASN, same payout pattern, same 7-minute window."*
7. **Decision panel** (full-width, light) — `Decision` + right `AI proposed · a named human decides`; input placeholder `One-line rationale — required before signing`; buttons `Confirm hijack · approve scoped restore` (blue, primary) + `Escalate to SecOps` (outline); caption (⚠) *"Irreversible actions open a named confirm gate — the human signs, the platform executes."*
8. **Scoreboard** (4 tiles) — `TIME TO SCOPED PLAN · 40 min · vs ~3 weeks` · `VIDEOS IN RESTORE SCOPE · 412 · owner-confirmed` · `PAYOUT · frozen · before transfer` · `HANDBACK · SecOps detection · step-one alert`.
9. **Footer** — left (mono, grey) `All footage, channels, signals & metrics are SYNTHETIC · runs offline`; right (bold + blue) `We augment, never compete — the handback is a signal we pass to you, not a write into your stack.`

## 4 · Component inventory
`TopBar` · `DeskTabs` (tab card) · `TitleBlock` · `GoverningBanner` · `Stepper`(step node) · `ShieldPanel`(`ShieldedMedia`, `RiskChip`) · `EvidencePanel`(`KVRow`, `SignalCard`, `RecommendBox`, `ConfidenceBar`) · `PatternPanel`(`PlaybookTag`, `FanOutCard`) · `DecisionPanel`(`RationaleInput`, primary/outline buttons, `ConfirmGate` caption) · `Scoreboard`(`MetricTile`) · `Footer`.

## 5 · Design tokens (read from the images — refine against the PNGs during build)
- **Blue (primary):** active tab/border, buttons, stepper, recommend, confidence bar — deep blue ~`#2f6fdb`; pale fill ~`#eef4ff`.
- **Green (Pattern):** ~`#15803d`; pale tag bg ~`#eaf6ee`.
- **Amber (risk chips / warnings):** dot ~`#c98a00`; cream bg ~`#fbf4e1`.
- **Navy (shielded media):** ~`#0f1f3a`.
- **Ink:** headings ~`#0f172a`; body ~`#5b6573`; muted ~`#8a93a0`.
- **Surfaces:** card white; section bg ~`#f7f8fa`; hairline ~`#e6e8ec`.
- **Mono** for: console tag, timestamps, `0.96`, footer-left. **Radius** ~10–12px on cards. Generous whitespace, restrained — institutional.

## 6 · Data model (single fixture, exact to the reference)
`recoveryCase` object — synthetic, no PII:
```
channelWas: "@gridtech-news"      renamedTo: "Tesla Live Events"   renamedAt: "04:19"
owner: { status: "identity recovered", verified: true }
signals: [
  { label: "Hardware key added", value: "04:12 UTC" },
  { label: "Videos deleted", value: "412" },
  { label: "Payout account", value: "IBAN reset" },
  { label: "Session origin", value: "new ASN / new geo" },
]
riskChips: ["Login from new ASN / new geo", "Payout IBAN changed before first transfer"]
recommendation: { action: "Confirm hijack and approve the scoped restore list (412 videos, payout reset). Platform / SecOps executes the restore.",
  why: "Owner identity is re-verified, the payout was frozen pre-transfer, and the timeline is unambiguous. Confidence 0.96 supports a signed scoped restore.",
  confidence: 0.96 }
pattern: { tactic: "key→rename→strip→payout", fanOut: { from: 1, to: 7 },
  note: "The same sequence appears on 7 channels this week — same ASN, same payout pattern, same 7-minute window." }
scoreboard: { timeToScopedPlan: "40 min / vs ~3 weeks", videosInScope: "412 / owner-confirmed", payout: "frozen / before transfer", handback: "SecOps detection / step-one alert" }
```
Plus an internal **timeline event list** (for the assemble animation, ordered): anomalous login (new ASN/geo) → session token cloned → hardware key added 04:12 → recovery details changed → renamed 04:19 → 412 videos deleted → 6 scam streams uploaded → payout IBAN changed (frozen pre-transfer). Each event has `{ time, label, source, risk }`.

## 7 · Intelligence layer (offline, deterministic)
- The "AI proposes" outputs — risk-tagging, the recommendation text, the `Why`, confidence `0.96` — are **pre-authored fixtures** presented as the AI's proposal. **No network, no key, fully offline** (matches the "runs offline" claim and de-risks the live demo).
- Framed in copy and structure exactly as the file's governing rule: **AI proposes; the named human signs; the platform executes.** The intelligence sits in the assembly + recommendation layer; the human owns the decision; nothing writes to a platform system.
- *(A live-LLM swap is explicitly OUT of scope for this POC; the deterministic engine is the deliverable.)*

## 8 · Interaction & state (produces the states the images show)
- **Stepper-driven flow** culminating in the "Decided" state shown in the images:
  1. **Alert** — case loads.
  2. **Timeline (THE WOW)** — the Evidence column's timeline/signals **self-assemble** in one continuous motion (staggered framer-motion), ending with the **payout/exfiltration line igniting** (amber→flag). This is the hero beat.
  3. **Scoped** — the scoped restore list (412 videos, payout reset) + Recommend box + confidence bar fill to 0.96.
  4. **Decided** — analyst types the one-line rationale (required) → `Confirm hijack · approve scoped restore` opens the **named confirm gate** → signed; or `Escalate to SecOps`.
  5. **Handback** — the attacker-playbook fingerprint shown as the signal passed back (Pattern panel + handback tile); footer line lands.
- Rationale field **required before** the confirm button enables (the sign gate). Reduced-motion fallback: instant render, no animation.
- All visible UI stays pixel-faithful to the images; interactions only drive between the states the images depict.

## 9 · Milestones
- **M1 · Scaffold** — fresh Next.js + Tailwind + framer-motion + lucide; fonts; offline check; design tokens from §5; empty page shell.
- **M2 · Static fidelity** — build the full single page to match both images exactly (all 9 regions, copy, tokens) in the static "Decided" state. *Gate: side-by-side matches the PNGs.*
- **M3 · Data + intelligence** — wire the §6 fixture + §7 deterministic proposal so every value renders from data (not hard-coded JSX).
- **M4 · The wow + flow** — stepper state machine + the Evidence self-assemble animation (the hero beat) + the exfiltration-line ignite.
- **M5 · Decision + sign gate** — rationale-required, confirm gate, signed/escalated states, handback reveal.
- **M6 · Polish + verify** — spacing/contrast/motion polish; reduced-motion; responsive (desktop-first, no horizontal overflow); `npm run build` clean; click-through the golden path in a browser; capture demo screenshots.

## 10 · Acceptance criteria
1. The static page is **visually faithful** to both reference images (layout, copy, colours, the HERO Evidence emphasis).
2. The **wow** lands: the Evidence timeline visibly self-assembles and the payout-exfiltration line ignites.
3. The **rules hold on screen**: AI proposes · named human signs (rationale-gated) · platform/SecOps executes · handback is a signal — and the footer/banner say so.
4. **Runs offline** — no network calls; `build` passes; demo runs from `dev`.
5. All data visibly **synthetic**; no real PII; values match the reference fixture.

## 11 · Open decisions (need a quick call before M1)
1. **Project/folder name** for the standalone app (e.g. `recovery-room`)? 
2. **DSA citation in the banner:** the image shows `DSA Art. 22`. For fidelity I'll reproduce it as shown — but the correct article for "no solely-automated decision" is **Art. 20(6)** (+ Art. 17 statement of reasons). Keep Art. 22 to match the image, or correct it? *(Recommend: correct it — it's said to Google.)*
3. Confirm **offline-deterministic** intelligence (recommended, per "runs offline") vs a live-LLM toggle (adds a network dependency to a live exec demo).

---
*Frontend built strictly from the two `ui-reference/` images. All data synthetic · no PII · runs offline. TCS × Google/YouTube · Technical Service Delivery.*
