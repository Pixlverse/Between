"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { comparison } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const T = { duration: 0.9, ease: EASE };

/* Diagram space is 420 × 300. "You" is the light square; specialists are blue dots. */
const N = 6;
const ring = (i: number, r: number, cx = 210, cy = 150) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2;
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
};
const layouts = [
  // A freelancer: one person, everything else missing.
  { you: { x: 120, y: 150 }, people: Array.from({ length: N }, () => ({ x: 300, y: 150 })), shown: [0], layers: 0 },
  // An agency: you talk to layers; the people doing the work sit behind them.
  {
    you: { x: 44, y: 150 },
    people: Array.from({ length: N }, (_, i) => ({ x: 370, y: 50 + i * 40 })),
    shown: [0, 1, 2, 3, 4, 5],
    layers: 1,
  },
  // The collective: every specialist around you, connected directly.
  { you: { x: 210, y: 150 }, people: Array.from({ length: N }, (_, i) => ring(i, 112)), shown: [0, 1, 2, 3, 4, 5], layers: 0 },
];
const LAYER_X = [150, 250];

/**
 * Freelancer, agency or collective: one switch, one diagram that rearranges itself.
 * It plays through once when it comes into view, then stays where the visitor leaves it.
 */
export function Compare() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [mode, setMode] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView) return;
    const timers = [1700, 3800].map((t, i) =>
      window.setTimeout(() => {
        if (!touched.current) setMode(i + 1);
      }, t),
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const pick = (i: number) => {
    touched.current = true;
    setMode(i);
  };
  const L = layouts[mode];

  return (
    <div className={`compare mode-${mode}`} ref={ref}>
      <div className="compare__switch" role="tablist" aria-label="Who you work with">
        {comparison.map((c, i) => (
          <button
            key={c.title}
            type="button"
            role="tab"
            id={`cmp-tab-${i}`}
            aria-controls={`cmp-panel-${i}`}
            aria-selected={mode === i}
            className={mode === i ? "is-on" : ""}
            onClick={() => pick(i)}
          >
            {c.eyebrow}
          </button>
        ))}
        <motion.span
          className="compare__thumb"
          aria-hidden="true"
          animate={{ x: `${mode * 100}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        />
      </div>

      <div className="compare__body">
        <div className="compare__panels">
          {comparison.map((c, i) => (
            <div
              key={c.title}
              role="tabpanel"
              id={`cmp-panel-${i}`}
              aria-labelledby={`cmp-tab-${i}`}
              className={`compare__panel${mode === i ? " is-on" : ""}`}
            >
              <h3 className="compare__title">{c.title}</h3>
              <p className="compare__text">{c.text}</p>
            </div>
          ))}
        </div>

        <svg className="compare__diagram" viewBox="0 0 420 300" aria-hidden="true">
          {/* agency layers */}
          {LAYER_X.map((x, k) => (
            <motion.g key={x} initial={false} animate={{ opacity: L.layers, x: L.layers ? 0 : 30 }} transition={{ ...T, delay: k * 0.1 }}>
              <rect x={x - 32} y={70} width={64} height={160} rx={14} className="cmp-layer" />
              <rect x={x - 16} y={92} width={32} height={6} rx={3} className="cmp-layer__line" />
              <rect x={x - 16} y={106} width={22} height={6} rx={3} className="cmp-layer__line" />
            </motion.g>
          ))}

          {/* lines */}
          {L.people.map((p, i) => {
            const on = L.shown.includes(i);
            const from = mode === 1 ? { x: LAYER_X[1] + 32, y: 150 } : L.you;
            return (
              <motion.line
                key={`l${i}`}
                className={mode === 2 ? "cmp-link is-direct" : "cmp-link"}
                initial={false}
                animate={{ x1: from.x, y1: from.y, x2: p.x, y2: p.y, opacity: on ? 1 : 0 }}
                transition={{ ...T, delay: i * 0.04 }}
              />
            );
          })}
          <motion.path
            className="cmp-link"
            initial={false}
            animate={{ opacity: mode === 1 ? 1 : 0 }}
            transition={T}
            d={`M44 150 H${LAYER_X[0] - 32} M${LAYER_X[0] + 32} 150 H${LAYER_X[1] - 32}`}
          />

          {/* people */}
          {L.people.map((p, i) => (
            <motion.circle
              key={`p${i}`}
              r={15}
              className="cmp-person"
              initial={false}
              animate={{ cx: p.x, cy: p.y, opacity: L.shown.includes(i) ? 1 : 0, scale: mode === 1 ? 0.75 : 1 }}
              transition={{ ...T, delay: i * 0.05 }}
            />
          ))}

          {/* you */}
          <motion.g initial={false} animate={{ x: L.you.x, y: L.you.y }} transition={T}>
            <rect x={-26} y={-26} width={52} height={52} rx={12} className="cmp-you" />
            <text y={5} textAnchor="middle" className="cmp-you__label">
              You
            </text>
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
