"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { roomAlwaysIn, roomChat, roomServices, team } from "@/content/home";
import { whatsappLink } from "@/lib/site";
import { ArrowIcon } from "@/components/ui/icons";
import { RoomInstallation, type Specialist } from "./RoomInstallation";

const EASE = [0.22, 1, 0.36, 1] as const;
const specialists: Specialist[] = team.map((m) => ({ id: m.initials, initials: m.initials, name: m.name, role: m.role }));
const byId = Object.fromEntries(specialists.map((s) => [s.id, s]));
const INTRO = ["Brand and strategy", "Digital marketing"];

/** The installation, the pieces of interface that float with it, and the board that drives it. */
export function HeroRoom() {
  const [picked, setPicked] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const touched = useRef(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const speakerRef = useRef<string | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);

  // A short demo on arrival: two services are picked and the room forms, unless the visitor got there first.
  useEffect(() => {
    const timers = INTRO.map((s, i) =>
      setTimeout(() => {
        if (!touched.current) setPicked((p) => (p.includes(s) ? p : [...p, s]));
      }, 1500 + i * 900),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const room = useMemo(() => {
    const ids = new Set<string>();
    roomServices.filter((s) => picked.includes(s.label)).forEach((s) => s.people.forEach((p) => ids.add(p)));
    if (ids.size) ids.add(roomAlwaysIn);
    return specialists.map((s) => s.id).filter((id) => ids.has(id));
  }, [picked]);

  const toggle = (label: string) => {
    touched.current = true;
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));
  };

  const sendText = [
    "Hi between global, I'd like to build my room.",
    `I need: ${picked.length ? picked.join(", ") : "not sure yet"}`,
    room.length ? `Your room: ${room.map((id) => byId[id].name).join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const tip = hover ? byId[hover] : null;

  return (
    <div className="hero__stage">
      <div className="room">
        <RoomInstallation
          className="room__stage"
          specialists={specialists}
          selected={room}
          anchors={{ chat: chatRef, speaker: speakerRef, tip: tipRef }}
          onHover={setHover}
        />

        {/* Conversation: each message comes from its speaker's node */}
        <div className="room__anchor room__anchor--chat" ref={chatRef} aria-hidden="true">
          <Chat room={room} speakerRef={speakerRef} />
        </div>

        {/* Name tag for the specialist under the pointer */}
        <div className="room__anchor" ref={tipRef} aria-hidden="true">
          <AnimatePresence>
            {tip ? (
              <motion.div
                key={tip.id}
                className="tag"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <b>{tip.name}</b>
                <span>{tip.role}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <p className="hero__hint" aria-hidden="true">
        <span className="hint-fine">Drag to turn · hover a specialist</span>
        <span className="hint-touch">Swipe to turn · tap a specialist</span>
      </p>

      {/* The board that drives the installation */}
      <motion.div
        className="board"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1, ease: EASE }}
      >
        <div className="board__head">
          <p className="board__title">
            Build your room <span className="board__sub">Pick what you need. Watch your team form.</span>
          </p>
          <div className="brief" aria-label={`${picked.length} of ${roomServices.length} services picked`}>
            <span className="brief__bar" aria-hidden="true">
              {roomServices.map((s) => (
                <i key={s.label} className={picked.includes(s.label) ? "is-on" : ""} />
              ))}
            </span>
            <span className="brief__value">
              {picked.length}/{roomServices.length}
            </span>
          </div>
        </div>
        <div className="board__chips" role="group" aria-label="What do you need?">
          {roomServices.map((s) => {
            const on = picked.includes(s.label);
            return (
              <button
                key={s.label}
                type="button"
                className={`chip${on ? " is-on" : ""}`}
                title={s.label}
                aria-pressed={on}
                onClick={() => toggle(s.label)}
              >
                <span className="chip__box" aria-hidden="true" />
                {s.short}
              </button>
            );
          })}
        </div>
        <div className="board__foot">
          <div className="board__room" aria-live="polite">
            <div className="faces">
              <AnimatePresence initial={false}>
                {room.map((id) => (
                  <motion.span
                    key={id}
                    layout
                    className="face"
                    title={`${byId[id].name} · ${byId[id].role}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  >
                    {id}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            <p>
              {room.length ? (
                <>
                  <b>{room.length} specialists</b> in your room
                </>
              ) : (
                "Your room is empty"
              )}
            </p>
          </div>
          <a
            className="btn btn--primary btn--sm board__send"
            href={whatsappLink(sendText)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="btn__label">Send this room</span>
            <ArrowIcon className="btn__arrow" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * A short conversation with the room, played on a loop once someone is in it.
 * Only people in the visitor's room speak. Each message is placed next to its speaker by the installation.
 */
function Chat({ room, speakerRef }: { room: string[]; speakerRef: React.RefObject<string | null> }) {
  const lines = useMemo(() => roomChat.filter((m) => m.mine || room.includes(m.from)), [room]);
  const active = room.length > 0;
  const [n, setN] = useState(0);
  const [typing, setTyping] = useState(true);
  const msg = lines[n % lines.length];

  // Tell the installation who is speaking, so it can place the message and draw the line.
  useEffect(() => {
    speakerRef.current = active && msg ? (msg.mine ? "core" : msg.from) : null;
  }, [active, msg, speakerRef]);

  useEffect(() => {
    if (!active) return;
    // With reduced motion the message shows straight away and does not cycle.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setTyping(false), reduced ? 0 : 900);
    if (reduced) return () => clearTimeout(t1);
    const t2 = setTimeout(() => {
      setTyping(true);
      setN((k) => k + 1);
    }, 4400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [n, active]);

  return (
    <AnimatePresence>
      {active && msg ? (
        <motion.div
          className="chat-wrap"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Each message is one block, so the sender, colour and text always change together. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={n}
              className={`msg${msg.mine ? " msg--mine" : ""}`}
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
            >
              <span className="msg__who">{msg.mine ? "You" : msg.from}</span>
              <span className="msg__body">
                <span className="msg__name">{msg.mine ? "Your business" : byId[msg.from]?.name}</span>
                {typing ? (
                  <span className="msg__typing">
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <span className="msg__text">{msg.text}</span>
                )}
              </span>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
