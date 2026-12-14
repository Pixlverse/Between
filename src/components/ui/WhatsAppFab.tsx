"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { whatsappLink, waMessages } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button that springs in once the visitor is past the hero. */
export function WhatsAppFab() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          className="wa-fab"
          href={whatsappLink(waMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          <WhatsAppIcon size={26} />
          <span>WhatsApp us</span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
