"use client";

import { motion } from "motion/react";
import { useState } from "react";

type Door = { eyebrow: string; title: string; text: string; tags: string[]; tone: "dark" | "accent" };

/** The two services everything else stands on, as two doors: the one you lean towards opens wider. */
export function Doors({ items }: { items: Door[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <motion.div
      className="doors"
      onMouseLeave={() => setOpen(null)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {items.map((d, i) => (
        <motion.article
          key={d.title}
          className={`door door--${d.tone}${open === i ? " is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          tabIndex={0}
          variants={{
            hidden: { opacity: 0, clipPath: "inset(0 0 100% 0 round 28px)" },
            show: {
              opacity: 1,
              clipPath: "inset(0 0 0% 0 round 28px)",
              transition: { duration: 1.1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          style={{ flexGrow: open === null ? 1 : open === i ? 1.55 : 0.75 }}
        >
          <span className="door__art" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <div className="door__top">
            <span className="door__idx">{String(i + 1).padStart(2, "0")}</span>
            <p className="eyebrow">{d.eyebrow}</p>
          </div>
          <div className="door__main">
            <h3 className="door__title">{d.title}</h3>
            <p className="door__text">{d.text}</p>
            <ul className="door__tags">
              {d.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
