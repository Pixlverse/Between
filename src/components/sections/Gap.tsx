import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { gapCards } from "@/content/home";
import { GapPair } from "./GapPair";

export function Gap() {
  return (
    <section className="section section--light gap" id="gap">
      <div className="container">
        <div className="gap__intro">
          <Reveal as="p" className="eyebrow" y={16}>
            The gap
          </Reveal>
          <SplitHeading text={"Every business has a gap."} className="h-display" />
          <div className="gap__leads">
            <Reveal as="p" className="lead" delay={0.15}>
              A good product, and the people who need it. A full inbox, and too few sales. A strong business, and a brand
              that undersells&nbsp;it.
            </Reveal>
            <Reveal as="p" className="lead lead--strong" delay={0.25}>
              We live in that gap, and we close&nbsp;it.
            </Reveal>
          </div>
        </div>
      </div>
      <ol className="gap__pairs">
        {gapCards.map((c, i) => (
          <GapPair key={c.from} from={c.from} to={c.to} text={c.text} index={i} />
        ))}
      </ol>
    </section>
  );
}
