import type { MetricTile } from "@/lib/types";

export function Scoreboard({ tiles }: { tiles: MetricTile[] }) {
  return (
    <section>
      <p className="eyebrow text-faint">What changed</p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((m) => (
          <div key={m.label} className="elev rounded-[12px] border border-hairline bg-ground p-5">
            <p className="eyebrow text-faint">{m.label}</p>
            <p className="tnum mt-2 text-[24px] font-extrabold leading-none text-ink">{m.value}</p>
            <p className="mt-1.5 text-[12.5px] text-muted">{m.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
