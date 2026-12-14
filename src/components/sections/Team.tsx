import { team } from "@/content/home";
import { SectionHead } from "./SectionHead";
import { TeamIndex } from "./TeamIndex";

export function Team() {
  return (
    <section className="section section--light section--tight-top" id="team">
      <div className="container">
        <SectionHead
          eyebrow="The team"
          title="Meet the people doing the work."
          note={<>No juniors. No account managers. Independent specialists who come together as one team for your&nbsp;business.</>}
        />
        <TeamIndex members={team} />
        <p className="team__summary">
          8 independent specialists · 100+ clients · 8 countries. Each runs their own practice, and the right ones form your
          room.
        </p>
      </div>
    </section>
  );
}
