"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

/**
 * What happens next, as a track. A square (the logo's) travels along it as you scroll,
 * and each step lights up as the square reaches it.
 */
export function NextSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const left = useTransform(p, [0, 1], ["0%", "100%"]);
  const [reached, setReached] = useState(0);
  useMotionValueEvent(p, "change", (v) => setReached(Math.round(v * (steps.length - 1) + 0.15)));

  return (
    <ol className="nsteps" ref={ref}>
      <span className="nsteps__track" aria-hidden="true">
        <motion.span className="nsteps__fill" style={{ scaleX: p }} />
        <motion.span className="nsteps__runner" style={{ left }} />
      </span>
      {steps.map((s, i) => (
        <li key={s.title} className={`nstep${i <= reached ? " is-on" : ""}`}>
          <span className="nstep__node" aria-hidden="true" />
          <span className="nstep__n">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="nstep__title">{s.title}</h3>
          <p className="nstep__text">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
