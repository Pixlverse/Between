"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const COLS = 6;
const ROWS = 7;
const GLYPHS = "0123456789+#%&ABCDEFGHJKLMNPRSTVX";

/** Text that scrambles through random glyphs before settling, each time it changes. */
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let raf = 0;
    const total = 16;
    const tick = () => {
      frame++;
      const settled = Math.floor((frame / total) * text.length);
      el.textContent = text
        .split("")
        .map((c, i) => (i < settled || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join("");
      if (frame < total) raf = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);
  return <span ref={ref}>{text}</span>;
}

/** Portrait, or until a photo exists, a monogram print in the brand colours. */
export function Portrait({ m, priority = false }: { m: TeamMember; priority?: boolean }) {
  return (
    <div className={`portrait${m.lead ? " is-lead" : ""}${m.plate ? " portrait--plate" : ""}`}>
      {m.photo ? (
        <Image
          src={m.photo}
          alt={m.name}
          fill
          sizes="(max-width: 900px) 90vw, 40vw"
          priority={priority}
          className="portrait__img"
          style={m.face ? { objectPosition: `${m.face.x * 100}% ${m.face.y * 100}%` } : undefined}
        />
      ) : m.logo ? (
        <div className="portrait__mono portrait__mono--logo">
          <span className="portrait__halftone" aria-hidden="true" />
          <Image src={m.logo.src} alt={m.name} width={m.logo.width} height={m.logo.height} className="portrait__logo" />
        </div>
      ) : (
        <div className="portrait__mono" aria-hidden="true">
          <span className="portrait__halftone" />
          <span className="portrait__initials">{m.initials}</span>
        </div>
      )}
    </div>
  );
}

/** A wall of small squares that covers the frame and peels away diagonally, revealing the next person. */
export function PixelWipe({ seed }: { seed: number }) {
  return (
    <div className="wipe" aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        const d = (seed % 2 ? COLS - c : c) + r;
        return (
          <motion.span
            key={i}
            initial={{ scale: 1.02 }}
            animate={{ scale: 0 }}
            transition={{ duration: 0.45, delay: d * 0.035, ease: EASE }}
            className={(c + r) % 3 === 0 ? "is-accent" : ""}
          />
        );
      })}
    </div>
  );
}

/**
 * The team as an index of names beside one large frame. Hovering (or tapping) a name
 * brings that person into the frame. Every bio stays in the page for search engines.
 */
export function TeamIndex({ members }: { members: TeamMember[] }) {
  const [active, setActive] = useState(0);
  const [wipes, setWipes] = useState(0);
  const m = members[active];

  const show = (i: number) => {
    if (i === active) return;
    setActive(i);
    setWipes((w) => w + 1);
  };

  return (
    <div className="tindex">
      <ol className="tindex__list">
        {members.map((p, i) => {
          const on = i === active;
          return (
            <li key={p.initials} className={`trow${on ? " is-on" : ""}`}>
              <button
                type="button"
                className="trow__head"
                aria-expanded={on}
                aria-controls={`trow-${p.initials}`}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover)").matches) show(i);
                }}
                onFocus={() => show(i)}
                onClick={() => show(i)}
              >
                <span className="trow__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="trow__name">
                  <span className="trow__name-in">
                    {p.logo ? (
                      <Image src="/brand/pixlverse-dark.png" alt={p.name} width={800} height={203} className="trow__logo" />
                    ) : (
                      p.name
                    )}
                  </span>
                </span>
                <span className="trow__role">{p.role}</span>
              </button>
              <div className="trow__body" id={`trow-${p.initials}`}>
                <div>
                  <div className="trow__media">
                    <Portrait m={p} />
                  </div>
                  <p className="trow__bio">{p.bio}</p>
                  <dl className="trow__stats">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <dd>{s.value}</dd>
                        <dt>{s.label}</dt>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="tstage" aria-hidden="true">
        <div className="tstage__frame">
          <Portrait m={m} priority />
          <AnimatePresence initial={false}>
            <PixelWipe key={wipes} seed={wipes} />
          </AnimatePresence>
          <div className="tstage__caption">
            <span className="tstage__count">
              {String(active + 1).padStart(2, "0")} / {String(members.length).padStart(2, "0")}
            </span>
            <span className="tstage__role">{m.role}</span>
          </div>
        </div>
        <dl className="tstage__stats">
          {m.stats.map((s, i) => (
            <div key={i}>
              <dd>
                <Scramble text={s.value} />
              </dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
