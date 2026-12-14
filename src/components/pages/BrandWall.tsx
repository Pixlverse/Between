"use client";

import { motion } from "motion/react";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * More names, set as one run of large type. Brands worked on together with a partner studio
 * carry its name; point at one and every brand from the same partnership lights up with it.
 */
export function BrandWall({ items }: { items: { name: string; with?: string }[] }) {
  const [group, setGroup] = useState<string | null>(null);
  return (
    <ul className={`bwall${group ? " is-focus" : ""}`}>
      {items.map((b, i) => {
        const key = b.with ?? b.name;
        const on = group !== null && (b.with === group || b.name === group);
        return (
          <motion.li
            key={b.name}
            className={`bwall__item${on ? " is-on" : ""}`}
            onMouseEnter={() => setGroup(key)}
            onMouseLeave={() => setGroup(null)}
            initial={{ opacity: 0, y: "60%" }}
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, delay: (i % 6) * 0.05, ease: EASE }}
          >
            <span className="bwall__name">{b.name}</span>
            {b.with ? <span className="bwall__with">with {b.with}</span> : null}
            <i className="bwall__sq" aria-hidden="true" />
          </motion.li>
        );
      })}
    </ul>
  );
}
