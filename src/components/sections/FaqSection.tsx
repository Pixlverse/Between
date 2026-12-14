import { Faq } from "./Faq";
import { SectionHead } from "./SectionHead";

export function FaqSection() {
  return (
    <section className="section section--light section--tight-top" id="faq">
      <div className="container">
        <SectionHead eyebrow="FAQ" title="Straight answers." />
        <Faq />
      </div>
    </section>
  );
}
