import { campaigns, projects, team } from "@/content/home";
import { roomOf } from "@/lib/rooms";
import { ProjectRooms } from "./ProjectRooms";
import { SectionHead } from "./SectionHead";
import { Firsts } from "./Firsts";

export function Work() {
  return (
    <section className="section section--dark work-x" id="work">
      <div className="container">
        <SectionHead
          tone="dark"
          eyebrow="Work"
          title="Different briefs. Different rooms."
          note={<>Each project is run by a team of us, formed around the brief. Look at who was in each&nbsp;room.</>}
        />
        <ProjectRooms items={projects.map((p) => ({ ...p, room: roomOf(p.team) }))} members={team} />
      </div>

      <Firsts items={campaigns} />
    </section>
  );
}
