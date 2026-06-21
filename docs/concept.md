# Use Case 3 — THE RECOVERY ROOM

*Technical Service Delivery · hijacked-channel account recovery · the case Google explicitly asked for.*

**Framework:** Shield · Evidence · Pattern — one console, a person decides, the signal goes back.
**Governing rule:** AI sorts and proposes. A named human decides. Confidence decides who. No consequential or irreversible action is ever taken by the system alone (DSA Art. 22).
**Block fit for this case:** Shield mode = **PII / anti-fraud** · Hero block = **Evidence** (the breach timeline) · Pattern is strong support (attacker-playbook fingerprint).

**The two things that cannot bend**
1. **We augment Google, never compete, and stay in TCS scope.** This is the cleanest "augment, don't compete" story of the four: every restoration step — account lockout, session kill, password rotation, role revert, DB rollback of deleted content, strike removal, AdSense re-link — is a **privileged platform action that stays Google's.** We never run them and never claim them. TCS compresses the slow part in the middle: the cross-system investigation and verification a person stitches by hand, and hands the platform a verified, scoped restore list. Nothing on screen touches a Google system.
2. **Every lens answers how, why, and how we pass it back — at depth.** The depth *is* the pitch.

**The problem, in one sentence the room feels:** a creator is locked out of their own hijacked channel — the attacker added a hardware security key (which defeats self-recovery), changed the recovery details, renamed the channel, mass-deleted videos, uploaded crypto-scam streams, and switched the payout — and today a reviewer has to hop across consoles by hand to reconstruct what happened before anyone can safely restore it. **This is the *restore-the-victim* end of the same hijacked-channel attack the Surge Room takes down.**

---

### 1 · Signals in — from your tools

We read, not generate. On a recovery case, the console pulls from your stack:

- **Login history** — IP / device / geo per session, against the account's baseline (the anomalous new-device, new-country session stands out).
- **Session-token audit** — evidence of cookie-theft / session transfer (session cloned, no password change → points to malware).
- **Structural change-log** — recovery email/phone changes, **hardware security key added**, new manager/editor roles, AdSense Publisher ID change, bulk deletions, channel rename.
- **Content & strike state** — videos deleted, scam uploads added, strikes incurred during the compromise window.
- **Payout / monetization state** — the destination bank/wallet and when it changed.
- **The routing queue** that placed this recovery ticket in front of an analyst.

> **Scope guardrail:** all of this is data your systems already hold. We don't build identity or device intelligence to rival yours — we read your logs and stitch them into one picture.

### 2 · How we use them — Evidence + Pattern

The **Evidence block is the hero here.** It stitches the breach across systems into **one risk-tagged timeline with the reasoning shown**:

> new-device / new-country login → hardware key added two minutes later → recovery details changed → channel renamed "Tesla Live Events" → 412 videos deleted → six crypto livestreams uploaded → payout switched → two strikes.

The load-bearing line is flagged: *"payout changed two hours after the key was added → money exfiltration → prioritise."* The AI then **proposes the identity verdict** from pre-compromise history plus the owner's submitted proof, and lays out the **remediation playbook** — the exact scoped list the platform will execute: roles to revert, content to roll back (with timestamps), strikes the attacker caused, the legitimate publisher ID to re-link.

The **Pattern block** matches the case to known takeover waves — clustering by **phishing kit + beneficiary bank/wallet + timing signature.** Confirmed victims of a recognised wave clear fast against a validated playbook; novel tradecraft, high-value channels, and contested ownership go to a human.

> **Scope guardrail:** we assemble the timeline and *propose* the verdict and the restore list. We never execute a recovery action and never decide identity on our own.

### 3 · What the TCS person does

A **recovery analyst** (BPS), with the shield on:

- **Shield is in PII / anti-fraud mode** — the case is saturated with sensitive identity and financial data, so Shield masks the values the reviewer doesn't need raw (*"payout bank ••••4821 changed 2h after the key was added"*; *"ID name matches owner ✓"* without surfacing the document), keeps access least-privilege, and logs every reveal. Its second job is anti-manipulation: surface the attacker's social-engineering footprint and any fraudulent ownership claim, so the analyst isn't tricked into restoring the *wrong* party.
- The analyst **decides the one judgement a machine shouldn't make alone: is this a genuine hijack, and who is the true owner.** A human click, logged rationale.
- On confirmation, the analyst **hands the platform the exact, scoped restore list** and signs off each irreversible step — *Google SecOps runs the lockout, session kill, role revert, DB rollback, strike removal, and AdSense re-link.* TCS supplies the verified list; the platform performs the privileged actions.

> **Scope guardrail:** identity and the restore scope are decided and signed by a named human; the privileged restore is executed by the platform. We are the investigation layer, not the recovery engine.

### 4 · The passback

The confirmed case becomes an **attacker-playbook fingerprint** — phishing kit + beneficiary cluster + the add-key→rename→delete→redirect sequence + timing — handed back upstream.

What changes: the **next victim of the same wave clears faster**, because the playbook is already validated and the front door can flag the kit's signature earlier. Note this is an **attacker fingerprint, distinct from the Surge Room's content fingerprint** — different shape, same flywheel, same shrinking queue.

> **Scope guardrail:** the handback is a *signal we pass to you* — a takeover-kit fingerprint — **not a write into your stack.** You decide what to do with it.

### 5 · What it looks like (on-screen run of show, ~3 min)

1. **Locked out.** A synthetic creator can't access their channel; it's now "Tesla Live Events" running crypto streams. The owner has filed for recovery.
2. **The desk assembles.** The Evidence block draws the breach timeline across login, token, structural-change, content, and payout logs — each entry risk-tagged, the money-exfiltration line flagged.
3. **Pattern check.** The console matches the case to a known phishing-kit wave; a validated playbook is offered. (A novel-tradecraft branch is ready to show the human-deep path.)
4. **The analyst decides.** Shielded PII view. The analyst confirms genuine hijack, verifies the true owner against pre-compromise history + proof, and approves the scoped restore list — signing each irreversible step.
5. **Handover & restore.** The verified list goes to Google SecOps, which executes lockout → session kill → role revert → content rollback → strike removal → AdSense re-link. The console shows the restore confirmed, not performed by us.
6. **Handback.** The attacker-playbook fingerprint goes upstream; the next victim of the wave clears faster.
7. **Scoreboard.** Time-to-restore in **hours** from a multi-week baseline; investigation-glue time removed; repeat-wave victims cleared against the playbook; queue shrinks.

**The line to land as it runs:** "We didn't recover the account — your systems did, exactly as they do today. What we removed was the hours an analyst spends reconstructing the breach by hand across five consoles, and the risk of restoring the wrong person. Same machine that took down the surge — this is the other end of that attack, restoring the victim instead of removing the threat."

---

*All creators, signals, figures and identities are synthetic and illustrative — no real accounts or PII. Directional figures are tagged as such. TCS × Google/YouTube · Technical Service Delivery.*
