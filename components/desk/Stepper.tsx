import { Check } from "lucide-react";

const STEPS = ["Alert", "Timeline", "Scoped", "Decided", "Handback"] as const;

export function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        const reached = n <= current;
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={[
                  "tnum flex h-7 w-7 items-center justify-center rounded-full border-2 text-[12px] font-bold transition-colors",
                  active
                    ? "border-blue bg-blue text-white"
                    : reached
                      ? "border-blue bg-ground text-blue"
                      : "border-hairline-strong bg-ground text-faint",
                ].join(" ")}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : n}
              </span>
              <span className={`text-[12.5px] font-medium ${reached ? "text-ink" : "text-faint"}`}>{label}</span>
            </div>
            {n < STEPS.length && (
              <span
                className={`mx-2.5 h-px flex-1 transition-colors ${done ? "bg-blue" : "bg-hairline"}`}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
