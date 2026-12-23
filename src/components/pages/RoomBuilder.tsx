"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { RoomStage } from "@/components/sections/ProjectRooms";
import { WhatsAppIcon } from "@/components/ui/icons";
import { team } from "@/content/home";
import { buildPage, serviceRooms, shortName } from "@/content/pages";
import { whatsappLink } from "@/lib/site";
import { Face } from "@/components/ui/Face";

const EASE = [0.22, 1, 0.36, 1] as const;
const r = buildPage.room;

/** Lets the enquiry form further down pick up what was ticked here. */
export const ROOM_EVENT = "bg:room";

/**
 * Tick what you need; the room fills. Arun takes the head of the table as your point of contact,
 * the specialists for each ticked service take their seats, everyone else waits by the door.
 */
export function RoomBuilder() {
  const [on, setOn] = useState<number[]>(r.defaults);

  const ids = [r.alwaysIn];
  for (const i of [...on].sort((a, b) => a - b)) for (const p of serviceRooms[i].people) if (!ids.includes(p)) ids.push(p);
  const room = ids.map((id) => ({ id, lead: id === r.alwaysIn, name: team.find((m) => m.initials === id)?.name ?? id }));
  const picked = serviceRooms.filter((_, i) => on.includes(i)).map((s) => s.label);

  const toggle = (i: number) => {
    const next = on.includes(i) ? on.filter((x) => x !== i) : [...on, i];
    setOn(next);
    window.dispatchEvent(new CustomEvent(ROOM_EVENT, { detail: serviceRooms.filter((_, k) => next.includes(k)).map((s) => s.label) }));
  };

  const send = () => {
    const t = `Hi between global, I'd like to build my room.\nI need: ${picked.join(", ") || "not sure yet"}\nYour room: ${ids.length} specialists`;
    window.open(whatsappLink(t), "_blank", "noopener");
  };

  return (
    <div className="builder">
      <ul className="builder__services">
        {serviceRooms.map((s, i) => {
          const sel = on.includes(i);
          return (
            <li key={s.label}>
              <button
                type="button"
                className={`svc${sel ? " is-on" : ""}`}
                aria-pressed={sel}
                onClick={() => toggle(i)}
              >
                <span className="svc__box" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <motion.path
                      d="M3 8.5l3.2 3L13 4.5"
                      initial={false}
                      animate={{ pathLength: sel ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    />
                  </svg>
                </span>
                <span className="svc__label">{s.label}</span>
                <span className="svc__faces" aria-hidden="true">
                  {s.people.map((p) => (
                    <i key={p}>
                      <Face id={p} />
                    </i>
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="builder__room">
        <div className="builder__stage">
          <RoomStage members={team} room={room} index={0} headLabel="Contact" />
        </div>
        <div className="builder__summary">
          <p className="eyebrow">Your room</p>
          <p className="builder__count" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ids.length}
                initial={{ y: "60%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-60%", opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {ids.length}
              </motion.span>
            </AnimatePresence>{" "}
            {ids.length === 1 ? "specialist" : "specialists"}
          </p>
          <ul className="builder__names">
            {ids.map((id) => (
              <li key={id} className={r.highlight.includes(id) ? "is-founder" : ""}>
                <i>{id}</i>
                {shortName[id]}
              </li>
            ))}
          </ul>
          <p className="builder__note">{r.note}</p>
          <button type="button" className="btn btn--whatsapp" onClick={send}>
            <WhatsAppIcon size={18} />
            <span className="btn__label">Send this room</span>
          </button>
        </div>
      </div>
    </div>
  );
}
