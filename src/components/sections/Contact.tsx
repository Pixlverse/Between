import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section className="section section--dark contact" id="talk">
      <div className="container contact__grid">
        <div className="stack-28">
          <Reveal as="p" className="eyebrow eyebrow--accent" y={16}>
            Talk to us
          </Reveal>
          <SplitHeading text={"Tell us your gap."} className="h-hero-xl" />
          <Reveal as="p" className="lead lead--muted-dark" delay={0.15}>
            Three questions, and the right person from the team gets back to&nbsp;you.
          </Reveal>
          <Reveal className="contact__details" delay={0.25}>
            <div>
              <p className="eyebrow eyebrow--accent">Write</p>
              <a href={`mailto:${site.email}`} className="u-link">
                {site.email}
              </a>
            </div>
            <div>
              <p className="eyebrow eyebrow--accent">Call</p>
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="u-link">
                  {p.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
