"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type Mode = "idle" | "link" | "drag" | "text" | "hidden";

/**
 * The square from the logo, trailing the pointer. It opens into a ring over anything clickable,
 * says "Drag" over the hero installation and steps aside over text fields.
 * Mouse and trackpad only; touch screens never see it.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("hidden");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 520, damping: 40, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(mq.matches && !reduced.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      const next: Mode = !t
        ? "idle"
        : t.closest("input, textarea, select")
          ? "text"
          : t.closest(".room__canvas")
            ? "drag"
            : t.closest("a, button, [role='tab'], .door, .rpanel, .prow, .crow, .trow__head")
              ? "link"
              : "idle";
      setMode((m) => (m === next ? m : next));
    };
    const leave = () => setMode("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div className={`cursor is-${mode}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <span className="cursor__shape" />
      <span className="cursor__label">Drag</span>
    </motion.div>
  );
}
