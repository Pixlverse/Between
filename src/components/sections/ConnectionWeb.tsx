"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { webEdges, webNodes, type WebNodeId } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const pos = Object.fromEntries(webNodes.map((n) => [n.id, n])) as Record<WebNodeId, (typeof webNodes)[number]>;

/**
 * "Everything is connected to everything": the lines draw themselves in on scroll,
 * and hovering (or tapping) a channel lights up everything it feeds.
 */
export function ConnectionWeb({ focus }: { focus?: WebNodeId[] | null }) {
  const [hover, setActive] = useState<WebNodeId | null>(null);
  // A row in the list beside the web can light up a group of channels at once.
  const group = !hover && focus && focus.length > 1 ? focus : null;
  const active = hover ?? (focus && focus.length === 1 ? focus[0] : null);
  const edgeOn = (e: { a: WebNodeId; b: WebNodeId }) =>
    group ? group.includes(e.a) && group.includes(e.b) : active !== null && (e.a === active || e.b === active);
  const anyOn = group !== null || active !== null;
  const linked = (id: WebNodeId) =>
    group
      ? group.includes(id)
      : active === null || id === active || webEdges.some((e) => (e.a === active && e.b === id) || (e.b === active && e.a === id));

  return (
    <div className="web" onMouseLeave={() => setActive(null)}>
      <motion.svg
        viewBox="0 0 640 640"
        className="web__lines"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        {webEdges.map((e, i) => {
          const a = pos[e.a];
          const b = pos[e.b];
          const on = edgeOn(e);
          const dim = anyOn && !on;
          return (
            <motion.line
              key={`${e.a}-${e.b}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={on ? "#4BA3EC" : e.strong ? "#4BA3EC" : "#C4CAD3"}
              strokeWidth={on ? 3.4 : e.strong ? 3 : 1.3}
              strokeLinecap="round"
              style={{ opacity: dim ? 0.18 : 1, transition: "opacity .35s, stroke-width .35s, stroke .35s" }}
              variants={{
                hidden: { pathLength: 0 },
                show: { pathLength: 1, transition: { duration: 1.1, delay: 0.25 + i * 0.045, ease: EASE } },
              }}
            />
          );
        })}
        <motion.g
          variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, ease: EASE } } }}
          style={{ transformOrigin: "320px 320px" }}
        >
          <circle cx="320" cy="320" r="96" fill="#1B2130" />
          <circle className="web__pulse" cx="320" cy="320" r="96" fill="none" stroke="#4BA3EC" strokeWidth="2" />
          <text x="320" y="299" textAnchor="middle" fill="#4BA3EC" fontSize="11.5" fontWeight="700" letterSpacing="1.5">
            ONE TEAM
          </text>
          <text x="320" y="332" textAnchor="middle" fill="#F1F2F4" fontSize="20.5" fontWeight="700">
            Your brand,
          </text>
          <text x="320" y="358" textAnchor="middle" fill="#F1F2F4" fontSize="20.5" fontWeight="700">
            everywhere
          </text>
        </motion.g>
      </motion.svg>

      {webNodes.map((n, i) => (
        <motion.button
          type="button"
          key={n.id}
          className={`web__node${"accent" in n && n.accent ? " is-accent" : ""}${active === n.id || group?.includes(n.id) ? " is-active" : ""}${linked(n.id) ? "" : " is-dim"}`}
          style={{ left: `${(n.x / 640) * 100}%`, top: `${(n.y / 640) * 100}%` }}
          onMouseEnter={() => setActive(n.id)}
          onFocus={() => setActive(n.id)}
          onClick={() => setActive((cur) => (cur === n.id ? null : n.id))}
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.6 + i * 0.07, ease: EASE }}
          aria-pressed={active === n.id}
        >
          {n.label}
        </motion.button>
      ))}
    </div>
  );
}
