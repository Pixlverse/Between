import { RoomCard } from "@/components/hero/RoomCard";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandName } from "@/components/ui/Logo";
import { team } from "@/content/home";
import { pages } from "@/lib/site";
import { Dot } from "./SectionHead";
import { Face } from "@/components/ui/Face";

/** Hero: the promise on the left; on the right, a brief comes in and its room forms. */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero__light" aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow" y={16} delay={0.1}>
            <Dot size={10} />
            <span>A founder-led business growth collective · Kerala</span>
          </Reveal>
          <SplitHeading as="h1" text={"Founders on\nevery brief"} className="hero__title" accent={["brief"]} immediate delay={0.2} />
          <Reveal as="p" className="hero__lead" delay={0.55} y={20}>
            <BrandName /> is a collective of independent specialists. For each business, the right ones form one team. You
            work with them directly, and they own the result with you: your sales, not just your&nbsp;marketing.
          </Reveal>
          <Reveal className="hero__ctas" delay={0.7} y={20}>
            <ButtonLink href={`${pages.build}#room`}>
              Build your room
            </ButtonLink>
            <ButtonLink href="#talk" variant="ghost">
              Talk to us
            </ButtonLink>
          </Reveal>
          <Reveal className="hero__proof" delay={0.85} y={16}>
            <ul className="hero__faces" aria-hidden="true">
              {team.map((p, i) => (
                <li key={p.initials} className={i < 2 ? "is-lead" : ""}>
                  <Face id={p.initials} />
                </li>
              ))}
            </ul>
            <p>
              <b>8 independent specialists.</b> 100+ clients in 8&nbsp;countries. You work with them directly.
            </p>
          </Reveal>
        </div>
        <RoomCard />
      </div>
    </section>
  );
}
