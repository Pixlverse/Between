"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { beyond, beyondWhole } from "@/content/home";

const items = [...beyond, beyondWhole];

/**
 * Beyond marketing, as a journey: on wide screens the section pins and scrolling down travels
 * sideways through the seven things we look at after the lead. On phones it reads top to bottom.
 */
export function Beyond({ intro = true }: { intro?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  // a short hold at each end, so the intro and the last panel both get a moment on screen
  const x = useTransform(scrollYProgress, (v) => -Math.min(1, Math.max(0, (v - 0.06) / 0.86)) * travel.current);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const el = section.current;
    const t = track.current;
    if (!el || !t) return;
    const mq = window.matchMedia("(min-width: 901px)");
    const measure = () => {
      if (!mq.matches) {
        travel.current = 0;
        el.style.height = "";
        return;
      }
      travel.current = Math.max(0, t.scrollWidth - window.innerWidth);
      el.style.height = `${travel.current + window.innerHeight}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="bx section--dark" id="beyond" ref={section}>
      <div className="bx__pin">
        <motion.div className="bx__track" ref={track} style={{ x }}>
          <div className="bx__intro">
            {/* on its own page the page hero carries the heading and lead */}
            {intro ? (
              <>
                <Reveal as="p" className="eyebrow eyebrow--accent" y={16}>
                  Beyond marketing
                </Reveal>
                <SplitHeading text={"Not just likes and leads. Sales."} className="bx__title" accent={["Sales."]} />
                <Reveal as="p" className="lead lead--muted-dark" delay={0.15}>
                  Most marketing stops at posts, likes and lead counts. We think from inside your business, as consultants as
                  much as marketers, and work with you and your sales team on what happens after the&nbsp;lead.
                </Reveal>
              </>
            ) : null}
            <Reveal className="bx__founder" delay={0.25}>
              <p className="eyebrow eyebrow--accent">The founder advantage</p>
              <p className="bx__founder-text">We have built and run businesses ourselves. So we look at yours the way you&nbsp;do.</p>
            </Reveal>
          </div>

          {items.map((b, i) => (
            <article key={b.title} className={`bx__panel${i === items.length - 1 ? " bx__panel--whole" : ""}`}>
              <span className="bx__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="bx__copy">
                <h3 className="bx__h">{b.title}</h3>
                <p className="bx__p">{b.text}</p>
              </div>
            </article>
          ))}
        </motion.div>

        <div className="bx__rail container" aria-hidden="true">
          <div className="bx__rail-line">
            <motion.span className="bx__rail-fill" style={{ scaleX: bar }} />
          </div>
          <ol className="bx__ticks">
            {items.map((b, i) => (
              <li key={b.title}>{String(i + 1).padStart(2, "0")}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
