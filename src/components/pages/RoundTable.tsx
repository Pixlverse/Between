"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { team } from "@/content/home";
import { caseStudies, heroServices } from "@/content/pages";
import { Face } from "@/components/ui/Face";

const EASE = [0.22, 1, 0.36, 1] as const;
const N = team.length;

/**
 * The page-top installation: a round table seen from above, eight seats, the e■e mark at its centre
 * and the eight services turning slowly around it.
 * - "people": the seats light up one by one, naming each specialist.
 * - "projects": each project in turn fills its seats; everyone else steps back.
 * - "fill": empty chairs fill up one by one, the way a room is built.
 */
export function RoundTable({ mode = "people" }: { mode?: "people" | "projects" | "fill" }) {
  const [tick, setTick] = useState(0);
  const rx = useMotionValue(18);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 60, damping: 16 });
  const rotateY = useSpring(ry, { stiffness: 60, damping: 16 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), mode === "projects" ? 2600 : mode === "fill" ? 700 : 1600);
    return () => clearInterval(id);
  }, [mode]);

  // what each seat shows at this tick
  const project = caseStudies[tick % caseStudies.length];
  const filled = mode === "fill" ? Math.min(N, tick % (N + 3)) : N;
  const focus = tick % N;

  let caption: string;
  if (mode === "projects") caption = project.name;
  else if (mode === "fill") caption = `${filled} / ${N}`;
  else caption = `${team[focus].name} · ${team[focus].role}`;

  return (
    <div
      className="rtable"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        rx.set(18 - ((e.clientY - r.top) / r.height - 0.5) * 16);
      }}
      onMouseLeave={() => {
        rx.set(18);
        ry.set(0);
      }}
      aria-hidden="true"
    >
      <motion.div className="rtable__scene" style={{ rotateX, rotateY }}>
        <svg className="rtable__ring" viewBox="0 0 400 400">
          <defs>
            <path id="rtable-orbit" d="M200,200 m-186,0 a186,186 0 1,1 372,0 a186,186 0 1,1 -372,0" />
          </defs>
          <circle cx="200" cy="200" r="198" className="rtable__rim" />
          <text>
            <textPath href="#rtable-orbit" startOffset="0">
              {heroServices.map((s) => `${s}  ■  `).join("")}
            </textPath>
          </text>
        </svg>

        <motion.div
          className="rtable__top"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
        >
          <span className="rtable__sheet rtable__sheet--1">Brief</span>
          <span className="rtable__sheet rtable__sheet--2">Plan</span>
          <Image src="/brand/icon-192.png" alt="" width={96} height={96} className="rtable__mark" priority />
        </motion.div>

        {team.map((m, i) => {
          const a = (i / N) * Math.PI * 2 - Math.PI / 2;
          let on = true;
          let lit = false;
          let lead = false;
          if (mode === "people") lit = i === focus;
          if (mode === "projects") {
            on = project.room.includes(m.initials);
            lead = project.lead === m.initials;
          }
          if (mode === "fill") on = i < filled;
          const r = on ? 39 : 47;
          return (
            <motion.span
              key={m.initials}
              className={`rtable__seat${on ? " is-on" : ""}${lit ? " is-lit" : ""}${lead ? " is-lead" : ""}`}
              initial={{ left: "50%", top: "50%", opacity: 0, scale: 0.4 }}
              animate={{
                left: `${50 + Math.cos(a) * r}%`,
                top: `${50 + Math.sin(a) * r}%`,
                opacity: on ? 1 : 0.28,
                scale: lit ? 1.18 : on ? 1 : 0.78,
              }}
              transition={{ type: "spring", stiffness: 80, damping: 14, delay: tick === 0 ? 0.5 + i * 0.07 : 0 }}
            >
              {mode === "fill" && !on ? "" : <Face id={m.initials} size={80} />}
            </motion.span>
          );
        })}
      </motion.div>

      <p className="rtable__caption">
        <span className="rtable__label">One team, formed around what you need</span>
        <motion.span
          key={caption}
          className="rtable__now"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {caption}
        </motion.span>
      </p>
    </div>
  );
}
