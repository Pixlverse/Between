"use client";

import { motion } from "motion/react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { process } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * How we work, as six steps on a grid. Each number rises out of the dark as the grid comes in,
 * the lines draw out from where they cross, and a light sits at each crossing.
 */
export function Process() {
  return (
    <section className="section steps-sec" id="how-we-work">
      <div className="container">
        <div className="steps-sec__head">
          <div>
            <Reveal as="p" className="eyebrow eyebrow--accent" y={16}>
              How we work
            </Reveal>
            <SplitHeading text="One team. One plan. One price." className="h-section" />
          </div>
        </div>

        <motion.ol className="steps" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.span
            className="steps__line steps__line--h"
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: EASE } } }}
          />
          {[1, 2].map((k) => (
            <motion.span
              key={k}
              className={`steps__line steps__line--v steps__line--v${k}`}
              aria-hidden="true"
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.2, delay: 0.2, ease: EASE } } }}
            />
          ))}
          {[33.333, 66.666].map((x) => (
            <span key={x} className="steps__node" style={{ left: `${x}%` }} aria-hidden="true" />
          ))}

          {process.map((s, i) => (
            <li key={s.title} className={`step${s.accent ? " is-accent" : ""}`}>
              <span className="step__mask" aria-hidden="true" style={{ overflow: "hidden", display: "block" }}>
                <motion.span
                  className="step__num"
                  style={{ display: "block" }}
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    show: { y: "0%", opacity: 1, transition: { duration: 1, delay: 0.3 + i * 0.1, ease: EASE } },
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
              </span>
              <motion.div
                className="step__copy"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5 + i * 0.1, ease: EASE } },
                }}
              >
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </motion.div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
