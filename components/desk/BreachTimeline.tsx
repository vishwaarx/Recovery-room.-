"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Flag, Loader2, Check } from "lucide-react";
import type { BreachEvent, RiskLevel } from "@/lib/types";

const EASE = [0.2, 0, 0, 1] as const;

const RISK_DOT: Record<RiskLevel, string> = {
  info: "bg-faint",
  elevated: "bg-blue",
  high: "bg-amber-dot",
  critical: "bg-crimson",
};
const RISK_LABEL: Record<RiskLevel, string> = {
  info: "Info",
  elevated: "Elevated",
  high: "High",
  critical: "Critical",
};
const RISK_CHIP: Record<RiskLevel, string> = {
  info: "text-muted bg-sunken",
  elevated: "text-blue bg-blue-pale",
  high: "text-amber bg-amber-pale",
  critical: "text-crimson-ink bg-crimson-pale",
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const node = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } };

/** Horizontal breach timeline — events along a left→right rail, with a detail pane
    below that fills the width (replaces the narrow vertical list). */
export function BreachTimeline({ events, assembled }: { events: BreachEvent[]; assembled: boolean }) {
  const flaggedId = events.find((e) => e.flagged)?.id;
  const [sel, setSel] = useState<string>(flaggedId ?? events[0]?.id);
  const selected = events.find((e) => e.id === sel) ?? events[0];

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-bold text-ink">Reconstructed timeline</h2>
          <p className="mt-1 text-[12.5px] text-muted">
            Assembled from 5 separate logs · click an event for the reasoning
          </p>
        </div>
        <AssembleStatus assembled={assembled} count={events.length} />
      </div>

      {/* The rail */}
      <div className="mt-6 overflow-x-auto pb-1">
        <motion.div
          variants={container}
          initial="hidden"
          animate={assembled ? "show" : "hidden"}
          className="relative grid min-w-[640px] gap-3"
          style={{ gridTemplateColumns: `repeat(${events.length}, minmax(0, 1fr))` }}
        >
          <span className="pointer-events-none absolute left-2 right-2 top-[7px] h-px bg-hairline" aria-hidden="true" />
          {events.map((e) => {
            const on = e.id === sel;
            const flagged = !!e.flagged;
            return (
              <motion.button
                key={e.id}
                variants={node}
                type="button"
                onClick={() => setSel(e.id)}
                className="group relative flex flex-col items-center text-center"
              >
                <span className={`z-10 h-3.5 w-3.5 flex-none rounded-full ring-4 ring-ground ${RISK_DOT[e.risk]}`} />
                <span className="tnum mt-2 font-mono text-[11.5px] font-semibold text-ink">{e.clock}</span>
                <span className="tnum font-mono text-[10px] text-faint">{e.offset}</span>
                <div
                  className={[
                    "mt-2 flex min-h-[88px] w-full flex-col rounded-[10px] border px-2.5 py-2 transition-colors",
                    flagged
                      ? "border-crimson-line bg-crimson-pale"
                      : on
                        ? "border-blue bg-blue-pale"
                        : "border-hairline bg-raised group-hover:border-blue-line",
                  ].join(" ")}
                >
                  <div className="flex flex-1 items-start justify-center gap-1">
                    {flagged && <Flag className="mt-0.5 h-3 w-3 flex-none text-crimson" strokeWidth={2.5} fill="currentColor" />}
                    <p className={`line-clamp-3 text-[11.5px] font-semibold leading-tight ${flagged ? "text-crimson-ink" : "text-ink"}`}>
                      {e.title}
                    </p>
                  </div>
                  <span className={`mx-auto mt-1.5 inline-block flex-none rounded-[4px] px-1.5 py-0.5 text-[9.5px] font-semibold ${RISK_CHIP[e.risk]}`}>
                    {RISK_LABEL[e.risk]}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Detail of the selected event — fills the full width */}
      <div className="mt-5 rounded-[11px] border border-hairline bg-raised px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tnum font-mono text-[12px] font-semibold text-ink">
            {selected.clock} · {selected.offset}
          </span>
          <p className="text-[13.5px] font-semibold text-ink">{selected.title}</p>
          {selected.flagged && (
            <span className="rounded-[5px] bg-crimson px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em] text-white">
              Money exfiltration · prioritise
            </span>
          )}
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-body">{selected.why}</p>
        <p className="mt-2 font-mono text-[11px] text-faint">Source · {selected.source}</p>
      </div>
    </section>
  );
}

function AssembleStatus({ assembled, count }: { assembled: boolean; count: number }) {
  return (
    <span
      className={[
        "flex flex-none items-center gap-1.5 rounded-pill px-3 py-1.5 text-[12px] font-medium",
        assembled ? "bg-green-pale text-green-ink" : "bg-blue-pale text-blue",
      ].join(" ")}
    >
      {assembled ? (
        <>
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
          Reconstructed · 5 sources · {count} events
        </>
      ) : (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2.5} />
          Assembling breach…
        </>
      )}
    </span>
  );
}
