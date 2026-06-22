"use client";

import { Check, X, Minus } from "lucide-react";
import type { Claimant, ClaimantSignal, SignalVerdict } from "@/lib/types";
import { readOf, type Read } from "@/lib/verdict";

interface Props {
  claimants: Claimant[];
  proposedOwner: "A" | "B";
  selected: "A" | "B" | null;
  onSelect: (id: "A" | "B") => void;
  locked: boolean;
}

// signal label · claimant A · claimant B — shared so header, rows and footer align
const COLS = "grid grid-cols-[minmax(9rem,0.9fr)_minmax(0,1.4fr)_minmax(0,1.4fr)]";

function tallyText(read: Read, signals: ClaimantSignal[]): string {
  const total = signals.length;
  const match = signals.filter((s) => s.verdict === "match").length;
  const mismatch = signals.filter((s) => s.verdict === "mismatch").length;
  if (read === "owner")
    return match === total
      ? `Matches the real owner on all ${total} checks`
      : `Matches the real owner on ${match} of ${total} checks`;
  if (read === "imposter") return `Matches the attacker, not the owner — ${match} of ${total}`;
  return `Partly matches — ${match} of ${total} checks, ${mismatch} conflict · needs Tier-3`;
}

const READ: Record<
  Read,
  { label: string; Glyph: typeof Check; head: string; badge: string; tally: string }
> = {
  owner: {
    label: "true owner",
    Glyph: Check,
    head: "bg-green-pale/40",
    badge: "border border-green-line bg-green-pale text-green-ink",
    tally: "text-green-ink",
  },
  imposter: {
    label: "imposter",
    Glyph: X,
    head: "bg-crimson-pale/40",
    badge: "border border-crimson-line bg-crimson-pale text-crimson-ink",
    tally: "text-crimson-ink",
  },
  inconclusive: {
    label: "inconclusive",
    Glyph: Minus,
    head: "bg-amber-pale/40",
    badge: "border border-amber-line bg-amber-pale text-amber",
    tally: "text-amber",
  },
};

function VerdictIcon({ verdict }: { verdict: SignalVerdict }) {
  if (verdict === "match")
    return <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-green" strokeWidth={3} />;
  if (verdict === "mismatch")
    return <X className="mt-0.5 h-3.5 w-3.5 flex-none text-crimson" strokeWidth={3} />;
  return <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-faint" />;
}

export function ImposterCheck({ claimants, proposedOwner, selected, onSelect, locked }: Props) {
  // Build the two columns (this view is purpose-built for a 2-claimant head-to-head).
  const cols = claimants.slice(0, 2).map((c) => {
    const read = readOf(c.signals);
    return {
      c,
      read,
      cfg: READ[read],
      sel: selected === c.id,
      recommended: proposedOwner === c.id && read === "owner",
      lean: proposedOwner === c.id && read === "inconclusive",
    };
  });
  const rowCount = Math.max(...cols.map((col) => col.c.signals.length));
  const rowLabels = cols[0]?.c.signals.map((s) => s.label) ?? [];

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-6">
      <div className="flex items-center gap-2.5">
        <h2 className="text-[16px] font-bold text-ink">Imposter check</h2>
        <span className="rounded-[6px] bg-sunken px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
          Who is the true owner?
        </span>
      </div>
      <p className="mt-1 text-[13px] text-muted">
        Two parties filed to recover this channel — one is the real owner, one is likely the attacker. The
        AI reconciled <span className="font-semibold text-body">both</span> against the pre-compromise
        baseline; here is how each came out. You select the true owner and sign.
      </p>

      <div className="mt-5 overflow-x-auto">
        <div className="min-w-[600px] overflow-hidden rounded-[12px] border border-hairline">
          {/* Header band — each column leads with its verdict, not a repeated "AI's read" */}
          <div className={COLS}>
            <span className="bg-wash" aria-hidden="true" />
            {cols.map((col) => (
              <div
                key={col.c.id}
                className={`border-l border-hairline p-3.5 ${col.sel ? "bg-blue-pale" : col.cfg.head}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-ink">{col.c.label}</span>
                  {col.recommended ? (
                    <span className="flex-none rounded-pill bg-blue px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-white">
                      Recommended
                    </span>
                  ) : col.lean ? (
                    <span className="flex-none rounded-pill border border-amber-line bg-amber-pale px-2 py-0.5 text-[9.5px] font-semibold text-amber">
                      AI leans {col.c.id} · pending Tier-3
                    </span>
                  ) : null}
                </div>
                <span
                  className={`mt-2 inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] ${col.cfg.badge}`}
                >
                  <col.cfg.Glyph className="h-3 w-3 flex-none" strokeWidth={2.6} />
                  {col.cfg.label}
                </span>
                <p className={`mt-2 text-[11.5px] font-semibold ${col.cfg.tally}`}>
                  {tallyText(col.read, col.c.signals)}
                </p>
                <p className="mt-1 truncate font-mono text-[10.5px] text-faint">{col.c.contact}</p>
              </div>
            ))}
          </div>

          {/* Signal rows — one per baseline check */}
          <div className="divide-y divide-hairline border-y border-hairline">
            {Array.from({ length: rowCount }).map((_, i) => (
              <div key={rowLabels[i] ?? i} className={COLS}>
                <div className="flex items-center bg-wash px-3.5 py-3 text-[12px] font-semibold text-ink">
                  {rowLabels[i]}
                </div>
                {cols.map((col) => {
                  const s = col.c.signals[i];
                  return (
                    <div
                      key={col.c.id}
                      className={`flex items-start gap-2 border-l border-hairline px-3.5 py-3 ${col.sel ? "bg-blue-pale/40" : ""}`}
                    >
                      {s && <VerdictIcon verdict={s.verdict} />}
                      <span
                        className={`text-[12px] leading-snug ${
                          s?.verdict === "mismatch"
                            ? "text-crimson-ink"
                            : s?.verdict === "match"
                              ? "text-body"
                              : "text-muted"
                        }`}
                      >
                        {s?.detail}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Footer — the decision: select the true owner in each column */}
          <div className={COLS}>
            <span className="bg-wash" aria-hidden="true" />
            {cols.map((col) => (
              <div key={col.c.id} className={`border-l border-hairline p-3 ${col.sel ? "bg-blue-pale/40" : ""}`}>
                <button
                  type="button"
                  onClick={() => onSelect(col.c.id)}
                  disabled={locked}
                  aria-pressed={col.sel}
                  className={[
                    "w-full rounded-[8px] px-3 py-2 text-[12.5px] font-semibold transition-colors disabled:cursor-default",
                    col.sel
                      ? "bg-blue text-white"
                      : locked
                        ? "bg-sunken text-faint"
                        : "bg-sunken text-ink hover:bg-blue-pale hover:text-blue-ink",
                  ].join(" ")}
                >
                  <span className="flex items-center justify-center gap-1.5">
                    {col.sel && <Check className="h-3.5 w-3.5 flex-none" strokeWidth={3} />}
                    {col.sel ? "Selected as true owner" : locked ? "—" : "Select as true owner"}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
