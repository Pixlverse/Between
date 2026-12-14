"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * How a room is formed: three steps on a rail that draws itself, and three principles below,
 * each one underlined as you reach it.
 */
export function Formed({
  steps,
  principles,
}: {
  steps: { title: string; text: string }[];
  principles: { title: string; text: string }[];
}) {
  return (
    <div className="formed">
      <ol className="formed__steps">
        <motion.span
          className="formed__rail"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            className="formed__step"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.35, ease: EASE }}
          >
            <span className={`formed__node${i === steps.length - 1 ? " is-last" : ""}`} aria-hidden="true" />
            <span className="formed__n">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="formed__title">{s.title}</h3>
            <p className="formed__text">{s.text}</p>
          </motion.li>
        ))}
      </ol>

      <ul className="formed__principles">
        {principles.map((p, i) => (
          <motion.li
            key={p.title}
            className="principle"
            initial="off"
            whileInView="on"
            viewport={{ once: true, amount: 0.8 }}
          >
            <p className="principle__eyebrow eyebrow">{p.title}</p>
            <p className="principle__text">
              {p.text}
              <motion.span
                className="principle__line"
                aria-hidden="true"
                variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: EASE }}
              />
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
