import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink, waMessages } from "@/lib/site";
import { SearchDemo } from "./SearchDemo";

export function AiSearch() {
  return (
    <section className="section section--dark ai-x" id="ai-search">
      <div className="container">
        <div className="ai-x__head">
          <Reveal as="p" className="eyebrow eyebrow--accent" y={16}>
            Being found in the AI age
          </Reveal>
          <SplitHeading text={"When people ask, do they hear your name?"} className="h-section h-section--72" />
          <Reveal as="p" className="lead lead--muted-dark" delay={0.15}>
            People no longer just search Google. They ask ChatGPT, Gemini or Google&apos;s AI. These tools give one answer,
            not a page of links. We help make that answer&nbsp;you.
          </Reveal>
        </div>
        <SearchDemo />
        <Reveal className="ai-x__cta" delay={0.1}>
          <ButtonLink href={whatsappLink(waMessages.freeCheck)} arrow>
            Get my free check
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
