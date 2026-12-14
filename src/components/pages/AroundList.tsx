"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Motif, motifOrder } from "@/components/illustrations/ServiceMotifs";
import { InTheRoom } from "./Faces";

const EASE = [0.22, 1, 0.36, 1] as const;

type Item = { title: string; text: string; tags: string[]; room: string[] };

function Row({ s, i, on, onActive }: { s: Item; i: number; on: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const centred = useInView(ref, { margin: "-42% 0px -48% 0px" });
  useEffect(() => {
    if (centred) onActive(i);
  }, [centred, i, onActive]);
  return (
    <li ref={ref} className={`arow${on ? " is-on" : ""}`} onMouseEnter={() => onActive(i)} onFocus={() => onActive(i)} tabIndex={0}>
      <span className="arow__n">{String(i + 3).padStart(2, "0")}</span>
      <h3 className="arow__title">{s.title}</h3>
      <p className="arow__text">{s.text}</p>
      <div className="arow__more">
        <div>
          <ul className="arow__tags">
            {s.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <InTheRoom room={s.room} />
        </div>
      </div>
    </li>
  );
}

/**
 * The six services around the core, numbered on from the two at the core. The one in the middle
 * of the screen opens to show what's in it and who's in the room; its motif plays alongside.
 */
export function AroundList({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="around">
      <ol className="around__list">
        {items.map((s, i) => (
          <Row key={s.title} s={s} i={i} on={active === i} onActive={setActive} />
        ))}
      </ol>
      <div className="around__stage" aria-hidden="true">
        <div className="around__frame">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              className="around__motif"
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 8 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Motif kind={motifOrder[active]} />
            </motion.div>
          </AnimatePresence>
          <span className="around__count">
            {String(active + 3).padStart(2, "0")} <small>/ 08</small>
          </span>
        </div>
      </div>
    </div>
  );
}
