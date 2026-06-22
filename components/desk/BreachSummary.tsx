import { Activity, Layers, Clock, TriangleAlert } from "lucide-react";
import type { BreachEvent } from "@/lib/types";

/** Compact, per-case vitals derived straight from the reconstructed timeline. */
export function BreachSummary({ events }: { events: BreachEvent[] }) {
  const sources = new Set(events.map((e) => e.source)).size;
  const critical = events.filter((e) => e.risk === "critical").length;
  const span = events[events.length - 1]?.offset ?? "—";

  const stats = [
    { Icon: Activity, label: "Events", value: String(events.length), crit: false },
    { Icon: Layers, label: "Log sources", value: String(sources), crit: false },
    { Icon: Clock, label: "Span", value: `T0 → ${span}`, crit: false },
    { Icon: TriangleAlert, label: "Critical", value: String(critical), crit: critical > 0 },
  ];

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-5">
      <h2 className="text-[14px] font-bold text-ink">Breach at a glance</h2>
      <p className="mt-1 text-[11.5px] text-muted">Reconstructed automatically from the platform logs.</p>

      <dl className="mt-4 grid grid-cols-2 gap-2.5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[9px] border border-hairline bg-raised px-3 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] text-muted">
              <s.Icon className={`h-3.5 w-3.5 ${s.crit ? "text-crimson" : "text-faint"}`} strokeWidth={2} />
              {s.label}
            </dt>
            <dd className={`tnum mt-1 font-mono text-[15px] font-semibold ${s.crit ? "text-crimson-ink" : "text-ink"}`}>
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
