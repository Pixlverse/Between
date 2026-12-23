"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/home";
import { Face } from "@/components/ui/Face";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Project = {
  sector: string;
  name: string;
  text: string;
  team: string;
  tags: string[];
  room: { id: string; lead: boolean; name: string }[];
};

/*
 * The stage is a room seen from above (100 × 100 units): walls with a door at the bottom,
 * a long table in the middle. People on the brief take seats at the table, the lead at its head.
 * Everyone else waits outside the door.
 */
const HEAD = { x: 17, y: 42 };
const SIDE_X = [33, 45, 57, 69];
const SEATS = [
  ...SIDE_X.flatMap((x) => [
    { x, y: 22 },
    { x, y: 62 },
  ]),
  { x: 83, y: 42 },
];

type Room = { id: string; lead: boolean; name: string }[];

function seat(members: TeamMember[], room: Room, id: string) {
  const k = room.findIndex((r) => r.id === id);
  if (k >= 0) {
    const r = room[k];
    if (r.lead) return { ...HEAD, in: true, lead: true };
    const order = room.filter((x) => !x.lead).findIndex((x) => x.id === id);
    const spot = SEATS[Math.min(order, SEATS.length - 1)];
    return { ...spot, in: true, lead: false };
  }
  // outside, in a row below the door
  const outside = members.filter((m) => !room.some((r) => r.id === m.initials));
  const j = outside.findIndex((m) => m.initials === id);
  const span = Math.min(70, outside.length * 11);
  const x = 50 - span / 2 + (outside.length > 1 ? (j * span) / (outside.length - 1) : span / 2);
  return { x, y: 93, in: false, lead: false };
}

/** The room for one brief: the people on it walk in and sit at the table, everyone else waits outside. */
export function RoomStage({
  members,
  room,
  index,
  headLabel = "Lead",
}: {
  members: TeamMember[];
  room: Room;
  index: number;
  headLabel?: string;
}) {
  return (
    <div className="proom" aria-hidden="true">
      <div className="proom__stage">
        <span className="proom__floor" />
        <span className="proom__wall" />
        <span className="proom__door" />
        <motion.div
          key={index}
          className="proom__table"
          initial={{ scaleX: 0.92, opacity: 0.6 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Image src="/brand/icon-192.png" alt="" width={72} height={72} className="proom__mark" />
          <span className="proom__sheet proom__sheet--1" />
          <span className="proom__sheet proom__sheet--2" />
        </motion.div>
        {members.map((m, i) => {
          const s = seat(members, room, m.initials);
          return (
            <motion.span
              key={m.initials}
              className={`proom__face${s.in ? " is-in" : ""}${s.lead ? " is-lead" : ""}`}
              initial={false}
              animate={{ left: `${s.x}%`, top: `${s.y}%`, scale: s.in ? 1 : 0.7, opacity: s.in ? 1 : 0.4 }}
              transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.04 }}
            >
              <Face id={m.initials} />
              {s.lead ? <i className="proom__lead">{headLabel}</i> : null}
            </motion.span>
          );
        })}
      </div>
      <div className="proom__caption">
        <span className="proom__count">
          {String(room.length).padStart(2, "0")}
          <small>/{String(members.length).padStart(2, "0")}</small>
        </span>
        <span className="proom__names">{room.map((r) => r.name).join(" · ")}</span>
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
                <Face id={r.id} />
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
        <RoomStage members={members} room={items[active].room} index={active} />
      </div>
      <div className="rooms__list">
        {items.map((p, i) => (
          <Brief key={p.name} p={p} i={i} on={active === i} onActive={setActive} />
        ))}
      </div>
    </div>
  );
}
