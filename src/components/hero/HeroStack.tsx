"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Sparks } from "@/components/fx/Sparks";
import { BRANCHES, CROWN, FLARE, GROUND, H, LEAVES, ROOT_SHAPES, SERVICE_ROOTS, TRUNK, W } from "./treeGeometry";

const EASE = [0.22, 1, 0.36, 1] as const;
const N = SERVICE_ROOTS.length;
const GLOW = 0.2; // the length of the light that rises up a root
const STAGE_W = W;
const STAGE_H = H + 8; // the stage and its top margin

/**
 * What we do, as a tree: the services are its roots, your brand is what grows from them.
 * One root at a time lights up, and the light rises through it, up the trunk, into the brand.
 * Pointing at a service lights its root and holds it.
 */
export function HeroStack() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  // the stage is drawn at 660 × 578 and scaled to fit whatever width the hero gives it
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / STAGE_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOn((i) => (i + 1) % N), 2600);
    return () => clearInterval(id);
  }, [held]);

  return (
    <div className="stack" ref={box} style={{ height: STAGE_H * scale }}>
      <div
        className={`stack__frame${scale < 0.75 ? " is-compact" : ""}`}
        style={{ transform: `scale(${scale})`, ["--s" as string]: scale }}
      >
        <Sparks count={22} />

        <div className="stack__stage tree">
          <span className="tree__soil" style={{ top: GROUND }} aria-hidden="true" />

          <svg className="tree__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <defs>
              <linearGradient id="tree-wood" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#6f9fd8" />
                <stop offset="1" stopColor="#a9cdf5" />
              </linearGradient>
              <linearGradient id="tree-root" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7eaee6" stopOpacity="0.9" />
                <stop offset="1" stopColor="#7eaee6" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            <line x1="0" x2={W} y1={GROUND} y2={GROUND} className="tree__ground" />

            {/* the roots: they grow down out of the trunk's foot */}
            <g className="tree__roots">
              {ROOT_SHAPES.map((r, i) => (
                <path
                  key={i}
                  d={r.d}
                  className={r.bare ? "tree__rootlet" : "tree__root"}
                  fill="url(#tree-root)"
                  style={{ animationDelay: `${0.5 + (i % 8) * 0.07}s` }}
                />
              ))}
            </g>

            {/* the tree */}
            <g className="tree__wood">
              <path d={FLARE} fill="url(#tree-wood)" />
              <path d={TRUNK} fill="url(#tree-wood)" />
              {BRANCHES.map((d, i) => (
                <path key={i} d={d} fill="url(#tree-wood)" />
              ))}
            </g>

            <g className="tree__crown">
              {LEAVES.map((l, i) => (
                <rect
                  key={i}
                  x={l.x - l.s / 2}
                  y={l.y - l.s / 2}
                  width={l.s}
                  height={l.s}
                  rx={l.s * 0.26}
                  className={`tree__leaf${l.accent ? " is-accent" : ""}`}
                  style={{ opacity: l.o, animationDelay: `${1 + l.d}s` }}
                />
              ))}
            </g>

            {/* the light, rising from the lit root into the brand */}
            <motion.path
              key={`flow-${on}`}
              d={SERVICE_ROOTS[on].flow}
              className="tree__flow"
              pathLength={1}
              strokeDasharray={`${GLOW} 2`}
              initial={{ strokeDashoffset: GLOW, opacity: 1 }}
              animate={{ strokeDashoffset: -1, opacity: [1, 1, 0] }}
              transition={{ duration: 1.6, delay: 0.25, ease: "easeIn", opacity: { duration: 1.85, delay: 0.25, times: [0, 0.85, 1] } }}
            />
          </svg>

          <div className="tree__brand" style={{ left: CROWN.x - 42, top: CROWN.y - 42 }}>
            <motion.span
              key={`tile-${on}`}
              className="climb__tile"
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.6, delay: 1.65, ease: "easeOut" }}
            >
              <Image src="/brand/icon-192.png" alt="" width={64} height={64} priority />
            </motion.span>
            <span className="climb__caption tree__caption">Your brand</span>
          </div>

          <ol className="climb__tags" aria-label="What we do">
            {SERVICE_ROOTS.map((r, i) => (
              <motion.li
                key={r.service}
                className={`htag htag--${r.side}${i === on ? " is-on" : ""}`}
                style={{ left: r.tip.x, top: r.tip.y }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 + i * 0.07, ease: EASE }}
                onMouseEnter={() => {
                  setHeld(true);
                  setOn(i);
                }}
                onMouseLeave={() => setHeld(false)}
              >
                <span className="htag__body">{r.service}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
