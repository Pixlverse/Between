import { Sparks } from "@/components/fx/Sparks";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { pages, whatsappLink, waMessages } from "@/lib/site";

/**
 * The close of a page: a light rising from below onto one glowing button, with small lights
 * drifting up through it. One line, one promise, two ways to act.
 */
export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="ctaband">
      <span className="ctaband__beam" aria-hidden="true" />
      <span className="ctaband__pool" aria-hidden="true" />
      <Sparks count={34} />
      <div className="container ctaband__inner">
        <SplitHeading text={title} className="ctaband__title" />
        <Reveal as="p" className="ctaband__text" delay={0.15}>
          {text}
        </Reveal>
        <Reveal className="ctaband__actions" delay={0.25}>
          <span className="glowpill">
            <ButtonLink href={`${pages.build}#room`} arrow className="glowpill__btn">
              Build your room
            </ButtonLink>
          </span>
          <ButtonLink href={whatsappLink(waMessages.general)} variant="ghost">
            WhatsApp us
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
