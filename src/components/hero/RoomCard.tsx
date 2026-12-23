"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Face } from "@/components/ui/Face";

const EASE = [0.22, 1, 0.36, 1] as const;

/* stroke icons, drawn on a 32 grid */
const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const icons = {
  gem: (
    <I>
      <path d="M9 6h14l5 7-12 14L4 13z" />
      <path d="M4 13h24M12 6l-3 7 7 14 7-14-3-7" />
    </I>
  ),
  chat: (
    <I>
      <path d="M4 7h15v10H10l-4 4v-4H4z" />
      <path d="M19 11h9v10h-2v4l-4-4h-7v-4" />
      <path d="M8 12h.01M11.5 12h.01M15 12h.01" />
    </I>
  ),
  chart: (
    <I>
      <path d="M5 4v23h23" />
      <path d="M9 21l6-7 4 4 7-9" />
      <path d="M21 9h5v5" />
    </I>
  ),
  web: (
    <I>
      <rect x="4" y="6" width="24" height="20" rx="3" />
      <path d="M4 11h24M8 8.5h.01M11 8.5h.01" />
      <path d="M13 16l-3 2.5 3 2.5M19 16l3 2.5-3 2.5" />
    </I>
  ),
  search: (
    <I>
      <circle cx="13" cy="13" r="8" />
      <path d="M19 19l8 8" />
      <path d="M13 9v8M9 13h8" />
    </I>
  ),
  megaphone: (
    <I>
      <path d="M5 13v6h4l10 6V7L9 13z" />
      <path d="M9 19l2 7h3l-1.5-6" />
      <path d="M23 12a5 5 0 010 8M26 9a9 9 0 010 14" />
    </I>
  ),
  pen: (
    <I>
      <path d="M16 4l7 9-7 15-7-15z" />
      <path d="M16 4v12" />
      <circle cx="16" cy="17" r="1.6" />
      <path d="M11 28h10" />
    </I>
  ),
};

type CellId = "brand" | "consult" | "digital" | "web" | "search" | "social" | "content";

const CELLS: { id: CellId; title: string; sub?: string; icon: ReactNode }[] = [
  { id: "brand", title: "Brand and strategy", sub: "Who you are, and the plan to grow.", icon: icons.gem },
  { id: "consult", title: "Business consulting", icon: icons.chat },
  { id: "digital", title: "Digital marketing", icon: icons.chart },
  { id: "web", title: "Website", icon: icons.web },
  { id: "search", title: "Search, AEO and GEO", icon: icons.search },
  { id: "social", title: "Social media and ads", icon: icons.megaphone },
  { id: "content", title: "Content and design", sub: "One story and one look, everywhere.", icon: icons.pen },
];

/** Example briefs, and who each one brings into the room, service by service. */
const BRIEFS: { text: string; room: Partial<Record<CellId, string[]>> }[] = [
  { text: "Leads are down. We don't know why.", room: { consult: ["AV", "VK"], digital: ["VK"], social: ["LJ"] } },
  { text: "We need a brand people remember.", room: { brand: ["AV", "SJ"], content: ["SK", "JM"] } },
  { text: "Nobody finds us on Google.", room: { web: ["PX"], search: ["VK"], content: ["SK"] } },
  { text: "We're launching something new.", room: { brand: ["AV"], web: ["PX"], social: ["LJ"], content: ["JM"] } },
];

const STEP = 40; // ms per tick
const SPAN = 175; // ticks per brief (7 s)
const LIGHT = 7; // ticks between one service lighting and the next
const START = 4 + BRIEFS[0].text.length + 10 + LIGHT * 4;

/**
 * The home hero's card: a brief is typed in, the services it needs light up with the specialists
 * who take them, and the room forms at the bottom. Then the next brief.
 */
export function RoomCard() {
  // start with the first room already formed, so the card reads at a glance on arrival
  const [t, setT] = useState(START);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // with reduced motion, each brief simply appears whole, one after another
    const id = window.setInterval(
      () => setT((v) => (reduced ? (Math.floor(v / SPAN) + 1) * SPAN + 60 : v + 1)),
      reduced ? 6000 : STEP,
    );
    return () => clearInterval(id);
  }, []);

  const i = Math.floor(t / SPAN) % BRIEFS.length;
  const local = t % SPAN;
  const brief = BRIEFS[i];
  const typed = Math.min(brief.text.length, Math.max(0, local - 4));
  // once the brief is typed, its services light one after another, and the room fills with them
  const lit = Object.keys(brief.room).slice(0, Math.max(0, Math.floor((local - typed - 4 - 10) / LIGHT) + 1)) as CellId[];
  const ready = typed === brief.text.length && lit.length === Object.keys(brief.room).length;
  const people = [...new Set(lit.flatMap((id) => brief.room[id] ?? []))];

  return (
    <div className="rc">
      <div className="rc__brief">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            className="rc__num"
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {String(i + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
        <div className="rc__brief-body">
          <div className="rc__brief-top">
            <span className="rc__eyebrow">The brief</span>
            <span className={`rc__status${ready ? " is-ready" : ""}`}>{ready ? "Room ready" : "Forming"}</span>
          </div>
          <p className="rc__text" aria-live="polite">
            <span>{brief.text.slice(0, typed)}</span>
            <span className="rc__caret" aria-hidden="true" />
            <span className="rc__ghost" aria-hidden="true">
              {brief.text.slice(typed)}
            </span>
          </p>
          <div className="rc__steps" aria-hidden="true">
            {BRIEFS.map((_, k) => (
              <span key={k} className={k < i ? "is-done" : k === i ? "is-on" : ""}>
                {k === i ? <i key={`f${t - local}`} /> : null}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ul className="rc__grid">
        {CELLS.map((c) => {
          const who = lit.includes(c.id) ? brief.room[c.id] : undefined;
          return (
            <li key={c.id} className={`rc__cell rc__cell--${c.id}${c.sub ? " is-wide" : ""}${who ? " is-on" : ""}`}>
              {c.sub ? (
                <>
                  <span className="rc__copy">
                    <b>{c.title}</b>
                    <small>{c.sub}</small>
                  </span>
                  <span className="rc__tile">{c.icon}</span>
                </>
              ) : (
                <>
                  <span className="rc__icon">{c.icon}</span>
                  <b>{c.title}</b>
                </>
              )}
              <AnimatePresence>
                {who ? (
                  <motion.span
                    className="rc__badge"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    ✓ {who.join(" · ")}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="rc__room">
        <div className="rc__room-count">
          <span>Your room</span>
          <b>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={people.length}
                initial={{ y: "70%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-70%", opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {people.length ? `${people.length} specialists` : "Forming…"}
              </motion.span>
            </AnimatePresence>
          </b>
        </div>
        <ul className="rc__faces" aria-label="In the room">
          <AnimatePresence>
            {people.length
              ? people.map((p) => (
                  <motion.li
                    key={`${i}-${p}`}
                    initial={{ opacity: 0, x: -10, scale: 0.6 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <Face id={p} />
                  </motion.li>
                ))
              : null}
          </AnimatePresence>
        </ul>
        <p className="rc__price">
          One plan.
          <br />
          One price.
        </p>
      </div>
    </div>
  );
}
