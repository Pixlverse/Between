import type { Metadata } from "next";
import { CtaBand } from "@/components/pages/CtaBand";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { Collective } from "@/components/sections/Collective";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { ButtonLink } from "@/components/ui/Button";
import { teamPage } from "@/content/pages";
import { pageSchema } from "@/lib/schema";
import { pages } from "@/lib/site";

const description =
  "Not an agency. A collective of founders: independent specialists who form one team around your business, work with you directly, and answer for the result.";

export const metadata: Metadata = {
  title: "The collective",
  description,
  alternates: { canonical: pages.collective },
  openGraph: { url: pages.collective, title: "The collective · Between Global", description, images: ["/opengraph-image"] },
};

export default function CollectivePage() {
  return (
    <>
      <JsonLd data={pageSchema({ path: pages.collective, name: "The collective", description })} />
      <main id="main">
        <PageHero
          eyebrow="The collective"
          title={"Not an agency.\nA collective of founders."}
          accent={["founders."]}
          lead={
            <>
              What sets us apart is not the list of services. It is how we are built: independent specialists who form one team
              around your business, work with you directly, and answer for the&nbsp;result.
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

        <Collective head={false} />
        <Team />
        <Process />
        <CtaBand title={teamPage.cta.title} text={teamPage.cta.text} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
