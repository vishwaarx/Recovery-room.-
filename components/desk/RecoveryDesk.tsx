"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, ShieldCheck, Hand } from "lucide-react";
import type { Proposal, RecoveryCase } from "@/lib/types";
import { isContested } from "@/lib/verdict";
import { Stepper } from "./Stepper";
import { ShieldPanel, type ShieldRow } from "./ShieldPanel";
import { EvidencePanel } from "./EvidencePanel";
import { PatternPanel } from "./PatternPanel";
import { BreachTimeline } from "./BreachTimeline";
import { ImposterCheck } from "./ImposterCheck";
import { RecommendCard } from "./RecommendCard";
import { DecisionBar } from "./DecisionBar";
import { RestoreHandoff, EscalatedPanel } from "./RestoreHandoff";
import { Scoreboard } from "./Scoreboard";

const PHASE = { ALERT: 1, TIMELINE: 2, SCOPED: 3, DECIDED: 4, HANDBACK: 5 } as const;

/** Labelled divider that demarcates each stage of the desk workflow. */
function SectionHeader({ n, title, hint }: { n: number; title: string; hint?: string }) {
  return (
    <div className="mb-5 mt-12 flex items-center gap-3">
      <span className="tnum flex h-6 w-6 flex-none items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
        {n}
      </span>
      <h2 className="flex-none text-[12px] font-bold uppercase tracking-[0.07em] text-ink">{title}</h2>
      {hint && <span className="flex-none text-[12px] text-muted">· {hint}</span>}
      <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
    </div>
  );
}

