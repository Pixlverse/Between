"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { searchModes } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const QUERY = "Best family restaurant near me?";
const CYCLE = 5200;

/** Types the query out, one character at a time, whenever `run` changes. */
function Typed({ text, run }: { text: string; run: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }
    let i = 0;
    el.textContent = "";
    const id = window.setInterval(() => {
      i++;
      el.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(id);
    }, 34);
    return () => clearInterval(id);
  }, [text, run]);
  return <span ref={ref}>{text}</span>;
}

const lines = (n: number, widths = [92, 74, 58]) =>
  Array.from({ length: n }, (_, i) => <i key={i} className="sd-bar" style={{ width: `${widths[i % widths.length]}%` }} />);

const reveal = (d: number) => ({
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.6, delay: d, ease: EASE },
});

/** What each kind of search shows, drawn as simple, unbranded screens. */
function Screen({ mode }: { mode: number }) {
  if (mode === 0)
    return (
      <div className="sd-seo">
        <motion.div className="sd-map" {...reveal(1.1)}>
          <span className="sd-pin" />
          <span className="sd-pin sd-pin--you" />
          <span className="sd-pin" />
        </motion.div>
        <motion.div className="sd-result is-you" {...reveal(1.3)}>
          <b>Your business ✓</b>
          {lines(2)}
        </motion.div>
        {[0, 1].map((k) => (
          <motion.div key={k} className="sd-result" {...reveal(1.45 + k * 0.12)}>
            {lines(2, [54, 80])}
          </motion.div>
        ))}
      </div>
    );
  if (mode === 1)
    return (
      <div className="sd-aeo">
        <motion.div className="sd-answer" {...reveal(1.1)}>
          <span className="sd-answer__tag">Answer</span>
          <b>Your business ✓</b>
          {lines(3)}
          <span className="sd-voice" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
            ))}
          </span>
        </motion.div>
        <motion.div className="sd-result" {...reveal(1.4)}>
          {lines(2, [60, 40])}
        </motion.div>
      </div>
    );
  return (
    <div className="sd-geo">
      <motion.div className="sd-ai" {...reveal(1.05)}>
        <span className="sd-ai__mark" aria-hidden="true" />
        <div className="sd-ai__body">
          {lines(2, [88, 70])}
          <motion.b
            className="sd-ai__name"
            initial={{ backgroundSize: "0% 100%" }}
            animate={{ backgroundSize: "100% 100%" }}
            transition={{ duration: 0.8, delay: 1.9, ease: EASE }}
          >
            Your business ✓
          </motion.b>
          {lines(2, [64, 82])}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * SEO, AEO and GEO shown, not told: pick one and the same question plays out the way that
 * kind of search answers it. Plays through on its own until the visitor picks a tab.
 */
export function SearchDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [mode, setMode] = useState(0);
  const [run, setRun] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto) return;
    const id = window.setTimeout(() => {
      setMode((m) => (m + 1) % searchModes.length);
      setRun((r) => r + 1);
    }, CYCLE);
    return () => clearTimeout(id);
  }, [inView, auto, mode]);

  const pick = (i: number) => {
    setAuto(false);
    setMode(i);
    setRun((r) => r + 1);
  };

  return (
    <div className="sd" ref={ref}>
      <div className="sd__tabs" role="tablist" aria-label="Three ways to be found">
        {searchModes.map((m, i) => (
          <button
            key={m.tag}
            type="button"
            role="tab"
            aria-selected={mode === i}
            className={`sd-tab${mode === i ? " is-on" : ""}`}
            onClick={() => pick(i)}
          >
            <span className="sd-tab__tag">{m.tag}</span>
            <span className="sd-tab__title">{m.title}</span>
            <span className="sd-tab__text">{m.text}</span>
            {mode === i && auto && inView ? (
              <motion.span
                key={run}
                className="sd-tab__timer"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE / 1000, ease: "linear" }}
              />
            ) : null}
          </button>
        ))}
      </div>

      <div className="sd__device" aria-hidden="true">
        <div className="sd__glow" />
        <div className={`sd__screen is-${searchModes[mode].tag.toLowerCase()}`}>
          <div className="sd__bar">
            <span className={`sd__icon is-${searchModes[mode].tag.toLowerCase()}`} />
            <Typed text={QUERY} run={run} />
            <span className="sd__caret" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={run}
              className="sd__results"
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.3 }}
            >
              <Screen mode={mode} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
