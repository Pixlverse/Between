import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/pages/CtaBand";
import { Formed } from "@/components/pages/Formed";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { RoomMatrix } from "@/components/pages/RoomMatrix";
import { StatStrip } from "@/components/pages/StatStrip";
import { TeamDossier } from "@/components/pages/TeamDossier";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { BrandName } from "@/components/ui/Logo";
import { team } from "@/content/home";
import { caseStudies, profiles, shortName, teamPage as t } from "@/content/pages";
import { pageSchema } from "@/lib/schema";
import { pages } from "@/lib/site";

const description =
  "Meet the eight independent specialists behind between global: brand and strategy, growth marketing and search, client relations, content, design, ads, web development and branding. For each business, the right ones form your room.";

export const metadata: Metadata = {
  title: "The team",
  description,
  alternates: { canonical: pages.team },
  openGraph: { url: pages.team, title: "The team · Between Global", description, images: ["/opengraph-image"] },
};

const people = profiles.map((p) => {
  const m = team.find((x) => x.initials === p.initials)!;
  return { ...m, ...p, role: p.role ?? m.role };
});

export default function TeamPage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.team, name: "The team", description })} />
      <main id="main">
        <PageHero
          table="wall"
          eyebrow={t.eyebrow}
          title={"Eight founders.\nOne team\nfor you."}
          accent={["you."]}
          lead={
            <>
              The independent specialists behind <BrandName />, {t.lead}
            </>
          }
        >
          <ButtonLink href={`${pages.build}#room`} arrow>
            Build your room
          </ButtonLink>
          <ButtonLink href="#talk" variant="ghost">
            Talk to us
          </ButtonLink>
        </PageHero>

        <section className="section section--light section--flush-top">
          <StatStrip stats={t.stats} />
          <div className="container">
            <SectionHead eyebrow={t.people.eyebrow} title={t.people.title} note={t.people.note} />
            <TeamDossier people={people} />
          </div>
        </section>

        <section className="section section--dark" id="rooms">
          <div className="container">
            <SectionHead tone="dark" eyebrow={t.rooms.eyebrow} title={"Different briefs.\nDifferent rooms."} note={t.rooms.note} />
            <Reveal y={40}>
              <RoomMatrix members={team} projects={caseStudies} names={shortName} />
            </Reveal>
          </div>
        </section>

        <section className="section section--light">
          <div className="container">
            <SectionHead eyebrow={t.formed.eyebrow} title={"Not an agency.\nA collective of founders."} note={t.formed.note} />
            <Formed steps={t.formed.steps} principles={t.formed.principles} />
          </div>
        </section>

        <CtaBand title={t.cta.title} text={t.cta.text} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
