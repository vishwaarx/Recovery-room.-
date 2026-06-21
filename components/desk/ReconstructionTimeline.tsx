"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Flag, Loader2, Check } from "lucide-react";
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

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};
const node = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

interface Props {
  events: BreachEvent[];
  assembled: boolean;
}

export function ReconstructionTimeline({ events, assembled }: Props) {
  const flaggedId = events.find((e) => e.flagged)?.id;
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    flaggedId ? { [flaggedId]: true } : {},
  );
  const toggle = (id: string) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  return (
    <section className="rounded-[14px] border-2 border-blue bg-ground p-6 shadow-[0_2px_14px_rgba(47,111,219,0.10)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[16px] font-bold text-ink">Breach reconstruction</h2>
            <span className="rounded-[6px] bg-blue-pale px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-blue">
              Hero
            </span>
          </div>
          <p className="mt-1 text-[13px] text-muted">
            Assembled from 5 separate logs · AI proposes, it does not decide
          </p>
        </div>
        <AssembleStatus assembled={assembled} count={events.length} />
      </div>

      <motion.ol
        variants={container}
        initial="hidden"
        animate={assembled ? "show" : "hidden"}
        className="relative mt-6"
      >
        {/* the spine */}
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-hairline" aria-hidden="true" />
        {events.map((e) => (
          <TimelineNode key={e.id} event={e} open={!!open[e.id]} onToggle={() => toggle(e.id)} />
        ))}
      </motion.ol>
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

function TimelineNode({
  event,
  open,
  onToggle,
}: {
  event: BreachEvent;
  open: boolean;
  onToggle: () => void;
}) {
  const flagged = !!event.flagged;
  return (
    <motion.li variants={node} className="relative pl-7 pb-3 last:pb-0">
      <span
        className={[
          "absolute left-0 top-[14px] h-3.5 w-3.5 rounded-full ring-4 ring-ground",
          RISK_DOT[event.risk],
        ].join(" ")}
        aria-hidden="true"
      />
      <div
        className={[
          "rounded-[11px] border transition-colors",
          flagged ? "border-crimson-line bg-crimson-pale ignite" : "border-hairline bg-raised",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-start gap-3 px-4 py-3 text-left"
        >
          <div className="flex-none pt-0.5">
            <span className="tnum block font-mono text-[12.5px] font-semibold text-ink">{event.clock}</span>
            <span className="tnum block font-mono text-[11px] text-faint">{event.offset}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {flagged && <Flag className="h-3.5 w-3.5 flex-none text-crimson" strokeWidth={2.5} fill="currentColor" />}
              <p className={`text-[14px] font-semibold ${flagged ? "text-crimson-ink" : "text-ink"}`}>
                {event.title}
              </p>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[5px] bg-sunken px-1.5 py-0.5 text-[10.5px] font-medium text-muted">
                {event.source}
              </span>
              <span className={`rounded-[5px] px-1.5 py-0.5 text-[10.5px] font-semibold ${RISK_CHIP[event.risk]}`}>
                {RISK_LABEL[event.risk]}
              </span>
              {flagged && (
                <span className="rounded-[5px] bg-crimson px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.04em] text-white">
                  Money exfiltration · prioritise
                </span>
              )}
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 flex-none text-faint transition-transform ${open ? "rotate-180" : ""}`}
            strokeWidth={2}
          />
        </button>
        {open && (
          <div className="border-t border-hairline px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-faint">Why this is flagged</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-body">{event.why}</p>
            <p className="mt-2 font-mono text-[11px] text-faint">Source · {event.source}</p>
          </div>
        )}
      </div>
    </motion.li>
  );
}
