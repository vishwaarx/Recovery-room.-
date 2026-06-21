import Link from "next/link";
import { ArrowRight, ShieldAlert, Lock } from "lucide-react";
import type { QueueItem } from "@/lib/types";

export function Queue({ items }: { items: QueueItem[] }) {
  return (
    <main className="mx-auto max-w-(--shell-max) px-7 pt-10">
      <p className="eyebrow text-blue">Technical Service Delivery · the residual queue</p>
      <h1 className="mt-2 text-[30px] font-extrabold leading-[1.12] text-ink">Recovery queue</h1>
      <p className="mt-2 max-w-2xl text-[15px] text-muted">
        Hijacked-channel cases automation can’t finish on its own — the residual tail. Open a case to
        reconstruct the breach, verify the true owner, and hand the platform a scoped restore.
      </p>

      <div className="mt-7 flex flex-col gap-3">
        {items.map((q) => (q.seeded ? <SeededRow key={q.id} item={q} /> : <ContextRow key={q.id} item={q} />))}
      </div>

      <p className="mt-5 font-mono text-[11.5px] text-faint">
        1 case seeded for this prototype · the rest are synthetic queue context
      </p>
    </main>
  );
}

function SeededRow({ item }: { item: QueueItem }) {
  return (
    <Link
      href={`/case/${item.id}`}
      className="group flex items-center gap-4 rounded-[14px] border border-blue-line bg-ground p-5 transition-shadow hover:shadow-[0_4px_18px_rgba(47,111,219,0.12)]"
    >
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[11px] bg-crimson-pale text-crimson">
        <ShieldAlert className="h-5 w-5" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-[16px] font-bold text-ink">
            now “{item.channelNow}”
          </p>
          <span className="rounded-pill bg-crimson-pale px-2 py-0.5 text-[10.5px] font-semibold text-crimson-ink">
            {item.status}
          </span>
        </div>
        <p className="mt-0.5 text-[13.5px] text-muted">
          was <span className="font-medium text-body">{item.channelWas}</span> · {item.filedAgo}
        </p>
      </div>
      <span className="flex items-center gap-1.5 rounded-pill bg-blue px-4 py-2 text-[13px] font-semibold text-white transition-colors group-hover:bg-blue-deep">
        Open desk
        <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
      </span>
    </Link>
  );
}

function ContextRow({ item }: { item: QueueItem }) {
  return (
    <div className="flex items-center gap-4 rounded-[14px] border border-hairline bg-raised p-5 opacity-65">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[11px] bg-sunken text-faint">
        <Lock className="h-4.5 w-4.5" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-body">now “{item.channelNow}”</p>
        <p className="mt-0.5 text-[13px] text-muted">
          was <span className="font-medium">{item.channelWas}</span> · {item.filedAgo}
        </p>
      </div>
      <span className="font-mono text-[11px] text-faint">not seeded</span>
    </div>
  );
}
