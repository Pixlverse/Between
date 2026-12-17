import type { ReactNode } from "react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { Dot } from "@/components/sections/SectionHead";
import { HeroStack } from "@/components/hero/HeroStack";
import { FounderWall } from "./FounderWall";
import { RoundTable } from "./RoundTable";

/**
 * The top of every inner page: eyebrow, title and lead on the left; on the right the round table,
 * the founder wall (Team) or the services tree (What we do).
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  children,
  table = "people",
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  lead: ReactNode;
  children?: ReactNode;
  table?: "people" | "projects" | "fill" | "wall" | "tree";
}) {
  return (
    <section className="phero">
      <div className="phero__light" aria-hidden="true" />
      <div className="container phero__inner">
        <div className="phero__copy">
          <Reveal className="hero__eyebrow" y={16} delay={0.1}>
            <Dot size={10} />
            <span>{eyebrow}</span>
          </Reveal>
          <SplitHeading as="h1" text={title} className="phero__title" accent={accent} immediate delay={0.2} />
          <Reveal as="p" className="phero__lead" delay={0.55} y={24}>
            {lead}
          </Reveal>
          {children ? (
            <Reveal className="hero__ctas" delay={0.7} y={24}>
              {children}
            </Reveal>
          ) : null}
        </div>
        {table === "wall" ? <FounderWall /> : table === "tree" ? <HeroStack /> : <RoundTable mode={table} />}
      </div>
    </section>
  );
}
