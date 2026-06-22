import { Check } from "lucide-react";
import type { RecoveryCase } from "@/lib/types";
import { BlockHeader } from "./BlockHeader";

/** The few key signals, derived per case from the reconstructed timeline. */
function signalsOf(data: RecoveryCase) {
  const find = (re: RegExp) => data.timeline.find((e) => re.test(e.title));
  const lockout = find(/key/i) ?? find(/authenticator/i) ?? find(/recovery/i);
  const payoutItem = data.restoreList.find((r) => /payout/i.test(r.label));
  const payoutMasked = payoutItem?.detail.match(/•{2,}\w+/)?.[0] ?? "••••0000";
  const session = find(/login|asn/i);
  return [
    {
      label: lockout && /key/i.test(lockout.title) ? "Hardware key" : "Recovery changed",
      value: lockout?.clock ?? "—",
    },
    { label: "Videos affected", value: String(data.videos) },
    { label: "Payout", value: `→ ${payoutMasked}` },
    { label: "Session origin", value: session ? "new ASN / geo" : "—" },
  ];
}

export function EvidencePanel({
  data,
  ownerLabel,
  contested,
}: {
  data: RecoveryCase;
  ownerLabel: string | null;
  contested: boolean;
}) {
  const renamedAt = data.timeline.find((e) => /renamed/i.test(e.title))?.clock;
  const proposed = data.claimants.find((c) => c.id === data.proposedOwner)?.label ?? "—";
  const ownerValue = ownerLabel
    ? `${ownerLabel} · verified`
    : contested
      ? "contested · Tier-3 review"
      : `AI proposes ${proposed}`;
  const signals = signalsOf(data);

  return (
    <section className="elev overflow-hidden rounded-[14px] border-2 border-blue bg-ground">
      <BlockHeader tone="blue" title="Evidence" subtitle="Assemble & propose · the spine" />
      <div className="p-6">
        <dl className="divide-y divide-hairline">
          <Fact label="Channel" value={`was ${data.channelWas}`} />
          <Fact label="Renamed to" value={`“${data.channelNow}”${renamedAt ? ` · ${renamedAt}` : ""}`} />
          <Fact label="Subscribers" value={data.subs} />
          <Fact label="Filed" value={data.filedAgo} />
          <Fact label="Owner" value={ownerValue} check={!!ownerLabel} />
        </dl>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.07em] text-faint">Platform signals</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {signals.map((s) => (
            <div key={s.label} className="rounded-[9px] border border-hairline bg-wash px-3 py-2.5">
              <p className="text-[11px] text-muted">{s.label}</p>
              <p className="tnum mt-0.5 font-mono text-[13px] font-semibold text-ink">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[10px] border border-blue-line bg-blue-pale/60 px-3.5 py-2.5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-blue">Proposed</p>
          <p className="mt-1 text-[12.5px] leading-snug text-body">
            Confirm hijack · scoped restore — {data.restoreList.length} actions, pending a named sign-off.
          </p>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value, check }: { label: string; value: string; check?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <dt className="flex-none text-[12.5px] text-muted">{label}</dt>
      <dd className="flex items-center gap-1.5 text-right text-[13.5px] font-semibold text-ink">
        {value}
        {check && <Check className="h-3.5 w-3.5 flex-none text-green" strokeWidth={3} />}
      </dd>
    </div>
  );
}
