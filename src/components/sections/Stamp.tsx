"use client";

import { motion } from "motion/react";

/** A round rubber stamp with its label running around the rim. It thumps onto the page once. */
export function Stamp({ text, index }: { text: string; index: number }) {
  const label = `${text} · ${text} · `.toUpperCase();
  const id = `stamp-${index}`;
  return (
    <motion.div
      className="stamp"
      aria-hidden="true"
      initial={{ scale: 2.2, opacity: 0, rotate: -40 }}
      whileInView={{ scale: 1, opacity: 1, rotate: index ? 10 : -12 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.2 + index * 0.25 }}
    >
      <svg viewBox="0 0 120 120" className="stamp__spin">
        <defs>
          <path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <circle cx="60" cy="60" r="57" className="stamp__rim" />
        <circle cx="60" cy="60" r="31" className="stamp__rim" />
        <text className="stamp__text">
          <textPath href={`#${id}`} textLength="272">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="stamp__core" />
    </motion.div>
  );
}
