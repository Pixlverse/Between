import type { ReactNode } from "react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";

/** Eyebrow + big heading (+ optional side note) used at the top of most sections. */
export function SectionHead({
  eyebrow,
  title,
  note,
  accent,
  tone = "light",
  split = true,
  className,
}: {
  eyebrow: string;
  title: string;
  note?: ReactNode;
  accent?: string[];
  tone?: "light" | "dark";
  split?: boolean;
  className?: string;
}) {
  return (
    <header className={`section-head${note ? " section-head--split" : ""} ${className ?? ""}`}>
      <div className="section-head__main">
        <Reveal as="p" className={`eyebrow${tone === "dark" ? " eyebrow--accent" : ""}`} y={16}>
          {eyebrow}
        </Reveal>
        {split ? <SplitHeading text={title} className="h-section" accent={accent} /> : <h2 className="h-section">{title}</h2>}
      </div>
      {note ? (
        <Reveal as="p" className="section-head__note" delay={0.2}>
          {note}
        </Reveal>
      ) : null}
    </header>
  );
}

export function Dot({ size = 12, dark = false }: { size?: number; dark?: boolean }) {
  return <span className={`dot${dark ? " dot--dark" : ""}`} style={{ width: size, height: size }} aria-hidden="true" />;
}