export function RecoveryDesk({ data }: { data: RecoveryCase }) {
  const [phase, setPhase] = useState<number>(PHASE.ALERT);
  const [owner, setOwner] = useState<"A" | "B" | null>(null);
  const [rationale, setRationale] = useState("");
  const [outcome, setOutcome] = useState<"open" | "signed" | "escalated">("open");
  const [executed, setExecuted] = useState(false);
  const [proposal, setProposal] = useState<Proposal>({
    recommendation: data.recommendation,
    source: "offline",
  });

  // Fetch the recommendation (live model if a key is set; offline fixture otherwise).
  useEffect(() => {
    let alive = true;
    fetch(`/api/recommend?case=${data.id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((p: Proposal | null) => {
        if (alive && p?.recommendation) setProposal(p);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [data.id]);

  // Auto-play the reconstruction: Alert → Timeline (assemble) → Scoped.
  const run = useCallback(() => {
    setPhase(PHASE.ALERT);
    setOwner(null);
    setRationale("");
    setOutcome("open");
    setExecuted(false);
    const t1 = setTimeout(() => setPhase(PHASE.TIMELINE), 650);
    const t2 = setTimeout(() => setPhase(PHASE.SCOPED), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => run(), [run]);

  const onSign = () => {
    if (!owner || !rationale.trim()) return;
    setOutcome("signed");
    setPhase(PHASE.DECIDED);
    setTimeout(() => {
      setPhase(PHASE.HANDBACK);
      setExecuted(true);
    }, 1400);
  };

  const onEscalate = () => {
    setOutcome("escalated");
    setPhase(PHASE.DECIDED);
  };

  const assembled = phase >= PHASE.TIMELINE;
  const scoped = phase >= PHASE.SCOPED;
  const ownerLabel = owner ? data.claimants.find((c) => c.id === owner)?.label ?? null : null;

  // Per-case Shield confirmations — masked identity checks + attacker-changed contacts.
  const payoutItem = data.restoreList.find((r) => /payout/i.test(r.label));
  const payoutMasked = payoutItem?.detail.match(/•{2,}\w+/)?.[0] ?? "••••0000";
  const payoutIsWallet = /wallet|crypto/i.test(payoutItem?.detail ?? "");
  const flagged = data.timeline.find((e) => e.flagged);
  const hasKey = data.timeline.some((e) => /key/i.test(e.title));
  const payoutOffset = (flagged?.offset ?? "later").replace(/^\+/, "");
  const ownerRef = data.claimants.find((c) => c.id === data.proposedOwner)?.label ?? "verified owner";
  const shieldRows: ShieldRow[] = [
    { label: "Government ID", value: "•••• •••• ••27", status: "match", statusText: "name match" },
    { label: "Date of birth", value: "•• / •• / 19••", status: "match", statusText: "match" },
    { label: "Recovery email", value: "•••@•••.com", status: "attacker", statusText: "changed by attacker" },
    { label: "Recovery phone", value: "+• ••• ••• ••18", status: "attacker", statusText: "changed by attacker" },
    {
      label: payoutIsWallet ? "Payout wallet" : "Payout bank",
      value: payoutMasked,
      status: "after-key",
      statusText: `changed ${payoutOffset} ${hasKey ? "after key" : "after recovery swap"}`,
    },
    { label: "Last good login", value: "home metro · owner device", status: "baseline", statusText: "pre-compromise" },
  ];

  // Contested ownership (no clear true owner) → the escalate path. Show the value callout.
  const contested = isContested(data.claimants);

  return (
    <main className="mx-auto max-w-(--shell-max) px-7 pt-7">
      {/* Case header */}
      <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-blue">
        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
        Recovery queue
      </Link>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-blue">Technical Service Delivery · account hijack</p>
          <h1 className="mt-1.5 text-[27px] font-extrabold leading-[1.12] text-ink">
            {data.channelWas} — channel renamed &amp; stripped
          </h1>
          <p className="mt-1.5 text-[14.5px] text-muted">
            Verified channel taken over, renamed “{data.channelNow}”, {data.videos} videos deleted, payout
            redirected. <span className="text-faint">· {data.subs} subscribers · {data.filedAgo}</span>
          </p>
        </div>
        <span className="rounded-pill bg-green-pale px-3 py-1.5 text-[11.5px] font-semibold text-green-ink">
          {data.waveTag}
        </span>
      </div>

      {/* Governing banner — one compact line */}
      <div className="mt-5 flex items-center gap-2.5 rounded-[10px] border border-blue-line bg-blue-pale px-4 py-2.5">
        <ShieldCheck className="h-4 w-4 flex-none text-blue" strokeWidth={2.2} aria-hidden="true" />
        <p className="text-[12.5px] leading-snug">
          <span className="font-semibold text-ink">AI proposes · a named human decides · the platform executes.</span>{" "}
          <span className="text-muted">No system-only action · DSA Art. 20(6) · 17.</span>
        </p>
      </div>

      {/* Stepper + replay */}
      <div className="mt-6 flex items-center gap-4">
        <div className="flex-1">
          <Stepper current={phase} />
        </div>
        <button
          type="button"
          onClick={run}
          className="flex flex-none items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 text-[12px] font-medium text-faint transition-colors hover:bg-wash hover:text-muted"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
          Replay
        </button>
      </div>

      <SectionHeader n={1} title="Assemble the case" hint="three lenses · Shield · Evidence · Pattern" />
      <div className="desk-cols">
        <ShieldPanel rows={shieldRows} ownerRef={ownerRef} />
        <EvidencePanel
          data={data}
          ownerLabel={outcome === "signed" ? ownerLabel : null}
          contested={contested}
        />
        <PatternPanel pattern={data.pattern} />
      </div>

      {/* Reconstructed timeline — full width below the three lenses */}
      <div className="mt-4">
        <BreachTimeline events={data.timeline} assembled={assembled} />
      </div>

      <SectionHeader n={2} title="Verify the true owner" hint="AI proposes · you decide" />
      <div id="imposter" className="flex scroll-mt-20 flex-col gap-4">
        {contested && (
          <div className="elev flex items-start gap-3 rounded-[12px] border border-amber-line bg-amber-pale/60 px-5 py-4">
            <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-[8px] bg-amber text-white">
              <Hand className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[14px] font-bold text-ink">Protective hold</p>
              <p className="mt-1 text-[13px] leading-relaxed text-body">
                Ownership is contested — restoring to either party would itself be a harm, so the system does not
                pick. The takeover is confirmed and already contained (payout frozen, channel name &amp; videos held);
                the case routes to a Tier-3 identity review with the breach evidence fully assembled. Nothing
                irreversible has happened.
              </p>
            </div>
          </div>
        )}
        <RecommendCard recommendation={proposal.recommendation} source={proposal.source} revealed={scoped} />
        <ImposterCheck
          claimants={data.claimants}
          proposedOwner={data.proposedOwner}
          selected={owner}
          onSelect={setOwner}
          locked={outcome !== "open"}
        />
      </div>

      <SectionHeader n={3} title="Decide & sign" hint="named human · logged rationale" />
      <div>
        {outcome === "signed" ? (
          <RestoreHandoff
            items={data.restoreList}
            ownerLabel={ownerLabel ?? "the verified owner"}
            rationale={rationale.trim()}
            executed={executed}
          />
        ) : outcome === "escalated" ? (
          <EscalatedPanel onReopen={() => { setOutcome("open"); setPhase(PHASE.SCOPED); }} />
        ) : (
          <DecisionBar
            ownerSelected={!!owner}
            ownerLabel={ownerLabel}
            rationale={rationale}
            setRationale={setRationale}
            onSign={onSign}
            onEscalate={onEscalate}
          />
        )}
      </div>

      <SectionHeader n={4} title="Outcome" hint="value the platform sees" />
      <div>
        <Scoreboard tiles={data.scoreboard} />
      </div>
    </main>
  );
}
