import { featuredServices, services } from "@/content/home";
import { Doors } from "./Doors";
import { SectionHead } from "./SectionHead";
import { ServiceList } from "./ServiceList";

export function Services() {
  return (
    <section className="section section--light" id="what-we-do">
      <div className="container">
        <SectionHead
          eyebrow="What we do"
          title={"From brand to sales, planned as one."}
          note={<>Pick one, or several. Your team is formed around what you need, and nothing&nbsp;else.</>}
        />
        <Doors items={featuredServices} />
        <ServiceList items={services} />
      </div>
    </section>
  );
}
