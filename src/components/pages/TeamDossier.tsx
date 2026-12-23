"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PixelWipe, Portrait, Scramble } from "@/components/sections/TeamIndex";
import type { TeamMember } from "@/content/home";
import type { Profile } from "@/content/pages";

const EASE = [0.22, 1, 0.36, 1] as const;

type Person = TeamMember & Profile & { role: string };

function Entry({ p, i, on, onActive }: { p: Person; i: number; on: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const centred = useInView(ref, { margin: "-40% 0px -55% 0px" });
  useEffect(() => {
    if (centred) onActive(i);
  }, [centred, i, onActive]);

  return (
    <article ref={ref} className={`dentry${on ? " is-on" : ""}`} id={`p-${p.initials.toLowerCase()}`}>
      <header className="dentry__head">
        <span className="dentry__num">{String(i + 1).padStart(2, "0")}</span>
        <div>
          <h3 className="dentry__name">
            {p.logo ? (
              <Image src="/brand/pixlverse-dark.png" alt={p.name} width={800} height={203} className="dentry__logo" />
            ) : (
              p.name
            )}
          </h3>
          <p className="dentry__role">{p.role}</p>
        </div>
        {p.link ? (
          <a href={p.link.href} className="dentry__link" target="_blank" rel="noopener noreferrer">
            {p.link.label} ↗
          </a>
        ) : null}
      </header>

      <div className="dentry__media">
        <Portrait m={p} />
      </div>

      <p className="dentry__bio">{p.bio}</p>

      <dl className="dentry__facts">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dd>{f.value}</dd>
            <dt>{f.label}</dt>
          </div>
        ))}
      </dl>

      <div className="dentry__lists">
        <div>
          <p className="eyebrow">Focus</p>
          <ul className="dentry__focus">
            {p.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Worked on</p>
          <ul className="dentry__worked">
            {p.workedOn.map((w, k) => (
              <motion.li
                key={w}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: k * 0.04, ease: EASE }}
              >
                {w}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/**
 * Every profile in full, read like a dossier. The frame on the left follows you down the page:
 * as each person reaches the middle of the screen, their portrait wipes in, square by square.
 */
export function TeamDossier({ people }: { people: Person[] }) {
  const [active, setActive] = useState(0);
  const [wipes, setWipes] = useState(0);
  const m = people[active];

  const current = useRef(0);
  const show = useCallback((i: number) => {
    if (current.current === i) return;
    current.current = i;
    setActive(i);
    setWipes((w) => w + 1);
  }, []);

  return (
    <div className="dossier">
      <div className="dossier__stage" aria-hidden="true">
        <div className={`tstage__frame${m.plate ? " is-plate" : ""}`}>
          <Portrait m={m} />
          <AnimatePresence initial={false}>
            <PixelWipe key={wipes} seed={wipes} />
          </AnimatePresence>
          <div className="tstage__caption">
            <span className="tstage__count">
              {String(active + 1).padStart(2, "0")} / {String(people.length).padStart(2, "0")}
            </span>
            <span className="tstage__role">
              <Scramble text={m.name} />
            </span>
          </div>
        </div>
        <ol className="dossier__dots">
          {people.map((p, i) => (
            <li key={p.initials} className={i === active ? "is-on" : ""}>
              {p.initials}
            </li>
          ))}
        </ol>
      </div>
      <div className="dossier__list">
        {people.map((p, i) => (
          <Entry key={p.initials} p={p} i={i} on={i === active} onActive={show} />
        ))}
      </div>
    </div>
  );
}
