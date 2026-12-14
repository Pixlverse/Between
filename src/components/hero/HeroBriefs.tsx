"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { roomOf } from "@/lib/rooms";
import { projects, team } from "@/content/home";
import { pages } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const rooms = projects.map((p) => roomOf(p.team));

/**
 * The idea of the site in one small, quiet piece: eight people as eight squares.
 * Real briefs come and go; the squares of the people who were in each room light up,
 * the lead's in blue. Pointing at it holds the current brief.
 */
export function HeroBriefs() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % projects.length), 2800);
    return () => clearInterval(id);
  }, [hold]);

  const p = projects[i];
  const room = rooms[i];

  return (
    <Link
      href={pages.work}
      className="hbrief"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      aria-label="See the work: different briefs, different rooms"
    >
      <span className="hbrief__top">
        <span>Different briefs. Different rooms.</span>
        <span className="hbrief__n">
          {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </span>

      <span className="hbrief__brief">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={p.name}
            className="hbrief__brief-in"
            initial={{ y: "70%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-70%", opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="hbrief__sector">{p.sector}</span>
            <span className="hbrief__name">{p.name}</span>
          </motion.span>
        </AnimatePresence>
      </span>

      <span className="hbrief__room" aria-hidden="true">
        {team.map((m, k) => {
          const r = room.find((x) => x.id === m.initials);
          return (
            <motion.span
              key={m.initials}
              className={`hbrief__sq${r ? " is-in" : ""}${r?.lead ? " is-lead" : ""}`}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: r ? 1 : 0.86 }}
              transition={{ duration: 0.5, delay: k * 0.04, ease: EASE }}
            >
              {m.initials}
            </motion.span>
          );
        })}
      </span>

      <span className="hbrief__foot">
        <b>{room.length}</b> of {team.length} in the room
        <span className="hbrief__go" aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
}
