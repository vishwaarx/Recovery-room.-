import type { AttackPattern } from "@/lib/types";
import { BlockHeader } from "./BlockHeader";

/** The Pattern lens — recognises this hijack as part of a known attacker kit/wave,
    and signals the handback: confirmed-wave cases clear fast, novel/contested go to a person. */
export function PatternPanel({ pattern }: { pattern: AttackPattern }) {
  const confirmed = pattern.match === "confirmed";
  const accent = confirmed ? "text-green" : "text-amber";
  const accentInk = confirmed ? "text-green-ink" : "text-amber";
  const tintBox = confirmed ? "border-green-line bg-green-pale/50" : "border-amber-line bg-amber-pale/50";

  const bullets = confirmed
    ? [
        "Confirming this case feeds the fingerprint",
        "Next matched owner clears in minutes",
        "Novel / contested → a person",
        "A signal — never a write",
      ]
    : [
        "Only a partial fingerprint match",
        "Contested ownership — does not auto-clear",
        "Routed to a person for a Tier-3 review",
        "A signal — never a write",
      ];

  return (
    <section className="elev overflow-hidden rounded-[14px] border border-green-line bg-ground">
      <BlockHeader tone="green" title="Pattern" subtitle="Fingerprint & hand back" />
      <div className="p-6">
        <p className="text-[12px] leading-relaxed text-muted">
          This hijack isn’t a one-off — it matches a known attacker kit hitting many channels. Confirming it lets the
          next matched case clear fast.
        </p>

        <p className={`mt-4 text-[11px] font-bold uppercase tracking-[0.07em] ${accent}`}>Attacker playbook</p>
        <p className="mt-2 inline-flex rounded-[7px] bg-sunken px-2.5 py-1 font-mono text-[11.5px] font-medium text-body">
          {pattern.sequence.join("  →  ")}
        </p>

        {/* The wave — a dot cluster of same-kit victims, this channel highlighted */}
        <div className={`mt-4 rounded-[11px] border px-4 py-4 ${tintBox}`}>
          {confirmed ? (
            <>
              <p className={`text-center text-[10px] font-bold uppercase tracking-[0.1em] ${accent}`}>
                Wave · {pattern.fanOut} channels this week
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                {Array.from({ length: pattern.fanOut }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i === 0
                        ? "h-3 w-3 flex-none rounded-full bg-green ring-2 ring-green-pale"
                        : "h-2.5 w-2.5 flex-none rounded-full bg-green-line"
                    }
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] text-muted">
                this channel · {pattern.fanOut - 1} others, same kit
              </p>
            </>
          ) : (
            <p className={`text-center text-[17px] font-extrabold uppercase tracking-[0.04em] ${accentInk}`}>
              Partial match
            </p>
          )}
          <p className="mt-2 text-center text-[11.5px] text-muted">
            {pattern.shared} · {pattern.window}
          </p>
        </div>

        <p className="mt-3 font-mono text-[11px] text-faint">
          {pattern.timing} · {pattern.kit}
        </p>

        {/* Handback — short bullets */}
        <div className={`mt-4 rounded-[10px] border px-4 py-3 ${confirmed ? "border-green-line bg-green-pale/40" : "border-amber-line bg-amber-pale/40"}`}>
          <p className={`text-[11px] font-bold uppercase tracking-[0.06em] ${accentInk}`}>
            {confirmed ? "Handback armed" : "Goes to a person"}
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {bullets.map((b) => (
              <li key={b} className="flex gap-1.5 text-[12.5px] leading-snug text-body">
                <span className={`mt-1.5 h-1 w-1 flex-none rounded-full ${confirmed ? "bg-green" : "bg-amber-dot"}`} aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
