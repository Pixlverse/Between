"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * "We close the gap", literally: the two words start far apart and slide together as the row
 * scrolls into the middle of the screen. The square locks in between, then the promise appears.
 */
export function GapPair({ from, to, text, index }: { from: string; to: string; text: string; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "center 52%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  const left = useTransform(p, [0, 1], ["-34vw", "0vw"]);
  const right = useTransform(p, [0, 1], ["34vw", "0vw"]);
  const rule = useTransform(p, [0, 0.9], [1, 0]);
  const lock = useTransform(p, [0.78, 1], [0, 1]);
  const spin = useTransform(p, [0.6, 1], [135, 0]);
  const textOpacity = useTransform(p, [0.82, 1], [0, 1]);
  const textY = useTransform(p, [0.82, 1], [18, 0]);

  return (
    <li className="pair" ref={ref}>
      <p className="pair__words" aria-label={`${from} to ${to}`}>
        <motion.span className="pair__from" style={{ x: left }} aria-hidden="true">
          {from}
        </motion.span>
        <span className="pair__mid" aria-hidden="true">
          <motion.span className="pair__sq" style={{ scale: lock, rotate: spin }} />
          <motion.span className="pair__rule" style={{ scaleX: rule }} />
        </span>
        <motion.span className="pair__to" style={{ x: right }} aria-hidden="true">
          {to}
        </motion.span>
      </p>
      <motion.p className="pair__text" style={{ opacity: textOpacity, y: textY }}>
        <span className="pair__num">{String(index + 1).padStart(2, "0")}</span>
        {text}
      </motion.p>
    </li>
  );
}
