"use client";

import { useState } from "react";
import { Shield, Eye, EyeOff } from "lucide-react";

export interface MaskedField {
  label: string;
  masked: string;
  revealed: string;
}

const DEFAULT_FIELDS: MaskedField[] = [
  { label: "Owner email", masked: "••••••@••••.com", revealed: "revealed · access logged" },
  { label: "Attacker payout", masked: "••••0000", revealed: "revealed · access logged" },
  { label: "Owner phone", masked: "+•• ••• ••• 4471", revealed: "revealed · access logged" },
];

export function ShieldPanel({ fields = DEFAULT_FIELDS }: { fields?: MaskedField[] }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setRevealed((r) => ({ ...r, [k]: !r[k] }));

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy text-white">
          <Shield className="h-4 w-4" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-[14px] font-bold leading-none text-ink">Shield</h2>
          <p className="mt-1 text-[11.5px] text-muted">PII / anti-fraud · on</p>
        </div>
      </div>

      <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
        Owner and attacker PII is masked by default. Values are revealed only to authorise the scoped restore — and
        every reveal is logged.
      </p>

      <ul className="mt-4 flex flex-col gap-2">
        {fields.map((f) => (
          <li key={f.label} className="flex items-center justify-between rounded-[9px] border border-hairline bg-raised px-3 py-2">
            <div className="min-w-0">
              <p className="text-[11px] text-muted">{f.label}</p>
              <p className="tnum font-mono text-[12.5px] font-medium text-ink">
                {revealed[f.label] ? f.revealed : f.masked}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(f.label)}
              className="flex-none rounded-[7px] p-1.5 text-faint transition-colors hover:bg-sunken hover:text-muted"
              aria-label={revealed[f.label] ? "Hide value (logged)" : "Reveal value (logged)"}
            >
              {revealed[f.label] ? <EyeOff className="h-4 w-4" strokeWidth={2} /> : <Eye className="h-4 w-4" strokeWidth={2} />}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
