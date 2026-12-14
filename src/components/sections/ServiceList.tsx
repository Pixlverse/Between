"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { Motif, motifOrder } from "@/components/illustrations/ServiceMotifs";

type Item = { title: string; text: string };

/**
 * Six services as a type-led list. On desktop the hovered service's mark follows the pointer;
 * on touch screens each mark sits at the end of its row.
 */
export function ServiceList({ items }: { items: Item[] }) {
  const [hot, setHot] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 26, mass: 0.6 });

  return (
    <div
      className="slist"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHot(null)}
    >
      <ol>
        {items.map((s, i) => (
          <motion.li
            key={s.title}
            className={`srow${hot === i ? " is-hot" : ""}`}
            onMouseEnter={() => setHot(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="srow__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="srow__title">
              <span>{s.title}</span>
            </h3>
            <p className="srow__text">{s.text}</p>
            <span className="srow__motif">
              <Motif kind={motifOrder[i]} />
            </span>
          </motion.li>
        ))}
      </ol>

      <motion.div className="slist__float" style={{ x, y }} aria-hidden="true">
        <AnimatePresence mode="popLayout">
          {hot !== null ? (
            <motion.div
              key={hot}
              className="slist__card"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
            >
              <Motif kind={motifOrder[hot]} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
