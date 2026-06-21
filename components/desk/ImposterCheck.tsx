"use client";

import { Check, X, ShieldCheck, ShieldAlert } from "lucide-react";
import type { Claimant, SignalVerdict } from "@/lib/types";

interface Props {
  claimants: Claimant[];
  proposedOwner: "A" | "B";
  selected: "A" | "B" | null;
  onSelect: (id: "A" | "B") => void;
  locked: boolean;
}

export function ImposterCheck({ claimants, proposedOwner, selected, onSelect, locked }: Props) {
  return (
    <section className="rounded-[14px] border border-hairline bg-ground p-6">
      <div className="flex items-center gap-2.5">
        <h2 className="text-[16px] font-bold text-ink">Imposter check</h2>
        <span className="rounded-[6px] bg-sunken px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
          Who is the true owner?
        </span>
      </div>
      <p className="mt-1 text-[13px] text-muted">
        Two parties filed to recover this channel. Each is reconciled against the pre-compromise baseline.
        The AI proposes; you select and sign.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {claimants.map((c) => (
          <ClaimantCard
            key={c.id}
            claimant={c}
            proposed={proposedOwner === c.id}
            selected={selected === c.id}
            onSelect={() => onSelect(c.id)}
            locked={locked}
          />
        ))}
      </div>
    </section>
  );
}

function VerdictIcon({ verdict }: { verdict: SignalVerdict }) {
  if (verdict === "match")
    return <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-green" strokeWidth={3} />;
  if (verdict === "mismatch")
    return <X className="mt-0.5 h-3.5 w-3.5 flex-none text-crimson" strokeWidth={3} />;
  return <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-faint" />;
}

function ClaimantCard({
  claimant,
  proposed,
  selected,
  onSelect,
  locked,
}: {
  claimant: Claimant;
  proposed: boolean;
  selected: boolean;
  onSelect: () => void;
  locked: boolean;
}) {
  const owner = claimant.isTrueOwner;
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={locked}
      aria-pressed={selected}
      className={[
        "flex flex-col rounded-[12px] border-2 p-4 text-left transition-colors disabled:cursor-default",
        selected
          ? "border-blue bg-blue-pale"
          : owner
            ? "border-green-line bg-green-pale/40 hover:border-green-line"
            : "border-crimson-line bg-crimson-pale/40",
      ].join(" ")}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {owner ? (
            <ShieldCheck className="h-4.5 w-4.5 text-green" strokeWidth={2.2} />
          ) : (
            <ShieldAlert className="h-4.5 w-4.5 text-crimson" strokeWidth={2.2} />
          )}
          <span className="text-[15px] font-bold text-ink">{claimant.label}</span>
        </div>
        {proposed && (
          <span className="rounded-pill bg-blue px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] text-white">
            AI proposes
          </span>
        )}
      </div>
      <p className="mt-1 font-mono text-[11px] text-faint">{claimant.contact}</p>

      <ul className="mt-3 flex flex-col gap-2">
        {claimant.signals.map((s) => (
          <li key={s.label} className="flex items-start gap-2">
            <VerdictIcon verdict={s.verdict} />
            <span className="text-[12.5px] leading-snug">
              <span className="font-semibold text-ink">{s.label}:</span>{" "}
              <span className={s.verdict === "mismatch" ? "text-crimson-ink" : "text-body"}>{s.detail}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 border-t border-hairline pt-2.5 text-[12.5px] italic text-muted">{claimant.summary}</p>

      <span
        className={[
          "mt-3 inline-flex items-center justify-center rounded-[8px] px-3 py-1.5 text-[12px] font-semibold",
          selected ? "bg-blue text-white" : "bg-sunken text-muted",
        ].join(" ")}
      >
        {selected ? "Selected as true owner" : locked ? "—" : "Select as true owner"}
      </span>
    </button>
  );
}
