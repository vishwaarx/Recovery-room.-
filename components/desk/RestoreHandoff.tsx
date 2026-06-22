"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Server, ShieldQuestion } from "lucide-react";
import type { RestoreItem } from "@/lib/types";

export function EscalatedPanel({ onReopen }: { onReopen: () => void }) {
  return (
    <section className="elev rounded-[14px] border border-amber-line bg-amber-pale/50 p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-amber text-white">
          <ShieldQuestion className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <h2 className="text-[16px] font-bold text-ink">Escalated to Tier-3 identity review</h2>
      </div>
      <p className="mt-1.5 max-w-2xl text-[13.5px] text-body">
        No irreversible action taken. The case is routed to a senior identity specialist for a deeper review — the
        right call whenever ownership is contested or the timeline is ambiguous. Nothing is restored until a named
        human signs.
      </p>
      <button
        type="button"
        onClick={onReopen}
        className="mt-4 rounded-[10px] border border-hairline-strong bg-ground px-4 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-raised"
      >
        Back to decision
      </button>
    </section>
  );
}

const EASE = [0.2, 0, 0, 1] as const;

interface Props {
  items: RestoreItem[];
  ownerLabel: string;
  rationale: string;
  executed: boolean;
  onExecuteShown?: () => void;
}

export function RestoreHandoff({ items, ownerLabel, rationale, executed }: Props) {
  return (
    <section className="elev rounded-[14px] border border-green-line bg-green-pale/40 p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-green text-white">
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
        <h2 className="text-[16px] font-bold text-ink">Signed — scoped restore handed to the platform</h2>
      </div>
      <p className="mt-1.5 text-[13px] text-body">
        True owner confirmed as <span className="font-semibold text-ink">{ownerLabel}</span>. Rationale on record:{" "}
        <span className="italic text-muted">“{rationale}”</span>
      </p>

      <p className="eyebrow mt-5 text-green-ink">Verified restore list · 8 scoped actions</p>
      <motion.ul
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
      >
        {items.map((it) => (
          <motion.li
            key={it.label}
            variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } } }}
            className="flex items-start gap-2.5 rounded-[9px] border border-green-line bg-ground px-3 py-2.5"
          >
            <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-green" strokeWidth={3} />
            <span className="text-[12.5px] leading-snug">
              <span className="font-semibold text-ink">{it.label}</span>
              <span className="text-muted"> — {it.detail}</span>
            </span>
          </motion.li>
        ))}
      </motion.ul>

      <div className="mt-5 flex flex-col items-stretch gap-3 rounded-[11px] border border-hairline bg-ground p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Server className="h-4.5 w-4.5 text-blue" strokeWidth={2} />
          <span className="text-[13.5px] text-body">
            {executed ? (
              <>
                <span className="font-semibold text-green-ink">Restore executed by platform · 09:42 UTC</span> — TCS
                proposed &amp; assembled; the platform performed the privileged restore. Nothing was written from this
                console.
              </>
            ) : (
              <span className="text-muted">Handing the verified list to Google SecOps…</span>
            )}
          </span>
        </div>
        {!executed && <ArrowRight className="hidden h-4 w-4 text-faint sm:block" strokeWidth={2} />}
      </div>
    </section>
  );
}
