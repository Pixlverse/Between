"use client";

import { motion } from "motion/react";

const DIGITS = "0123456789";

/**
 * Digits roll into place like a mechanical counter. The real value is in a visually hidden span,
 * so search engines and screen readers read "100+", not the drum of digits.
 */
export function Odometer({ value, suffix = "", delay = 0 }: { value: number; suffix?: string; delay?: number }) {
  const chars = String(value).split("");
  return (
    <span className="odo">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span className="odo__row" aria-hidden="true">
        {chars.map((c, i) => (
          <span key={i} className="odo__col">
            <motion.span
              className="odo__drum"
              initial={{ y: "0%" }}
              whileInView={{ y: `-${(Number(c) + 10) * 5}%` }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 1.6 + i * 0.25, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {(DIGITS + DIGITS).split("").map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </motion.span>
          </span>
        ))}
        {suffix ? <span className="odo__suffix">{suffix}</span> : null}
      </span>
    </span>
  );
}
