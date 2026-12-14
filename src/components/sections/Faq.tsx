"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { faqs as homeFaqs } from "@/content/home";
import { BrandName } from "@/components/ui/Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

type Lenis = { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void };

export type FaqItem = { q: string; a: string };

/** "What is between global?" is set with the brand's own type. */
function Question({ q }: { q: string }) {
  if (q === "What is between global?")
    return (
      <>
        What is <BrandName />?
      </>
    );
  return <>{q}</>;
}

/** One question and its answer, as an exchange: the question arrives, we type, the answer lands. */
function Exchange({ f, i, onSeen }: { f: FaqItem; i: number; onSeen: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.55 });
  const current = useInView(ref, { amount: 0.6 });
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (!seen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setTyping(false), reduced ? 0 : 1000);
    return () => clearTimeout(id);
  }, [seen]);

  useEffect(() => {
    if (current) onSeen(i);
  }, [current, i, onSeen]);

  return (
    <div className="xch" id={`faq-${i}`} ref={ref}>
      <motion.h3
        className="bubble bubble--q"
        initial={{ opacity: 0, x: 40, scale: 0.9 }}
        animate={seen ? { opacity: 1, x: 0, scale: 1 } : undefined}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <Question q={f.q} />
      </motion.h3>
      <div className="xch__a">
        <motion.span
          className="xch__avatar"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={seen ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.4, delay: 0.35, ease: EASE }}
        >
          <Image src="/brand/icon-192.png" alt="" width={36} height={36} />
        </motion.span>
        <motion.div
          className={`bubble bubble--a${typing ? " is-typing" : ""}`}
          initial={{ opacity: 0, y: 16 }}
          animate={seen ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
        >
          <span className="bubble__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <p className="bubble__text">{f.a}</p>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * The FAQ as a conversation. Questions down the side jump to their exchange; each exchange
 * plays once as it scrolls in. Every answer is in the HTML from the start, for search engines.
 */
export function Faq({ items = homeFaqs }: { items?: FaqItem[] }) {
  const [current, setCurrent] = useState(0);
  const go = (i: number) => {
    const el = document.getElementById(`faq-${i}`);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -160 });
    else el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="faqx">
      <nav className="faqx__index" aria-label="Questions">
        <ol>
          {items.map((f, i) => (
            <li key={f.q}>
              <button type="button" className={current === i ? "is-on" : ""} onClick={() => go(i)}>
                <span className="faqx__n">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <Question q={f.q} />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="faqx__thread">
        <div className="faqx__bar" aria-hidden="true">
          <Image src="/brand/icon-192.png" alt="" width={28} height={28} />
          <BrandName />
          <span className="faqx__online" />
        </div>
        {items.map((f, i) => (
          <Exchange key={f.q} f={f} i={i} onSeen={setCurrent} />
        ))}
      </div>
    </div>
  );
}
