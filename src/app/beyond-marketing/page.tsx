import type { Metadata } from "next";
import { CtaBand } from "@/components/pages/CtaBand";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Gap } from "@/components/sections/Gap";
import { Work } from "@/components/sections/Work";
import { ButtonLink } from "@/components/ui/Button";
import { teamPage } from "@/content/pages";
import { pageSchema } from "@/lib/schema";
import { pages } from "@/lib/site";

const description =
  "Most marketing stops at posts, likes and lead counts. We think from inside your business, as consultants as much as marketers, and work with you and your sales team on what happens after the lead.";

export const metadata: Metadata = {
  title: "Beyond marketing",
  description,
  alternates: { canonical: pages.beyond },
  openGraph: { url: pages.beyond, title: "Beyond marketing · Between Global", description, images: ["/opengraph-image"] },
};

export default function BeyondPage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.beyond, name: "Beyond marketing", description })} />
      <main id="main">
        <PageHero
          eyebrow="Beyond marketing"
          title={"Not just likes\nand leads. Sales."}
          accent={["Sales."]}
          table="projects"
          lead={
            <>
              Most marketing stops at posts, likes and lead counts. We think from inside your business, as consultants as much as
              marketers, and work with you and your sales team on what happens after the&nbsp;lead.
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

        <Beyond intro={false} />
        <Gap />
        <Work />
        <CtaBand title={teamPage.cta.title} text={teamPage.cta.text} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
