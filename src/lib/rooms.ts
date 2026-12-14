import { team } from "@/content/home";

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
export function roomOf(credit: string) {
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
