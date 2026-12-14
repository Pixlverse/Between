"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** A manifesto line: the title inks in, left to right, as you read down the page. */
export function PillarRow({ index, title, text }: { index: number; title: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "end 45%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["100% 0", "0% 0"]);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.85], [0.25, 1]);

  return (
    <li className="pillar" ref={ref}>
      <span className="pillar__num">
        <span className="pillar__sq" aria-hidden="true" />
        {String(index + 1).padStart(2, "0")}
      </span>
      <motion.h3 className="pillar__title" style={{ backgroundPosition: fill }}>
        {title}
      </motion.h3>
      <motion.p className="pillar__text" style={{ opacity: textOpacity }}>
        {text}
      </motion.p>
    </li>
  );
}
