"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { connections, webNodes, type WebNodeId } from "@/content/home";
import { ConnectionWeb } from "./ConnectionWeb";

/** Which channels each line of the list is about, so hovering it lights them up in the web. */
const rowNodes: WebNodeId[][] = [["brand"], ["website"], ["social", "meta"], ["seo", "meta", "social"], ["content"]];

export function Connections() {
  const [row, setRow] = useState<number | null>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 80, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 80, damping: 18 });

  return (
    <section className="section section--mist" id="connections">
      <div className="container connect">
        <div
          className="connect__web"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
          }}
          onMouseLeave={() => {
            rx.set(0);
            ry.set(0);
          }}
        >
          <motion.div className="connect__tilt" style={{ rotateX, rotateY }}>
            <ConnectionWeb focus={row === null ? null : rowNodes[row]} />
          </motion.div>
        </div>
        <div className="connect__copy">
          <Reveal as="p" className="eyebrow" y={16}>
            How it all connects
          </Reveal>
          <SplitHeading text={"Everything is connected to everything."} className="h-section h-section--60" />
          <Reveal as="p" className="lead lead--muted" delay={0.15}>
            Marketing works like a web, not a list. Pull one thread, and the rest move with it. That is why one team plans it
            all, instead of separate vendors who never talk to each&nbsp;other.
          </Reveal>
          <div className="connect__chips">
            <ul>
              {webNodes.map((n) => (
                <li key={n.id} className={"accent" in n && n.accent ? "is-accent" : ""}>
                  {n.label}
                </li>
              ))}
            </ul>
            <p>Each one feeds every other. One team plans them all.</p>
          </div>
          <ul className="connect__list" onMouseLeave={() => setRow(null)}>
            {connections.map((c, i) => (
              <motion.li
                key={c.title}
                className={`crow${row === i ? " is-on" : ""}`}
                onMouseEnter={() => setRow(i)}
                onFocus={() => setRow(i)}
                onBlur={() => setRow(null)}
                tabIndex={0}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="crow__pulse" aria-hidden="true" />
                <b>{c.title}</b>
                <span>{c.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
