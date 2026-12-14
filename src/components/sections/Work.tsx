import { campaigns, projects, team } from "@/content/home";
import { ProjectRooms } from "./ProjectRooms";
import { SectionHead } from "./SectionHead";
import { Firsts } from "./Firsts";

/** First names as they are written in the project credits, mapped to the team. */
const byName: Record<string, string> = {
  Ananthu: "AV",
  "Dr. Savio": "SJ", // credits use a non-breaking space here; spaces are normalised below
  Vineeth: "VK",
  Jayasree: "JM",
  Lijo: "LJ",
  Sreeja: "SK",
  Pixlverse: "PX",
  Arun: "AR",
};

/** Who was in the room, read from the credit line, lead first. */
function roomOf(credit: string) {
  const ids: { id: string; lead: boolean }[] = [];
  for (const part of credit.split(",")) {
    const lead = part.includes("(lead)");
    const name = part.replace("(lead)", "").replace(/\s+/g, " ").trim();
    if (name.includes("whole team")) {
      for (const m of team) if (!ids.some((x) => x.id === m.initials)) ids.push({ id: m.initials, lead: false });
    } else if (byName[name]) ids.push({ id: byName[name], lead });
  }
  return ids.map((x) => ({ ...x, name: team.find((m) => m.initials === x.id)?.name ?? x.id }));
}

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
