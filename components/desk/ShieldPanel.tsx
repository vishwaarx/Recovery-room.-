import { Lock, Check } from "lucide-react";
import { BlockHeader } from "./BlockHeader";

export type ShieldStatus = "match" | "attacker" | "after-key" | "baseline";

export interface ShieldRow {
  label: string;
  value: string; // masked
  status: ShieldStatus;
  statusText: string;
}

// Muted by design — grey status text with at most a tiny marker, not loud chips.
const STATUS: Record<ShieldStatus, { tone: string; marker: "check" | "crimson" | "amber" | "none" }> = {
  match: { tone: "text-muted", marker: "check" },
  attacker: { tone: "text-muted", marker: "crimson" },
  "after-key": { tone: "text-muted", marker: "amber" },
  baseline: { tone: "text-faint", marker: "none" },
};

export function ShieldPanel({ rows, ownerRef }: { rows: ShieldRow[]; ownerRef: string }) {
  return (
    <section className="elev overflow-hidden rounded-[14px] border border-navy-line bg-ground">
      <BlockHeader tone="navy" title="Shield" subtitle="Protect the person" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="flex items-center gap-1.5 font-medium text-muted">
            <Lock className="h-3 w-3 flex-none" strokeWidth={2.2} />
            Masked · derived confirmations only
          </span>
          <span className="truncate font-mono text-faint">owner · {ownerRef}</span>
        </div>

        <ul className="mt-3 divide-y divide-hairline">
          {rows.map((r) => {
            const cfg = STATUS[r.status];
            return (
              <li key={r.label} className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] text-muted">{r.label}</span>
                  <span className={`flex flex-none items-center gap-1.5 text-[10.5px] font-medium ${cfg.tone}`}>
                    {cfg.marker === "check" && <Check className="h-3 w-3 flex-none text-green" strokeWidth={3} />}
                    {cfg.marker === "crimson" && <span className="h-1.5 w-1.5 flex-none rounded-full bg-crimson" aria-hidden="true" />}
                    {cfg.marker === "amber" && <span className="h-1.5 w-1.5 flex-none rounded-full bg-amber-dot" aria-hidden="true" />}
                    {r.statusText}
                  </span>
                </div>
                <p className="tnum mt-1 font-mono text-[12.5px] font-medium text-ink">{r.value}</p>
              </li>
            );
          })}
        </ul>

        <p className="mt-3 text-[11px] leading-relaxed text-faint">
          Financial details are unmasked only to authorise the scoped restore — every reveal is access-logged.
        </p>
      </div>
    </section>
  );
}
