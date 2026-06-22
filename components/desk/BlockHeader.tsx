type Tone = "navy" | "blue" | "green";

const SQUARE: Record<Tone, string> = { navy: "bg-navy", blue: "bg-blue", green: "bg-green" };
const BANNER: Record<Tone, string> = {
  navy: "bg-navy-pale border-navy-line",
  blue: "bg-blue-pale border-blue-line",
  green: "bg-green-pale border-green-line",
};

/** Coloured banner header for the three desk lenses — full-width band, tinted in the lens colour. */
export function BlockHeader({
  tone,
  title,
  subtitle,
  badge,
}: {
  tone: Tone;
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-2 border-b px-5 py-3.5 ${BANNER[tone]}`}>
      <div className="flex items-center gap-2.5">
        <span className={`mt-0.5 h-3.5 w-3.5 flex-none rounded-[4px] ${SQUARE[tone]}`} aria-hidden="true" />
        <div>
          <h2 className="text-[14.5px] font-bold uppercase leading-none tracking-[0.07em] text-ink">{title}</h2>
          <p className="mt-1 text-[11.5px] text-muted">{subtitle}</p>
        </div>
      </div>
      {badge && (
        <span className="flex-none rounded-pill bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-blue">
          {badge}
        </span>
      )}
    </div>
  );
}
