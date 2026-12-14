import { Odometer } from "@/components/ui/Odometer";

/** Four numbers on a dark band, rolling in like an odometer. A zero is set in blue. */
export function StatStrip({ stats }: { stats: { value: number; suffix: string; label: string }[] }) {
  return (
    <div className="tally tally--page">
      <div className="container tally__row">
        {stats.map((s, i) => (
          <div key={s.label} className={`tally__item${s.value === 0 ? " is-zero" : ""}`}>
            <p className="tally__value">
              <Odometer value={s.value} suffix={s.suffix} delay={i * 0.12} />
            </p>
            <p className="tally__label">
              <span>{s.label}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
