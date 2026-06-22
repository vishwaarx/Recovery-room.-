import { Lock } from "lucide-react";
import type { BreachEvent } from "@/lib/types";

/** What's already been protected while the decision is pending — derived per case from the breach. */
export function ContainmentStatus({ events }: { events: BreachEvent[] }) {
  const items: { label: string; state: string }[] = [];
  if (events.some((e) => e.source === "Payout state")) items.push({ label: "Payout", state: "frozen" });
  if (events.some((e) => /recovery/i.test(e.title))) items.push({ label: "Recovery contacts", state: "held" });
  if (events.some((e) => /renamed/i.test(e.title))) items.push({ label: "Channel name", state: "held" });
  if (events.some((e) => e.source === "Content / strike state")) items.push({ label: "Channel content", state: "held" });

  return (
    <section className="elev rounded-[14px] border border-hairline bg-ground p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy text-white">
          <Lock className="h-4 w-4" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-[14px] font-bold leading-none text-ink">Contained</h2>
          <p className="mt-1 text-[11.5px] text-muted">Pending sign-off</p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {items.map((it) => (
          <li
            key={it.label}
            className="flex items-center justify-between rounded-[9px] border border-hairline bg-raised px-3 py-2"
          >
            <span className="flex items-center gap-2 text-[12.5px] text-body">
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-green" aria-hidden="true" />
              {it.label}
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-green-ink">
              {it.state}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[11.5px] text-muted">Nothing irreversible happens until a named human signs.</p>
    </section>
  );
}
