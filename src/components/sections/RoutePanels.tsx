"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { RouteIcon } from "@/components/illustrations/RouteIcons";
import { ButtonLink } from "@/components/ui/Button";
import { routes } from "@/content/home";
import { whatsappLink, waMessages } from "@/lib/site";

/**
 * Four ways in, as four tall panels. The one you point at opens up; the rest fold down to their
 * letter. On phones all four sit open, one under another.
 */
/** `local`: on the Build your room page itself, the links jump within the page. */
export function RoutePanels({ local = false }: { local?: boolean }) {
  const [open, setOpen] = useState(2);
  return (
    <div className="rpanels">
      {routes.map((r, i) => {
        const on = open === i;
        return (
          <motion.article
            key={r.route}
            className={`rpanel rpanel--${r.route.slice(-1).toLowerCase()}${on ? " is-open" : ""}${r.dark ? " rpanel--dark" : ""}`}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="rpanel__letter" aria-hidden="true">
              {r.route.slice(-1)}
            </span>
            <p className="rpanel__route eyebrow eyebrow--accent">{r.route}</p>
            <h3 className="rpanel__spine">{r.title}</h3>
            <div className="rpanel__body">
              <span className="rpanel__icon">
                <RouteIcon kind={r.icon} />
              </span>
              <p className="rpanel__title" aria-hidden="true">
                {r.title}
              </p>
              <p className="rpanel__text">{r.text}</p>
              <ButtonLink
                href={r.cta.kind === "whatsapp" ? whatsappLink(waMessages.coffee) : local ? r.cta.href.replace("/build-your-room", "") : r.cta.href}
                variant={r.cta.kind === "whatsapp" ? "whatsapp" : "primary"}
                className="btn--sm"
                arrow
              >
                {r.cta.label}
              </ButtonLink>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
