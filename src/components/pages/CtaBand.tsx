import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { pages, whatsappLink, waMessages } from "@/lib/site";

/** A blue band that closes a page: one line, one promise, two ways to act. A ribbon of the logo's square runs behind it. */
export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="ctaband">
      <div className="ctaband__ribbon" aria-hidden="true">
        <div>
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>
              {Array.from({ length: 6 }, (_, i) => (
                <b key={i}>
                  Build your room <i />
                </b>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="container ctaband__inner">
        <div>
          <SplitHeading text={title} className="ctaband__title" />
          <Reveal as="p" className="ctaband__text" delay={0.15}>
            {text}
          </Reveal>
        </div>
        <Reveal className="ctaband__actions" delay={0.25}>
          <ButtonLink href={`${pages.build}#room`} variant="dark" arrow>
            Build your room
          </ButtonLink>
          <ButtonLink href={whatsappLink(waMessages.general)} variant="whatsapp">
            WhatsApp us
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
