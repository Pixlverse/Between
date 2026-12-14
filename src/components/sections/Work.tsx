import { Odometer } from "@/components/ui/Odometer";
import { campaigns, projects, team } from "@/content/home";
import { ProjectRooms } from "./ProjectRooms";
import { SectionHead } from "./SectionHead";
import { Stamp } from "./Stamp";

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

      <div className="firsts">
        <div className="container firsts__grid">
          <div className="firsts__count">
            <p className="eyebrow eyebrow--accent">Campaigns and firsts</p>
            <p className="firsts__big">
              <Odometer value={60} suffix="+" />
            </p>
            <p className="firsts__note">clients across 5 countries, led by Ananthu</p>
          </div>
          {campaigns.map((c, i) => (
            <article key={c.title} className="clip">
              <Stamp text={c.badge} index={i} />
              <p className="sr-only">{c.badge}</p>
              <p className="eyebrow eyebrow--accent">{c.sector}</p>
              <h3 className="clip__title">{c.title}</h3>
              <p className="clip__text">
                {c.text} <b>{c.by}</b>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
