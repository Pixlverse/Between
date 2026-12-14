"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { process } from "@/content/home";

const N = process.length;
const STEP = 360 / N;

/**
 * How we work, as a dial. On wide screens the section pins and scrolling turns the dial one
 * step at a time; the current step sits at the top and its detail fills the centre.
 * On phones the same list reads as a simple timeline.
 */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const turnRaw = useTransform(scrollYProgress, [0.04, 0.96], [0, -(N - 1) * STEP]);
  const turn = useSpring(turnRaw, { stiffness: 70, damping: 20 });
  const turnVar = useTransform(turn, (v) => `${v}deg`);
  const arc = useSpring(useTransform(scrollYProgress, [0.04, 0.96], [1 / N, 1]), { stiffness: 70, damping: 20 });
  const sweep = useTransform(arc, (v) => `${v * 360}deg`);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.round(((v - 0.04) / 0.92) * (N - 1))));
    setActive((cur) => (cur === i ? cur : i));
  });

  return (
    <section className="dial-sec section--light" id="how-we-work" ref={ref}>
      <div className="dial-sec__pin">
        <div className="dial-sec__bg" aria-hidden="true">
          <span className="dial-sec__glow" />
        </div>
        <div className="container dial-sec__grid">
          <div className="dial-sec__head">
            <Reveal as="p" className="eyebrow" y={16}>
              How we work
            </Reveal>
            <SplitHeading text="One team. One plan. One price." className="h-section" />
            <p className="dial-sec__count" aria-hidden="true">
              <span className="dial-sec__now">{String(active + 1).padStart(2, "0")}</span>
              <span> / {String(N).padStart(2, "0")}</span>
            </p>
          </div>

          <div className="dial">
            <motion.div className="dial__field" style={{ ["--turn" as string]: turnVar }} aria-hidden="true">
              <span className="dial__rays" />
              <span className="dial__ripple" />
              <span className="dial__ripple" />
              <span className="dial__ripple" />
            </motion.div>
            <motion.div className="dial__disc" style={{ ["--sweep" as string]: sweep }} aria-hidden="true">
              <span className="dial__orbit dial__orbit--1" />
              <span className="dial__orbit dial__orbit--2" />
              <span className="dial__orbit dial__orbit--3" />
            </motion.div>
            <svg viewBox="-200 -200 400 400" className="dial__ring" aria-hidden="true">
              <circle r="186" className="dial__track" />
              <motion.circle r="186" className="dial__arc" style={{ pathLength: arc }} transform="rotate(-90)" />
            </svg>
            <motion.div className="dial__face" style={{ ["--turn" as string]: turnVar }} aria-hidden="true">
              <svg viewBox="-200 -200 400 400" className="dial__ticks">
                {Array.from({ length: 72 }, (_, i) => (
                  <line key={i} y1={-176} y2={i % 12 === 0 ? -160 : -168} transform={`rotate(${i * 5})`} className="dial__tick" />
                ))}
              </svg>
              {process.map((s, i) => (
                <span
                  key={s.title}
                  className={`dial__label${i === active ? " is-on" : ""}${s.accent ? " is-accent" : ""}`}
                  style={{ ["--a" as string]: `${i * STEP}deg` }}
                >
                  <span>{s.title}</span>
                </span>
              ))}
            </motion.div>
            <span className="dial__pointer" aria-hidden="true" />

            <ol className="dial__steps">
              {process.map((s, i) => (
                <li key={s.title} className={`dstep${i === active ? " is-on" : ""}${s.accent ? " is-accent" : ""}`}>
                  <span className="dstep__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="dstep__title">{s.title}</h3>
                  <p className="dstep__text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
