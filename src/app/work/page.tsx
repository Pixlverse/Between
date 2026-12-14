import type { Metadata } from "next";
import { BrandWall } from "@/components/pages/BrandWall";
import { CtaBand } from "@/components/pages/CtaBand";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { StatStrip } from "@/components/pages/StatStrip";
import { Contact } from "@/components/sections/Contact";
import { Firsts } from "@/components/sections/Firsts";
import { Footer } from "@/components/sections/Footer";
import { ProjectRooms } from "@/components/sections/ProjectRooms";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { team } from "@/content/home";
import { brands, caseStudies, shortName, workCampaigns, workPage as w } from "@/content/pages";
import { pageSchema } from "@/lib/schema";
import { pages, site } from "@/lib/site";

const description =
  "Team projects by between global: a Sweden-based product company, a co-operative hospital in Kochi, travel, mobility and an Ayurveda centre with clients across the globe. What each business needed, and who was in the room.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: pages.work },
  openGraph: { url: pages.work, title: "Work · Between Global", description, images: ["/opengraph-image"] },
};

const items = caseStudies.map((c) => ({
  sector: c.sector,
  name: c.name,
  text: c.text,
  tags: c.tags,
  team: `${c.roomLabel}: ${c.room.map((id) => shortName[id] + (id === c.lead ? " (lead)" : "")).join(", ")}`,
  room: [...c.room]
    .sort((a, b) => Number(b === c.lead) - Number(a === c.lead))
    .map((id) => ({ id, lead: id === c.lead, name: team.find((m) => m.initials === id)?.name ?? id })),
}));

const workSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${site.url}${pages.work}#projects`,
  name: "Team projects",
  itemListElement: caseStudies.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: c.name,
      description: c.text,
      genre: c.sector,
      creator: { "@id": `${site.url}/#organization` },
      contributor: c.room.map((id) => ({ "@type": "Person", name: team.find((m) => m.initials === id)?.name })),
    },
  })),
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.work, name: "Work", description })} />
      <JsonLd data={workSchema} />
      <main id="main">
        <PageHero eyebrow={w.eyebrow} title={"Different briefs.\nDifferent rooms."} accent={["rooms."]} lead={w.lead} table="projects">
          <ButtonLink href={`${pages.build}#room`} arrow>
            Build your room
          </ButtonLink>
          <ButtonLink href="#talk" variant="ghost">
            Talk to us
          </ButtonLink>
        </PageHero>

        <section className="section section--dark work-x section--flush-top" id="projects">
          <StatStrip stats={w.stats} />
          <div className="container">
            <SectionHead tone="dark" eyebrow={w.projectsHead.eyebrow} title={w.projectsHead.title} note={w.projectsHead.note} />
            <ProjectRooms items={items} members={team} />
          </div>
          <Firsts items={workCampaigns} byPrefix="In the room · " title={w.campaignsHead.title} />
        </section>

        <section className="section section--light" id="brands">
          <div className="container">
            <SectionHead eyebrow={w.brandsHead.eyebrow} title={w.brandsHead.title} note={w.brandsHead.note} />
            <BrandWall items={brands} />
          </div>
        </section>

        <CtaBand title={w.cta.title} text={w.cta.text} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
