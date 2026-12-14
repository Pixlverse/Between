"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { InTheRoom } from "./Faces";

const EASE = [0.22, 1, 0.36, 1] as const;

type Core = { eyebrow: string; title: string; text: string; tags: string[]; goodFor: string; room: string[] };

/**
 * The two services at the core, as two halves of one band. The half you point at widens and its
 * list of what's included unrolls; the other folds back, still readable.
 */
export function CoreSplit({ items }: { items: Core[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="core">
      {items.map((c, i) => (
        <motion.article
          key={c.title}
          className={`core__half core__half--${i === 0 ? "ink" : "accent"}${open === i ? " is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
        >
          <span className="core__num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="eyebrow core__eyebrow">{c.eyebrow}</p>
          <h3 className="core__title">{c.title}</h3>
          <p className="core__text">{c.text}</p>
          <ul className="core__tags">
            {c.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="core__good">
            <b>Good for:</b> {c.goodFor}
          </p>
          <InTheRoom room={c.room} className="core__room" />
        </motion.article>
      ))}
    </div>
  );
}
