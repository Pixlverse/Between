"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, pages, site, whatsappLink, waMessages } from "@/lib/site";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";
import { WhatsAppIcon } from "./icons";

/**
 * Fixed header: transparent over the hero, a frosted bar once you scroll,
 * tucked away while scrolling down and back as soon as you scroll up.
 */
export function Header() {
  const path = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

  const [menuPath, setMenuPath] = useState(path);
  if (menuPath !== path) {
    setMenuPath(path);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  // over the homepage's light hero, until the bar turns solid
  const light = path === "/" && !solid && !open;

  return (
    <>
      <motion.header
        className={`header${solid ? " is-solid" : ""}${light ? " is-light" : ""}`}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="header__inner container">
          <SiteLink href="/" className="header__logo" aria-label="between global, home">
            <Logo height={30} priority tone={light ? "slate" : "light"} />
          </SiteLink>
          <nav className="header__nav" aria-label="Main">
            {nav.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                className={`header__link${path === item.href ? " is-current" : ""}`}
                aria-current={path === item.href ? "page" : undefined}
              >
                {item.label}
              </SiteLink>
            ))}
          </nav>
          <div className="header__actions">
            <SiteLink href={pages.build} className="btn btn--primary btn--sm header__cta">
              <span className="btn__label">Build your room</span>
            </SiteLink>
            <a
              href={whatsappLink(waMessages.general)}
              className="header__wa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className={`burger${open ? " is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="menu__nav container" aria-label="Mobile">
              {[...nav, { label: "Build your room", href: pages.build }, { label: "Talk to us", href: "#talk" }].map(
                (item, i) => (
                  <motion.span
                    key={item.href + item.label}
                    className="menu__item"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SiteLink href={item.href} className="menu__link" onClick={() => setOpen(false)}>
                      {item.label}
                    </SiteLink>
                  </motion.span>
                ),
              )}
              <motion.div
                className="menu__contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href={site.phones[0].href}>{site.phones[0].label}</a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
