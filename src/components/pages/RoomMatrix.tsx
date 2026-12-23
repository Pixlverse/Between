"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { TeamMember } from "@/content/home";
import type { CaseStudy } from "@/content/pages";
import { Face } from "@/components/ui/Face";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Who was in each room, as a grid: one row per project, one column per person.
 * A square means they were in the room, a ringed square that they led it. Point at a project to
 * light up its people; point at a person to see every room they were in.
 */
export function RoomMatrix({ members, projects, names }: { members: TeamMember[]; projects: CaseStudy[]; names: Record<string, string> }) {
  const [row, setRow] = useState<number | null>(null);
  const [col, setCol] = useState<string | null>(null);

  const colOn = (id: string) => col === id || (row !== null && projects[row].room.includes(id));
  const rowOn = (k: number) => row === k || (col !== null && projects[k].room.includes(col));
  const dim = row !== null || col !== null;

  return (
    <div className={`matrix${dim ? " is-focus" : ""}`} role="table" aria-label="Who was in each room">
      <div className="matrix__row matrix__row--head" role="row">
        <span className="matrix__corner" role="columnheader">
          <span className="sr-only">Project</span>
        </span>
        {members.map((m) => (
          <button
            key={m.initials}
            type="button"
            role="columnheader"
            className={`matrix__person${colOn(m.initials) ? " is-on" : ""}${m.lead ? " is-founder" : ""}`}
            onMouseEnter={() => setCol(m.initials)}
            onMouseLeave={() => setCol(null)}
            onFocus={() => setCol(m.initials)}
            onBlur={() => setCol(null)}
          >
            <span className="matrix__chip">
              <Face id={m.initials} />
            </span>
            <span className="matrix__first">{names[m.initials]}</span>
          </button>
        ))}
      </div>

      {projects.map((p, k) => (
        <div
          key={p.name}
          role="row"
          className={`matrix__row${rowOn(k) ? " is-on" : ""}`}
          onMouseEnter={() => setRow(k)}
          onMouseLeave={() => setRow(null)}
        >
          <div className="matrix__project" role="rowheader">
            <b>{p.short}</b>
            <span>{p.gist}</span>
          </div>
          {members.map((m, c) => {
            const inRoom = p.room.includes(m.initials);
            const led = p.lead === m.initials;
            return (
              <span
                key={m.initials}
                role="cell"
                className={`matrix__cell${colOn(m.initials) ? " is-col" : ""}`}
                aria-label={`${names[m.initials]}: ${led ? "led the room" : inRoom ? "in the room" : "not in the room"}`}
              >
                <motion.i
                  className={inRoom ? (led ? "is-led" : "is-in") : "is-out"}
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: k * 0.08 + c * 0.035, ease: EASE }}
                />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
