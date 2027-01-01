"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Portrait } from "@/components/sections/TeamIndex";
import { team } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
// the order the tiles turn over in, so it never reads as a simple sweep
const ORDER = [1, 5, 2, 6, 0, 4, 7, 3];

const firstName = (name: string) => (name.startsWith("Dr.") ? name.split(" ").slice(0, 2).join(" ") : name.split(" ")[0]);

/**
 * The eight founders as a wall around the e■e mark. One tile at a time turns over to show that
 * person's record, then turns back. Pointing at a tile turns it over and holds it.
 */
export function FounderWall() {
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState<number | null>(null);

  useEffect(() => {
    if (held !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => s + 1), 2400);
    return () => clearInterval(id);
  }, [held]);

  const flipped = held ?? ORDER[step % ORDER.length];

  const tiles = team.map((m, i) => {
    const s = m.stats[0];
    return (
      <motion.li
        key={m.initials}
        className={`wtile${m.lead ? " is-lead" : ""}`}
        initial={{ opacity: 0, scale: 0.82, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 + i * 0.07, ease: EASE }}
        onMouseEnter={() => setHeld(i)}
        onMouseLeave={() => setHeld(null)}
      >
        <motion.div
          className="wtile__card"
          initial={false}
          animate={{ rotateY: flipped === i ? 180 : 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="wtile__face wtile__front">
            <Portrait m={m} sizes="(max-width: 900px) 45vw, 240px" />
            <span className="wtile__name">{m.logo ? "Pixlverse" : firstName(m.name)}</span>
          </div>
          <div className="wtile__face wtile__back">
            <span className="wtile__who">
              {m.name} · {m.role}
            </span>
            <span className="wtile__value">{s.value}</span>
            <span className="wtile__label">{s.label}</span>
          </div>
        </motion.div>
      </motion.li>
    );
  });

  return (
    <div className="wall">
      <ul className="wall__grid" aria-label="The founders">
        {tiles.slice(0, 4)}
        <motion.li
          className="wall__core"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <Image src="/brand/icon-192.png" alt="" width={96} height={96} priority />
        </motion.li>
        {tiles.slice(4)}
      </ul>
    </div>
  );
}
