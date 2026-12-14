"use client";

import { motion, type Variants } from "motion/react";
import { Fragment, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "div" | "section" | "p" | "h2" | "h3" | "ul" | "li" | "article" | "span" | "header";

type RevealProps = {
  children: ReactNode;
  as?: Tag;
  className?: string;
  delay?: number;
  /** Distance in px the element rises from. */
  y?: number;
  x?: number;
  scale?: number;
  rotate?: number;
  duration?: number;
  amount?: number;
  id?: string;
  style?: React.CSSProperties;
};

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 36,
  x = 0,
  scale = 1,
  rotate = 0,
  duration = 0.9,
  amount = 0.25,
  id,
  style,
}: RevealProps) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, y, x, scale, rotate }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

const groupVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

/** A container whose <StaggerItem> children reveal one after another. */
export function Stagger({
  children,
  as = "div",
  className,
  stagger = 0.08,
  delay = 0,
  amount = 0.15,
  id,
  style,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
  id?: string;
  style?: React.CSSProperties;
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      id={id}
      className={className}
      style={style}
      variants={groupVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </M>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className,
  style,
  variants = itemVariants,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  style?: React.CSSProperties;
  variants?: Variants;
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} style={style} variants={variants}>
      {children}
    </M>
  );
}

/**
 * Splits a heading into words that slide up from behind a mask, one after another.
 * Text stays real text for search engines and screen readers.
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  delay = 0,
  accent,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  /** Words (exact match) to colour with the accent. */
  accent?: string[];
  /** Animate on mount instead of on scroll (for the hero). */
  immediate?: boolean;
}) {
  const M = motion[as];
  const lines = text.split("\n");
  let i = 0;
  const trigger = immediate
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <M className={className} {...trigger} variants={groupVariants(0.06, delay)} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="split-line" aria-hidden="true">
          {line.split(" ").map((word, wi, arr) => {
            const idx = i++;
            return (
              <Fragment key={`${li}-${wi}`}>
                <span className="split-mask">
                  <motion.span
                    className={`split-word${accent?.includes(word) ? " text-accent" : ""}`}
                    variants={{
                      hidden: { y: "110%" },
                      show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
                    }}
                    data-i={idx}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < arr.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </M>
  );
}
