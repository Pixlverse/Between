import { HeroRoom } from "@/components/hero/HeroRoom";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandName } from "@/components/ui/Logo";
import { Dot } from "./SectionHead";

/**
 * Hero: editorial headline on the left, "The Room" installation on the right,
 * and a board that lets the visitor assemble their team.
 */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__light" aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow" y={16} delay={0.1}>
            <Dot size={10} />
            <span>A founder-led business growth collective · Kerala</span>
          </Reveal>
          <SplitHeading as="h1" text={"Founders\non every\nbrief."} className="hero__title" accent={["brief."]} immediate delay={0.2} />
          <Reveal as="p" className="hero__lead" delay={0.6} y={24}>
            <BrandName /> is a collective of independent specialists. For each business, the right ones form one team, and
            own the result with you: your sales, not just your&nbsp;marketing.
          </Reveal>
          <Reveal className="hero__ctas" delay={0.75} y={24}>
            <ButtonLink href="/build-your-room#room" arrow>
              Build your room
            </ButtonLink>
            <ButtonLink href="#talk" variant="ghost">
              Talk to us
            </ButtonLink>
          </Reveal>
        </div>
        <HeroRoom />
      </div>
    </section>
  );
}
