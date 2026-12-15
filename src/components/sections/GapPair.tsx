"use client";

import { motion, type MotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

const COLS = 9;
const ROWS = 3;

/** One square of the trail: it appears once the word has slid past its spot. */
function TrailSq({ p, col, row }: { p: MotionValue<number>; col: number; row: number }) {
  // col 0 is at the outer edge, the last one next to the word
  const at = (col / COLS) * 0.75;
  const near = (col + 1) / COLS;
  const peak = near * (row === 1 ? 1 : 0.55);
  const opacity = useTransform(p, [at, at + 0.12], [0, peak]);
  const scale = useTransform(p, [at, at + 0.12], [0.2, 0.45 + near * 0.55]);
  return (
    <motion.i style={{ opacity, scale, ["--c" as string]: col }}>
      <b />
    </motion.i>
  );
}

/** The squares the words leave behind as they travel in, rippling inward once they meet. */
function Trail({ p, side }: { p: MotionValue<number>; side: "l" | "r" }) {
  return (
    <span className={`pair__trail pair__trail--${side}`} aria-hidden="true">
      {Array.from({ length: ROWS * COLS }, (_, k) => {
        const row = Math.floor(k / COLS);
        const col = k % COLS;
        return <TrailSq key={k} p={p} col={col} row={row} />;
      })}
    </span>
  );
}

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
      <Trail p={p} side="l" />
      <Trail p={p} side="r" />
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
