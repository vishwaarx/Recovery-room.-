"use client";

import { TriangleAlert, PenLine, ArrowUp, Check } from "lucide-react";

interface Props {
  ownerSelected: boolean;
  ownerLabel: string | null;
  rationale: string;
  setRationale: (v: string) => void;
  onSign: () => void;
  onEscalate: () => void;
}

export function DecisionBar({
  ownerSelected,
  ownerLabel,
  rationale,
  setRationale,
  onSign,
  onEscalate,
}: Props) {
  const hasRationale = rationale.trim().length > 0;
  const canSign = ownerSelected && hasRationale;

  const jumpToOwner = () => {
    const el = document.getElementById("imposter");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-ink">Decision</h2>
        <span className="text-[12.5px] text-muted">AI proposed · a named human decides</span>
      </div>

      <ol className="mt-4 flex flex-col gap-2.5 text-[13.5px]">
        <li className="flex items-center gap-2.5">
          <Dot done />
          <span className="text-body">Genuine hijack — timeline unambiguous</span>
        </li>
        <li className="flex items-center gap-2.5">
          <Dot done={ownerSelected} />
          <span className="text-body">
            True owner —{" "}
            {ownerSelected ? (
              <span className="font-semibold text-ink">{ownerLabel} selected</span>
            ) : (
              <button
                type="button"
                onClick={jumpToOwner}
                className="font-medium text-blue underline-offset-2 hover:underline"
              >
                select a claimant above
              </button>
            )}
          </span>
        </li>
      </ol>

      <label htmlFor="rationale" className="mt-4 block text-[12.5px] font-semibold text-ink">
        Reason for decision{" "}
        <span className="font-normal text-muted">· recorded to the audit log · required to sign</span>
      </label>
      <input
        id="rationale"
        type="text"
        value={rationale}
        onChange={(e) => setRationale(e.target.value)}
        placeholder="e.g. Claimant A reconciles on all four signals; B traces to the takeover device"
        className="mt-1.5 w-full rounded-[10px] border border-hairline-strong bg-ground px-4 py-3 text-[14px] text-ink placeholder:text-faint focus:border-blue focus:outline-none"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSign}
          disabled={!canSign}
          title={canSign ? undefined : "Select the true owner and add a rationale to sign"}
          className="flex items-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-blue-deep disabled:cursor-not-allowed disabled:opacity-40"
        >
          <PenLine className="h-4 w-4" strokeWidth={2.2} />
          Confirm hijack · sign scoped restore
        </button>
        <button
          type="button"
          onClick={onEscalate}
          className="rounded-[10px] border border-hairline-strong bg-ground px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-raised"
        >
          Escalate to Tier-3 review
        </button>
      </div>

      {/* Why the sign button is gated — explicit so it never reads as "broken" */}
      {!canSign && (
        <p className="mt-3 flex items-center gap-2 text-[13px] font-medium text-amber">
          <ArrowUp className="h-4 w-4 flex-none" strokeWidth={2.2} />
          {!ownerSelected && !hasRationale ? (
            <>
              Select the true owner{" "}
              <button type="button" onClick={jumpToOwner} className="underline underline-offset-2">
                in the Imposter check
              </button>{" "}
              and add a rationale to enable signing.
            </>
          ) : !ownerSelected ? (
            <>
              Select the true owner{" "}
              <button type="button" onClick={jumpToOwner} className="underline underline-offset-2">
                in the Imposter check
              </button>{" "}
              to enable signing.
            </>
          ) : (
            <>Add a one-line rationale to enable signing.</>
          )}
        </p>
      )}

      <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
        <TriangleAlert className="h-4 w-4 flex-none text-amber-dot" strokeWidth={2} />
        Irreversible actions open a named confirm gate — the human signs, the platform executes.
      </p>
    </section>
  );
}

function Dot({ done }: { done?: boolean }) {
  return (
    <span
      className={[
        "flex h-4.5 w-4.5 flex-none items-center justify-center rounded-full",
        done ? "bg-green text-white" : "border border-hairline-strong text-faint",
      ].join(" ")}
    >
      {done && <Check className="h-3 w-3" strokeWidth={3} />}
    </span>
  );
}
