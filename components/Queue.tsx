import Link from "next/link";
import { ChevronRight, ShieldAlert } from "lucide-react";
import type { QueueItem } from "@/lib/types";

// Shared column grid (template defined in globals.css as .queue-grid) — header and
// every row use it so cells line up: marker · Channel · Displaying as · Status · Filed · ›
const ROW = "queue-grid";

const LABEL = "text-[10px] font-semibold uppercase tracking-[0.09em] text-faint";

export function Queue({ items }: { items: QueueItem[] }) {
  return (
    <main className="mx-auto max-w-(--shell-max) px-7 pt-10">
      <p className="eyebrow text-blue">Technical Service Delivery · the residual queue</p>
      <h1 className="mt-2 text-[30px] font-extrabold leading-[1.12] text-ink">Recovery queue</h1>
      <p className="mt-2 max-w-2xl text-[15px] text-muted">
        Hijacked-channel cases automation can’t finish on its own — the residual tail. Open a case to
        reconstruct the breach, verify the true owner, and hand the platform a scoped restore.
      </p>

      <div className="mt-7 overflow-x-auto">
        <div className="min-w-[800px] overflow-hidden rounded-[14px] border border-hairline bg-ground">
          {/* Column headers (labels live here once, not on every row) */}
          <div className={`${ROW} h-10 border-b border-hairline bg-wash`}>
            <span aria-hidden="true" />
            <span className={LABEL}>Channel</span>
            <span className={LABEL}>Displaying as</span>
            <span className={LABEL}>Status</span>
            <span className={`${LABEL} text-right`}>Filed</span>
            <span aria-hidden="true" />
          </div>

          <div className="divide-y divide-hairline">
            {items.map((q) => (
              <Row key={q.id} item={q} />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 font-mono text-[11.5px] text-faint">
        Open any case to reconstruct the breach, verify the true owner, and hand off a scoped restore.
      </p>
    </main>
  );
}

function Row({ item }: { item: QueueItem }) {
  const triage = item.status.includes("triage");
  const iconTone = triage ? "text-amber" : "text-crimson";
  const dotTone = triage ? "bg-amber-dot" : "bg-crimson";

  const info = (
    <>
      <ShieldAlert className={`h-4 w-4 flex-none ${iconTone}`} strokeWidth={2} />
      <span className="min-w-0 truncate text-[15px] font-bold text-ink">{item.channelWas}</span>
      <span className="min-w-0 truncate text-[13.5px] text-muted">“{item.channelNow}”</span>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotTone}`} aria-hidden="true" />
        <span className="min-w-0 truncate text-[12.5px] text-body">{item.status}</span>
      </span>
      <span className="whitespace-nowrap text-right font-mono text-[12px] text-faint">{item.filedAgo}</span>
    </>
  );

  if (!item.seeded) {
    return (
      <div className={`${ROW} h-[60px] opacity-55`}>
        {info}
        <span className="text-right font-mono text-[10px] text-faint">—</span>
      </div>
    );
  }

  return (
    <Link href={`/case/${item.id}`} className={`${ROW} group h-[60px] transition-colors hover:bg-wash`}>
      {info}
      <ChevronRight
        className="h-4 w-4 justify-self-end text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-blue"
        strokeWidth={2.2}
      />
    </Link>
  );
}
