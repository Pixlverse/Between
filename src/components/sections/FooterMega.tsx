"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

/** The wordmark, edge to edge, rising out of the bottom of the page as you arrive. */
export function FooterMega() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["55%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  return (
    <div className="mega" ref={ref} aria-hidden="true">
      <motion.div className="mega__in" style={{ y, opacity }}>
        <Image src="/brand/logo-light.png" alt="" width={2086} height={491} className="mega__logo" sizes="100vw" />
      </motion.div>
    </div>
  );
}
