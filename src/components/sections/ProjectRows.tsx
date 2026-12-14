"use client";

import { motion } from "motion/react";
import { useState } from "react";

type Row = {
  sector: string;
  name: string;
  text: string;
  team: string;
  tags: string[];
  room: { id: string; lead: boolean; name: string }[];
};

/**
 * The work as an editorial index. Each row carries its room: the faces stack up at rest,
 * and fan out with names when you hover (or tap) the row.
 */
export function ProjectRows({ items }: { items: Row[] }) {
  const [hot, setHot] = useState<number | null>(null);
  return (
    <ol className="prows" onMouseLeave={() => setHot(null)}>
      {items.map((p, i) => {
        const on = hot === i;
        return (
          <motion.li
            key={p.name}
            className={`prow${on ? " is-on" : ""}`}
            onMouseEnter={() => setHot(i)}
            onClick={() => setHot(on ? null : i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="prow__num">{String(i + 1).padStart(2, "0")}</span>
            <div className="prow__id">
              <p className="prow__sector">{p.sector}</p>
              <h3 className="prow__name">{p.name}</h3>
            </div>
            <div className="prow__about">
              <p className="prow__text">{p.text}</p>
              <ul className="prow__tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="prow__room">
              <p className="prow__credit">
                <span>Team · </span>
                {p.team}
              </p>
              <ul className="faces-row" aria-hidden="true">
                {p.room.map((r, k) => (
                  <motion.li
                    key={r.id}
                    className={r.lead ? "is-lead" : ""}
                    animate={{ x: on ? k * 6 : 0, zIndex: p.room.length - k }}
                    transition={{ type: "spring", stiffness: 300, damping: 24, delay: on ? k * 0.03 : 0 }}
                  >
                    {r.id}
                    <span className="faces-row__name">{r.name}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
