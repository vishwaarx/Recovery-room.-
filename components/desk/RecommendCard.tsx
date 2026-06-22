"use client";

import type { ProposalSource, Recommendation } from "@/lib/types";

export function RecommendCard({
  recommendation,
  source,
  revealed,
}: {
  recommendation: Recommendation;
  source: ProposalSource;
  revealed: boolean;
}) {
  const pct = Math.round(recommendation.confidence * 100);
  // Fill colour reflects the level: low = crimson, mid = amber, high = green.
  const tone = pct >= 80 ? "bg-green" : pct >= 55 ? "bg-amber-dot" : "bg-crimson";
  return (
    <section className="elev rounded-[14px] border border-blue-line bg-blue-pale p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-blue">AI recommendation</p>
        <span
          className="rounded-[5px] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-muted"
          title={source === "live" ? "Live model recommendation" : "Offline deterministic recommendation"}
        >
          {source === "live" ? "Live · Azure" : "Offline"}
        </span>
      </div>
      <p className="mt-2 text-[15px] font-bold leading-snug text-ink">{recommendation.action}</p>
      <p className="mt-2 text-[13px] leading-relaxed text-body">
        <span className="font-semibold text-ink">Why:</span> {recommendation.why}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[12.5px] text-muted">Recommendation confidence</span>
        <span className="tnum font-mono text-[14px] font-semibold text-ink">
          {recommendation.confidence.toFixed(2)}
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-sunken">
        <div
          className={`bar-fill h-full rounded-full ${tone}`}
          style={{ width: revealed ? `${pct}%` : "0%" }}
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 text-[11.5px] text-muted">Confidence decides who reviews — it never decides the case.</p>
    </section>
  );
}
