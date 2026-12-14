import { HeroBriefs } from "@/components/hero/HeroBriefs";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandName } from "@/components/ui/Logo";
import { pages } from "@/lib/site";
import { Dot } from "./SectionHead";

/**
 * Hero: light and quiet. One large line, the promise beneath it, and beside it eight squares
 * (the team) lighting up for each real brief in turn.
 */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="hero__inner container">
        <Reveal className="hero__eyebrow" y={16} delay={0.1}>
          <Dot size={10} />
          <span>A founder-led business growth collective · Kerala</span>
        </Reveal>

        <SplitHeading as="h1" text={"Founders on\nevery brief."} className="hero__title" accent={["brief."]} immediate delay={0.2} />

        <div className="hero__foot">
          <div className="hero__copy">
            <Reveal as="p" className="hero__lead" delay={0.6} y={24}>
              <BrandName /> is a collective of independent specialists. For each business, the right ones form one team,
              and own the result with you: your sales, not just your&nbsp;marketing.
            </Reveal>
            <Reveal className="hero__ctas" delay={0.75} y={24}>
              <ButtonLink href={`${pages.build}#room`} variant="dark" arrow>
                Build your room
              </ButtonLink>
              <ButtonLink href="#talk" variant="outline">
                Talk to us
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="hero__briefs" delay={0.9} y={30}>
            <HeroBriefs />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
