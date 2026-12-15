import { HeroStack } from "@/components/hero/HeroStack";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandName } from "@/components/ui/Logo";
import { stats } from "@/content/home";
import { pages } from "@/lib/site";
import { Dot } from "./SectionHead";

/** Hero: the promise on the left, what we do on the right, as one stack of services. */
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
          <SplitHeading as="h1" text={"Founders on\nevery brief."} className="hero__title" accent={["brief."]} immediate delay={0.2} />
          <Reveal as="p" className="hero__lead" delay={0.55} y={20}>
            <BrandName /> is a collective of independent specialists. For each business, the right ones form one team, and
            own the result with you: your sales, not just your&nbsp;marketing.
          </Reveal>
          <Reveal className="hero__ctas" delay={0.7} y={20}>
            <ButtonLink href={`${pages.build}#room`} arrow>
              Build your room
            </ButtonLink>
            <ButtonLink href="#talk" variant="ghost">
              Talk to us
            </ButtonLink>
          </Reveal>
          <Reveal as="ul" className="hero__proof" delay={0.85} y={16}>
            {stats.slice(0, 3).map((s) => (
              <li key={s.label}>
                <b>
                  {s.value}
                  {s.suffix}
                </b>
                <span>{s.label}</span>
              </li>
            ))}
          </Reveal>
        </div>
        <HeroStack />
      </div>
    </section>
  );
}
