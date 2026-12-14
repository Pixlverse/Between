"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Inertia-based smooth scrolling for the whole page.
 * Anchor links (<a href="#id">) are smoothed automatically and land just below the fixed header.
 * Visitors who ask for reduced motion get native scrolling and no animations.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: { offset: -72 },
      stopInertiaOnNavigate: true,
    });
    window.__lenis = lenis;

    // Arriving with a hash (e.g. /#faq): land on it once layout has settled.
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) setTimeout(() => lenis.scrollTo(target as HTMLElement, { offset: -72, immediate: true }), 50);
    }

    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Scroll to an element id (or the top) through Lenis when it is running. */
export function scrollToHash(hash: string) {
  const el = hash === "#top" ? document.body : document.querySelector(hash);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { offset: hash === "#top" ? 0 : -72 });
  else el.scrollIntoView({ behavior: "smooth" });
}
