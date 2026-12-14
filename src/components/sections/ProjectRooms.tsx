"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

type Project = {
  sector: string;
  name: string;
  text: string;
  team: string;
  tags: string[];
  room: { id: string; lead: boolean; name: string }[];
};

/** Where each person stands: on the inner ring if they are in this room, back on the outer ring if not. */
function seat(members: TeamMember[], room: Project["room"], id: string) {
  const k = room.findIndex((r) => r.id === id);
  if (k >= 0) {
    const a = (k / room.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 31, y: 50 + Math.sin(a) * 31, in: true, lead: room[k].lead };
  }
  const i = members.findIndex((m) => m.initials === id);
  const a = (i / members.length) * Math.PI * 2 - Math.PI / 2 + 0.3;
  return { x: 50 + Math.cos(a) * 47, y: 50 + Math.sin(a) * 47, in: false, lead: false };
}

/** The room for one brief: the people on it gather around the core, everyone else steps back. */
function RoomStage({ members, project, index }: { members: TeamMember[]; project: Project; index: number }) {
  return (
    <div className="proom" aria-hidden="true">
      <div className="proom__stage">
        <span className="proom__ring proom__ring--outer" />
        <span className="proom__ring proom__ring--inner" />
        <span className="proom__glow" />
        <svg className="proom__links" viewBox="0 0 100 100" preserveAspectRatio="none">
          {members.map((m) => {
            const s = seat(members, project.room, m.initials);
            return (
              <motion.line
                key={m.initials}
                x1={50}
                y1={50}
                initial={false}
                animate={{ x2: s.x, y2: s.y, opacity: s.in ? 1 : 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className={s.lead ? "is-lead" : ""}
              />
            );
          })}
        </svg>
        <motion.div
          key={index}
          className="proom__core"
          initial={{ scale: 0.8, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <Image src="/brand/icon-192.png" alt="" width={96} height={96} />
        </motion.div>
        {members.map((m, i) => {
          const s = seat(members, project.room, m.initials);
          return (
            <motion.span
              key={m.initials}
              className={`proom__face${s.in ? " is-in" : ""}${s.lead ? " is-lead" : ""}`}
              initial={false}
              animate={{ left: `${s.x}%`, top: `${s.y}%`, scale: s.in ? 1 : 0.62, opacity: s.in ? 1 : 0.35 }}
              transition={{ type: "spring", stiffness: 120, damping: 17, delay: s.in ? i * 0.03 : 0 }}
            >
              {m.initials}
              {s.lead ? <i className="proom__lead">Lead</i> : null}
            </motion.span>
          );
        })}
      </div>
      <div className="proom__caption">
        <span className="proom__count">
          {String(project.room.length).padStart(2, "0")}
          <small>/{String(members.length).padStart(2, "0")}</small>
        </span>
        <span className="proom__names">{project.room.map((r) => r.name).join(" · ")}</span>
      </div>
    </div>
  );
}

function Brief({ p, i, on, onActive }: { p: Project; i: number; on: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (centred) onActive(i);
  }, [centred, i, onActive]);

  return (
    <article
      ref={ref}
      className={`brief-row${on ? " is-on" : ""}`}
      onMouseEnter={() => onActive(i)}
      onFocus={() => onActive(i)}
      tabIndex={0}
    >
      <span className="brief-row__num">{String(i + 1).padStart(2, "0")}</span>
      <p className="brief-row__sector">{p.sector}</p>
      <h3 className="brief-row__name">{p.name}</h3>
      <div className="brief-row__more">
        <div>
          <p className="brief-row__text">{p.text}</p>
          <ul className="brief-row__tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="brief-row__credit">
            <span>Team · </span>
            {p.team}
          </p>
          <ul className="brief-row__faces" aria-hidden="true">
            {p.room.map((r) => (
              <li key={r.id} className={r.lead ? "is-lead" : ""}>
                {r.id}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/**
 * "Different briefs. Different rooms." made literal: a sticky room beside the list of projects.
 * As each brief reaches the middle of the screen (or is hovered), the people who worked on it
 * gather around the core and everyone else steps back to the outer ring.
 */
export function ProjectRooms({ items, members }: { items: Project[]; members: TeamMember[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="rooms">
      <div className="rooms__stage">
        <RoomStage members={members} project={items[active]} index={active} />
      </div>
      <div className="rooms__list">
        {items.map((p, i) => (
          <Brief key={p.name} p={p} i={i} on={active === i} onActive={setActive} />
        ))}
      </div>
    </div>
  );
}
