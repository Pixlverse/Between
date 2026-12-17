import type { Metadata } from "next";
import { AroundList } from "@/components/pages/AroundList";
import { CoreSplit } from "@/components/pages/CoreSplit";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { WaysIn } from "@/components/pages/WaysIn";
import { AiSearch } from "@/components/sections/AiSearch";
import { Connections } from "@/components/sections/Connections";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { whatPage as w } from "@/content/pages";
import { faqSchema, pageSchema, servicesSchema } from "@/lib/schema";
import { pages } from "@/lib/site";

const description =
  "Branding and business consulting at the core, with digital marketing, social media marketing, websites, SEO, AEO and GEO, and content in Malayalam and English around them. Pick one, or several: your room is formed around what you need.";

export const metadata: Metadata = {
  title: "What we do",
  description,
  alternates: { canonical: pages.what },
  openGraph: { url: pages.what, title: "What we do · Between Global", description, images: ["/opengraph-image"] },
};

export default function WhatWeDoPage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.what, name: "What we do", description })} />
      <JsonLd data={servicesSchema([...w.core, ...w.around])} />
      <JsonLd data={faqSchema(pages.what, w.faqs)} />
      <main id="main">
        <PageHero eyebrow={w.eyebrow} title={"From brand to sales,\nplanned as one."} accent={["one."]} lead={w.lead} table="tree">
          <ButtonLink href={`${pages.build}#room`} arrow>
            Build your room
          </ButtonLink>
          <ButtonLink href="#talk" variant="ghost">
            Talk to us
          </ButtonLink>
        </PageHero>

        <section className="section section--light" id="core">
          <div className="container">
            <SectionHead eyebrow={w.coreHead.eyebrow} title={w.coreHead.title} note={w.coreHead.note} />
            <CoreSplit items={w.core} />
          </div>
        </section>

        <section className="section section--light section--tight-top" id="services">
          <div className="container">
            <SectionHead eyebrow={w.aroundHead.eyebrow} title={w.aroundHead.title} note={w.aroundHead.note} />
            <AroundList items={w.around} />
          </div>
        </section>

        <Connections />
        <AiSearch />

        <section className="section section--light" id="how-to-work-with-us">
          <div className="container">
            <SectionHead eyebrow={w.waysHead.eyebrow} title={w.waysHead.title} note={w.waysHead.note} />
            <WaysIn items={w.ways} />
          </div>
        </section>

        <section className="section section--light section--tight-top" id="faq">
          <div className="container">
            <SectionHead eyebrow="FAQ" title="Straight answers." />
            <Faq items={w.faqs} />
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
