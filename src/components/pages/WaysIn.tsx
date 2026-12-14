"use client";

import { motion } from "motion/react";
import { RouteIcon } from "@/components/illustrations/RouteIcons";
import type { RouteIcon as Kind } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const marks: Kind[] = ["laptop", "calendar", "notes"];

/** Three ways to work with us, side by side, each with its line mark playing. */
export function WaysIn({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="ways">
      {items.map((w, i) => (
        <motion.li
          key={w.title}
          className="ways__item is-open"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
        >
          <span className="ways__mark">
            <RouteIcon kind={marks[i]} />
          </span>
          <span className="ways__n">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="ways__title">{w.title}</h3>
          <p className="ways__text">{w.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
