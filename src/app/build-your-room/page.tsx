import type { Metadata } from "next";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { ConsultForm } from "@/components/pages/ConsultForm";
import { EnquiryForm } from "@/components/pages/EnquiryForm";
import { JsonLd } from "@/components/pages/JsonLd";
import { NextSteps } from "@/components/pages/NextSteps";
import { PageHero } from "@/components/pages/PageHero";
import { RoomBuilder } from "@/components/pages/RoomBuilder";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { RoutePanels } from "@/components/sections/RoutePanels";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { faqs as homeFaqs } from "@/content/home";
import { buildPage as b, whatPage } from "@/content/pages";
import { faqSchema, pageSchema } from "@/lib/schema";
import { pages, site, whatsappLink, waMessages } from "@/lib/site";

const description =
  "Tell us what you need and see who's in your room: a coffee chat, consulting, a service, or ongoing support from between global. The first conversation is free.";

export const metadata: Metadata = {
  title: "Build your room",
  description,
  alternates: { canonical: pages.build },
  openGraph: { url: pages.build, title: "Build your room · Between Global", description, images: ["/opengraph-image"] },
};

const faqs = b.faqs.map((f) => ("home" in f ? homeFaqs[f.home] : whatPage.faqs[f.what]));

export default function BuildYourRoomPage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.build, name: "Build your room", description })} />
      <JsonLd data={faqSchema(pages.build, faqs)} />
      <main id="main">
        <PageHero eyebrow={b.eyebrow} title={"Build\nyour room."} accent={["room."]} lead={b.lead} table="fill">
          <ButtonLink href="#ways" arrow>
            Start below
          </ButtonLink>
          <ButtonLink href={whatsappLink(waMessages.general)} variant="ghost">
            WhatsApp us
          </ButtonLink>
        </PageHero>

        <section className="section section--mist" id="ways">
          <div className="container">
            <div className="routes-x__head">
              <Reveal as="p" className="eyebrow" y={16}>
                {b.ways.eyebrow}
              </Reveal>
              <SplitHeading text={b.ways.title} className="h-display h-display--76" />
              <Reveal as="p" className="lead lead--muted" delay={0.15}>
                {b.ways.lead}
              </Reveal>
            </div>
            <RoutePanels local />
          </div>
        </section>

        <section className="section section--light" id="consult">
          <div className="container consult">
            <div className="consult__intro">
              <Reveal as="p" className="eyebrow" y={16}>
                {b.consult.eyebrow}
              </Reveal>
              <SplitHeading text={b.consult.title} className="h-display h-display--76" />
              <Reveal as="p" className="lead lead--muted" delay={0.15}>
                {b.consult.lead}
              </Reveal>
              <Reveal className="note" delay={0.3} rotate={-2}>
                <p className="eyebrow">{b.consult.tipTitle}</p>
                <p>{b.consult.tip}</p>
              </Reveal>
            </div>
            <ConsultForm />
          </div>
        </section>

        <section className="section section--mist" id="room">
          <div className="container">
            <SectionHead eyebrow={b.room.eyebrow} title={b.room.title} note={b.room.lead} />
            <RoomBuilder />
          </div>
        </section>

        <section className="section section--dark contact" id="talk">
          <div className="container contact__grid">
            <div className="stack-28">
              <Reveal as="p" className="eyebrow eyebrow--accent" y={16}>
                {b.talk.eyebrow}
              </Reveal>
              <SplitHeading text={"Tell us\nyour gap."} className="h-hero-xl" />
              <Reveal as="p" className="lead lead--muted-dark" delay={0.15}>
                {b.talk.lead}
              </Reveal>
              <Reveal className="contact__details contact__details--four" delay={0.25}>
                <div>
                  <p className="eyebrow eyebrow--accent">WhatsApp</p>
                  <a href={whatsappLink(waMessages.general)} className="u-link" target="_blank" rel="noopener noreferrer">
                    {site.phones[0].label}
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
                <div>
                  <p className="eyebrow eyebrow--accent">Write</p>
                  <a href={`mailto:${site.email}`} className="u-link">
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="eyebrow eyebrow--accent">Based in</p>
                  <p>{b.talk.basedIn}</p>
                  <p className="contact__muted">{b.talk.reach}</p>
                </div>
              </Reveal>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section className="section section--light" id="next">
          <div className="container">
            <SectionHead eyebrow={b.next.eyebrow} title={b.next.title} />
            <NextSteps steps={b.next.steps} />
          </div>
        </section>

        <section className="section section--light section--tight-top" id="faq">
          <div className="container">
            <SectionHead eyebrow="FAQ" title="Straight answers." />
            <Faq items={faqs} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
