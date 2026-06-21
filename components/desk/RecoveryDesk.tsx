"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import type { Proposal, RecoveryCase } from "@/lib/types";
import { Stepper } from "./Stepper";
import { ShieldPanel } from "./ShieldPanel";
import { ReconstructionTimeline } from "./ReconstructionTimeline";
import { ImposterCheck } from "./ImposterCheck";
import { RecommendCard } from "./RecommendCard";
import { DecisionBar } from "./DecisionBar";
import { RestoreHandoff, EscalatedPanel } from "./RestoreHandoff";
import { Scoreboard } from "./Scoreboard";

const PHASE = { ALERT: 1, TIMELINE: 2, SCOPED: 3, DECIDED: 4, HANDBACK: 5 } as const;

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

      {/* Governing banner */}
      <div className="mt-5 flex items-start gap-3 rounded-[12px] border border-blue-line bg-blue-pale px-5 py-3.5">
        <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-[6px] bg-blue text-[13px] font-bold text-white" aria-hidden="true">
          §
        </span>
        <p className="text-[14px] leading-relaxed text-ink">
          <span className="font-bold">AI assembles and proposes. A named human decides.</span>{" "}
          <span className="text-muted">
            No consequential or irreversible action is taken by the system alone (DSA Art. 20(6); statement of reasons
            under Art. 17).
          </span>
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

      {/* Hero row: timeline + (shield, recommend) */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
        <ReconstructionTimeline events={data.timeline} assembled={assembled} />
        <div className="flex flex-col gap-4">
          <ShieldPanel />
          <RecommendCard recommendation={proposal.recommendation} source={proposal.source} revealed={scoped} />
        </div>
      </div>

      {/* Imposter check */}
      <div id="imposter" className="mt-4 scroll-mt-20">
        <ImposterCheck
          claimants={data.claimants}
          proposedOwner={data.proposedOwner}
          selected={owner}
          onSelect={setOwner}
          locked={outcome !== "open"}
        />
      </div>

      {/* Decision / handoff / escalation */}
      <div className="mt-4">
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

      {/* Scoreboard */}
      <div className="mt-8">
        <Scoreboard tiles={data.scoreboard} />
      </div>
    </main>
  );
}
